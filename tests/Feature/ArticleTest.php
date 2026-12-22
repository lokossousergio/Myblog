<?php

namespace Tests\Feature;

use App\Models\Article;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ArticleTest extends TestCase
{
    use RefreshDatabase;

    public function test_home_page_lists_all_published_articles_with_image_urls(): void
    {
        $user = User::factory()->create();
        $withImage = Article::factory()->published()->for($user, 'author')->create([
            'title' => 'Article avec image',
            'image_path' => 'articles/sample.png',
        ]);
        $withoutImage = Article::factory()->published()->for($user, 'author')->create([
            'title' => 'Article sans image',
            'image_path' => null,
        ]);
        Article::factory()->draft()->for($user, 'author')->create([
            'title' => 'Brouillon privé',
        ]);

        $response = $this->actingAs($user)->get(route('home'));

        $response->assertOk();
        $props = $response->viewData('props');
        $titles = collect($props['articles'])->pluck('title')->all();

        $this->assertCount(2, $titles);
        $this->assertContains($withImage->title, $titles);
        $this->assertContains($withoutImage->title, $titles);
        $this->assertNotContains('Brouillon privé', $titles);

        $cardWithImage = collect($props['articles'])->firstWhere('id', $withImage->id);
        $cardWithoutImage = collect($props['articles'])->firstWhere('id', $withoutImage->id);

        $this->assertStringEndsWith('/storage/articles/sample.png', $cardWithImage['image_url']);
        $this->assertNull($cardWithoutImage['image_url']);
    }

    public function test_authenticated_user_can_create_an_article_with_an_image(): void
    {
        Storage::fake('public');
        $user = User::factory()->create();
        $file = UploadedFile::fake()->image('couverture.jpg', 1200, 675);

        $response = $this->actingAs($user)->post(route('articles.store'), [
            'title' => 'Mon article illustré',
            'excerpt' => 'Un court résumé de présentation.',
            'body' => 'Voici un contenu complet de plus de vingt caractères pour valider.',
            'status' => 'published',
            'image' => $file,
        ]);

        $article = Article::query()->firstOrFail();

        $response->assertRedirect(route('articles.show', $article));
        $this->assertNotNull($article->image_path);
        Storage::disk('public')->assertExists($article->image_path);

        $showResponse = $this->actingAs($user)->get(route('articles.show', $article));
        $showResponse->assertOk();
        $this->assertStringEndsWith('/storage/'.$article->image_path, $showResponse->viewData('props')['article']['image_url']);
    }

    public function test_authenticated_user_can_create_an_article_without_an_image(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->post(route('articles.store'), [
            'title' => 'Article sans image',
            'excerpt' => 'Résumé optionnel.',
            'body' => 'Voici un contenu complet de plus de vingt caractères pour valider.',
            'status' => 'published',
        ]);

        $article = Article::query()->firstOrFail();

        $response->assertRedirect(route('articles.show', $article));
        $this->assertNull($article->image_path);
    }

    public function test_authenticated_user_can_create_an_article_with_external_image_url(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->post(route('articles.store'), [
            'title' => 'Article avec URL externe',
            'excerpt' => 'Image distante.',
            'body' => 'Voici un contenu complet de plus de vingt caractères pour valider.',
            'status' => 'published',
            'external_image_url' => 'https://example.com/images/photo.jpg',
        ]);

        $article = Article::query()->firstOrFail();

        $response->assertRedirect(route('articles.show', $article));
        $this->assertSame('https://example.com/images/photo.jpg', $article->image_path);
        $this->assertSame('https://example.com/images/photo.jpg', $article->imageUrl());
    }

    public function test_article_rejects_non_image_upload(): void
    {
        Storage::fake('public');
        $user = User::factory()->create();
        $invalidFile = UploadedFile::fake()->create('document.pdf', 100, 'application/pdf');

        $response = $this->actingAs($user)->post(route('articles.store'), [
            'title' => 'Fichier invalide',
            'body' => 'Voici un contenu complet de plus de vingt caractères pour valider.',
            'status' => 'draft',
            'image' => $invalidFile,
        ]);

        $response->assertSessionHasErrors('image');
        $this->assertDatabaseCount('articles', 0);
    }

    public function test_owner_can_replace_and_remove_article_image(): void
    {
        Storage::fake('public');
        $user = User::factory()->create();
        $oldPath = UploadedFile::fake()->image('old.png')->store('articles', 'public');

        $article = Article::factory()->published()->for($user, 'author')->create([
            'image_path' => $oldPath,
        ]);

        $newFile = UploadedFile::fake()->image('new.webp');
        $replaceResponse = $this->actingAs($user)->put(route('articles.update', $article), [
            'title' => $article->title,
            'excerpt' => $article->excerpt,
            'body' => $article->body,
            'status' => 'published',
            'image' => $newFile,
        ]);

        $replaceResponse->assertRedirect(route('articles.show', $article));
        $article->refresh();
        Storage::disk('public')->assertMissing($oldPath);
        Storage::disk('public')->assertExists($article->image_path);

        $replacedPath = $article->image_path;

        $removeResponse = $this->actingAs($user)->put(route('articles.update', $article), [
            'title' => $article->title,
            'excerpt' => $article->excerpt,
            'body' => $article->body,
            'status' => 'published',
            'remove_image' => '1',
        ]);

        $removeResponse->assertRedirect(route('articles.show', $article));
        $article->refresh();
        $this->assertNull($article->image_path);
        Storage::disk('public')->assertMissing($replacedPath);
    }

    public function test_deleting_article_deletes_its_stored_image(): void
    {
        Storage::fake('public');
        $user = User::factory()->create();
        $imagePath = UploadedFile::fake()->image('cover.jpg')->store('articles', 'public');

        $article = Article::factory()->published()->for($user, 'author')->create([
            'image_path' => $imagePath,
        ]);

        $response = $this->actingAs($user)->delete(route('articles.destroy', $article));

        $response->assertRedirect(route('mine'));
        $this->assertDatabaseMissing('articles', ['id' => $article->id]);
        Storage::disk('public')->assertMissing($imagePath);
    }

    public function test_non_owner_cannot_update_or_delete_another_users_article(): void
    {
        $owner = User::factory()->create();
        $otherUser = User::factory()->create();
        $article = Article::factory()->published()->for($owner, 'author')->create();

        $this->actingAs($otherUser)
            ->put(route('articles.update', $article), [
                'title' => 'Tentative non autorisée',
                'body' => 'Contenu modifié sans permission suffisante.',
                'status' => 'published',
            ])
            ->assertForbidden();

        $this->actingAs($otherUser)
            ->delete(route('articles.destroy', $article))
            ->assertForbidden();
    }
}
