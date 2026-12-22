import { createApp } from 'vue/dist/vue.esm-bundler.js';

const authTemplate = `
<main class="auth-shell">
    <aside class="story-panel" aria-label="À propos de MyBlog">
        <a class="brand" href="/" aria-label="MyBlog, accueil">
            <img :src="logo" alt="">
            <span class="brand-name">My<span>Blog</span></span>
        </a>

        <div class="story-content">
            <span class="eyebrow">Ton espace d’expression</span>
            <h1>Les idées prennent vie quand on les <em>partage.</em></h1>
            <p class="story-lede">Écris librement, découvre de nouvelles voix et rejoins une communauté qui aime les belles histoires.</p>

            <div class="story-art" aria-hidden="true">
                <div class="paper-card">
                    <div class="paper-kicker">Une page blanche, mille idées</div>
                    <div class="paper-title">Et si ton prochain article inspirait quelqu’un&nbsp;?</div>
                    <div class="paper-lines"><i></i><i></i><i></i></div>
                </div>
                <div class="floating-note">
                    <span class="note-icon">✦</span>
                    <span><strong>Une communauté curieuse</strong><small>Lis, échange, fais-toi entendre</small></span>
                </div>
            </div>
        </div>

        <div class="story-footer">© {{ year }} MyBlog · Tes idées méritent une place.</div>
    </aside>

    <section class="form-panel">
        <div class="form-wrap">
            <a class="brand mobile-brand" href="/" aria-label="MyBlog, accueil">
                <img :src="logo" alt="">
                <span class="brand-name">My<span>Blog</span></span>
            </a>

            <div class="form-topline">
                <template v-if="mode === 'register'">Tu as déjà un compte ? <a :href="loginUrl">Se connecter</a></template>
                <template v-else>Nouveau sur MyBlog ? <a :href="registerUrl">Créer un compte</a></template>
            </div>

            <header class="form-heading">
                <p class="kicker">{{ mode === 'register' ? 'Bienvenue dans la communauté' : 'Content de te revoir' }}</p>
                <h2>{{ mode === 'register' ? 'Créer ton compte' : 'Heureux de te revoir.' }}</h2>
                <p>{{ mode === 'register' ? 'Rejoins MyBlog et commence à partager tes idées.' : 'Connecte-toi pour retrouver tes articles et tes échanges.' }}</p>
            </header>

            <div v-if="errors.length" class="form-alert" role="alert">
                <div v-for="(error, index) in errors" :key="index">{{ error }}</div>
            </div>

            <form v-if="mode === 'register'" class="auth-form" method="POST" :action="registerAction">
                <input type="hidden" name="_token" :value="csrf">
                <div class="field">
                    <label for="name">Nom complet</label>
                    <input id="name" name="name" type="text" autocomplete="name" placeholder="Ex. Amina Kone" v-model="name" required autofocus>
                </div>
                <div class="field">
                    <label for="email">Adresse e-mail</label>
                    <input id="email" name="email" type="email" autocomplete="email" placeholder="toi@exemple.com" v-model="email" required>
                </div>
                <div class="field">
                    <label for="password">Mot de passe</label>
                    <div class="field-control has-toggle">
                        <input id="password" name="password" :type="showPassword ? 'text' : 'password'" v-model="password" autocomplete="new-password" placeholder="8 caractères minimum" required>
                        <button class="password-toggle" type="button" @click="showPassword = !showPassword" :aria-label="showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'">{{ showPassword ? 'Masquer' : 'Afficher' }}</button>
                    </div>
                    <div v-if="password.length" class="password-meter" aria-label="Indicateur de robustesse du mot de passe">
                        <i v-for="segment in 4" :key="segment" :class="{ active: passwordStrength >= segment }"></i>
                    </div>
                    <small v-if="password.length" class="password-hint">Au moins 8 caractères · mélange lettres, chiffres et symboles conseillé</small>
                </div>
                <div class="field">
                    <label for="password_confirmation">Confirmer le mot de passe</label>
                    <div class="field-control has-toggle">
                        <input id="password_confirmation" name="password_confirmation" :type="showPasswordConfirmation ? 'text' : 'password'" autocomplete="new-password" placeholder="Répète ton mot de passe" required>
                        <button class="password-toggle" type="button" @click="showPasswordConfirmation = !showPasswordConfirmation" :aria-label="showPasswordConfirmation ? 'Masquer la confirmation' : 'Afficher la confirmation'">{{ showPasswordConfirmation ? 'Masquer' : 'Afficher' }}</button>
                    </div>
                </div>
                <button class="submit-button" type="submit">Créer mon compte <span aria-hidden="true">→</span></button>
                <p class="terms">Ton espace MyBlog sera prêt dès la création de ton compte.</p>
            </form>

            <template v-else>
                <form class="auth-form" method="POST" :action="loginAction">
                    <input type="hidden" name="_token" :value="csrf">
                    <div class="field">
                        <label for="email">Adresse e-mail</label>
                        <input id="email" name="email" type="email" autocomplete="email" placeholder="toi@exemple.com" v-model="email" required autofocus>
                    </div>
                    <div class="field">
                        <label for="password">Mot de passe</label>
                        <div class="field-control has-toggle">
                            <input id="password" name="password" :type="showPassword ? 'text' : 'password'" autocomplete="current-password" placeholder="Saisis ton mot de passe" required>
                            <button class="password-toggle" type="button" @click="showPassword = !showPassword" :aria-label="showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'">{{ showPassword ? 'Masquer' : 'Afficher' }}</button>
                        </div>
                    </div>
                    <div class="form-options">
                        <label class="check-label"><input type="checkbox" name="remember" value="1"> Se souvenir de moi</label>
                    </div>
                    <button class="submit-button" type="submit">Se connecter <span aria-hidden="true">→</span></button>
                </form>
                <div class="form-divider">MYBLOG, TON ESPACE D’ÉCRITURE</div>
                <p class="switch-copy">Pas encore de compte ? <a :href="registerUrl">Inscris-toi gratuitement</a></p>
            </template>
        </div>
    </section>
</main>`;

