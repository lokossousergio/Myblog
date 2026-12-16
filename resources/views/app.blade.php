<!doctype html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#fffaf5">
    <title>MyBlog · Tes idées méritent une place</title>
    <link rel="icon" type="image/svg+xml" href="{{ asset('images/myblog-mark.svg') }}">
    @if (file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot')))
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    @else
        <script src="https://unpkg.com/vue@3.5.47/dist/vue.global.prod.js" defer></script>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css" rel="stylesheet">
        <link rel="stylesheet" href="{{ asset('css/app.css') }}">
        <script src="{{ asset('js/app.js') }}" defer></script>
    @endif
</head>
<body>
    <div
        id="blog-app"
        data-page="{{ $page }}"
        data-props="{{ json_encode(array_merge($props, ['csrf' => csrf_token(), 'errors' => $errors->all(), 'old' => session()->get('_old_input', []), 'status_message' => session('status')]), JSON_HEX_APOS | JSON_HEX_QUOT | JSON_HEX_AMP | JSON_HEX_TAG) }}"
    >
        <noscript>Active JavaScript pour utiliser MyBlog.</noscript>
    </div>
</body>
</html>
