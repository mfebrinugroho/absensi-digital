<?php

use App\Http\Controllers\AttendanceController;
use App\Http\Controllers\MajorController;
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

Route::get('/csrf-token', function () {
    return response()->json([
        'csrf_token' => csrf_token(),
    ]);
});

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::resource('majors', MajorController::class);
    Route::resource('school-classes', SchoolClassController::class);
    Route::resource('students', StudentController::class);
    Route::patch('/students/{student}/photo', [StudentController::class, 'uploadPhoto',])->name('students.upload-photo');
    Route::get('/students/{student}/qr-code-card', [StudentController::class, 'qrCodeCard',])->name('students.qr-code-card');

    Route::get('/students/{student}/face-registration', [StudentController::class, 'faceRegistration'])->name('students.face-registration');
    Route::post('/students/{student}/face-registration', [StudentController::class, 'storeFaceRegistration'])->name('students.face-registration');

    Route::get('/attendances', [AttendanceController::class, 'index'])->name('attendances.index');
});

Route::post('/students/test-recognition', [StudentController::class, 'testRecognition'])->name('students.test-recognition');

Route::post('/attendance/face', [StudentController::class, 'attendance'])->name('attendance.face');

Route::get('/attendances/scanner', function () {
    return Inertia::render('attendances/scanner');
})->name('attendances.scanner');

Route::post('/attendances/scan', [AttendanceController::class, 'scan',])->name('attendances.scan');

Route::get('/attendance/face', function () {
    return Inertia::render('attendances/face-attendance');
})->name('attendance.page');

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
