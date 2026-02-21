<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * El método up() se ejecuta cuando corres "php artisan migrate".
     * Aquí defines cómo se crea la tabla.
     */
    public function up(): void
    {
        Schema::create('incidents', function (Blueprint $table) {

            // Columna ID: número entero que se incrementa solo (1, 2, 3...)
            // Cada incidente tendrá un ID único automáticamente
            $table->id();

            // Columna user_id: número entero que conecta el incidente con un usuario
            // El constrained() significa que si el usuario se borra, sus incidentes también
            $table->foreignId('user_id')->constrained()->onDelete('cascade');

            // Columna tipo: solo acepta estos valores específicos
            // Esto evita que alguien ingrese un tipo que no existe
            $table->enum('type', [
                'homicidio',
                'riña',
                'robo_vehiculo',
                'hurto_persona',
                'emergencia_medica'
            ]);

            // Columna descripción: texto largo para que el usuario explique el incidente
            $table->text('description');

            // Columna latitud: número decimal para la coordenada geográfica
            // El 10 es el total de dígitos, el 7 es cuántos van después del punto decimal
            $table->decimal('latitude', 10, 7);

            // Columna longitud: igual que latitud pero para la otra coordenada
            $table->decimal('longitude', 10, 7);

            // Columna fecha y hora: guarda cuándo ocurrió el incidente
            $table->dateTime('occurred_at');

            // Columnas created_at y updated_at: Laravel las maneja automáticamente
            // created_at = cuándo se creó el registro
            // updated_at = cuándo se modificó por última vez
            $table->timestamps();
        });
    }

    /**
     * El método down() se ejecuta cuando corres "php artisan migrate:rollback".
     * Hace lo contrario: borra la tabla.
     * Útil si cometiste un error y quieres deshacer la migración.
     */
    public function down(): void
    {
        Schema::dropIfExists('incidents');
    }
};