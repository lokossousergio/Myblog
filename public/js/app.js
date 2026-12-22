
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

    window.Vue.createApp({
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
                <a class="header-write" :href="props.links.create"><span>＋</span> Écrire</a>
                <a class="profile-link" :href="props.links.settings" :aria-label="'Profil de ' + props.user.name" title="Mon profil"><span class="user-chip">{{ initial }}</span><span class="profile-name">{{ props.user.name }}</span><span class="profile-chevron">⌄</span></a>
                <form method="POST" :action="props.links.logout">
                    <input type="hidden" name="_token" :value="props.csrf">
                    <button class="logout-button" type="submit">Quitter</button>
                </form>
            </div>
        </div>
    </header>

    <main class="blog-main container-fluid">
        <div v-if="props.status_message" class="notice-success page-enter" role="status">{{ props.status_message }}</div>
        <div v-if="props.errors.length" class="notice-error page-enter" role="alert">
            <div v-for="(error, index) in props.errors" :key="index">{{ error }}</div>
        </div>

        <template v-if="page === 'home'">
            <section class="home-masthead page-enter">
                <div class="masthead-copy"><span class="eyebrow"><i></i> Le journal des idées vivantes</span><h1>Un peu de <em>curiosité</em><br>change tout.</h1><p>Des histoires personnelles, des idées neuves et des voix à découvrir. Prenez le temps de lire.</p></div>
                <div class="masthead-note"><span class="note-index">N° 01 <i>·</i> MYBLOG</span><span class="note-ornament">“</span><p>Les meilleures idées grandissent quand on les partage.</p><span class="note-rule"></span><small>LA RÉDACTION</small></div>
                <span class="masthead-stamp" aria-hidden="true">LIRE<br>·<br>ÉCRIRE</span>
            </section>

            <section class="discover-section">
                <div class="section-heading"><div><span class="section-kicker">À LA UNE</span><h2>À lire en ce moment</h2></div><div class="heading-tools"><span class="article-total">{{ filteredArticles.length }} histoire{{ filteredArticles.length === 1 ? '' : 's' }}</span><label class="search-box"><svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="5.5"></circle><path d="m13 13 4 4"></path></svg><input v-model="search" type="search" placeholder="Chercher une histoire" aria-label="Rechercher un article"></label></div></div>

                <article v-if="filteredArticles.length && !search" class="lead-story page-enter">
                    <a class="lead-art" :href="featuredArticle.url" aria-label="Lire l’article"><span class="lead-art-mark">M.</span><span class="lead-art-caption">UNE HISTOIRE<br>À DÉCOUVRIR</span><span class="lead-art-ring"></span><span class="lead-art-line"></span></a>
                    <div class="lead-copy"><div class="story-meta"><span class="article-category">À LA UNE</span><i></i><span>{{ featuredArticle.read_time }} min de lecture</span><i></i><span>{{ featuredArticle.date }}</span></div><h3><a :href="featuredArticle.url">{{ featuredArticle.title }}</a></h3><p>{{ featuredArticle.excerpt }}</p><div class="lead-byline"><span class="avatar-small">{{ featuredArticle.author.charAt(0).toUpperCase() }}</span><span>Écrit par <strong>{{ featuredArticle.author }}</strong></span><a class="round-arrow" :href="featuredArticle.url" aria-label="Lire l’article">↗</a></div><div class="story-engagement"><form method="POST" :action="featuredArticle.like_url"><input type="hidden" name="_token" :value="props.csrf"><button class="story-like-button" :class="{ liked: featuredArticle.liked }" type="submit"><span>{{ featuredArticle.liked ? '♥' : '♡' }}</span><span>{{ featuredArticle.liked ? 'Aimé' : 'J’aime' }}</span><b>{{ featuredArticle.likes }}</b></button></form><a class="story-comment-link" :href="featuredArticle.url + '#comments'"><svg aria-hidden="true" viewBox="0 0 20 20"><path d="M3 4.5h14v10H9l-4.5 3v-3H3z"></path></svg><span>Commenter</span><b>{{ featuredArticle.comments }}</b></a></div></div>
                </article>

                <div v-if="visibleArticles.length" class="story-list row g-4" aria-label="Liste des articles">
                    <article v-for="(article, index) in visibleArticles" :key="article.id" class="story-row col-12 col-lg-6" :style="{ '--story-index': index }">
                        <span class="story-number">{{ String(index + (search ? 1 : 2)).padStart(2, '0') }}</span><div class="story-row-copy"><div class="story-meta"><span class="article-category">{{ article.status === 'draft' ? 'BROUILLON' : 'IDÉES & RÉCITS' }}</span><i></i><span>{{ article.date }}</span></div><h3><a :href="article.url">{{ article.title }}</a></h3><p>{{ article.excerpt }}</p><div class="story-row-foot"><span>Par <strong>{{ article.author }}</strong></span><span>{{ article.read_time }} min de lecture</span></div><div class="story-engagement"><form method="POST" :action="article.like_url"><input type="hidden" name="_token" :value="props.csrf"><button class="story-like-button" :class="{ liked: article.liked }" type="submit"><span>{{ article.liked ? '♥' : '♡' }}</span><span>{{ article.liked ? 'Aimé' : 'J’aime' }}</span><b>{{ article.likes }}</b></button></form><a class="story-comment-link" :href="article.url + '#comments'"><svg aria-hidden="true" viewBox="0 0 20 20"><path d="M3 4.5h14v10H9l-4.5 3v-3H3z"></path></svg><span>Commenter</span><b>{{ article.comments }}</b></a></div></div><a class="story-row-arrow" :href="article.url" aria-label="Lire l’article">↗</a>
                    </article>
                </div>
                <section v-else-if="!filteredArticles.length" class="empty-state"><span class="empty-icon">✳</span><h2>Aucune histoire pour le moment</h2><p>Revenez bientôt pour découvrir les prochains articles.</p></section>
            </section>
            <nav v-if="props.pagination.last > 1" class="pagination" aria-label="Pagination"><a v-if="props.pagination.previous_url" :href="props.pagination.previous_url">← Page précédente</a><span>PAGE {{ props.pagination.current }} / {{ props.pagination.last }}</span><a v-if="props.pagination.next_url" :href="props.pagination.next_url">Page suivante →</a></nav>
            <section class="writing-invitation"><span class="invitation-spark">✳</span><div><span class="section-kicker">VOTRE PLACE EST ICI</span><h2>Quelque chose à raconter&nbsp;?</h2><p>Une expérience, une idée, une petite révélation. Commencez par quelques lignes.</p></div><a class="btn btn-primary primary-button" :href="props.links.create">Écrire une histoire <span>↗</span></a></section>
        </template>

        <template v-else-if="page === 'mine'">
            <section class="workspace-hero page-enter"><div><span class="eyebrow"><i></i> Votre espace d’auteur</span><h1>Les mots que<br>vous <em>laissez.</em></h1><p>Vos brouillons, vos publications, votre prochain grand début.</p></div><div class="workspace-stat"><span>{{ props.articles.length }}</span><small>HISTOIRE{{ props.articles.length === 1 ? '' : 'S' }}<br>DANS VOTRE CARNET</small></div><a class="btn btn-primary primary-button" :href="props.links.create"><span>＋</span> Commencer à écrire</a></section>
            <section class="workspace-toolbar"><div><span class="section-kicker">LE CARNET</span><h2>Vos histoires</h2></div><label class="search-box"><svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="5.5"></circle><path d="m13 13 4 4"></path></svg><input v-model="search" type="search" placeholder="Rechercher dans mes articles" aria-label="Rechercher un article"></label></section>
            <div v-if="filteredArticles.length" class="workspace-list"><article v-for="(article, index) in filteredArticles" :key="article.id" class="workspace-row" :style="{ '--story-index': index }"><div class="workspace-row-top"><span class="article-category">{{ article.status === 'draft' ? 'EN COURS' : 'PUBLIÉ' }}</span><span class="workspace-date">{{ article.date }}</span></div><h3><a :href="article.url">{{ article.title }}</a></h3><p>{{ article.excerpt }}</p><div class="workspace-row-bottom"><span class="workspace-metrics">{{ article.read_time }} min <i>·</i> {{ article.likes }} j’aime <i>·</i> {{ article.comments }} commentaires</span><div class="workspace-actions"><a :href="article.edit_url">Modifier <span>↗</span></a><form method="POST" :action="article.delete_url" onsubmit="return confirm('Supprimer cet article ?')"><input type="hidden" name="_token" :value="props.csrf"><input type="hidden" name="_method" value="DELETE"><button type="submit">Supprimer</button></form></div></div></article></div>
            <section v-else class="empty-state"><span class="empty-icon">✳</span><h2>{{ search ? 'Aucun article trouvé' : 'La première page est à vous.' }}</h2><p>{{ search ? 'Essayez avec un autre mot.' : 'Toute grande histoire commence quelque part. La vôtre peut commencer ici.' }}</p><a v-if="!search" class="btn btn-primary primary-button" :href="props.links.create">Écrire votre premier article <span>↗</span></a></section>
        </template>

        <section v-else-if="page === 'article'" class="article-layout">
            <div class="article-content-column">
                <a class="back-link" :href="props.back_url"><span>←</span> Retour au journal</a>
                <article class="reading-article page-enter">
                    <div class="reading-heading"><div class="story-meta"><span class="article-category">{{ article.status === 'draft' ? 'BROUILLON' : 'RÉCIT' }}</span><i></i><span>{{ article.read_time }} min de lecture</span><i></i><span>{{ article.published_label || article.date }}</span></div><h1>{{ article.title }}</h1><p class="article-deck">{{ article.excerpt }}</p><div class="reading-author"><span class="avatar-large">{{ article.author.charAt(0).toUpperCase() }}</span><span><strong>{{ article.author }}</strong><small>Contributeur MyBlog</small></span><span class="author-spacer"></span><span class="reading-edition">LE JOURNAL<br>DES IDÉES</span></div></div>
                    <div class="article-body">{{ article.body }}</div>
                    <div class="article-ending"><span>Vous êtes arrivé·e au bout</span><i></i><span>✳</span></div>
                    <div class="article-reactions">
                        <form method="POST" :action="props.like_action">
                            <input type="hidden" name="_token" :value="props.csrf">
                            <button class="like-button" :class="{ liked: article.liked }" type="submit"><span>{{ article.liked ? '♥' : '♡' }}</span> {{ article.liked ? 'Vous aimez' : 'J’aime' }} <i>·</i> {{ article.likes }}</button>
                        </form>
                        <a href="#comments" class="text-link">{{ article.comments }} commentaire{{ article.comments === 1 ? '' : 's' }} <span>↓</span></a>
                        <a v-if="article.owner_id === props.user.id" class="subtle-action" :href="article.edit_url">Modifier le texte ↗</a>
                    </div>
                </article>

                <section id="comments" class="comments-section page-enter">
                    <div class="section-title-row"><div><span class="section-kicker">APRÈS LA LECTURE</span><h2>La conversation <span>({{ comments.length }})</span></h2></div></div>
                    <form class="comment-form" method="POST" :action="props.comment_action">
                        <input type="hidden" name="_token" :value="props.csrf">
                        <label for="comment-body">Qu’en pensez-vous, {{ props.user.name }} ?</label>
                        <textarea id="comment-body" name="body" rows="3" minlength="2" maxlength="2000" placeholder="Écrivez votre réaction…" required>{{ props.old.body || '' }}</textarea>
                        <div class="comment-form-footer"><small>Les belles conversations commencent avec bienveillance.</small><button class="btn btn-primary primary-button" type="submit">Publier <span>↗</span></button></div>
                    </form>
                    <div v-if="comments.length" class="comment-list">
                        <article v-for="(comment, index) in comments" :key="comment.id" class="comment-item" :style="{ '--story-index': index }">
                            <span class="avatar-small">{{ comment.author.charAt(0).toUpperCase() }}</span>
                            <div class="comment-copy"><div class="comment-meta"><strong>{{ comment.author }}</strong><small>{{ comment.date }}</small></div><p>{{ comment.body }}</p></div>
                            <form v-if="comment.can_delete" method="POST" :action="comment.delete_url">
                                <input type="hidden" name="_token" :value="props.csrf"><input type="hidden" name="_method" value="DELETE">
                                <button class="subtle-action danger-action" type="submit">Supprimer</button>
                            </form>
                        </article>
                    </div>
                    <p v-else class="no-comments">Pas encore de réaction. À vous d’ouvrir la conversation.</p>
                </section>
            </div>
            <aside class="article-side-note"><span class="section-kicker">PRENEZ LE TEMPS</span><span class="side-quote">“</span><strong>Une idée vous a inspiré&nbsp;?</strong><p>Gardez-la avec vous. Puis venez la partager dans les commentaires.</p><a href="#comments">Rejoindre la conversation <span>↓</span></a></aside>
        </section>

        <section v-else-if="page === 'editor'" class="editor-page">
            <a class="back-link" :href="props.back_url"><span>←</span> Retour à mon espace</a>
            <div class="editor-heading page-enter"><span class="eyebrow"><i></i> L’atelier MyBlog</span><h1>{{ props.article.id ? 'Reprendre le fil.' : 'Une idée prend forme.' }}</h1><p>Les bons textes commencent souvent par une première phrase. La vôtre vous attend.</p></div>
            <form class="editor-form page-enter" method="POST" :action="props.form_action">
                <input type="hidden" name="_token" :value="props.csrf">
                <input v-if="props.form_method === 'PUT'" type="hidden" name="_method" value="PUT">
                <div class="field title-field"><label for="article-title">LE TITRE</label><input id="article-title" name="title" type="text" maxlength="255" placeholder="Donnez un titre à votre idée…" v-model="form.title" required></div>
                <div class="field"><label for="article-excerpt">LE CHAPÔ <span class="label-optional">— une phrase pour donner envie</span></label><textarea id="article-excerpt" name="excerpt" rows="2" maxlength="500" placeholder="L’essentiel de votre histoire, en quelques mots…" v-model="form.excerpt"></textarea></div>
                <div class="field"><label for="article-body">VOTRE TEXTE</label><textarea id="article-body" name="body" rows="14" placeholder="Tout commence par une première phrase…" v-model="form.body" required></textarea><small class="field-note">Minimum 20 caractères. Les retours à la ligne seront conservés.</small></div>
                <div class="editor-footer"><label class="status-select"><span>VISIBILITÉ</span><select name="status" v-model="form.status"><option value="draft">Garder en brouillon</option><option value="published">Publier maintenant</option></select></label><button class="btn btn-primary primary-button" type="submit">{{ form.status === 'published' ? 'Publier l’histoire' : 'Enregistrer le brouillon' }} <span>↗</span></button></div>
            </form>
        </section>

        <section v-else-if="page === 'settings'" class="settings-page">
            <a class="back-link" :href="props.links.home"><span>←</span> Retour au journal</a>
            <div class="editor-heading page-enter"><span class="eyebrow"><i></i> Votre profil</span><h1>Votre signature.</h1><p>Les informations qui vous accompagnent dans toutes vos histoires.</p></div>
            <form class="editor-form settings-form page-enter" method="POST" :action="props.form_action">
                <input type="hidden" name="_token" :value="props.csrf"><input type="hidden" name="_method" value="PUT">
                <div class="settings-section-title"><span class="avatar-large">{{ form.name.charAt(0).toUpperCase() }}</span><div><strong>{{ form.name }}</strong><small>MEMBRE DEPUIS AUJOURD’HUI · MYBLOG</small></div></div>
                <div class="settings-fields"><div class="field"><label for="profile-name">VOTRE NOM</label><input id="profile-name" name="name" type="text" maxlength="80" v-model="form.name" required></div>
                <div class="field"><label for="profile-email">ADRESSE E-MAIL</label><input id="profile-email" name="email" type="email" v-model="form.email" required></div></div>
                <div class="settings-section-title password-section"><div><span class="section-kicker">SÉCURITÉ</span><strong>Changer de mot de passe</strong><small>Laissez ces champs vides pour conserver votre mot de passe actuel.</small></div></div>
                <div class="settings-fields"><div class="field"><label for="current-password">MOT DE PASSE ACTUEL</label><input id="current-password" name="current_password" type="password" autocomplete="current-password"></div><div></div>
                <div class="field"><label for="new-password">NOUVEAU MOT DE PASSE</label><input id="new-password" name="password" type="password" autocomplete="new-password" minlength="8"></div>
                <div class="field"><label for="confirm-password">CONFIRMER LE NOUVEAU MOT DE PASSE</label><input id="confirm-password" name="password_confirmation" type="password" autocomplete="new-password"></div></div>
                <div class="editor-footer"><span class="settings-footnote">Vos données restent les vôtres.</span><button class="btn btn-primary primary-button" type="submit">Enregistrer les changements <span>↗</span></button></div>
            </form>
        </section>
    </main>
    <footer class="site-footer"><div class="footer-main"><div class="footer-about"><a class="brand footer-brand" :href="props.links.home"><img :src="logo" alt=""><span class="brand-name">my<span>blog</span><i>.</i></span></a><p>Un journal ouvert aux idées, aux histoires et aux voix qui méritent d’être entendues.</p></div><div class="footer-column"><span>LE JOURNAL</span><a :href="props.links.home">Explorer les histoires</a><a :href="props.links.mine">Mon espace d’auteur</a></div><div class="footer-column"><span>À VOUS LA PLUME</span><p>Un regard singulier peut ouvrir tout un monde.</p><a class="footer-write" :href="props.links.create">Écrire un article <b>↗</b></a></div></div><div class="footer-bottom"><span>© {{ year }} MYBLOG · FAIT POUR LES CURI·EUX</span><span>DES MOTS. DES IDÉES. DU LIEN.</span></div></footer>
</div>`;

function mountBlog() {
    const root = document.querySelector('#blog-app');

    if (!root || root.dataset.mounted === 'true') return;

    root.dataset.mounted = 'true';
    const props = JSON.parse(root.dataset.props || '{}');

    window.Vue.createApp({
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
            featuredArticle() {
                return this.filteredArticles[0] || {};
            },
            visibleArticles() {
                return this.search ? this.filteredArticles : this.filteredArticles.slice(1);
            },
        },
    }).mount(root);
}

mountAuth();
mountBlog();
