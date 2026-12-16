<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\Comment;
use App\Models\Like;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

class ArticleController extends Controller
{
    public function index(): View
    {
        $articles = Article::query()
            ->where('status', 'published')
            ->whereNotNull('published_at')
            ->where('published_at', '<=', now())
            ->with('author:id,name')
            ->withCount(['comments', 'likes'])
            ->withExists(['likes as liked_by_me' => fn ($query) => $query->where('user_id', auth()->id())])
            ->latest('published_at')
            ->paginate(9)
            ->through(fn (Article $article) => $this->articleCard($article));

        return $this->page('home', [
            'articles' => $articles->items(),
            'pagination' => [
                'current' => $articles->currentPage(),
                'last' => $articles->lastPage(),
                'next_url' => $articles->nextPageUrl(),
                'previous_url' => $articles->previousPageUrl(),
            ],
            'user' => ['name' => auth()->user()->name],
            'links' => $this->navLinks(),
        ]);
    }

    public function mine(): View
    {
        $articles = auth()->user()->articles()
            ->withCount(['comments', 'likes'])
            ->latest()
            ->get()
            ->map(fn (Article $article) => $this->articleCard($article));

        return $this->page('mine', [
            'articles' => $articles,
            'user' => ['name' => auth()->user()->name],
            'links' => $this->navLinks(),
        ]);
    }

    public function show(Article $article): View
    {
        abort_unless(
            $article->status === 'published' || $article->user_id === auth()->id(),
            404,
        );

        $article->load(['author:id,name', 'comments.author:id,name'])
            ->loadCount(['comments', 'likes'])
            ->loadExists(['likes as liked_by_me' => fn ($query) => $query->where('user_id', auth()->id())]);

        return $this->page('article', [
            'article' => $this->articleCard($article) + [
                'body' => $article->body,
                'status' => $article->status,
                'published_label' => $article->published_at?->format('d/m/Y'),
            ],
            'comments' => $article->comments->map(fn (Comment $comment) => [
                'id' => $comment->id,
                'body' => $comment->body,
                'author' => $comment->author->name,
                'date' => $comment->created_at->format('d/m/Y à H:i'),
                'delete_url' => route('comments.destroy', $comment),
                'can_delete' => $comment->user_id === auth()->id(),
            ])->values(),
            'comment_action' => route('comments.store', $article),
            'like_action' => route('articles.like', $article),
            'back_url' => route('home'),
            'user' => ['id' => auth()->id(), 'name' => auth()->user()->name],
            'links' => $this->navLinks(),
        ]);
    }

