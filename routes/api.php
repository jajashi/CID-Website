<?php
console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000

use Illuminate\Support\Facades\Route;

Route::post('/borrow', [BorrowController::class, 'store']);
Route::post('/register', [AuthController::class,'register']);
Route::post('/login', [AuthController::class,'login']);
Route::post('/logout', [AuthController::class,'logout'])
    ->middleware('auth:sanctum');

Route::middleware('auth:sanctum')->group(function () {
Route::get('/research', [ResearchController::class,'index']);
Route::post('/research', [ResearchController::class,'store']);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/borrows', [BorrowController::class,'index']);
    Route::post('/borrows', [BorrowController::class,'store']);
});

Route::middleware(['auth:sanctum','admin'])->group(function () {
    // Borrow approvals
    Route::get('/admin/borrows', [BorrowController::class,'all']); 
    Route::post('/admin/borrows/{id}/status', [BorrowController::class,'updateStatus']);

    // Research upload
    Route::post('/admin/research', [ResearchController::class,'store']);

    // Updates / Announcements
    Route::get('/updates', [UpdateController::class,'index']);
    Route::post('/updates', [UpdateController::class,'store']);

    // Feedback view
    Route::get('/feedback', [FeedbackController::class,'index']);
});





