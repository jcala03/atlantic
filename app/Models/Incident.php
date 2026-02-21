<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Incident extends Model
{
    /**
     * $fillable es una lista blanca de columnas.
     * Solo los campos que estén aquí pueden ser llenados
     * masivamente (cuando el usuario envía un formulario).
     * Esto protege contra ataques de "mass assignment".
     */
    protected $fillable = [
        'user_id',
        'type',
        'description',
        'latitude',
        'longitude',
        'occurred_at',
    ];

    /**
     * $casts le dice a Laravel cómo convertir ciertos campos
     * cuando los lees de la base de datos.
     * Por ejemplo, 'occurred_at' lo convierte automáticamente
     * a un objeto de fecha para poder manipularlo fácilmente.
     */
    protected $casts = [
        'occurred_at' => 'datetime',
        'latitude'    => 'decimal:7',
        'longitude'   => 'decimal:7',
    ];

    /**
     * Esta es una "relación" de Eloquent.
     * Le dice a Laravel: "un incidente pertenece a un usuario".
     * Gracias a esto puedes hacer $incident->user y obtener
     * el usuario que reportó ese incidente.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}