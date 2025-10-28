
import { useForm, Link } from '@inertiajs/react'

// TypeScript type definitions
type Expense = {
  id: number
  account_id: number
  category_id: number
  description: string
  date: string
  amount: number
}

type Account = { id: number; name: string }
type Category = { id: number; name: string }

interface ExpenseEditProps {
  expense: Expense
  accounts: Account[]
  categories: Category[]
}

export default function Edit({ expense, accounts, categories }: ExpenseEditProps) {
  // Step 1️⃣: Initialize form with current expense data
  const { data, setData, put, processing, errors } = useForm({
    account_id: expense.account_id,
    category_id: expense.category_id,
    description: expense.description,
    amount: expense.amount,
    date: expense.date,
  })

  // Step 2️⃣: Handle form submission (PUT request)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Send data to Laravel route: PUT /expenses/{id}
    put(`/expenses/${expense.id}`)
  }

  // ----------------------------------------------
  // 🧾 UI Rendering
  // ----------------------------------------------
  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto py-10 space-y-8 bg-white shadow rounded-xl p-6"
    >
      {/* Header */}
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-800">Edit Expense</h2>
        <p className="text-sm text-gray-500">
          Modify any field below and click “Save Changes”.
        </p>
      </div>

      {/* ACCOUNT FIELD */}
      <div>
        <label htmlFor="account_id" className="block text-sm font-medium text-gray-700">
          💳 Account
        </label>
        <select
          id="account_id"
          value={data.account_id}
          onChange={(e) => setData('account_id', Number(e.target.value))}
          className="mt-2 block w-full rounded-md border border-gray-300 p-2"
        >
          <option value={0}>-- Select Account --</option>
          {accounts.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
        {errors.account_id && <p className="text-sm text-red-600">{errors.account_id}</p>}
      </div>

      {/* CATEGORY FIELD */}
      <div>
        <label htmlFor="category_id" className="block text-sm font-medium text-gray-700">
          🗂 Category
        </label>
        <select
          id="category_id"
          value={data.category_id}
          onChange={(e) => setData('category_id', Number(e.target.value))}
          className="mt-2 block w-full rounded-md border border-gray-300 p-2"
        >
          <option value={0}>-- Select Category --</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        {errors.category_id && <p className="text-sm text-red-600">{errors.category_id}</p>}
      </div>

      {/* DESCRIPTION FIELD */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          📝 Description
        </label>
        <input
          id="description"
          type="text"
          value={data.description}
          onChange={(e) => setData('description', e.target.value)}
          className="mt-2 block w-full rounded-md border border-gray-300 p-2"
        />
        {errors.description && <p className="text-sm text-red-600">{errors.description}</p>}
      </div>

      {/* AMOUNT FIELD */}
      <div>
        <label htmlFor="amount" className="block text-sm font-medium text-gray-700">
          💰 Amount
        </label>
        <input
          id="amount"
          type="number"
          step="0.01"
          value={data.amount}
          onChange={(e) => setData('amount', parseFloat(e.target.value) || 0)}
          className="mt-2 block w-full rounded-md border border-gray-300 p-2"
        />
        {errors.amount && <p className="text-sm text-red-600">{errors.amount}</p>}
      </div>

      {/* DATE FIELD */}
      <div>
        <label htmlFor="date" className="block text-sm font-medium text-gray-700">
          📅 Date
        </label>
        <input
          id="date"
          type="date"
          value={data.date}
          onChange={(e) => setData('date', e.target.value)}
          className="mt-2 block w-full rounded-md border border-gray-300 p-2"
        />
        {errors.date && <p className="text-sm text-red-600">{errors.date}</p>}
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex justify-end gap-4 pt-4 border-t border-gray-200">
        <Link href="/expenses" className="rounded-md bg-gray-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-60">
          Cancel
        </Link>
        <button
          type="submit"
          disabled={processing}
          className="rounded-md bg-yellow-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-500 disabled:opacity-60"
        >
          {processing ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </form>
  )
}