function mountAuth() {
    const root = document.querySelector('#auth-app');

    if (!root || root.dataset.mounted === 'true') return;

    root.dataset.mounted = 'true';

    createApp({
        template: authTemplate,
        data() {
            return {
                mode: root.dataset.mode,
                csrf: root.dataset.csrf,
                loginAction: root.dataset.loginAction,
                registerAction: root.dataset.registerAction,
                loginUrl: root.dataset.loginUrl,
                registerUrl: root.dataset.registerUrl,
                logo: root.dataset.logo,
                year: new Date().getFullYear(),
                errors: JSON.parse(root.dataset.errors || '[]'),
                name: root.dataset.name || '',
                email: root.dataset.email || '',
                showPassword: false,
                showPasswordConfirmation: false,
                password: '',
            };
        },
        computed: {
            passwordStrength() {
                let score = 0;

                if (this.password.length >= 8) score++;
                if (/[A-Z]/.test(this.password)) score++;
                if (/[0-9]/.test(this.password)) score++;
                if (/[^A-Za-z0-9]/.test(this.password)) score++;

                return score;
            },
        },
    }).mount(root);
}

const blogTemplate = `
<div class="blog-shell">
    <header class="site-header">
        <div class="header-inner">
            <a class="brand" :href="props.links.home" aria-label="MyBlog, accueil">
                <img :src="logo" alt="">
                <span class="brand-name">my<span>blog</span><i>.</i></span>
            </a>
            <nav class="main-nav" aria-label="Navigation principale">
                <a :class="{ active: page === 'home' || page === 'article' }" :href="props.links.home">Explorer</a>
                <a :class="{ active: page === 'mine' || page === 'editor' }" :href="props.links.mine">Mon espace</a>
            </nav>
            <div class="header-actions">
                <a class="header-write" :href="props.links.create">
                    <span class="write-plus" aria-hidden="true">＋</span>
                    <span>Écrire</span>
                </a>
                <a class="profile-link" :href="props.links.settings" :aria-label="'Profil de ' + props.user.name" title="Paramètres du profil">
                    <span class="user-chip">{{ initial }}</span>
                    <span class="profile-name">{{ props.user.name }}</span>
                </a>
                <form method="POST" :action="props.links.logout">
                    <input type="hidden" name="_token" :value="props.csrf">
                    <button class="logout-button" type="submit" title="Se déconnecter">Quitter</button>
                </form>
            </div>
        </div>
    </header>

    <main class="blog-main">
        <div v-if="props.status_message" class="notice-success page-enter" role="status">{{ props.status_message }}</div>
        <div v-if="props.errors.length" class="notice-error page-enter" role="alert">
            <div v-for="(error, index) in props.errors" :key="index">{{ error }}</div>
        </div>

        <template v-if="page === 'home'">
            <section class="home-hero page-enter">
                <div class="hero-copy">
                    <span class="hero-pill"><i></i> Le journal des idées vivantes</span>
                    <h1>Un peu de <em>curiosité</em> change tout.</h1>
                    <p>Des histoires personnelles, des réflexions sincères et de nouvelles voix à découvrir chaque jour.</p>
                </div>
                <div class="hero-cta">
                    <div class="hero-quote">
                        <span class="hero-quote-mark" aria-hidden="true">“</span>
                        <p>Les meilleures idées grandissent quand on prend le temps de les partager.</p>
                    </div>
                    <a class="accent-button" :href="props.links.create">
                        <span>＋</span> Partager une histoire
                    </a>
                </div>
            </section>

            <section class="discover-section">
                <div class="section-heading">
                    <div>
                        <span class="section-kicker">RÉCITS & ARTICLES</span>
                        <h2>À lire en ce moment</h2>
                    </div>
                    <div class="heading-tools">
                        <span class="count-pill">{{ filteredArticles.length }} article{{ filteredArticles.length === 1 ? '' : 's' }}</span>
                        <label class="search-box">
                            <svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="5.5"></circle><path d="m13 13 4 4"></path></svg>
                            <input v-model="search" type="search" placeholder="Chercher un titre, un auteur…" aria-label="Rechercher un article">
                        </label>
                    </div>
                </div>

                <div v-if="filteredArticles.length" class="story-grid" aria-label="Liste des articles">
                    <article v-for="(article, index) in filteredArticles" :key="article.id" class="story-card page-enter" :style="{ '--story-index': index }">
                        <a v-if="article.image_url" class="story-card-cover" :href="article.url" :aria-label="'Lire ' + article.title">
                            <img :src="article.image_url" :alt="article.title" loading="lazy">
                        </a>
                        <div class="story-card-top">
                            <span class="category-tag">{{ article.status === 'draft' ? 'Brouillon' : 'Récit' }}</span>
                            <span class="story-card-date">{{ article.date }} · {{ article.read_time }} min</span>
                        </div>
                        <h3 class="story-card-title"><a :href="article.url">{{ article.title }}</a></h3>
                        <p class="story-card-excerpt">{{ article.excerpt }}</p>
                        <div class="story-card-footer">
                            <div class="card-author">
                                <span class="avatar-small">{{ article.author.charAt(0).toUpperCase() }}</span>
                                <span>{{ article.author }}</span>
                            </div>
                            <div class="story-engagement">
                                <form method="POST" :action="article.like_url">
                                    <input type="hidden" name="_token" :value="props.csrf">
                                    <button class="engage-pill" :class="{ liked: article.liked }" type="submit" :aria-label="article.liked ? 'Retirer le j’aime' : 'Aimer cet article'">
                                        <span>{{ article.liked ? '♥' : '♡' }}</span>
                                        <span>{{ article.likes }}</span>
                                    </button>
                                </form>
                                <a class="engage-pill" :href="article.url + '#comments'" aria-label="Voir les commentaires">
                                    <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M3 4.5h14v10H9l-4.5 3v-3H3z"></path></svg>
                                    <span>{{ article.comments }}</span>
                                </a>
                            </div>
                        </div>
                    </article>
                </div>

                <section v-else class="empty-state">
                    <span class="empty-icon">✳</span>
                    <h2>{{ search ? 'Aucun article trouvé' : 'Aucune histoire pour le moment' }}</h2>
                    <p>{{ search ? 'Essayez un autre mot-clé ou effacez votre recherche.' : 'Soyez le premier à publier une histoire sur MyBlog.' }}</p>
                    <a v-if="!search" class="accent-button" :href="props.links.create">Écrire un article ↗</a>
                </section>
            </section>

            <nav v-if="props.pagination.last > 1" class="pagination" aria-label="Pagination">
                <a v-if="props.pagination.previous_url" class="page-btn" :href="props.pagination.previous_url">← Page précédente</a>
                <span v-else class="page-btn disabled">← Page précédente</span>
                <span class="page-indicator">Page {{ props.pagination.current }} sur {{ props.pagination.last }}</span>
                <a v-if="props.pagination.next_url" class="page-btn" :href="props.pagination.next_url">Page suivante →</a>
                <span v-else class="page-btn disabled">Page suivante →</span>
            </nav>
        </template>

        <template v-else-if="page === 'mine'">
            <section class="workspace-hero page-enter">
                <div class="workspace-hero-copy">
                    <span class="hero-pill"><i></i> Votre espace d’auteur</span>
                    <h1>Les mots que vous <em>laissez.</em></h1>
                    <p>Retrouvez toutes vos histoires au même endroit et lancez votre prochain récit.</p>
                </div>
                <div class="workspace-hero-side">
                    <a class="accent-button" :href="props.links.create"><span>＋</span> Nouvel article</a>
                </div>
            </section>

            <section class="workspace-toolbar">
                <div>
                    <span class="section-kicker">LE CARNET</span>
                    <h2>Vos histoires <span class="count-pill">{{ filteredArticles.length }}</span></h2>
                </div>
                <label class="search-box">
                    <svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="5.5"></circle><path d="m13 13 4 4"></path></svg>
                    <input v-model="search" type="search" placeholder="Rechercher dans mes articles" aria-label="Rechercher un article">
                </label>
            </section>

            <div v-if="filteredArticles.length" class="workspace-list">
                <article v-for="(article, index) in filteredArticles" :key="article.id" class="workspace-card page-enter" :style="{ '--story-index': index }">
                    <div class="workspace-card-header">
                        <span class="status-badge" :class="article.status">{{ article.status === 'draft' ? 'Brouillon' : 'Publié' }}</span>
                        <span class="workspace-date">{{ article.date }} · {{ article.read_time }} min de lecture</span>
                    </div>
                    <div class="workspace-card-main" :class="{ 'has-thumb': article.image_url }">
                        <div class="workspace-card-copy">
                            <h3><a :href="article.url">{{ article.title }}</a></h3>
                            <p>{{ article.excerpt }}</p>
                        </div>
                        <a v-if="article.image_url" class="workspace-thumb" :href="article.url" :aria-label="'Lire ' + article.title">
                            <img :src="article.image_url" :alt="article.title" loading="lazy">
                        </a>
                    </div>
                    <div class="workspace-card-footer">
                        <span class="workspace-metrics">♥ {{ article.likes }} j’aime · 💬 {{ article.comments }} commentaire{{ article.comments === 1 ? '' : 's' }}</span>
                        <div class="workspace-actions">
                            <a class="action-ghost" :href="article.url">Lire</a>
                            <a class="action-edit" :href="article.edit_url">Modifier ↗</a>
                            <form method="POST" :action="article.delete_url" onsubmit="return confirm('Supprimer cet article ?')">
                                <input type="hidden" name="_token" :value="props.csrf">
                                <input type="hidden" name="_method" value="DELETE">
                                <button class="action-delete" type="submit">Supprimer</button>
                            </form>
                        </div>
                    </div>
                </article>
            </div>
            <section v-else class="empty-state">
                <span class="empty-icon">✳</span>
                <h2>{{ search ? 'Aucun article trouvé' : 'La première page est à vous.' }}</h2>
                <p>{{ search ? 'Essayez avec un autre mot-clé.' : 'Toute grande histoire commence quelque part. La vôtre peut commencer ici.' }}</p>
                <a v-if="!search" class="accent-button" :href="props.links.create">Écrire votre premier article ↗</a>
            </section>
        </template>

        <section v-else-if="page === 'article'" class="article-layout">
            <div class="article-topbar">
                <a class="back-link" :href="props.back_url"><span>←</span> Retour au journal</a>
                <a v-if="article.owner_id === props.user.id" class="action-edit" :href="article.edit_url">Modifier l’article ↗</a>
            </div>

            <article class="reading-article page-enter">
                <header class="reading-heading">
                    <div class="story-meta">
                        <span class="status-badge" :class="article.status">{{ article.status === 'draft' ? 'Brouillon' : 'Récit' }}</span>
                        <span class="meta-dot">·</span>
                        <span>{{ article.published_label || article.date }}</span>
                        <span class="meta-dot">·</span>
                        <span>{{ article.read_time }} min de lecture</span>
                    </div>
                    <h1>{{ article.title }}</h1>
                    <p v-if="article.excerpt" class="article-deck">{{ article.excerpt }}</p>
                    <div class="reading-author">
                        <span class="avatar-large">{{ article.author.charAt(0).toUpperCase() }}</span>
                        <div>
                            <strong>{{ article.author }}</strong>
                            <small>Auteur sur MyBlog</small>
                        </div>
                    </div>
                </header>

                <figure v-if="article.image_url" class="article-cover">
                    <img :src="article.image_url" :alt="article.title">
                </figure>

                <div class="article-body">{{ article.body }}</div>

                <div class="article-reactions">
                    <form method="POST" :action="props.like_action">
                        <input type="hidden" name="_token" :value="props.csrf">
                        <button class="like-button" :class="{ liked: article.liked }" type="submit">
                            <span>{{ article.liked ? '♥' : '♡' }}</span>
                            <span>{{ article.liked ? 'Vous aimez' : 'J’aime' }}</span>
                            <b>{{ article.likes }}</b>
                        </button>
                    </form>
                    <a href="#comments" class="reaction-link">💬 {{ article.comments }} commentaire{{ article.comments === 1 ? '' : 's' }}</a>
                </div>
            </article>

            <section id="comments" class="comments-section page-enter">
                <div class="section-title-row">
                    <span class="section-kicker">APRÈS LA LECTURE</span>
                    <h2>La conversation <span>({{ comments.length }})</span></h2>
                </div>

                <form class="comment-form" method="POST" :action="props.comment_action">
                    <input type="hidden" name="_token" :value="props.csrf">
                    <label for="comment-body">Qu’en pensez-vous, {{ props.user.name }} ?</label>
                    <textarea id="comment-body" name="body" rows="3" minlength="2" maxlength="2000" placeholder="Écrivez votre réaction…" required>{{ props.old.body || '' }}</textarea>
                    <div class="comment-form-footer">
                        <small>Les belles conversations commencent avec bienveillance.</small>
                        <button class="accent-button" type="submit">Publier ↗</button>
                    </div>
                </form>

                <div v-if="comments.length" class="comment-list">
                    <article v-for="(comment, index) in comments" :key="comment.id" class="comment-item" :style="{ '--story-index': index }">
                        <span class="avatar-small">{{ comment.author.charAt(0).toUpperCase() }}</span>
                        <div class="comment-copy">
                            <div class="comment-header">
                                <div class="comment-meta">
                                    <strong>{{ comment.author }}</strong>
                                    <small>{{ comment.date }}</small>
                                </div>
                                <form v-if="comment.can_delete" method="POST" :action="comment.delete_url">
                                    <input type="hidden" name="_token" :value="props.csrf">
                                    <input type="hidden" name="_method" value="DELETE">
                                    <button class="action-delete comment-delete" type="submit">Supprimer</button>
                                </form>
                            </div>
                            <p>{{ comment.body }}</p>
                        </div>
                    </article>
                </div>
                <p v-else class="no-comments">Pas encore de réaction. À vous d’ouvrir la conversation.</p>
            </section>
        </section>

        <section v-else-if="page === 'editor'" class="editor-page">
            <a class="back-link" :href="props.back_url"><span>←</span> Retour à mon espace</a>
            <div class="editor-heading page-enter">
                <span class="hero-pill"><i></i> L’atelier MyBlog</span>
                <h1>{{ props.article.id ? 'Modifier votre article.' : 'Une nouvelle histoire.' }}</h1>
                <p>Prenez le temps de poser vos mots. Vous pourrez enregistrer un brouillon ou publier immédiatement.</p>
            </div>
            <form class="editor-card page-enter" method="POST" :action="props.form_action" enctype="multipart/form-data">
                <input type="hidden" name="_token" :value="props.csrf">
                <input v-if="props.form_method === 'PUT'" type="hidden" name="_method" value="PUT">
                <div class="form-field">
                    <label for="article-title">Titre de l’article</label>
                    <input id="article-title" name="title" type="text" maxlength="255" placeholder="Donnez un titre clair et accrocheur…" v-model="form.title" required>
                </div>
                <div class="form-field">
                    <div class="label-row">
                        <label for="article-image">Image de couverture <span class="label-optional">(optionnelle)</span></label>
                        <button v-if="activeImagePreview" class="image-remove-btn" type="button" @click="clearImage">Retirer l’image</button>
                    </div>
                    <input type="hidden" name="remove_image" :value="removeImage ? '1' : '0'">
                    <div
                        class="image-dropzone"
                        :class="{ 'has-image': activeImagePreview, 'is-dragging': isDraggingImage }"
                        @click="triggerImagePicker"
                        @dragover.prevent="isDraggingImage = true"
                        @dragleave.prevent="isDraggingImage = false"
                        @drop.prevent="onImageDrop"
                    >
                        <img v-if="activeImagePreview" :src="activeImagePreview" alt="Aperçu de la couverture" class="image-preview">
                        <div v-else class="image-placeholder">
                            <span class="image-placeholder-icon" aria-hidden="true">🖼</span>
                            <strong>Choisir ou déposer une image</strong>
                            <small>Tous formats image acceptés</small>
                        </div>
                    </div>
                    <div class="image-input-row">
                        <input
                            id="article-image"
                            ref="imageInput"
                            name="image"
                            type="file"
                            accept="image/*"
                            class="file-input-visible"
                            @change="onImageChange"
                        >
                    </div>
                    <div class="form-field image-url-field">
                        <label for="article-external-image">Ou coller l’URL d’une image <span class="label-optional">(optionnel)</span></label>
                        <input
                            id="article-external-image"
                            name="external_image_url"
                            type="url"
                            placeholder="https://images.unsplash.com/..."
                            v-model="form.external_image_url"
                            @input="onExternalImageInput"
                        >
                    </div>
                    <small v-if="imageError" class="field-error" role="alert">{{ imageError }}</small>
                </div>
                <div class="form-field">
                    <label for="article-excerpt">Chapô / Résumé <span class="label-optional">(optionnel — une phrase pour donner envie)</span></label>
                    <textarea id="article-excerpt" name="excerpt" rows="2" maxlength="500" placeholder="L’essentiel de votre histoire, en quelques mots…" v-model="form.excerpt"></textarea>
                </div>
                <div class="form-field">
                    <div class="label-row">
                        <label for="article-body">Contenu</label>
                        <span class="word-counter">{{ editorWordCount }} mot{{ editorWordCount <= 1 ? '' : 's' }} · ~{{ editorReadTime }} min de lecture</span>
                    </div>
                    <textarea id="article-body" name="body" rows="14" placeholder="Tout commence par une première phrase…" v-model="form.body" required></textarea>
                    <small class="field-note">Minimum 20 caractères. Les retours à la ligne sont conservés.</small>
                </div>
                <div class="editor-footer">
                    <label class="status-select">
                        <span>Visibilité</span>
                        <select name="status" v-model="form.status">
                            <option value="draft">Garder en brouillon</option>
                            <option value="published">Publier maintenant</option>
                        </select>
                    </label>
                    <button class="accent-button" type="submit">{{ form.status === 'published' ? 'Publier l’histoire' : 'Enregistrer le brouillon' }} ↗</button>
                </div>
            </form>
        </section>

        <section v-else-if="page === 'settings'" class="settings-page">
            <a class="back-link" :href="props.links.home"><span>←</span> Retour au journal</a>
            <div class="editor-heading page-enter">
                <span class="hero-pill"><i></i> Votre profil</span>
                <h1>Paramètres du compte.</h1>
                <p>Gérez votre signature d’auteur et la sécurité de votre accès MyBlog.</p>
            </div>
            <form class="editor-card settings-card page-enter" method="POST" :action="props.form_action">
                <input type="hidden" name="_token" :value="props.csrf">
                <input type="hidden" name="_method" value="PUT">

                <div class="settings-profile-banner">
                    <span class="avatar-large">{{ (form.name || 'M').charAt(0).toUpperCase() }}</span>
                    <div>
                        <strong>{{ form.name }}</strong>
                        <small>{{ form.email }}</small>
                    </div>
                </div>

                <div class="settings-group">
                    <h3>Informations publiques</h3>
                    <div class="settings-grid">
                        <div class="form-field">
                            <label for="profile-name">Nom affiché</label>
                            <input id="profile-name" name="name" type="text" maxlength="80" v-model="form.name" required>
                        </div>
                        <div class="form-field">
                            <label for="profile-email">Adresse e-mail</label>
                            <input id="profile-email" name="email" type="email" v-model="form.email" required>
                        </div>
                    </div>
                </div>

                <div class="settings-group">
                    <div class="settings-group-head">
                        <h3>Changer de mot de passe</h3>
                        <small>Laissez ces champs vides pour conserver votre mot de passe actuel.</small>
                    </div>
                    <div class="form-field">
                        <label for="current-password">Mot de passe actuel</label>
                        <input id="current-password" name="current_password" type="password" autocomplete="current-password" placeholder="••••••••">
                    </div>
                    <div class="settings-grid">
                        <div class="form-field">
                            <label for="new-password">Nouveau mot de passe</label>
                            <input id="new-password" name="password" type="password" autocomplete="new-password" minlength="8" placeholder="8 caractères minimum">
                        </div>
                        <div class="form-field">
                            <label for="confirm-password">Confirmer le mot de passe</label>
                            <input id="confirm-password" name="password_confirmation" type="password" autocomplete="new-password" placeholder="Répétez le mot de passe">
                        </div>
                    </div>
                </div>

                <div class="editor-footer">
                    <span class="settings-footnote">Vos données restent confidentielles.</span>
                    <button class="accent-button" type="submit">Enregistrer les changements ↗</button>
                </div>
            </form>
        </section>
    </main>

    <footer class="site-footer">
        <div class="footer-main">
            <div class="footer-about">
                <a class="brand footer-brand" :href="props.links.home">
                    <img :src="logo" alt="">
                    <span class="brand-name">my<span>blog</span><i>.</i></span>
                </a>
                <p>Un journal ouvert aux idées, aux histoires et aux voix qui méritent d’être entendues.</p>
            </div>
            <div class="footer-column">
                <span>Navigation</span>
                <a :href="props.links.home">Explorer les histoires</a>
                <a :href="props.links.mine">Mon espace d’auteur</a>
                <a :href="props.links.settings">Paramètres</a>
            </div>
            <div class="footer-column">
                <span>À vous la plume</span>
                <p>Un regard singulier peut ouvrir tout un monde.</p>
                <a class="footer-write" :href="props.links.create">Écrire un article ↗</a>
            </div>
        </div>
        <div class="footer-bottom">
            <span>© {{ year }} MyBlog · Fait pour les curieux</span>
            <span>Des mots. Des idées. Du lien.</span>
        </div>
    </footer>
</div>`;

