<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class CategoryController extends Controller
{
    // Show all categories of the logged-in user
    public function index()
    {
        $categories = Category::where('user_id', Auth::id())->get();

        return Inertia::render('categories/index', [
            'categories' => $categories,
        ]);
    }

    // Show form to create a new category
    public function create()
    {
        return Inertia::render('categories/create');
    }

    // Save a new category
    public function store(Request $request)
    {
        // Validate the input
        $request->validate([
            'name' => 'required', // name is required
        ]);

        // Create a new category and assign it to the logged-in user
        $category = new Category();
        $category->name = $request->name;
        $category->user_id = Auth::id();
        $category->save();

        // Redirect to the categories list
        return redirect()->route('categories.index');
    }

    // Show form to edit a category
    public function edit($id)
    {
        $category = Category::find($id);

        // Make sure the category belongs to the user
        if ($category->user_id != Auth::id()) {
            abort(403, 'Unauthorized action.');
        }

        return Inertia::render('categories/edit', [
            'category' => $category,
        ]);
    }

    // Update a category
    public function update(Request $request, $id)
    {
        $category = Category::find($id);

        if ($category->user_id != Auth::id()) {
            abort(403, 'Unauthorized action.');
        }

        // Validate input
        $request->validate([
            'name' => 'required',
        ]);

        // Update the category
        $category->name = $request->name;
        $category->save();

        return redirect()->route('categories.index');
    }

    // Delete a category
    public function destroy($id)
    {
        $category = Category::find($id);

        if ($category->user_id != Auth::id()) {
            abort(403, 'Unauthorized action.');
        }

        $category->delete();

        return redirect()->route('categories.index');
    }
}
