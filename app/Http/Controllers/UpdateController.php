<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Update;
console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000


class UpdateController extends Controller
{
public function index(){ return Update::latest()->get(); }

public function store(Request $request){
    $request->validate(['title'=>'required','content'=>'required']);
    return Update::create($request->only('title','content'));
}
}