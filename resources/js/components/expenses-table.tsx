import { type Expense } from '@/types/index';
import { Link, router } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

type ExpenseTableProps = {
  expenses: Expense[];
};

export function ExpenseTable({ expenses }: ExpenseTableProps) {
  // Function to handle expense deletion
  function handleDelete(id: number) {
    if (confirm('Are you sure you want to delete this expense?')) {
      router.delete(`/expenses/${id}`, {
        onSuccess: () => toast.success('Expense deleted successfully!'),
        onError: (error) => {
          toast.error('Failed to delete expense');
          console.error(error);
        },
      });
    }
  }

  return (
    <>
      <Toaster position="top-right" />

      {/* Header Section */}
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="sm:flex sm:items-center justify-between">
          <div>

          </div>
          <Link
            href="/expenses/create"
            className="inline-flex items-center rounded-md bg-yellow-600 px-3 py-2 text-sm font-semibold text-white hover:bg-green-500"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add Expense
          </Link>
        </div>

        {/* Table Section */}
        <div className="mt-8 overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-300 bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-3.5 px-4 text-left text-sm font-bold text-gray-900">Account</th>
                <th className="py-3.5 px-4 text-left text-sm font-bold text-gray-900">Category</th>
                <th className="py-3.5 px-4 text-left text-sm font-bold text-gray-900">Amount</th>
                <th className="py-3.5 px-4 text-left text-sm font-bold text-gray-900">Description</th>
                <th className="py-3.5 px-4 text-left text-sm font-bold text-gray-900">Date</th>
                <th className="py-3.5 px-4 text-right text-sm font-bold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {expenses.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-sm text-gray-500">
                    No expenses recorded yet.
                  </td>
                </tr>
              ) : (
                expenses.map((expense) => (
                  <tr key={expense.id}>
                    <td className="py-4 px-4 text-sm text-gray-900">{expense.account?.name ?? '—'}</td>
                    <td className="py-4 px-4 text-sm text-gray-900">{expense.category?.name ?? '—'}</td>
                    <td className="py-4 px-4 text-sm text-gray-900">₱{Number(expense.amount).toFixed(2)}</td>
                    <td className="py-4 px-4 text-sm text-gray-900">{expense.description}</td>
                    <td className="py-4 px-4 text-sm text-gray-900">{expense.date}</td>
                    <td className="py-4 px-4 text-sm text-right">
                      <div className="flex justify-end space-x-2">
                        <Link
                          href={`/expenses/${expense.id}/edit`}
                          className="text-indigo-600 hover:text-green-900"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(expense.id)}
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
