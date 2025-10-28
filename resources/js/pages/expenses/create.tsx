import { useForm, Link } from '@inertiajs/react'


export default function CreateExpense({
  accounts,
  categories,
}: {
  accounts: { id: number; name: string }[]
  categories: { id: number; name: string }[]
}) {
  // 🔹 Step 1: Initialize form data with default values
  const { data, setData, post, processing, errors } = useForm({
    account_id: 0,
    category_id: 0,
    description: '',
    amount: '',
    date: '',
  })

  // 🔹 Step 2: Handle form submission
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    post('/expenses') // Send data to Laravel route: POST /expenses
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto py-10 space-y-6 bg-white rounded-xl shadow p-6"
    >
      {/* Header */}
      <div className="text-center">
        <h2 className="text-lg font-semibold text-gray-800">Add New Expense</h2>
        <p className="text-sm text-gray-500">
          Fill out the form below to record your expense.
        </p>
      </div>

      {/* ACCOUNT SELECTION */}
      <div>
        <label htmlFor="account_id" className="block text-sm font-medium text-gray-700">
          Account
        </label>
        <select
          id="account_id"
          value={data.account_id}
          onChange={(e) => setData('account_id', Number(e.target.value))}
          className="mt-2 block w-full rounded-md border border-gray-300 p-2 focus:border-yellow-500 focus:ring-yellow-500"
        >
          <option value={0}>-- Select Account --</option>
          {accounts.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
        {errors.account_id && (
          <p className="text-sm text-red-600 mt-1">{errors.account_id}</p>
        )}
      </div>

      {/* CATEGORY SELECTION */}
      <div>
        <label htmlFor="category_id" className="block text-sm font-medium text-gray-700">
          Category
        </label>
        <select
          id="category_id"
          value={data.category_id}
          onChange={(e) => setData('category_id', Number(e.target.value))}
          className="mt-2 block w-full rounded-md border border-gray-300 p-2 focus:border-yellow-500 focus:ring-yellow-500"
        >
          <option value={0}>-- Select Category --</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        {errors.category_id && (
          <p className="text-sm text-red-600 mt-1">{errors.category_id}</p>
        )}
      </div>

      {/* DESCRIPTION INPUT */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          Description
        </label>
        <input
          id="description"
          type="text"
          value={data.description}
          onChange={(e) => setData('description', e.target.value)}
          className="mt-2 block w-full rounded-md border border-gray-300 p-2 focus:border-yellow-500 focus:ring-yellow-500"
        />
        {errors.description && (
          <p className="text-sm text-red-600 mt-1">{errors.description}</p>
        )}
      </div>

      {/* AMOUNT INPUT */}
      <div>
        <label htmlFor="amount" className="block text-sm font-medium text-gray-700">
          Amount
        </label>
        <input
          id="amount"
          type="number"
          step="0.01"
          value={data.amount}
          onChange={(e) => setData('amount', e.target.value)}
          className="mt-2 block w-full rounded-md border border-gray-300 p-2 focus:border-yellow-500 focus:ring-yellow-500"
        />
        {errors.amount && (
          <p className="text-sm text-red-600 mt-1">{errors.amount}</p>
        )}
      </div>

      {/* DATE INPUT */}
      <div>
        <label htmlFor="date" className="block text-sm font-medium text-gray-700">
          Date
        </label>
        <input
          id="date"
          type="date"
          value={data.date}
          onChange={(e) => setData('date', e.target.value)}
          className="mt-2 block w-full rounded-md border border-gray-300 p-2 focus:border-yellow-500 focus:ring-yellow-500"
        />
        {errors.date && <p className="text-sm text-red-600 mt-1">{errors.date}</p>}
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex justify-end gap-4 pt-4 border-t border-gray-200">
        <Link
          href="/expenses"
          className="rounded-md bg-gray-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-60"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={processing}
          className="rounded-md bg-yellow-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-500 disabled:opacity-60"
        >
          {processing ? 'Saving...' : 'Save'}
        </button>
      </div>
    </form>
  )
}
