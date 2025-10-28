
import { useForm, Link } from '@inertiajs/react'

type Category = {
  id?: number
  name: string
  created_at?: string
  updated_at?: string
}

export default function Create() {
  // Step 1️⃣: Initialize form state using useForm()
  // This automatically tracks:
  // - form inputs (data)
  // - validation errors (errors)
  // - submission status (processing)
  const { data, setData, post, processing, errors } = useForm<Category>({
    name: '',
  })

  // Step 2️⃣: Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Send data to Laravel route /categories
    // Inertia automatically handles redirects and validation errors
    post('/categories')
  }

  // ----------------------------------------------
  // Rendering
  // ----------------------------------------------
  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl mx-auto py-10 space-y-8 bg-white shadow rounded-xl p-6"
    >
      {/* Header Section */}
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-800">Create New Category</h2>
        <p className="text-sm text-gray-500">
          Fill in the field below to add a new category.
        </p>
      </div>

      {/* Category Name Input */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">
          🏷️ Category Name
        </label>
        <input
          id="name"
          type="text"
          value={data.name}
          onChange={(e) => setData('name', e.target.value)}
          className="mt-2 block w-full rounded-md border border-gray-300 p-2 text-gray-900 focus:border-yellow-500 focus:ring-yellow-500"
        />
        {/* Inline Validation Message */}
        {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
        <Link
          href="/categories"
          className="rounded-md bg-gray-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-60"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={processing}
          className="rounded-md bg-yellow-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-green-500 disabled:opacity-60"
        >
          {processing ? 'Saving...' : 'Save'}
        </button>
      </div>
    </form>
  )
}
