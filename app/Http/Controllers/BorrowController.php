<?php

namespace App\Http\Controllers;

use App\Models\Borrow;
use Illuminate\Http\Request;
console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000


class BorrowController extends Controller
{
    // List borrows of the logged-in user
    public function index()
    {
        return auth()->user()->borrows()->latest()->get();
    }

    // Store a new borrow request
    public function store(Request $request)
    {
        $request->validate([
            'book_title' => 'required',
            'borrow_date' => 'required|date',
            'return_date' => 'required|date|after_or_equal:borrow_date'
        ]);

        return Borrow::create([
            'user_id' => auth()->id(),
            'book_title' => $request->book_title,
            'borrow_date' => $request->borrow_date,
            'return_date' => $request->return_date,
            'status' => 'pending'
        ]);
    }

    // Get all borrow requests (admin or for overview)
    public function all()
    {
        return Borrow::latest()->get();
    }

    // Update borrow status (pending/approved/returned)
    public function updateStatus(Request $request, $id)
    {
        $borrow = Borrow::findOrFail($id);
        $borrow->status = $request->status;
        $borrow->save();

        return $borrow;
    }
}
