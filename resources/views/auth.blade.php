<!doctype html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#fbfaf7">
    <title>{{ $mode === 'register' ? 'Créer un compte' : 'Connexion' }} · MyBlog</title>
    <link rel="icon" type="image/svg+xml" href="{{ asset('images/myblog-mark.svg') }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    @if (file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot')))
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    @else
        <script src="https://unpkg.com/vue@3.5.47/dist/vue.global.prod.js" defer></script>
        <link rel="stylesheet" href="{{ asset('css/app.css') }}">
        <script src="{{ asset('js/app.js') }}" defer></script>
    @endif
</head>
<body>
    <div
        id="auth-app"
        data-mode="{{ $mode }}"
        data-csrf="{{ csrf_token() }}"
        data-login-action="{{ route('login.store') }}"
        data-register-action="{{ route('register.store') }}"
        data-login-url="{{ route('login') }}"
        data-register-url="{{ route('register') }}"
        data-logo="{{ asset('images/myblog-mark.svg') }}"
        data-errors="{{ json_encode($errors->all()) }}"
        data-name="{{ old('name') }}"
        data-email="{{ old('email') }}"
    >
        <noscript>Active JavaScript pour afficher les pages MyBlog.</noscript>
    </div>
</body>
</html>
