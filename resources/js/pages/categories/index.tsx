
import AppLayout from '@/layouts/app-layout'
import { Head, Link } from '@inertiajs/react'
import { CategoryTable } from '@/components/categories-table'

// Define props type
interface Category {
  id: number
  name: string
  created_at?: string
  updated_at?: string
}

interface CategoryPageProps {
  categories: Category[]
}

export default function CategoryIndex({ categories }: CategoryPageProps) {
  return (
    <AppLayout>
      {/* Sets browser tab title */}
      <Head title="Categories" />

      {/* Page Container */}
      <div className="flex flex-col flex-1 gap-6 p-6">

        {/* Header Section */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Categories</h1>
            <p className="text-sm text-gray-500">
              Manage and organize your spending categories here.
            </p>
          </div>

          {/* Add New Category Button */}
          <Link
            href="/categories/create"
            className="rounded-md bg-yellow-600 px-4 py-2 text-sm font-medium text-white hover:bg-yellow-500 focus:outline-none"
          >
            + Add New Category
          </Link>
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <CategoryTable categories={categories} />
        </div>
      </div>
    </AppLayout>
  )
}
