<?php

use App\Http\Controllers\AttendanceController;
use App\Http\Controllers\SchoolClassController;
use App\Http\Controllers\StudentController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('landing');
})->name('home');

Route::get('/scan', function () {
    return Inertia::render('scan');
})->name('scan');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::resource('school-classes', SchoolClassController::class);
    Route::resource('students', StudentController::class);
});

Route::get('/attendances/scanner', function () {
    return Inertia::render('attendances/scanner');
})->name('attendances.scanner');

Route::post('/attendances/scan', [
    AttendanceController::class,
    'scan',
])->name('attendances.scan');

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
