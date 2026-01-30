<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\HttpRequest;
use Illuminate\Support\Facades\Hash;
console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000


class AuthController extends Controller
{
    public function register(Request $request)
    {
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        return response()->json($user);
    }

    public function login(Request $request)
    {
        if (!auth()->attempt($request->only('email','password'))) {
            return response()->json(['error'=>'Invalid credentials'], 401);
        }

        return response()->json(auth()->user());
    }

    public function logout(Request $request)
    {
        auth()->logout();
        return response()->json(['message'=>'Logged out']);
    }
}
