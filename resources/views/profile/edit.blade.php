<x-app-layout>
    <x-slot name="header">
        <p style="font-size:12px; font-weight:600; color:var(--text-muted); text-transform:uppercase; letter-spacing:1px; margin-bottom:4px;">Cuenta</p>
        <h1 style="font-family:'Syne',sans-serif; font-size:22px; font-weight:700; color:var(--text-primary);">Mi Perfil</h1>
    </x-slot>

    <div class="page-sm">

        @if(session('success'))
        <div class="alert-ok au" style="margin-bottom:16px;">{{ session('success') }}</div>
        @endif

        <div class="card card-pad au">

            <!-- Avatar section -->
            <div style="display:flex; align-items:center; gap:16px; margin-bottom:28px; padding-bottom:24px; border-bottom:1px solid var(--border);">
                <div class="avatar" style="width:52px; height:52px; background:var(--red); color:white; font-size:20px; font-weight:800;">
                    {{ strtoupper(substr($user->name, 0, 1)) }}
                </div>
                <div>
                    <p style="font-family:'Syne',sans-serif; font-size:16px; font-weight:700; color:var(--text-primary); margin-bottom:3px;">{{ $user->name }}</p>
                    <p style="font-size:12px; color:var(--text-muted);">{{ $user->email }}</p>
                    @if($user->isAdmin())
                    <span class="badge rb-yellow" style="margin-top:6px; display:inline-block; font-size:10px; letter-spacing:0.5px;">ADMINISTRADOR</span>
                    @endif
                </div>
            </div>

            <form method="POST" action="{{ route('profile.update') }}">
                @csrf
                @method('PATCH')

                <div style="margin-bottom:18px;">
                    <label for="name" class="mra-label">Nombre completo</label>
                    <input type="text" name="name" id="name" class="mra-input"
                           value="{{ old('name', $user->name) }}" placeholder="Tu nombre">
                    @error('name')<p class="field-error">{{ $message }}</p>@enderror
                </div>

                <div style="margin-bottom:28px;">
                    <label for="email" class="mra-label">Correo electrónico</label>
                    <input type="email" name="email" id="email" class="mra-input"
                           value="{{ old('email', $user->email) }}" placeholder="correo@ejemplo.com">
                    @error('email')<p class="field-error">{{ $message }}</p>@enderror
                </div>

                <div class="divider" style="margin-bottom:20px;"></div>
                <div style="display:flex; justify-content:flex-end; gap:10px;">
                    <a href="{{ route('dashboard') }}" class="btn btn-ghost">Cancelar</a>
                    <button type="submit" class="btn btn-primary">Guardar cambios</button>
                </div>
            </form>
        </div>
    </div>
</x-app-layout>
