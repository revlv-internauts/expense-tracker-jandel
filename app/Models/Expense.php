<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Expense extends Model
{
    use HasFactory;

    // Which fields can be filled when creating or updating an expense
    protected $fillable = [
        'user_id',
        'account_id',
        'category_id',
        'date',
        'description',
        'amount',
    ];

    // Relationship: An expense belongs to a user
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Relationship: An expense belongs to an account
    public function account()
    {
        return $this->belongsTo(Account::class);
    }

    // Relationship: An expense belongs to a category
    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}
