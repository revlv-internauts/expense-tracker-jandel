<?php

namespace Tests\Feature;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;
use App\Models\Account;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;


class AccountTest extends TestCase
{
    use RefreshDatabase;

   #[Test]
    public function user_can_view_their_own_accounts(): void
    {
        $user = User::factory()->create();

        // Create 3 accounts for this user and 2 for another user
        Account::factory(3)->create(['user_id' => $user->id]);
        Account::factory(2)->create(); // belongs to other users

        $response = $this->actingAs($user)->get(route('accounts.index'));

        $response->assertStatus(200);

        // Ensure only this user's accounts are passed to Inertia
        $response->assertInertia(fn ($page) =>
            $page->component('accounts/index')
                 ->has('accounts', 3)
        );
    }

   #[Test]
    public function user_can_view_the_create_account_page(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->get(route('accounts.create'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) =>
            $page->component('accounts/create')
        );
    }

   #[Test]
    public function user_can_create_an_account(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->post(route('accounts.store'), [
            'name' => $name = 'Personal Account',
        ]);

        $response->assertRedirect(route('accounts.index'));

        $this->assertDatabaseHas('accounts', [
            'user_id' => $user->id,
            'name' => $name,
        ]);
    }

   #[Test]
    public function user_can_edit_their_own_account(): void
    {
        $user = User::factory()->create();
        $account = Account::factory()->create([
            'user_id' => $user->id,
            'name' => 'Old Name',
        ]);

        $response = $this->actingAs($user)->get(route('accounts.edit', $account));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) =>
            $page->component('accounts/edit')
                 ->where('account.id', $account->id)
        );
    }

   #[Test]
    public function user_cannot_edit_another_users_account(): void
    {
        [$user, $otherUser] = User::factory(2)->create();
        $account = Account::factory()->create(['user_id' => $otherUser->id]);

        $response = $this->actingAs($user)->get(route('accounts.edit', $account));

        $response->assertStatus(403);
    }

   #[Test]
    public function user_can_update_their_own_account(): void
    {
        $user = User::factory()->create();
        $account = Account::factory()->create([
            'user_id' => $user->id,
            'name' => 'Old Name',
        ]);

        $response = $this->actingAs($user)->put(route('accounts.update', $account), [
            'name' => $newName = 'Updated Name',
        ]);

        $response->assertRedirect(route('accounts.index'));

        $this->assertDatabaseHas('accounts', [
            'id' => $account->id,
            'name' => $newName,
        ]);
    }

   #[Test]
    public function user_cannot_update_another_users_account(): void
    {
        [$user, $otherUser] = User::factory(2)->create();
        $account = Account::factory()->create(['user_id' => $otherUser->id]);

        $response = $this->actingAs($user)->put(route('accounts.update', $account), [
            'name' => 'Hacked Name',
        ]);

        $response->assertStatus(403);
        $this->assertDatabaseMissing('accounts', ['name' => 'Hacked Name']);
    }

   #[Test]
    public function user_can_delete_their_own_account(): void
    {
        $user = User::factory()->create();
        $account = Account::factory()->create(['user_id' => $user->id]);

        $response = $this->actingAs($user)->delete(route('accounts.destroy', $account));

        $response->assertRedirect(route('accounts.index'));
        $this->assertDatabaseMissing('accounts', ['id' => $account->id]);
    }

   #[Test]
    public function user_cannot_delete_another_users_account(): void
    {
        [$user, $otherUser] = User::factory(2)->create();
        $account = Account::factory()->create(['user_id' => $otherUser->id]);

        $response = $this->actingAs($user)->delete(route('accounts.destroy', $account));

        $response->assertStatus(403);
        $this->assertDatabaseHas('accounts', ['id' => $account->id]);
    }
}
