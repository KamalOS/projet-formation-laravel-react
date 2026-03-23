<?php

namespace App\Http\Controllers;

use App\Models\Stagiaire;
use Illuminate\Http\Request;

class StagiaireController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Stagiaire::all();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'cne' => ['required'],
            'nom' => ['required'],
            'prenom' => ['required'],
            'date_naissance' => ['required'],
        ]);

        return Stagiaire::create(request()->all());
    }

    /**
     * Display the specified resource.
     */
    public function show(Stagiaire $stagiaire)
    {
        return $stagiaire;
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Stagiaire $stagiaire)
    {
        $request->validate([
            'cne' => ['required'],
            'nom' => ['required'],
            'prenom' => ['required'],
            'date_naissance' => ['required'],
        ]);

        $stagiaire->update(request()->all());
        return $stagiaire;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Stagiaire $stagiaire)
    {
        $stagiaire->delete();
        return response()->json(['message' => 'Task deleted']);
    }
}
