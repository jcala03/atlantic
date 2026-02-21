<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>{{ config('app.name', 'Mapa de Riesgo Atlántico') }}</title>

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&display=swap" rel="stylesheet">

    @vite(['resources/css/app.css', 'resources/js/app.js'])

    <style>
        /* ── MRA Design System ────────────────────────────────── */
        :root {
          --bg-base:     #080c12;
          --bg-surface:  #0e1420;
          --bg-elevated: #141b26;
          --bg-hover:    #1a2333;
          --border:      #1e2d40;
          --border-soft: #111926;
          --text-primary:   #e8edf5;
          --text-secondary: #7a8fa8;
          --text-muted:     #3d5068;
          --red:        #c0392b;
          --red-bg:     #1a0b09;
          --red-border: #3d1510;
          --amber:      #d97706;
          --amber-bg:   #1a1005;
          --green:      #059669;
          --green-bg:   #041a10;
          --radius-sm: 6px;
          --radius:    10px;
          --radius-lg: 14px;
          --shadow: 0 1px 3px rgba(0,0,0,0.4), 0 4px 16px rgba(0,0,0,0.3);
        }

        *, *::before, *::after { box-sizing: border-box; }

        html, body {
          font-family: 'DM Sans', sans-serif;
          background: var(--bg-base);
          color: var(--text-primary);
          -webkit-font-smoothing: antialiased;
          min-height: 100vh;
        }

        /* Scrollbar */
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: var(--bg-base); }
        ::-webkit-scrollbar-thumb { background: #1e2d40; border-radius: 3px; }

        /* Animations */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

        .au  { animation: fadeUp 0.35s ease both; }
        .au1 { animation: fadeUp 0.35s 0.06s ease both; }
        .au2 { animation: fadeUp 0.35s 0.12s ease both; }
        .au3 { animation: fadeUp 0.35s 0.18s ease both; }
        .au4 { animation: fadeUp 0.35s 0.24s ease both; }
        .au5 { animation: fadeUp 0.35s 0.30s ease both; }
        .af  { animation: fadeIn 0.3s ease both; }

        /* Cards */
        .card {
          background: var(--bg-surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
        }
        .card-pad { padding: 24px; }

        /* Stat cards */
        .stat-card {
          background: var(--bg-surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 20px 24px;
          transition: border-color 0.2s, transform 0.2s;
        }
        .stat-card:hover { border-color: #2a3d54; transform: translateY(-1px); }

        /* Buttons */
        .btn {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 8px 18px; border-radius: var(--radius);
          font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 600;
          text-decoration: none; cursor: pointer; border: none;
          transition: all 0.18s; white-space: nowrap;
        }
        .btn-primary { background: var(--red); color: white; }
        .btn-primary:hover { background: #a93226; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(192,57,43,0.35); }
        .btn-ghost { background: transparent; color: var(--text-secondary); border: 1px solid var(--border); }
        .btn-ghost:hover { background: var(--bg-hover); color: var(--text-primary); }
        .btn-danger { background: var(--red-bg); color: #f87171; border: 1px solid var(--red-border); font-size: 12px; padding: 5px 12px; }
        .btn-danger:hover { background: #240f0d; }
        .btn-success { background: var(--green-bg); color: #34d399; border: 1px solid #063d22; font-size: 12px; padding: 5px 12px; }
        .btn-success:hover { background: #052e18; }
        .btn-amber { background: var(--amber-bg); color: #fbbf24; border: 1px solid #3d2800; font-size: 12px; padding: 5px 12px; }
        .btn-amber:hover { background: #221500; }

        /* Badges */
        .badge { display:inline-block; padding:3px 10px; border-radius:20px; font-size:11px; font-weight:600; letter-spacing:0.3px; white-space:nowrap; }
        .b-homicidio         { background:#1f0b0a; color:#f87171; border:1px solid #3d1510; }
        .b-rina              { background:#1c1005; color:#fb923c; border:1px solid #3d2010; }
        .b-robo_vehiculo     { background:#1c1800; color:#fbbf24; border:1px solid #3d3000; }
        .b-hurto_persona     { background:#150d20; color:#c084fc; border:1px solid #2d1a40; }
        .b-emergencia_medica { background:#090f1f; color:#60a5fa; border:1px solid #0f2040; }

        /* Forms */
        .mra-label { display:block; font-size:12px; font-weight:600; color:var(--text-secondary); margin-bottom:6px; letter-spacing:0.2px; }
        .mra-input {
          width:100%; background:var(--bg-elevated); border:1px solid var(--border);
          border-radius:var(--radius); padding:10px 14px;
          font-family:'DM Sans',sans-serif; font-size:13px; color:var(--text-primary);
          transition:border-color 0.2s; outline:none;
        }
        .mra-input:focus { border-color: #2a4a6a; box-shadow: 0 0 0 3px rgba(37,99,235,0.08); }
        .mra-input::placeholder { color: var(--text-muted); }
        select.mra-input option { background: var(--bg-elevated); }
        textarea.mra-input { resize: vertical; min-height: 100px; }
        .field-error { font-size:12px; color:#f87171; margin-top:5px; }

        /* Table */
        .mra-table { width:100%; border-collapse:collapse; }
        .mra-table thead tr { border-bottom:1px solid var(--border); }
        .mra-table thead th { padding:12px 20px; text-align:left; font-size:10px; font-weight:600; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.8px; }
        .mra-table tbody tr { border-bottom:1px solid var(--border-soft); transition:background 0.12s; }
        .mra-table tbody tr:last-child { border-bottom:none; }
        .mra-table tbody tr:hover { background:var(--bg-elevated); }
        .mra-table tbody td { padding:14px 20px; font-size:13px; color:var(--text-primary); }

        /* Alerts */
        .alert-ok  { background:var(--green-bg); border:1px solid #063d22; color:#34d399; padding:12px 16px; border-radius:var(--radius); font-size:13px; }
        .alert-err { background:var(--red-bg);   border:1px solid var(--red-border); color:#f87171; padding:12px 16px; border-radius:var(--radius); font-size:13px; }

        /* Avatar */
        .avatar { width:30px; height:30px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:700; flex-shrink:0; }

        /* Divider */
        .divider { height:1px; background:var(--border); }

        /* Page wrapper */
        .page { max-width:1280px; margin:0 auto; padding:32px 24px; }
        .page-sm { max-width:720px; margin:0 auto; padding:32px 24px; }

        /* Risk colors */
        .rc-gray   { color:#7a8fa8; } .rb-gray   { background:#1a2333; color:#7a8fa8; border:1px solid #2a3d54; }
        .rc-green  { color:#34d399; } .rb-green  { background:var(--green-bg); color:#34d399; border:1px solid #063d22; }
        .rc-yellow { color:#fbbf24; } .rb-yellow { background:#1c1800; color:#fbbf24; border:1px solid #3d3000; }
        .rc-orange { color:#fb923c; } .rb-orange { background:#1c1005; color:#fb923c; border:1px solid #3d2010; }
        .rc-red    { color:#f87171; } .rb-red    { background:var(--red-bg); color:#f87171; border:1px solid var(--red-border); }
    </style>
</head>
<body>
    @include('layouts.navigation')

    @isset($header)
    <div style="background:var(--bg-surface); border-bottom:1px solid var(--border); padding:0 24px;">
        <div style="max-width:1280px; margin:0 auto; padding:18px 0;">
            {{ $header }}
        </div>
    </div>
    @endisset

    <main>
        {{ $slot }}
    </main>

    @stack('scripts')
</body>
</html>
