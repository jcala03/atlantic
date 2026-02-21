<nav x-data="{ open: false }" style="background:var(--bg-surface); border-bottom:1px solid var(--border); position:sticky; top:0; z-index:50;">
    <div style="max-width:1280px; margin:0 auto; padding:0 24px;">
        <div style="display:flex; justify-content:space-between; align-items:center; height:58px;">

            <!-- Logo + Links -->
            <div style="display:flex; align-items:center; gap:32px;">
                <a href="{{ route('dashboard') }}" style="text-decoration:none; display:flex; align-items:center; gap:10px;">
                    <div style="width:28px; height:28px; background:var(--red); border-radius:6px; display:flex; align-items:center; justify-content:center;">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
                        </svg>
                    </div>
                    <span style="font-family:'Syne',sans-serif; font-weight:700; font-size:14px; color:var(--text-primary); letter-spacing:-0.2px;">
                        Mapa de Riesgo <span style="color:var(--red);">Atlántico</span>
                    </span>
                </a>

                <div class="hidden sm:flex" style="display:flex; gap:2px;">
                    @php
                        $navLinks = [
                            ['route'=>'dashboard',        'label'=>'Dashboard'],
                            ['route'=>'incidents.map',    'label'=>'Mapa'],
                            ['route'=>'incidents.panel',  'label'=>'Panel de Riesgo'],
                            ['route'=>'incidents.index',  'label'=>'Reportes'],
                        ];
                    @endphp
                    @foreach($navLinks as $link)
                    <a href="{{ route($link['route']) }}"
                       style="padding:6px 12px; border-radius:var(--radius-sm); font-size:13px; font-weight:500; text-decoration:none; transition:all 0.15s;
                              color:{{ request()->routeIs($link['route']) ? 'var(--text-primary)' : 'var(--text-secondary)' }};
                              background:{{ request()->routeIs($link['route']) ? 'var(--bg-elevated)' : 'transparent' }};"
                       onmouseover="if(!this.getAttribute('data-active')){this.style.color='var(--text-primary)';this.style.background='var(--bg-hover)';}"
                       onmouseout="if(!this.getAttribute('data-active')){this.style.color='var(--text-secondary)';this.style.background='transparent';}"
                       {{ request()->routeIs($link['route']) ? 'data-active=true' : '' }}>
                        {{ $link['label'] }}
                    </a>
                    @endforeach

                    @if(auth()->user()->isAdmin())
                    <a href="{{ route('admin.index') }}"
                       style="padding:6px 12px; border-radius:var(--radius-sm); font-size:13px; font-weight:600; text-decoration:none; transition:all 0.15s;
                              color:{{ request()->routeIs('admin.*') ? '#fbbf24' : 'var(--amber)' }};
                              background:{{ request()->routeIs('admin.*') ? 'var(--amber-bg)' : 'transparent' }};"
                       onmouseover="this.style.background='var(--amber-bg)'"
                       onmouseout="this.style.background='{{ request()->routeIs('admin.*') ? 'var(--amber-bg)' : 'transparent' }}'">
                        Administración
                    </a>
                    @endif
                </div>
            </div>

            <!-- Right side -->
            <div style="display:flex; align-items:center; gap:10px;">
                <a href="{{ route('incidents.create') }}" class="btn btn-primary hidden sm:inline-flex">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    Reportar
                </a>

                <x-dropdown align="right" width="48">
                    <x-slot name="trigger">
                        <button style="display:flex; align-items:center; gap:8px; padding:5px 10px 5px 5px; border-radius:var(--radius); background:var(--bg-elevated); border:1px solid var(--border); cursor:pointer; transition:border-color 0.2s;"
                                onmouseover="this.style.borderColor='#2a3d54'"
                                onmouseout="this.style.borderColor='var(--border)'">
                            <div class="avatar" style="background:var(--red); color:white;">
                                {{ strtoupper(substr(Auth::user()->name, 0, 1)) }}
                            </div>
                            <span style="font-size:13px; font-weight:500; color:var(--text-primary);">{{ Auth::user()->name }}</span>
                            @if(Auth::user()->isAdmin())
                            <span style="font-size:10px; font-weight:700; color:var(--amber); background:var(--amber-bg); padding:2px 7px; border-radius:4px; letter-spacing:0.5px;">ADMIN</span>
                            @endif
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2.5" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>
                        </button>
                    </x-slot>
                    <x-slot name="content">
                        <div style="background:var(--bg-elevated); border:1px solid var(--border); border-radius:var(--radius-lg); padding:4px; min-width:180px; box-shadow:0 8px 32px rgba(0,0,0,0.5);">
                            <x-dropdown-link :href="route('profile.edit')" style="display:block; padding:8px 12px; font-size:13px; color:var(--text-secondary); border-radius:var(--radius-sm); text-decoration:none; transition:all 0.15s;"
                                             onmouseover="this.style.background='var(--bg-hover)';this.style.color='var(--text-primary)'"
                                             onmouseout="this.style.background='transparent';this.style.color='var(--text-secondary)'">
                                Mi perfil
                            </x-dropdown-link>
                            @if(Auth::user()->isAdmin())
                            <x-dropdown-link :href="route('admin.index')" style="display:block; padding:8px 12px; font-size:13px; color:var(--amber); border-radius:var(--radius-sm); text-decoration:none; transition:all 0.15s;"
                                             onmouseover="this.style.background='var(--amber-bg)'"
                                             onmouseout="this.style.background='transparent'">
                                Panel Admin
                            </x-dropdown-link>
                            @endif
                            <div style="height:1px; background:var(--border); margin:4px 0;"></div>
                            <form method="POST" action="{{ route('logout') }}">
                                @csrf
                                <x-dropdown-link :href="route('logout')"
                                    onclick="event.preventDefault(); this.closest('form').submit();"
                                    style="display:block; padding:8px 12px; font-size:13px; color:#f87171; border-radius:var(--radius-sm); text-decoration:none; transition:all 0.15s;"
                                    onmouseover="this.style.background='var(--red-bg)'"
                                    onmouseout="this.style.background='transparent'">
                                    Cerrar sesión
                                </x-dropdown-link>
                            </form>
                        </div>
                    </x-slot>
                </x-dropdown>

                <!-- Hamburger -->
                <button @click="open = ! open" class="sm:hidden" style="color:var(--text-secondary); background:transparent; border:none; cursor:pointer; padding:4px;">
                    <svg class="h-5 w-5" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                        <path :class="{'hidden': open, 'inline-flex': ! open }" class="inline-flex" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                        <path :class="{'hidden': ! open, 'inline-flex': open }" class="hidden" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        </div>
    </div>

    <!-- Mobile menu -->
    <div :class="{'block': open, 'hidden': ! open}" class="hidden sm:hidden" style="background:var(--bg-elevated); border-top:1px solid var(--border); padding:12px 24px 16px;">
        <a href="{{ route('dashboard') }}"       style="display:block; padding:9px 0; font-size:14px; color:var(--text-secondary); text-decoration:none;">Dashboard</a>
        <a href="{{ route('incidents.map') }}"   style="display:block; padding:9px 0; font-size:14px; color:var(--text-secondary); text-decoration:none;">Mapa</a>
        <a href="{{ route('incidents.panel') }}" style="display:block; padding:9px 0; font-size:14px; color:var(--text-secondary); text-decoration:none;">Panel de Riesgo</a>
        <a href="{{ route('incidents.index') }}" style="display:block; padding:9px 0; font-size:14px; color:var(--text-secondary); text-decoration:none;">Reportes</a>
        <a href="{{ route('incidents.create') }}" style="display:block; padding:9px 0; font-size:14px; font-weight:600; color:var(--red); text-decoration:none;">+ Reportar incidente</a>
        @if(auth()->user()->isAdmin())
        <a href="{{ route('admin.index') }}" style="display:block; padding:9px 0; font-size:14px; font-weight:600; color:var(--amber); text-decoration:none;">Administración</a>
        @endif
        <div style="border-top:1px solid var(--border); margin-top:8px; padding-top:8px;">
            <a href="{{ route('profile.edit') }}" style="display:block; padding:9px 0; font-size:13px; color:var(--text-secondary); text-decoration:none;">Mi perfil</a>
            <form method="POST" action="{{ route('logout') }}">
                @csrf
                <button type="submit" style="background:none; border:none; padding:9px 0; font-size:13px; color:#f87171; cursor:pointer; font-family:'DM Sans',sans-serif; width:100%; text-align:left;">
                    Cerrar sesión
                </button>
            </form>
        </div>
    </div>
</nav>
