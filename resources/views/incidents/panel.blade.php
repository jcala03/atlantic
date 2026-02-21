<x-app-layout>
    <x-slot name="header">
        <p style="font-size:12px; font-weight:600; color:var(--text-muted); text-transform:uppercase; letter-spacing:1px; margin-bottom:4px;">Análisis</p>
        <h1 style="font-family:'Syne',sans-serif; font-size:22px; font-weight:700; color:var(--text-primary);">Panel de Riesgo</h1>
    </x-slot>

    <div class="page">

        <!-- Top row: IR + breakdown + level -->
        <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:14px; margin-bottom:14px;">

            <!-- IR Score -->
            <div class="stat-card au" style="border-top: 3px solid {{ $color_riesgo === 'red' ? '#c0392b' : ($color_riesgo === 'orange' ? '#d97706' : ($color_riesgo === 'yellow' ? '#ca8a04' : ($color_riesgo === 'green' ? '#059669' : '#2a3d54'))) }};">
                <p style="font-size:11px; font-weight:600; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.8px; margin-bottom:12px;">Índice de Riesgo</p>
                <p style="font-family:'Syne',sans-serif; font-size:52px; font-weight:800; line-height:1; margin-bottom:10px;" class="rc-{{ $color_riesgo }}">
                    {{ $indice_riesgo }}
                </p>
                <span class="badge rb-{{ $color_riesgo }}" style="font-size:11px; padding:4px 12px; letter-spacing:0.3px;">
                    Riesgo {{ $nivel_riesgo }}
                </span>
            </div>

            <!-- Formula breakdown -->
            <div class="stat-card au1">
                <p style="font-size:11px; font-weight:600; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.8px; margin-bottom:14px;">Cálculo del índice</p>
                <div style="display:flex; flex-direction:column; gap:10px;">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <span style="font-size:12px; color:var(--text-secondary);">Homicidios × 5</span>
                        <span style="font-size:13px; font-weight:700; color:#f87171;">{{ $homicidios }} × 5 = {{ $homicidios * 5 }}</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <span style="font-size:12px; color:var(--text-secondary);">Robos vehículo × 3</span>
                        <span style="font-size:13px; font-weight:700; color:#fbbf24;">{{ $robos_vehiculo }} × 3 = {{ $robos_vehiculo * 3 }}</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <span style="font-size:12px; color:var(--text-secondary);">Riñas × 2</span>
                        <span style="font-size:13px; font-weight:700; color:#fb923c;">{{ $rinas }} × 2 = {{ $rinas * 2 }}</span>
                    </div>
                    <div class="divider"></div>
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <span style="font-size:13px; font-weight:600; color:var(--text-primary);">Total IR</span>
                        <span style="font-family:'Syne',sans-serif; font-size:18px; font-weight:800;" class="rc-{{ $color_riesgo }}">{{ $indice_riesgo }}</span>
                    </div>
                </div>
            </div>

            <!-- Threshold guide -->
            <div class="stat-card au2">
                <p style="font-size:11px; font-weight:600; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.8px; margin-bottom:14px;">Escala de niveles</p>
                <div style="display:flex; flex-direction:column; gap:8px;">
                    @foreach([['0–10','Bajo','green'],['11–30','Medio','yellow'],['31–60','Alto','orange'],['+60','Crítico','red']] as $lvl)
                    <div style="display:flex; align-items:center; gap:10px;">
                        <span style="font-size:11px; color:var(--text-muted); width:36px; flex-shrink:0;">{{ $lvl[0] }}</span>
                        <div style="flex:1; height:4px; border-radius:2px;" class="rb-{{ $lvl[2] }}" style="border:none;"></div>
                        <span style="font-size:11px; font-weight:600; width:46px;" class="rc-{{ $lvl[2] }}">{{ $lvl[1] }}</span>
                        @if($nivel_riesgo === $lvl[1])
                        <div style="width:6px; height:6px; border-radius:50%; background:currentColor;" class="rc-{{ $lvl[2] }}"></div>
                        @endif
                    </div>
                    @endforeach
                </div>
            </div>

        </div>

        <!-- Count cards per type -->
        <div style="display:grid; grid-template-columns:repeat(5, 1fr); gap:14px; margin-bottom:14px;">
            @foreach([
                ['homicidio','Homicidio',$homicidios,'#f87171','#1f0b0a','#3d1510'],
                ['rina','Riña',$rinas,'#fb923c','#1c1005','#3d2010'],
                ['robo_vehiculo','Robo Vehículo',$robos_vehiculo,'#fbbf24','#1c1800','#3d3000'],
                ['hurto_persona','Hurto Persona',$hurtos_persona,'#c084fc','#150d20','#2d1a40'],
                ['emergencia_medica','Emergencia Médica',$emergencias,'#60a5fa','#090f1f','#0f2040'],
            ] as $i => $row)
            <div class="au{{ $i }}" style="background:{{ $row[4] }}; border:1px solid {{ $row[5] }}; border-radius:var(--radius-lg); padding:18px 20px; transition:transform 0.2s;"
                 onmouseover="this.style.transform='translateY(-1px)'"
                 onmouseout="this.style.transform='translateY(0)'">
                <p style="font-family:'Syne',sans-serif; font-size:32px; font-weight:800; color:{{ $row[3] }}; line-height:1; margin-bottom:8px;">{{ $row[2] }}</p>
                <p style="font-size:11px; font-weight:600; color:{{ $row[3] }}; opacity:0.7; text-transform:uppercase; letter-spacing:0.3px;">{{ $row[1] }}</p>
            </div>
            @endforeach
        </div>

        <!-- Map + Last incidents -->
        <div style="display:grid; grid-template-columns:1fr 380px; gap:14px;">

            <!-- Map -->
            <div class="card au3" style="overflow:hidden;">
                <div style="padding:16px 20px; border-bottom:1px solid var(--border);">
                    <p style="font-size:13px; font-weight:600; color:var(--text-primary);">Distribución geográfica</p>
                </div>
                <div id="panel-map" style="height:380px;"></div>
            </div>

            <!-- Last incidents -->
            <div class="card au4" style="display:flex; flex-direction:column;">
                <div style="padding:16px 20px; border-bottom:1px solid var(--border);">
                    <p style="font-size:13px; font-weight:600; color:var(--text-primary);">Últimos 5 reportes</p>
                </div>
                <div style="flex:1; overflow-y:auto;">
                    @forelse($ultimos_incidentes as $inc)
                    @php
                        $colMap = ['homicidio'=>'#f87171','rina'=>'#fb923c','robo_vehiculo'=>'#fbbf24','hurto_persona'=>'#c084fc','emergencia_medica'=>'#60a5fa'];
                        $labMap = ['homicidio'=>'Homicidio','rina'=>'Riña','robo_vehiculo'=>'Robo Vehículo','hurto_persona'=>'Hurto Persona','emergencia_medica'=>'Emergencia Médica'];
                        $col = $colMap[$inc->type] ?? '#7a8fa8';
                        $lab = $labMap[$inc->type] ?? $inc->type;
                    @endphp
                    <div style="padding:14px 20px; border-bottom:1px solid var(--border-soft); display:flex; gap:12px; transition:background 0.12s;"
                         onmouseover="this.style.background='var(--bg-elevated)'"
                         onmouseout="this.style.background='transparent'">
                        <div style="width:3px; border-radius:2px; background:{{ $col }}; flex-shrink:0; margin:2px 0;"></div>
                        <div style="min-width:0;">
                            <p style="font-size:12px; font-weight:600; color:{{ $col }}; margin-bottom:3px;">{{ $lab }}</p>
                            <p style="font-size:12px; color:var(--text-secondary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-bottom:4px;">
                                {{ Str::limit($inc->description, 55) }}
                            </p>
                            <p style="font-size:11px; color:var(--text-muted);">
                                {{ $inc->occurred_at->format('d/m/Y H:i') }} · {{ $inc->user->name }}
                            </p>
                        </div>
                    </div>
                    @empty
                    <div style="padding:40px; text-align:center; color:var(--text-muted); font-size:13px;">Sin reportes.</div>
                    @endforelse
                </div>
                <div style="padding:14px 20px; border-top:1px solid var(--border);">
                    <a href="{{ route('incidents.index') }}" style="font-size:12px; font-weight:600; color:var(--text-secondary); text-decoration:none; transition:color 0.15s;"
                       onmouseover="this.style.color='var(--text-primary)'"
                       onmouseout="this.style.color='var(--text-secondary)'">
                        Ver todos los reportes
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" style="display:inline; vertical-align:middle; margin-left:2px;"><polyline points="9 18 15 12 9 6"/></svg>
                    </a>
                </div>
            </div>

        </div>

    </div>

    @push('scripts')
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
    <style>
        .leaflet-container { background: #0a0e15 !important; }
        .leaflet-tile { filter: brightness(0.7) saturate(0.5); }
        .leaflet-popup-content-wrapper { background:#0e1420 !important; border:1px solid #1e2d40 !important; border-radius:10px !important; color:#e8edf5 !important; }
        .leaflet-popup-tip { background:#0e1420 !important; }
    </style>
    <script>
        var incidents = @json($incidents);
        var panelMap = L.map('panel-map', { zoomControl: false }).setView([10.9639, -74.7964], 12);
        L.control.zoom({ position: 'bottomright' }).addTo(panelMap);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom:19 }).addTo(panelMap);

        var colores = {
            'homicidio':'#f87171','rina':'#fb923c','robo_vehiculo':'#fbbf24',
            'hurto_persona':'#c084fc','emergencia_medica':'#60a5fa'
        };
        var ms = [];
        incidents.forEach(function(inc) {
            var m = L.circleMarker([inc.latitude, inc.longitude], {
                radius:8, fillColor: colores[inc.type]||'#7a8fa8',
                color:'rgba(0,0,0,0.3)', weight:1.5, fillOpacity:0.9
            }).addTo(panelMap);
            ms.push(m);
        });
        if (ms.length > 0) panelMap.fitBounds(L.featureGroup(ms).getBounds().pad(0.2));
    </script>
    @endpush

</x-app-layout>
