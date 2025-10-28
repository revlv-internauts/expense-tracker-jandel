<?php
namespace Tests\Feature;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;
use App\Models\User;
use App\Models\Category;
use Illuminate\Foundation\Testing\RefreshDatabase;

class CategoryTest extends TestCase
{
    use RefreshDatabase;

    #[Test]
    public function it_displays_all_categories_for_the_logged_in_user()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        // Belongs to logged-in user
        $myCategory = Category::factory()->create(['user_id' => $user->id]);

        // Belongs to another user
        Category::factory()->create();

        $response = $this->get('/categories');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) =>
            $page->component('categories/index')
                ->has('categories', 1)
                ->where('categories.0.id', $myCategory->id)
        );
    }

    #[Test]
    public function it_displays_the_create_page()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $response = $this->get('/categories/create');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) =>
            $page->component('categories/create')
        );
    }

    #[Test]
    public function it_creates_a_new_category()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $response = $this->post('/categories', [
            'name' => 'Food',
        ]);

        $response->assertRedirect('/categories');
        $this->assertDatabaseHas('categories', [
            'name' => 'Food',
            'user_id' => $user->id,
        ]);
    }

    #[Test]
    public function it_displays_the_edit_page_for_user_owned_category()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $category = Category::factory()->create(['user_id' => $user->id]);

        $response = $this->get("/categories/{$category->id}/edit");

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) =>
            $page->component('categories/edit')
                ->where('category.id', $category->id)
        );
    }

    #[Test]
    public function it_prevents_editing_other_users_categories()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $otherCategory = Category::factory()->create();

        $response = $this->get("/categories/{$otherCategory->id}/edit");

        $response->assertStatus(403);
    }

    #[Test]
    public function it_updates_a_category_for_the_logged_in_user()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $category = Category::factory()->create([
            'user_id' => $user->id,
            'name' => 'Old Name',
        ]);

        $response = $this->put("/categories/{$category->id}", [
            'name' => 'Updated Name',
        ]);

        $response->assertRedirect('/categories');
        $this->assertDatabaseHas('categories', [
            'id' => $category->id,
            'name' => 'Updated Name',
        ]);
    }

    #[Test]
    public function it_prevents_updating_other_users_categories()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $otherCategory = Category::factory()->create([
            'name' => 'Should Not Update',
        ]);

        $response = $this->put("/categories/{$otherCategory->id}", [
            'name' => 'Hacked Name',
        ]);

        $response->assertStatus(403);
        $this->assertDatabaseHas('categories', [
            'id' => $otherCategory->id,
            'name' => 'Should Not Update',
        ]);
    }

    #[Test]
    public function it_deletes_a_category_for_the_logged_in_user()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $category = Category::factory()->create(['user_id' => $user->id]);

        $response = $this->delete("/categories/{$category->id}");

        $response->assertRedirect('/categories');
        $this->assertDatabaseMissing('categories', [
            'id' => $category->id,
        ]);
    }

    #[Test]
    public function it_prevents_deleting_other_users_categories()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $otherCategory = Category::factory()->create();

        $response = $this->delete("/categories/{$otherCategory->id}");

        $response->assertStatus(403);
        $this->assertDatabaseHas('categories', [
            'id' => $otherCategory->id,
        ]);
    }
}
