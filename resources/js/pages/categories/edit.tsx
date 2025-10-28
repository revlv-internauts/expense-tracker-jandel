
import { useForm, Link } from '@inertiajs/react'

// Define the Category type
type Category = {
  id: number
  name: string
  created_at?: string
  updated_at?: string
}

interface CategoryEditProps {
  category: Category
}

export default function Edit({ category }: CategoryEditProps) {
  // Step 1️⃣: Initialize form with existing category data
  const { data, setData, put, processing, errors } = useForm({
    name: category.name ?? '',
  })

  // Step 2️⃣: Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // PUT request to Laravel backend
    // Inertia automatically handles redirects and validation
    put(`/categories/${category.id}`)
  }

  // ----------------------------------------------
  // 🧾 UI Rendering
  // ----------------------------------------------
  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl mx-auto py-10 space-y-8 bg-white shadow rounded-xl p-6"
    >
      {/* Header Section */}
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-800">Edit Category</h2>
        <p className="text-sm text-gray-500">
          Update the category name below and click “Save” to apply changes.
        </p>
      </div>

      {/* Input Field */}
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
        {/* Inline validation message */}
        {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
      </div>

      {/* Buttons */}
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
