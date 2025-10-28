<?php

namespace Tests\Feature;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;
use App\Models\User;
use App\Models\Expense;
use App\Models\Account;
use App\Models\Category;
use Illuminate\Foundation\Testing\RefreshDatabase;

class ExpenseTest extends TestCase
{
    use RefreshDatabase; 

    #[Test]
    public function it_displays_the_expenses_index_page()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        Expense::factory()->count(3)->create();

        $response = $this->get('/expenses');

        $response->assertStatus(200);
    }

    #[Test]
    public function it_creates_a_new_expense()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $account = Account::factory()->create();
        $category = Category::factory()->create();

        $data = [
            'account_id' => $account->id,
            'category_id' => $category->id,
            'description' => 'Lunch',
            'amount' => 250.75,
            'date' => now()->toDateString(),
        ];

        $response = $this->post('/expenses', $data);

        $response->assertRedirect('/expenses');
        $this->assertDatabaseHas('expenses', [
            'description' => 'Lunch',
            'amount' => 250.75,
        ]);
    }

    #[Test]
    public function it_updates_an_existing_expense()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $expense = Expense::factory()->create([
            'description' => 'Old Description',
        ]);

        $response = $this->put("/expenses/{$expense->id}", [
            'account_id' => $expense->account_id,
            'category_id' => $expense->category_id,
            'description' => 'Updated Description',
            'amount' => $expense->amount,
            'date' => $expense->date,
        ]);

        $response->assertRedirect('/expenses');
        $this->assertDatabaseHas('expenses', [
            'id' => $expense->id,
            'description' => 'Updated Description',
        ]);
    }

    #[Test]
    public function it_deletes_an_expense()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $expense = Expense::factory()->create();

        $response = $this->delete("/expenses/{$expense->id}");

        $response->assertRedirect('/expenses');
        $this->assertDatabaseMissing('expenses', [
            'id' => $expense->id,
        ]);
    }
}
