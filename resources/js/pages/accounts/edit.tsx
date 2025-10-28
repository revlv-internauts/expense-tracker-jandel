import { useForm, Link } from '@inertiajs/react'

export type Account = {
  id: number
  name: string
  created_at?: string
  updated_at?: string
}

interface AccountEditProps {
  account: Account
}

export default function EditAccount({ account }: AccountEditProps) {
  /**
   * Step 1: Initialize form with current account data
   * useForm automatically manages:
   * - input values
   * - validation errors (from backend)
   * - loading state (processing)
   */
  const { data, setData, put, processing, errors } = useForm({
    name: account.name || '',
  })

  /**
   * Step 2: Handle form submission
   * Prevents the default page refresh
   * Sends the updated data to Laravel (PUT /accounts/{id})
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    put(`/accounts/${account.id}`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-white shadow rounded-xl p-8 mt-10 space-y-6"
    >
      {/* Header */}
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-800">Edit Account</h2>
        <p className="text-sm text-gray-500">
          Update the account name below and click “Save”.
        </p>
      </div>

      {/* Account Name Input */}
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
