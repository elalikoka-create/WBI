<?php
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ForgotPasswordController;
use App\Http\Controllers\Api\MemberController;
use App\Http\Controllers\Api\MembershipController;
use App\Http\Controllers\Api\AttendanceController;
use App\Http\Controllers\Api\ExerciseController;
use App\Http\Controllers\Api\SupplementController;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\Api\AnalyticsController;
use App\Http\Controllers\Api\GymLocationController;
use Illuminate\Support\Facades\Route;

// Auth — public
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login',    [AuthController::class, 'login']);

    Route::post('/forgot-password/send-otp', [ForgotPasswordController::class, 'sendOtp']);
    Route::post('/forgot-password/verify-otp', [ForgotPasswordController::class, 'verifyOtp']);
    Route::post('/forgot-password/reset-password', [ForgotPasswordController::class, 'resetPassword']);
});

// IoT — sécurisé par clé
Route::post('/attendance/check', [AttendanceController::class, 'check'])
     ->middleware('iot.key');

// Membre connecté
Route::middleware('auth:api')->group(function () {
    Route::get('/me',      [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/exercises',         [ExerciseController::class, 'index']);
    Route::get('/supplements',       [SupplementController::class, 'index']);
    Route::get('/membership/status', [MembershipController::class, 'status']);
    Route::get('/gym-location',      [GymLocationController::class, 'show']);
});

// Admin seulement
Route::middleware(['auth:api', 'admin'])->group(function () {
    Route::apiResource('/members',     MemberController::class);
    Route::apiResource('/payments',    PaymentController::class);
    Route::apiResource('/exercises',   ExerciseController::class)->except(['index']);
    Route::apiResource('/supplements', SupplementController::class)->except(['index']);
    Route::post('/memberships',        [MembershipController::class, 'store']);
    Route::post('/memberships/expire', [MembershipController::class, 'expireOld']);
    Route::post('/rfid/assign',        [AttendanceController::class, 'assignCard']);
    Route::get('/attendance/logs',     [AttendanceController::class, 'logs']);
    Route::get('/analytics/dashboard', [AnalyticsController::class, 'dashboard']);
    Route::get('/analytics/revenue',   [AnalyticsController::class, 'revenue']);
    Route::get('/analytics/peak-hours',[AnalyticsController::class, 'peakHours']);
    Route::put('/gym-location',          [GymLocationController::class, 'update']);
});