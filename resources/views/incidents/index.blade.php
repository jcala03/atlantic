<x-app-layout>
    <x-slot name="header">
        <p style="font-size:12px; font-weight:600; color:var(--text-muted); text-transform:uppercase; letter-spacing:1px; margin-bottom:4px;">Monitoreo</p>
        <h1 style="font-family:'Syne',sans-serif; font-size:22px; font-weight:700; color:var(--text-primary);">Reportes de Incidentes</h1>
    </x-slot>

    <div class="page">

        @if(session('success'))
        <div class="alert-ok au" style="margin-bottom:16px;">{{ session('success') }}</div>
        @endif

        <div class="au" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:12px;">
            <p style="font-size:13px; color:var(--text-muted);">
                {{ $incidents->total() }} incidente(s) registrado(s)
            </p>
            <a href="{{ route('incidents.create') }}" class="btn btn-primary">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Reportar incidente
            </a>
        </div>

        <div class="card au1">
            <table class="mra-table">
                <thead>
                    <tr>
                        <th>Tipo</th>
                        <th>Descripción</th>
                        <th>Reportado por</th>
                        <th>Fecha</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    @forelse($incidents as $incident)
                    @php
                        $tipos = [
                            'homicidio'         => ['label'=>'Homicidio',         'class'=>'b-homicidio'],
                            'rina'              => ['label'=>'Riña',               'class'=>'b-rina'],
                            'robo_vehiculo'     => ['label'=>'Robo de Vehículo',   'class'=>'b-robo_vehiculo'],
                            'hurto_persona'     => ['label'=>'Hurto a Persona',    'class'=>'b-hurto_persona'],
                            'emergencia_medica' => ['label'=>'Emergencia Médica',  'class'=>'b-emergencia_medica'],
                        ];
                        $t = $tipos[$incident->type] ?? ['label'=>$incident->type,'class'=>''];
                    @endphp
                    <tr>
                        <td><span class="badge {{ $t['class'] }}">{{ $t['label'] }}</span></td>
                        <td style="color:var(--text-secondary); max-width:280px;">{{ Str::limit($incident->description, 65) }}</td>
                        <td>
                            <div style="display:flex; align-items:center; gap:8px;">
                                <div class="avatar" style="background:var(--bg-elevated); color:var(--text-secondary); border:1px solid var(--border); font-size:11px;">
                                    {{ strtoupper(substr($incident->user->name, 0, 1)) }}
                                </div>
                                <span style="font-size:13px; color:var(--text-secondary);">{{ $incident->user->name }}</span>
                            </div>
                        </td>
                        <td style="color:var(--text-muted); font-size:12px; white-space:nowrap;">
                            {{ $incident->occurred_at->format('d/m/Y H:i') }}
                        </td>
                        <td>
                            <div style="display:flex; gap:6px; align-items:center;">
                                @php
                                    $waText = urlencode(
                                        "*Incidente reportado — Barranquilla*\n" .
                                        "Tipo: " . $t['label'] . "\n" .
                                        "Descripción: " . $incident->description . "\n" .
                                        "Fecha: " . $incident->occurred_at->format('d/m/Y H:i') . "\n" .
                                        "Ubicación: https://maps.google.com/?q=" . $incident->latitude . "," . $incident->longitude . "\n" .
                                        "Mapa de Riesgo Atlántico"
                                    );
                                @endphp
                                <a href="https://wa.me/?text={{ $waText }}" target="_blank"
                                   class="btn btn-success" style="font-size:12px; padding:5px 10px; gap:4px;">
                                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.53 3.49 2 2 0 0 1 3.5 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.5a16 16 0 0 0 6 6l.81-.81a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.27 16z"/></svg>
                                    Compartir
                                </a>

                                @if(auth()->user()->isAdmin())
                                <form method="POST" action="{{ route('incidents.destroy', $incident->id) }}" style="display:inline;">
                                    @csrf
                                    @method('DELETE')
                                    <button type="submit" class="btn btn-danger"
                                            onclick="return confirm('Eliminar este incidente?')">
                                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                                        Eliminar
                                    </button>
                                </form>
                                @endif
                            </div>
                        </td>
                    </tr>
                    @empty
                    <tr>
                        <td colspan="5" style="padding:48px; text-align:center; color:var(--text-muted); font-size:13px;">
                            No hay incidentes registrados.
                        </td>
                    </tr>
                    @endforelse
                </tbody>
            </table>

            @if($incidents->hasPages())
            <div style="padding:16px 20px; border-top:1px solid var(--border);">
                {{ $incidents->links() }}
            </div>
            @endif
        </div>

    </div>
</x-app-layout>
