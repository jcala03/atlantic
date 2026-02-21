<x-app-layout>
    <x-slot name="header">
        <p style="font-size:12px; font-weight:600; color:var(--text-muted); text-transform:uppercase; letter-spacing:1px; margin-bottom:4px;">Sistema de Monitoreo</p>
        <h1 style="font-family:'Syne',sans-serif; font-size:24px; font-weight:700; color:var(--text-primary);">
            Mapa de Riesgo Atlántico
        </h1>
    </x-slot>

    <div class="page">

        <!-- Welcome bar -->
        <div class="au" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:28px; flex-wrap:wrap; gap:12px;">
            <div>
                <p style="font-size:14px; color:var(--text-secondary);">
                    Bienvenido, <strong style="color:var(--text-primary);">{{ auth()->user()->name }}</strong>
                    @if(auth()->user()->isAdmin())
                        <span class="badge rb-yellow" style="margin-left:8px; font-size:10px; padding:2px 8px; letter-spacing:0.5px;">ADMINISTRADOR</span>
                    @endif
                </p>
                <p style="font-size:12px; color:var(--text-muted); margin-top:3px;">Barranquilla, Atlántico — Colombia</p>
            </div>
            <a href="{{ route('incidents.create') }}" class="btn btn-primary">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Nuevo reporte
            </a>
        </div>

        <!-- Nav cards -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px,1fr)); gap:14px; margin-bottom:28px;">

            <a href="{{ route('incidents.map') }}" class="stat-card au1" style="text-decoration:none; display:block;">
                <div style="width:38px; height:38px; border-radius:9px; background:#0a1a2e; border:1px solid #0f2a45; display:flex; align-items:center; justify-content:center; margin-bottom:14px;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>
                </div>
                <p style="font-family:'Syne',sans-serif; font-size:15px; font-weight:700; color:var(--text-primary); margin-bottom:4px;">Mapa de incidentes</p>
                <p style="font-size:12px; color:var(--text-muted);">Visualización geográfica en tiempo real</p>
            </a>

            <a href="{{ route('incidents.create') }}" class="au2" style="text-decoration:none; display:block; background:var(--red); border:1px solid #a32a1e; border-radius:var(--radius-lg); padding:20px 24px; transition:all 0.2s;"
               onmouseover="this.style.background='#a93226';this.style.transform='translateY(-1px)'"
               onmouseout="this.style.background='var(--red)';this.style.transform='translateY(0)'">
                <div style="width:38px; height:38px; border-radius:9px; background:rgba(255,255,255,0.1); display:flex; align-items:center; justify-content:center; margin-bottom:14px;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
                </div>
                <p style="font-family:'Syne',sans-serif; font-size:15px; font-weight:700; color:white; margin-bottom:4px;">Reportar incidente</p>
                <p style="font-size:12px; color:rgba(255,255,255,0.55);">Registrar nueva actividad</p>
            </a>

            <a href="{{ route('incidents.panel') }}" class="stat-card au3" style="text-decoration:none; display:block;">
                <div style="width:38px; height:38px; border-radius:9px; background:#1a1005; border:1px solid #3d2800; display:flex; align-items:center; justify-content:center; margin-bottom:14px;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
                </div>
                <p style="font-family:'Syne',sans-serif; font-size:15px; font-weight:700; color:var(--text-primary); margin-bottom:4px;">Panel de riesgo</p>
                <p style="font-size:12px; color:var(--text-muted);">Índice y análisis estadístico</p>
            </a>

            <a href="{{ route('incidents.index') }}" class="stat-card au4" style="text-decoration:none; display:block;">
                <div style="width:38px; height:38px; border-radius:9px; background:#0a1a0e; border:1px solid #0f3020; display:flex; align-items:center; justify-content:center; margin-bottom:14px;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
                </div>
                <p style="font-family:'Syne',sans-serif; font-size:15px; font-weight:700; color:var(--text-primary); margin-bottom:4px;">Lista de reportes</p>
                <p style="font-size:12px; color:var(--text-muted);">Historial completo de incidentes</p>
            </a>

        </div>

        @if(auth()->user()->isAdmin())
        <a href="{{ route('admin.index') }}" class="au5" style="display:flex; align-items:center; justify-content:space-between; text-decoration:none; background:var(--bg-surface); border:1px solid #3d2800; border-radius:var(--radius-lg); padding:18px 24px; transition:border-color 0.2s;"
           onmouseover="this.style.borderColor='var(--amber)'"
           onmouseout="this.style.borderColor='#3d2800'">
            <div style="display:flex; align-items:center; gap:14px;">
                <div style="width:38px; height:38px; border-radius:9px; background:var(--amber-bg); border:1px solid #3d2800; display:flex; align-items:center; justify-content:center;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--amber)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                </div>
                <div>
                    <p style="font-family:'Syne',sans-serif; font-size:14px; font-weight:700; color:var(--amber); margin-bottom:2px;">Panel de administración</p>
                    <p style="font-size:12px; color:var(--text-muted);">Gestión de usuarios, roles y reportes del sistema</p>
                </div>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-linecap="round"><polyline points="9 18 15 12 9 6"/></svg>
        </a>
        @endif

    </div>
</x-app-layout>
