<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\IncidentController;
use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/dashboard', function () {
    return view('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile',    [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile',  [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::get('/map',   [IncidentController::class, 'map'])->middleware('auth')->name('incidents.map');
Route::get('/panel', [IncidentController::class, 'panel'])->middleware('auth')->name('incidents.panel');

Route::resource('incidents', IncidentController::class)->middleware('auth');

// Rutas exclusivas de Admin
Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/',                      [AdminController::class, 'index'])->name('index');
    Route::delete('/users/{id}',         [AdminController::class, 'destroyUser'])->name('users.destroy');
    Route::patch('/users/{id}/toggle',   [AdminController::class, 'toggleRole'])->name('users.toggle');
});

require __DIR__.'/auth.php';