function mountBlog() {
    const root = document.querySelector('#blog-app');

    if (!root || root.dataset.mounted === 'true') return;

    root.dataset.mounted = 'true';
    const props = JSON.parse(root.dataset.props || '{}');

    createApp({
        template: blogTemplate,
        data() {
            return {
                page: root.dataset.page,
                props,
                logo: '/images/myblog-mark.svg',
                year: new Date().getFullYear(),
                search: '',
                article: props.article || {},
                comments: props.comments || [],
                imagePreviewUrl: null,
                removeImage: false,
                imageError: '',
                isDraggingImage: false,
                form: {
                    ...(props.article || {}),
                    ...(props.old || {}),
                    ...(props.user || {}),
                },
            };
        },
        computed: {
            initial() {
                return (this.props.user?.name || 'M').charAt(0).toUpperCase();
            },
            filteredArticles() {
                const query = this.search.trim().toLocaleLowerCase();

                if (!query) return this.props.articles || [];

                return (this.props.articles || []).filter((article) =>
                    `${article.title} ${article.excerpt} ${article.author}`.toLocaleLowerCase().includes(query),
                );
            },
            activeImagePreview() {
                if (this.removeImage) return null;

                if (this.imagePreviewUrl) return this.imagePreviewUrl;

                const externalUrl = (this.form.external_image_url || '').trim();
                if (externalUrl) return externalUrl;

                return this.props.article?.image_url || null;
            },
            editorWordCount() {
                const text = (this.form.body || '').trim();

                return text ? text.split(/\s+/).length : 0;
            },
            editorReadTime() {
                return Math.max(1, Math.ceil(this.editorWordCount / 200));
            },
        },
        mounted() {
            this._preventFileDrop = (event) => {
                event.preventDefault();
            };
            window.addEventListener('dragover', this._preventFileDrop);
            window.addEventListener('drop', this._preventFileDrop);
        },
        beforeUnmount() {
            window.removeEventListener('dragover', this._preventFileDrop);
            window.removeEventListener('drop', this._preventFileDrop);
        },
        methods: {
            triggerImagePicker() {
                this.$refs.imageInput?.click();
            },
            onExternalImageInput() {
                if ((this.form.external_image_url || '').trim()) {
                    this.imagePreviewUrl = null;
                    this.resetFileInput();
                    this.removeImage = false;
                }
            },
            async onImageChange(event) {
                const file = event.target.files?.[0];

                if (!file) return;

                await this.processImageFile(file);
            },
            async onImageDrop(event) {
                this.isDraggingImage = false;
                const file = event.dataTransfer?.files?.[0];

                if (!file) return;

                await this.processImageFile(file);
            },
            async processImageFile(file) {
                this.imageError = '';
                let selectedFile = file;
                const maxBytes = 1.9 * 1024 * 1024;

                if (selectedFile.size > maxBytes) {
                    const compressed = await this.compressImage(selectedFile);

                    if (compressed && compressed.size < selectedFile.size) {
                        selectedFile = compressed;
                    }
                }

                if (this.$refs.imageInput && typeof DataTransfer !== 'undefined') {
                    try {
                        const dt = new DataTransfer();
                        dt.items.add(selectedFile);
                        this.$refs.imageInput.files = dt.files;
                    } catch {
                        // Keep browser's original FileList when DataTransfer assignment is unsupported.
                    }
                }

                this.form.external_image_url = '';
                this.removeImage = false;
                this.readPreviewDataUrl(selectedFile);
            },
            readPreviewDataUrl(file) {
                if (typeof FileReader === 'undefined') return;

                const reader = new FileReader();
                reader.onload = () => {
                    if (typeof reader.result === 'string') {
                        this.imagePreviewUrl = reader.result;
                    }
                };
                reader.readAsDataURL(file);
            },
            compressImage(file) {
                return new Promise((resolve) => {
                    if (typeof FileReader === 'undefined') {
                        resolve(null);
                        return;
                    }

                    const reader = new FileReader();
                    reader.onload = () => {
                        const img = new Image();
                        img.onload = () => {
                            const maxDimension = 1600;
                            let { width, height } = img;

                            if (width > maxDimension || height > maxDimension) {
                                const ratio = Math.min(maxDimension / width, maxDimension / height);
                                width = Math.round(width * ratio);
                                height = Math.round(height * ratio);
                            }

                            const canvas = document.createElement('canvas');
                            canvas.width = width;
                            canvas.height = height;
                            const ctx = canvas.getContext('2d');

                            if (!ctx) {
                                resolve(null);
                                return;
                            }

                            ctx.drawImage(img, 0, 0, width, height);
                            canvas.toBlob(
                                (blob) => {
                                    if (!blob) {
                                        resolve(null);
                                        return;
                                    }

                                    const baseName = file.name.replace(/\.[^.]+$/, '') || 'cover';
                                    resolve(new File([blob], `${baseName}.jpg`, { type: 'image/jpeg' }));
                                },
                                'image/jpeg',
                                0.84,
                            );
                        };
                        img.onerror = () => resolve(null);
                        img.src = reader.result;
                    };
                    reader.onerror = () => resolve(null);
                    reader.readAsDataURL(file);
                });
            },
            resetFileInput() {
                if (this.$refs.imageInput) {
                    this.$refs.imageInput.value = '';
                }
            },
            clearImage() {
                this.imagePreviewUrl = null;
                this.form.external_image_url = '';
                this.imageError = '';
                this.resetFileInput();
                this.removeImage = true;
            },
        },
    }).mount(root);
}

mountAuth();
mountBlog();
