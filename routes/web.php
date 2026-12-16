<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ArticleController;

Route::get('/', [ArticleController::class, 'index'])->middleware('auth')->name('home');

Route::middleware('guest')->group(function () {
    Route::get('/connexion', [AuthController::class, 'showLogin'])->name('login');
    Route::post('/connexion', [AuthController::class, 'login'])->name('login.store');

    Route::get('/inscription', [AuthController::class, 'showRegister'])->name('register');
    Route::post('/inscription', [AuthController::class, 'register'])->name('register.store');
});

Route::post('/deconnexion', [AuthController::class, 'logout'])
    ->middleware('auth')
    ->name('logout');

Route::middleware('auth')->group(function () {
    Route::get('/mes-articles', [ArticleController::class, 'mine'])->name('mine');
    Route::get('/articles/creer', [ArticleController::class, 'create'])->name('articles.create');
    Route::post('/articles', [ArticleController::class, 'store'])->name('articles.store');
    Route::get('/articles/{article}/modifier', [ArticleController::class, 'edit'])->name('articles.edit');
    Route::put('/articles/{article}', [ArticleController::class, 'update'])->name('articles.update');
    Route::delete('/articles/{article}', [ArticleController::class, 'destroy'])->name('articles.destroy');
    Route::get('/articles/{article}', [ArticleController::class, 'show'])->name('articles.show');
    Route::post('/articles/{article}/commentaires', [ArticleController::class, 'comment'])->name('comments.store');
    Route::delete('/commentaires/{comment}', [ArticleController::class, 'destroyComment'])->name('comments.destroy');
    Route::post('/articles/{article}/like', [ArticleController::class, 'toggleLike'])->name('articles.like');
    Route::get('/parametres', [ArticleController::class, 'settings'])->name('settings');
    Route::put('/parametres', [ArticleController::class, 'updateSettings'])->name('settings.update');
});
