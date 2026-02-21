<x-app-layout>
    <x-slot name="header">
        <p style="font-size:12px; font-weight:600; color:var(--text-muted); text-transform:uppercase; letter-spacing:1px; margin-bottom:4px;">Visualización</p>
        <h1 style="font-family:'Syne',sans-serif; font-size:22px; font-weight:700; color:var(--text-primary);">Mapa de Incidentes</h1>
    </x-slot>

    <div class="page">

        <!-- Legend + action bar -->
        <div class="au" style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px; margin-bottom:16px;">
            <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
                <span style="font-size:11px; font-weight:600; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.5px;">Leyenda</span>
                <span class="badge b-homicidio">Homicidio</span>
                <span class="badge b-rina">Riña</span>
                <span class="badge b-robo_vehiculo">Robo Vehículo</span>
                <span class="badge b-hurto_persona">Hurto Persona</span>
                <span class="badge b-emergencia_medica">Emergencia Médica</span>
            </div>
            <a href="{{ route('incidents.create') }}" class="btn btn-primary">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Nuevo reporte
            </a>
        </div>

        <!-- Map -->
        <div class="au1" style="border-radius:var(--radius-lg); overflow:hidden; border:1px solid var(--border); box-shadow:var(--shadow);">
            <div id="map" style="height:620px; width:100%;"></div>
        </div>

    </div>

    @push('scripts')
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
    <style>
        .leaflet-container { background: #0a0e15 !important; }
        .leaflet-tile { filter: brightness(0.75) saturate(0.5) contrast(1.1); }
        .leaflet-popup-content-wrapper {
            background: #0e1420 !important;
            border: 1px solid #1e2d40 !important;
            border-radius: 10px !important;
            box-shadow: 0 8px 32px rgba(0,0,0,0.6) !important;
            color: #e8edf5 !important;
        }
        .leaflet-popup-tip { background: #0e1420 !important; }
        .leaflet-popup-close-button { color: #7a8fa8 !important; }
    </style>
    <script>
        var incidents = @json($incidents);

        var map = L.map('map', { zoomControl: false }).setView([10.9639, -74.7964], 13);

        L.control.zoom({ position: 'bottomright' }).addTo(map);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(map);

        var colores = {
            'homicidio'         : '#f87171',
            'rina'              : '#fb923c',
            'robo_vehiculo'     : '#fbbf24',
            'hurto_persona'     : '#c084fc',
            'emergencia_medica' : '#60a5fa'
        };

        var etiquetas = {
            'homicidio'         : 'Homicidio',
            'rina'              : 'Riña',
            'robo_vehiculo'     : 'Robo de Vehículo',
            'hurto_persona'     : 'Hurto a Persona',
            'emergencia_medica' : 'Emergencia Médica'
        };

        var marcadores = [];

        incidents.forEach(function(inc) {
            var color    = colores[inc.type]   || '#7a8fa8';
            var etiqueta = etiquetas[inc.type] || inc.type;
            var fecha    = new Date(inc.occurred_at).toLocaleDateString('es-CO', {
                year:'numeric', month:'short', day:'numeric', hour:'2-digit', minute:'2-digit'
            });

            var m = L.circleMarker([inc.latitude, inc.longitude], {
                radius      : 9,
                fillColor   : color,
                color       : 'rgba(0,0,0,0.4)',
                weight      : 1.5,
                fillOpacity : 0.92
            });

            m.bindPopup(
                '<div style="font-family:\'DM Sans\',sans-serif; min-width:200px;">' +
                    '<p style="font-size:11px; font-weight:600; color:#7a8fa8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:6px;">' + etiqueta + '</p>' +
                    '<p style="font-size:13px; color:#e8edf5; margin-bottom:8px; line-height:1.5;">' + inc.description + '</p>' +
                    '<p style="font-size:11px; color:#3d5068;">' + fecha + '</p>' +
                    '<p style="font-size:11px; color:#3d5068; margin-top:2px;">' +
                        parseFloat(inc.latitude).toFixed(5) + ', ' + parseFloat(inc.longitude).toFixed(5) +
                    '</p>' +
                '</div>',
                { maxWidth: 280 }
            );

            m.addTo(map);
            marcadores.push(m);
        });

        if (marcadores.length > 0) {
            var grupo = L.featureGroup(marcadores);
            map.fitBounds(grupo.getBounds().pad(0.2));
        }
    </script>
    @endpush

</x-app-layout>
