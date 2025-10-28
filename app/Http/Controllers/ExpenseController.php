<?php

namespace App\Http\Controllers;

use App\Models\Account;
use App\Models\Category;
use App\Models\Expense;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ExpenseController extends Controller
{
    // Show all expenses of the logged-in user
    public function index()
    {
        // Get all expenses for the logged-in user, including related account and category info
        $expenses = Expense::where('user_id', Auth::id())
            ->with('account', 'category') // get account and category details too
            ->latest() // sort by newest first
            ->get();

        return Inertia::render('expenses/index', [
            'expenses' => $expenses, // send data to frontend
        ]);
    }

    // Show form to create a new expense
    public function create()
    {
        $accounts = Account::where('user_id', Auth::id())->get();
        $categories = Category::where('user_id', Auth::id())->get();

        return Inertia::render('expenses/create', [
            'accounts' => $accounts,
            'categories' => $categories,
        ]);
    }

    // Save a new expense
    public function store(Request $request)
    {
        // Validate input
        $request->validate([
            'account_id' => ['required', 'exists:accounts,id'],
            'category_id' => ['required', 'exists:categories,id'],
            'description' => ['required', 'string'],
            'amount' => ['required', 'numeric'],
            'date' => ['required', 'date'],
        ]);

        // Make sure account belongs to user
        $account = Account::where('id', $request->account_id)
            ->where('user_id', Auth::id())
            ->firstOrFail();

        // Make sure category belongs to user
        $category = Category::where('id', $request->category_id)
            ->where('user_id', Auth::id())
            ->firstOrFail();

        // Create the expense
        $expense = new Expense();
        $expense->account_id = $request->account_id;
        $expense->category_id = $request->category_id;
        $expense->description = $request->description;
        $expense->amount = $request->amount;
        $expense->date = $request->date;
        $expense->user_id = Auth::id();
        $expense->save();

        return redirect()->route('expenses.index')->with('success', 'Expense added successfully.');
    }

    // Show form to edit an expense
    public function edit($id)
    {
        $expense = Expense::findOrFail($id);

        // Check ownership
        if ($expense->user_id != Auth::id()) {
            abort(403, 'Unauthorized action.');
        }

        $accounts = Account::where('user_id', Auth::id())->get();
        $categories = Category::where('user_id', Auth::id())->get();

        return Inertia::render('expenses/edit', [
            'expense' => $expense,
            'accounts' => $accounts,
            'categories' => $categories,
        ]);
    }

    // Update an expense
    public function update(Request $request, $id)
    {
        $expense = Expense::findOrFail($id);

        if ($expense->user_id != Auth::id()) {
            abort(403, 'Unauthorized action.');
        }

        $request->validate([
            'account_id' => ['required', 'exists:accounts,id'],
            'category_id' => ['required', 'exists:categories,id'],
            'description' => ['required', 'string'],
            'amount' => ['required', 'numeric'],
            'date' => ['required', 'date'],
        ]);

        $expense->account_id = $request->account_id;
        $expense->category_id = $request->category_id;
        $expense->description = $request->description;
        $expense->amount = $request->amount;
        $expense->date = $request->date;
        $expense->save();

        return redirect()->route('expenses.index')->with('success', 'Expense updated successfully.');
    }

    // Delete an expense
    public function destroy($id)
    {
        $expense = Expense::findOrFail($id);

        if ($expense->user_id != Auth::id()) {
            abort(403, 'Unauthorized action.');
        }

        $expense->delete();

        return redirect()->route('expenses.index')->with('success', 'Expense deleted.');
    }
}
