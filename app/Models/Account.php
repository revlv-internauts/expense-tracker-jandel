<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Account extends Model
{
    use HasFactory;

    // Which fields can be filled using create() or update()
    protected $fillable = [
        'user_id',
        'name',
    ];

    // Relationship: One account can have many expenses
    public function expenses()
    {
        return $this->hasMany(Expense::class);
    }

    // Relationship: An account belongs to a user
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
