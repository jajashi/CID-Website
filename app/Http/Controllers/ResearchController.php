<?php

namespace App\Http\Controllers;

use App\Models\Research;
use Illuminate\Http\Request;
console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000


class ResearchController extends Controller
{
    public function index()
    {
        return Research::latest()->get();
    }
    public function store(Request $request)
    {
        $request->validate([
            "title" => 'required',
            'author' => 'required',
            'year' => 'required',
            'file' => 'required|mimes:pdf|max:10240'
        ]);
        $path = $request->file('file')->store('research','public');

        return Research::create([
            'title' => $request->title,
            'author' => $request->author,
            'year' => $request->year,
            'file_path' => $path
        ]);
    }
}

