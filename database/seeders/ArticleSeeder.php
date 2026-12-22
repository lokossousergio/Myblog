<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ArticleSeeder extends Seeder
{
    /**
     * Seed realistic articles with cover images, comments, and likes.
     */
    public function run(): void
    {
        $authors = $this->seedAuthors();

        $articles = [
            [
                'title' => 'Pourquoi j’écris encore des carnets papier en 2026',
                'excerpt' => 'Entre notifications constantes et notes éparpillées, revenir au papier redonne du rythme et de la clarté à nos idées.',
                'body' => "Chaque matin, avant d’ouvrir mon ordinateur, je prends dix minutes avec un stylo et un carnet ouvert. Ce geste simple change ma manière d’aborder la journée.\n\nSur un écran, chaque phrase semble immédiatement modifiable, presque jetable. Sur le papier, on ralentit. On accepte une rature, on relie deux pensées par une flèche dans la marge, et l’on laisse mûrir une idée avant de la mettre en forme.\n\nÉcrire à la main ne remplace pas les outils numériques — il les prépare. C’est souvent dans ces quelques pages matinales que naissent mes meilleurs articles.",
                'author' => $authors[0],
                'days_ago' => 1,
                'palette' => [[248, 224, 206], [232, 93, 42], [255, 248, 240]],
                'comments' => [
                    'Tellement vrai ! Le papier coupe immédiatement le bruit ambiant.',
                    'J’ai repris cette habitude le mois dernier, impossible de revenir en arrière.',
                ],
            ],
            [
                'title' => 'Construire une interface calme et lisible pour ses lecteurs',
                'excerpt' => 'Moins d’effets superflus, plus de respiration typographique : les principes qui rendent la lecture sur le web agréable.',
                'body' => "Une bonne interface éditoriale sait se faire oublier dès la deuxième phrase d’un texte. Quand un lecteur ouvre un article, il ne vient pas admirer des bordures complexes : il vient rencontrer une voix.\n\nChoisir une largeur de colonne confortable, soigner l’interlignage et limiter les contrastes agressifs permettent d’installer une vraie sérénité. Même les couleurs chaudes gagnent à être dosées avec retenue.\n\nLe minimalisme n’est pas l’absence de personnalité : c’est l’art de laisser toute la place à ce qui compte vraiment.",
                'author' => $authors[1],
                'days_ago' => 2,
                'palette' => [[222, 235, 226], [42, 110, 82], [247, 250, 246]],
                'comments' => [
                    'La hiérarchie visuelle fait toute la différence sur un blog.',
                ],
            ],
            [
                'title' => 'Les leçons d’un premier projet lancé en solitaire',
                'excerpt' => 'De l’idée griffonnée un dimanche soir à la mise en ligne : ce que l’on apprend vraiment quand on livre sans attendre la perfection.',
                'body' => "On repousse souvent une publication parce qu’il manque encore une fonctionnalité ou un détail visuel. Pourtant, c’est au contact des premiers utilisateurs que l’on comprend ce qui est utile et ce qui ne l’est pas.\n\nEn gardant un périmètre simple au départ — authentification, publication d’articles, commentaires et réactions — on avance vite tout en gardant un code propre et maintenable.\n\nChaque itération suivante devient alors une réponse concrète à un besoin réel plutôt qu’une supposition.",
                'author' => $authors[2],
                'days_ago' => 4,
                'palette' => [[225, 232, 245], [56, 92, 156], [246, 248, 252]],
                'comments' => [
                    'Livrer simple puis améliorer par petites touches, c’est la meilleure méthode.',
                ],
            ],
            [
                'title' => 'Voyager léger : ce que trois semaines avec un seul sac m’ont appris',
                'excerpt' => 'Partir loin avec moins de sept kilos force à choisir l’essentiel, et transforme complètement le rapport au temps sur la route.',
                'body' => "La première fois que j’ai préparé un sac cabine pour trois semaines, j’avais peur de manquer. Au bout de trois jours, je ne me suis plus posé la question une seule fois.\n\nNe pas porter une valise encombrante donne une liberté immédiate : on marche davantage, on prend les transports locaux sans stress et l’on reste attentif à ce qui nous entoure.\n\nOn découvre vite que ce que l’on garde en souvenir n’a jamais besoin de place dans un bagage.",
                'author' => $authors[1],
                'days_ago' => 6,
                'palette' => [[246, 234, 212], [184, 114, 38], [253, 249, 241]],
                'comments' => [],
            ],
            [
                'title' => 'Prendre le temps de documenter ses apprentissages techniques',
                'excerpt' => 'Rédiger un court retour d’expérience après chaque problème résolu transforme les galères d’hier en raccourcis pour demain.',
                'body' => "Combien de fois avons-nous passé une heure à résoudre un blocage avant de passer immédiatement à la tâche suivante ? Six mois plus tard, le même problème réapparaît, et il faut tout redécouvrir.\n\nÉcrire un court billet sur ce que l’on vient de comprendre oblige à clarifier sa propre pensée. Si l’on arrive à l’expliquer simplement à quelqu’un d’autre, c’est que le sujet est vraiment maîtrisé.\n\nAvec le temps, ces notes forment une mémoire collective précieuse pour soi-même et pour la communauté.",
                'author' => $authors[0],
                'days_ago' => 9,
                'palette' => [[238, 226, 240], [122, 68, 134], [250, 246, 251]],
                'comments' => [
                    'Exactement ! Mes propres billets me servent souvent de pense-bête.',
                ],
            ],
            [
                'title' => 'Cuisiner le dimanche soir pour bien démarrer la semaine',
                'excerpt' => 'Un rituel simple, sans pression, pour transformer la fin du week-end en un moment chaleureux et apaisant.',
                'body' => "Pendant longtemps, le dimanche soir avait un goût de compte à rebours avant le lundi matin. Changer d’ambiance passait par un rituel très simple : mettre un peu de musique et préparer un vrai plat maison.\n\nCouper des légumes tranquillement, laisser mijoter une sauce pendant qu’on range la cuisine et garder une part pour le lendemain midi enlève une charge mentale énorme dès le début de semaine.\n\nCe n’est pas une question de performance culinaire, juste une manière douce de prendre soin de son temps.",
                'author' => $authors[2],
                'days_ago' => 12,
                'palette' => [[244, 226, 222], [176, 72, 58], [252, 247, 245]],
                'comments' => [],
            ],
        ];

        foreach ($articles as $index => $item) {
            $slug = Str::slug($item['title']);
            $imagePath = 'articles/cover-'.($index + 1).'.png';
            $this->generateCoverImage($imagePath, $item['palette'], $index);

            $article = Article::query()->updateOrCreate(
                ['slug' => $slug],
                [
                    'user_id' => $item['author']->id,
                    'title' => $item['title'],
                    'excerpt' => $item['excerpt'],
                    'image_path' => $imagePath,
                    'body' => $item['body'],
                    'status' => 'published',
                    'published_at' => now()->subDays($item['days_ago']),
                ],
            );

            if ($article->comments()->count() === 0) {
                foreach ($item['comments'] as $commentIndex => $commentBody) {
                    $commenter = $authors[($index + $commentIndex + 1) % count($authors)];
                    $article->comments()->create([
                        'user_id' => $commenter->id,
                        'body' => $commentBody,
                    ]);
                }
            }

            if ($article->likes()->count() === 0) {
                foreach ($authors as $authorIndex => $liker) {
                    if (($index + $authorIndex) % 2 === 0) {
                        $article->likes()->create(['user_id' => $liker->id]);
                    }
                }
            }
        }
    }

    /**
     * Resolve clean author accounts for seeded stories, reusing the main local user when present.
     *
     * @return array<int, User>
     */
    private function seedAuthors(): array
    {
        $existingPrimary = User::query()->where('email', 'lokossousergio156@gmail.com')->first();

        $primary = $existingPrimary ?? User::query()->firstOrCreate(
            ['email' => 'amina@myblog.test'],
            [
                'name' => 'Amina Koné',
                'password' => Hash::make('password'),
            ],
        );

        $second = User::query()->firstOrCreate(
            ['email' => 'lucas@myblog.test'],
            [
                'name' => 'Lucas Moreau',
                'password' => Hash::make('password'),
            ],
        );

        $third = User::query()->firstOrCreate(
            ['email' => 'nadia@myblog.test'],
            [
                'name' => 'Nadia Benali',
                'password' => Hash::make('password'),
            ],
        );

        return [$primary, $second, $third];
    }

    /**
     * Generate a lightweight 16:9 editorial PNG cover image on the public disk.
     *
     * @param  array<int, array<int, int>>  $palette
     */
    private function generateCoverImage(string $path, array $palette, int $seed): void
    {
        if (! function_exists('imagecreatetruecolor')) {
            return;
        }

        $width = 1200;
        $height = 675;
        $img = imagecreatetruecolor($width, $height);
        imagealphablending($img, true);

        [$bgStart, $accent, $bgEnd] = $palette;

        // Smooth horizontal/vertical gradient background
        for ($y = 0; $y < $height; $y++) {
            $t = $y / ($height - 1);
            $r = (int) round($bgStart[0] + ($bgEnd[0] - $bgStart[0]) * $t);
            $g = (int) round($bgStart[1] + ($bgEnd[1] - $bgStart[1]) * $t);
            $b = (int) round($bgStart[2] + ($bgEnd[2] - $bgStart[2]) * $t);
            $lineColor = imagecolorallocate($img, $r, $g, $b);
            imageline($img, 0, $y, $width, $y, $lineColor);
        }

        // Layered soft translucent geometric shapes for an editorial illustration look
        $softAccent = imagecolorallocatealpha($img, $accent[0], $accent[1], $accent[2], 102);
        $midAccent = imagecolorallocatealpha($img, $accent[0], $accent[1], $accent[2], 82);
        $creamGlow = imagecolorallocatealpha($img, 255, 255, 255, 65);
        $inkLine = imagecolorallocatealpha($img, $accent[0], $accent[1], $accent[2], 70);

        $offsetX = ($seed % 3) * 140;
        $offsetY = ($seed % 2) * 80;

        imagefilledellipse($img, 260 + $offsetX, 220 + $offsetY, 460, 460, $softAccent);
        imagefilledellipse($img, 880 - ($offsetX / 2), 450 - $offsetY, 540, 540, $midAccent);
        imagefilledellipse($img, 620, 290, 340, 340, $creamGlow);

        // Subtle editorial notebook card motif in the center-right
        $cardX1 = 420 + (($seed % 2) * 40);
        $cardY1 = 165;
        $cardX2 = $cardX1 + 360;
        $cardY2 = $cardY1 + 345;
        $cardBg = imagecolorallocatealpha($img, 255, 252, 247, 22);
        imagefilledrectangle($img, $cardX1, $cardY1, $cardX2, $cardY2, $cardBg);
        imagerectangle($img, $cardX1, $cardY1, $cardX2, $cardY2, $inkLine);

        // Minimalist text line bars inside the motif
        $barMain = imagecolorallocatealpha($img, $accent[0], $accent[1], $accent[2], 35);
        $barMuted = imagecolorallocatealpha($img, 45, 42, 38, 102);
        imagefilledrectangle($img, $cardX1 + 36, $cardY1 + 42, $cardX1 + 116, $cardY1 + 56, $barMain);
        imagefilledrectangle($img, $cardX1 + 36, $cardY1 + 92, $cardX2 - 44, $cardY1 + 114, $barMuted);
        imagefilledrectangle($img, $cardX1 + 36, $cardY1 + 132, $cardX2 - 84, $cardY1 + 150, $barMuted);
        imagefilledrectangle($img, $cardX1 + 36, $cardY1 + 190, $cardX2 - 56, $cardY1 + 202, $inkLine);
        imagefilledrectangle($img, $cardX1 + 36, $cardY1 + 216, $cardX2 - 96, $cardY1 + 228, $inkLine);
        imagefilledrectangle($img, $cardX1 + 36, $cardY1 + 242, $cardX2 - 70, $cardY1 + 254, $inkLine);

        ob_start();
        imagepng($img);
        $pngBytes = ob_get_clean();
        imagedestroy($img);

        if ($pngBytes !== false) {
            Storage::disk('public')->put($path, $pngBytes);
        }
    }
}