    public function create(): View
    {
        return $this->page('editor', [
            'article' => ['title' => '', 'excerpt' => '', 'body' => '', 'status' => 'draft'],
            'form_action' => route('articles.store'),
            'form_method' => 'POST',
            'back_url' => route('mine'),
            'user' => ['name' => auth()->user()->name],
            'links' => $this->navLinks(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validatedArticle($request);
        $data['slug'] = $this->uniqueSlug($data['title']);
        $data['published_at'] = $data['status'] === 'published' ? now() : null;

        $article = auth()->user()->articles()->create($data);

        return redirect()->route('articles.show', $article)->with('status', 'Ton article a été enregistré.');
    }

    public function edit(Article $article): View
    {
        $this->authorizeOwner($article);

        return $this->page('editor', [
            'article' => $article->only(['id', 'title', 'excerpt', 'body', 'status']),
            'form_action' => route('articles.update', $article),
            'form_method' => 'PUT',
            'back_url' => route('mine'),
            'user' => ['name' => auth()->user()->name],
            'links' => $this->navLinks(),
        ]);
    }

    public function update(Request $request, Article $article): RedirectResponse
    {
        $this->authorizeOwner($article);
        $data = $this->validatedArticle($request);

        if ($data['title'] !== $article->title) {
            $data['slug'] = $this->uniqueSlug($data['title'], $article->id);
        }

        $data['published_at'] = $data['status'] === 'published'
            ? ($article->published_at ?? now())
            : null;

        $article->update($data);

        return redirect()->route('articles.show', $article)->with('status', 'Tes modifications ont été enregistrées.');
    }

    public function destroy(Article $article): RedirectResponse
    {
        $this->authorizeOwner($article);
        $article->delete();

        return redirect()->route('mine')->with('status', 'L’article a été supprimé.');
    }

    public function comment(Request $request, Article $article): RedirectResponse
    {
        abort_unless($article->status === 'published' || $article->user_id === auth()->id(), 404);

        $data = $request->validate([
            'body' => ['required', 'string', 'min:2', 'max:2000'],
        ]);

        $article->comments()->create([
            'user_id' => auth()->id(),
            'body' => $data['body'],
        ]);

        return back()->with('status', 'Ton commentaire a été ajouté.');
    }

    public function destroyComment(Comment $comment): RedirectResponse
    {
        abort_unless($comment->user_id === auth()->id(), 403);
        $article = $comment->article;
        $comment->delete();

        return redirect()->route('articles.show', $article)->with('status', 'Ton commentaire a été supprimé.');
    }

    public function toggleLike(Article $article): RedirectResponse
    {
        abort_unless($article->status === 'published' || $article->user_id === auth()->id(), 404);

        $like = Like::query()
            ->where('article_id', $article->id)
            ->where('user_id', auth()->id())
            ->first();

        $like ? $like->delete() : $article->likes()->create(['user_id' => auth()->id()]);

        return back();
    }

    public function settings(): View
    {
        return $this->page('settings', [
            'user' => auth()->user()->only(['name', 'email']),
            'form_action' => route('settings.update'),
            'links' => $this->navLinks(),
        ]);
    }

    public function updateSettings(Request $request): RedirectResponse
    {
        $user = auth()->user();
        $data = $request->validate([
            'name' => ['required', 'string', 'max:80'],
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
            'current_password' => ['required_with:password', 'current_password'],
            'password' => ['nullable', 'string', 'min:8', 'confirmed'],
        ]);

        if (! empty($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        } else {
            unset($data['password']);
        }

        unset($data['current_password']);
        $user->update($data);

        return back()->with('status', 'Tes paramètres ont été mis à jour.');
    }

    private function validatedArticle(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'excerpt' => ['nullable', 'string', 'max:500'],
            'body' => ['required', 'string', 'min:20'],
            'status' => ['required', Rule::in(['draft', 'published'])],
        ]);
    }

    private function uniqueSlug(string $title, ?int $ignoreId = null): string
    {
        $base = Str::slug($title) ?: 'article';
        $slug = $base;
        $counter = 2;

        while (Article::query()->where('slug', $slug)->when($ignoreId, fn ($query) => $query->where('id', '!=', $ignoreId))->exists()) {
            $slug = $base.'-'.$counter++;
        }

        return $slug;
    }

    private function authorizeOwner(Article $article): void
    {
        abort_unless($article->user_id === auth()->id(), 403);
    }

    private function articleCard(Article $article): array
    {
        return [
            'id' => $article->id,
            'owner_id' => $article->user_id,
            'title' => $article->title,
            'slug' => $article->slug,
            'url' => route('articles.show', $article),
            'edit_url' => route('articles.edit', $article),
            'delete_url' => route('articles.destroy', $article),
            'like_url' => route('articles.like', $article),
            'excerpt' => $article->excerpt ?: Str::limit(strip_tags($article->body), 180),
            'author' => $article->author?->name ?? auth()->user()->name,
            'date' => $article->published_at?->format('d/m/Y') ?? $article->created_at->format('d/m/Y'),
            'status' => $article->status,
            'likes' => $article->likes_count ?? 0,
            'comments' => $article->comments_count ?? 0,
            'liked' => (bool) ($article->liked_by_me ?? false),
            'read_time' => max(1, (int) ceil(str_word_count(strip_tags($article->body)) / 200)),
        ];
    }

    private function navLinks(): array
    {
        return [
            'home' => route('home'),
            'mine' => route('mine'),
            'create' => route('articles.create'),
            'settings' => route('settings'),
            'logout' => route('logout'),
        ];
    }

    private function page(string $page, array $props = []): View
    {
        return view('app', compact('page', 'props'));
    }
}
