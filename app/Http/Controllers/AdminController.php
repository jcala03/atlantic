<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Incident;
use Inertia\Inertia;

class AdminController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Index', [
            'users'          => User::withCount('incidents')->orderBy('created_at','desc')->get(),
            'totalUsers'     => User::count(),
            'totalIncidents' => Incident::count(),
            'admins'         => User::where('role','admin')->count(),
        ]);
    }

    public function destroyUser($id)
    {
        if (auth()->id() == $id)
            return redirect()->back()->with('error', 'No puedes eliminarte a ti mismo.');
        User::findOrFail($id)->delete();
        return redirect()->back()->with('success', 'Usuario eliminado.');
    }

    public function toggleRole($id)
    {
        $user = User::findOrFail($id);
        $user->role = $user->role === 'admin' ? 'user' : 'admin';
        $user->save();
        return redirect()->back()->with('success', 'Rol actualizado.');
    }
}