import { useForm, Link } from '@inertiajs/react'

/**
 * 🏦 Create Account Page
 * ------------------------------
 * This page lets users add a new account (e.g., Cash, Bank, Credit Card).
 * It uses Inertia’s useForm() hook to handle:
 *  - Input data
 *  - Form submission
 *  - Validation errors (from Laravel backend)
 */
export default function CreateAccount() {
  // 🔹 Step 1: Setup form state using useForm()
  // - "data" stores the field values
  // - "setData" updates them
  // - "post" submits them to the backend
  // - "errors" holds validation messages
  const { data, setData, post, processing, errors } = useForm({
    name: '',
  })

  // 🔹 Step 2: Handle form submission
  // Prevent page reload and send data to the backend
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    post('/accounts')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-white shadow rounded-xl p-8 mt-10 space-y-6"
    >
      {/* Header */}
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-800">Create New Account</h2>
        <p className="text-sm text-gray-500">
          Enter a name for your account below.
        </p>
      </div>

      {/* Input Field */}
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Account Name
        </label>
        <input
          id="name"
          type="text"
          value={data.name}
          onChange={(e) => setData('name', e.target.value)}
          className="w-full rounded-md border border-gray-300 p-2 focus:border-yellow-500 focus:ring-yellow-500"
        />
        {/* Display validation error if backend returns one */}
        {errors.name && (
          <p className="text-sm text-red-600 mt-1">{errors.name}</p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-4 pt-4 border-t border-gray-200">
        <Link
          href="/accounts"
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
