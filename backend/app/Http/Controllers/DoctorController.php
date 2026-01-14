<?php

namespace App\Http\Controllers;

use App\Models\Doctor;
use Illuminate\Http\Request;

class DoctorController extends Controller
{
    public function index()
    {
        return Doctor::with(['specialty', 'city', 'user'])->where('is_verified', true)->get();
    }

    public function show($id)
    {
        return Doctor::with(['specialty', 'city', 'user'])->findOrFail($id);
    }
}
