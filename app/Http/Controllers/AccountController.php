<?php

namespace App\Http\Controllers;

use App\Models\Account;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AccountController extends Controller
{
    // Show all accounts of the logged-in user
    public function index()
    {
        // Get accounts that belong to the logged-in user
        $accounts = Account::where('user_id', Auth::id())->get();

        // Send data to the frontend
        return Inertia::render('accounts/index', [
            'accounts' => $accounts,
        ]);
    }

    // Show form to create a new account
    public function create()
    {
        return Inertia::render('accounts/create');
    }

    // Save a new account
    public function store(Request $request)
    {
        // Validate the input
        $request->validate([
            'name' => 'required', // name is required
        ]);

        // Create a new account and assign it to the logged-in user
        $account = new Account();
        $account->name = $request->name;
        $account->user_id = Auth::id();
        $account->save();

        // Redirect to the accounts list
        return redirect()->route('accounts.index');
    }

    // Show form to edit an account
    public function edit($id)
    {
        $account = Account::find($id);

        // Make sure the account belongs to the user
        if ($account->user_id != Auth::id()) {
            abort(403, 'Unauthorized action.');
        }

        return Inertia::render('accounts/edit', [
            'account' => $account,
        ]);
    }

    // Update an account
    public function update(Request $request, $id)
    {
        $account = Account::find($id);

        if ($account->user_id != Auth::id()) {
            abort(403, 'Unauthorized action.');
        }

        // Validate input
        $request->validate([
            'name' => 'required',
        ]);

        // Update the account
        $account->name = $request->name;
        $account->save();

        return redirect()->route('accounts.index');
    }

    // Delete an account
    public function destroy($id)
    {
        $account = Account::find($id);

        if ($account->user_id != Auth::id()) {
            abort(403, 'Unauthorized action.');
        }

        $account->delete();

        return redirect()->route('accounts.index');
    }
}
