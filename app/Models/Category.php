<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    use HasFactory;

    // Which fields can be filled when creating or updating a category
    protected $fillable = [
        'user_id',
        'name',
    ];

    // Relationship: One category can have many expenses
    public function expenses()
    {
        return $this->hasMany(Expense::class);
    }

    // Relationship: A category belongs to a user
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
