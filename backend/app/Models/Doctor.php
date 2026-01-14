<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Doctor extends Model
{
    protected $fillable = [
        'user_id', 'specialty_id', 'city_id', 'experience_years', 'fee', 'rating', 'bio', 'is_verified'
    ];

    public function user() {
        return $this->belongsTo(User::class);
    }

    public function specialty() {
        return $this->belongsTo(Specialty::class);
    }

    public function city() {
        return $this->belongsTo(City::class);
    }
}
