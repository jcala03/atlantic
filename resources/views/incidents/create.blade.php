<x-app-layout>
    <x-slot name="header">
        <p style="font-size:12px; font-weight:600; color:var(--text-muted); text-transform:uppercase; letter-spacing:1px; margin-bottom:4px;">Reportes</p>
        <h1 style="font-family:'Syne',sans-serif; font-size:22px; font-weight:700; color:var(--text-primary);">Nuevo Reporte de Incidente</h1>
    </x-slot>

    <div class="page-sm">
        <div class="card card-pad au">

            <form method="POST" action="{{ route('incidents.store') }}">
                @csrf

                <!-- Tipo -->
                <div style="margin-bottom:20px;">
                    <label for="type" class="mra-label">Tipo de incidente</label>
                    <select name="type" id="type" class="mra-input">
                        <option value="">Seleccionar tipo...</option>
                        <option value="homicidio"         {{ old('type')=='homicidio'         ?'selected':'' }}>Homicidio</option>
                        <option value="rina"              {{ old('type')=='rina'              ?'selected':'' }}>Riña</option>
                        <option value="robo_vehiculo"     {{ old('type')=='robo_vehiculo'     ?'selected':'' }}>Robo de vehículo</option>
                        <option value="hurto_persona"     {{ old('type')=='hurto_persona'     ?'selected':'' }}>Hurto a persona</option>
                        <option value="emergencia_medica" {{ old('type')=='emergencia_medica' ?'selected':'' }}>Emergencia médica</option>
                    </select>
                    @error('type')<p class="field-error">{{ $message }}</p>@enderror
                </div>

                <!-- Descripción -->
                <div style="margin-bottom:20px;">
                    <label for="description" class="mra-label">Descripción</label>
                    <textarea name="description" id="description" class="mra-input"
                        placeholder="Describe detalladamente el incidente...">{{ old('description') }}</textarea>
                    @error('description')<p class="field-error">{{ $message }}</p>@enderror
                </div>

                <!-- Coordenadas -->
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:20px;">
                    <div>
                        <label for="latitude" class="mra-label">Latitud</label>
                        <input type="number" name="latitude" id="latitude" class="mra-input"
                               step="0.0000001" placeholder="10.9639" value="{{ old('latitude') }}">
                        @error('latitude')<p class="field-error">{{ $message }}</p>@enderror
                    </div>
                    <div>
                        <label for="longitude" class="mra-label">Longitud</label>
                        <input type="number" name="longitude" id="longitude" class="mra-input"
                               step="0.0000001" placeholder="-74.7964" value="{{ old('longitude') }}">
                        @error('longitude')<p class="field-error">{{ $message }}</p>@enderror
                    </div>
                </div>

                <!-- Mini mapa -->
                <div style="margin-bottom:20px;">
                    <label class="mra-label">Seleccionar ubicación en el mapa</label>
                    <p style="font-size:11px; color:var(--text-muted); margin-bottom:8px;">Haz clic en el mapa para llenar las coordenadas automáticamente.</p>
                    <div id="mini-map" style="height:280px; border-radius:var(--radius); border:1px solid var(--border); overflow:hidden;"></div>
                </div>

                <!-- Fecha y hora -->
                <div style="margin-bottom:28px;">
                    <label for="occurred_at" class="mra-label">Fecha y hora del incidente</label>
                    <input type="datetime-local" name="occurred_at" id="occurred_at" class="mra-input"
                           value="{{ old('occurred_at') }}">
                    @error('occurred_at')<p class="field-error">{{ $message }}</p>@enderror
                </div>

                <!-- Divider + Actions -->
                <div class="divider" style="margin-bottom:20px;"></div>
                <div style="display:flex; justify-content:flex-end; gap:10px;">
                    <a href="{{ route('incidents.index') }}" class="btn btn-ghost">Cancelar</a>
                    <button type="submit" class="btn btn-primary">Enviar reporte</button>
                </div>

            </form>
        </div>
    </div>

    @push('scripts')
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
    <style>
        .leaflet-container { background: #0e1420 !important; }
        .leaflet-tile { filter: brightness(0.85) saturate(0.6); }
    </style>
    <script>
        var miniMap = L.map('mini-map').setView([10.9639, -74.7964], 13);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap'
        }).addTo(miniMap);

        var marker;
        miniMap.on('click', function(e) {
            var lat = e.latlng.lat, lng = e.latlng.lng;
            document.getElementById('latitude').value  = lat.toFixed(7);
            document.getElementById('longitude').value = lng.toFixed(7);
            if (marker) miniMap.removeLayer(marker);
            marker = L.circleMarker([lat, lng], {
                radius: 8, fillColor: '#c0392b', color: '#fff',
                weight: 2, fillOpacity: 1
            }).addTo(miniMap).bindPopup('Ubicación seleccionada').openPopup();
        });
    </script>
    @endpush

</x-app-layout>
