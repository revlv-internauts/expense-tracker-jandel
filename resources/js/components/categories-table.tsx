import { type Category } from '@/types/accounts';
import { Link, router } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

type CategoryTableProps = {
  categories: Category[];
};

export function CategoryTable({ categories }: CategoryTableProps) {
  // Handle category deletion
  function handleDelete(id: number) {
    if (confirm('Are you sure you want to delete this category?')) {
      router.delete(`/categories/${id}`, {
      });
    }
  }

  return (
    <>
      <Toaster position="top-right" />

      <div className="px-4 sm:px-6 lg:px-8">
        {/* Header Section */}


        {/* Table Section */}
        <div className="mt-8 overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-300 bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-3.5 px-4 text-left text-sm font-bold text-gray-900">Name</th>
                <th className="py-3.5 px-4 text-right text-sm font-bold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {categories.length === 0 ? (
                <tr>
                  <td colSpan={2} className="py-6 text-center text-sm text-gray-500">
                    No categories yet.
                  </td>
                </tr>
              ) : (
                categories.map((category) => (
                  <tr key={category.id}>
                    <td className="py-4 px-4 text-sm text-gray-900">{category.name}</td>
                    <td className="py-4 px-4 text-sm text-right">
                      <div className="flex justify-end space-x-2">
                        <Link
                          href={`/categories/${category.id}/edit`}
                          className="text-indigo-600 hover:text-green-900"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(category.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
