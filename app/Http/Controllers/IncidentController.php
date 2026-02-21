<?php

namespace App\Http\Controllers;

use App\Models\Incident;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IncidentController extends Controller
{
    public function index()
    {
        $incidents = Incident::with('user')
                        ->orderBy('occurred_at', 'desc')
                        ->paginate(15);

        return Inertia::render('Incidents/Index', [
            'incidents' => $incidents,
        ]);
    }

    public function create()
    {
        return Inertia::render('Incidents/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'type'        => 'required|in:homicidio,rina,robo_vehiculo,hurto_persona,emergencia_medica',
            'description' => 'required|min:10|max:1000',
            'latitude'    => 'required|numeric|between:-90,90',
            'longitude'   => 'required|numeric|between:-180,180',
            'occurred_at' => 'required|date',
        ]);

        Incident::create([...$validated, 'user_id' => auth()->id()]);

        return redirect()->route('incidents.index')
                         ->with('success', 'Incidente reportado exitosamente.');
    }

    public function map()
    {
        return Inertia::render('Incidents/Map', [
            'incidents' => Incident::all(['id','type','latitude','longitude','description','occurred_at']),
        ]);
    }

    public function panel()
    {
        $h = Incident::where('type', 'homicidio')->count();
        $r = Incident::where('type', 'rina')->count();
        $rv = Incident::where('type', 'robo_vehiculo')->count();
        $hp = Incident::where('type', 'hurto_persona')->count();
        $em = Incident::where('type', 'emergencia_medica')->count();
        $ir = ($h * 5) + ($rv * 3) + ($r * 2);

        $nivel = match(true) {
            $ir === 0    => 'Sin datos',
            $ir <= 10    => 'Bajo',
            $ir <= 30    => 'Medio',
            $ir <= 60    => 'Alto',
            default      => 'Crítico',
        };

        $color = match($nivel) {
            'Bajo'     => 'green',
            'Medio'    => 'yellow',
            'Alto'     => 'orange',
            'Crítico'  => 'red',
            default    => 'gray',
        };

        return Inertia::render('Incidents/Panel', [
            'stats' => compact('h','r','rv','hp','em','ir','nivel','color'),
            'total' => Incident::count(),
            'ultimos'   => Incident::with('user')->orderBy('occurred_at','desc')->limit(6)->get(),
            'incidents' => Incident::all(['id','type','latitude','longitude']),
        ]);
    }

    public function destroy($id)
    {
        if (!auth()->user()->isAdmin()) abort(403);
        Incident::findOrFail($id)->delete();
        return redirect()->back()->with('success', 'Incidente eliminado.');
    }

    public function show($id) {}
    public function edit($id) {}
    public function update(Request $request, $id) {}
}