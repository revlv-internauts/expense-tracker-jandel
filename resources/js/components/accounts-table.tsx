import { Link, router } from '@inertiajs/react';
import toast, { Toaster } from 'react-hot-toast';
import { Plus } from 'lucide-react';
import { type Account } from '@/types/index';

type AccountTableProps = {
  accounts: Account[];
};

export function AccountTable({ accounts }: AccountTableProps) {
  // Function to delete an account
  function handleDelete(id: number) {
    if (confirm('Are you sure you want to delete this account?')) {
      router.delete(`/accounts/${id}`, {
      });
    }
  }

  return (
    <>
      <Toaster position="top-right" />

      {/* Header */}
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="sm:flex sm:items-center justify-between">
          <div>
        
          </div>

        </div>

        {/* Table */}
        <div className="mt-8 overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-300 bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-3.5 px-4 text-left text-sm font-bold text-gray-900">Name</th>
                <th className="py-3.5 px-4 text-right text-sm font-bold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {accounts.length === 0 ? (
                <tr>
                  <td colSpan={2} className="py-6 text-center text-sm text-gray-500">
                    No accounts yet.
                  </td>
                </tr>
              ) : (
                accounts.map((account) => (
                  <tr key={account.id}>
                    <td className="py-4 px-4 text-sm text-gray-900">{account.name}</td>
                    <td className="py-4 px-4 text-right text-sm">
                      <div className="flex justify-end space-x-2">
                        <Link
                          href={`/accounts/${account.id}/edit`}
                          className="text-indigo-600 hover:text-indigo-900"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(account.id)}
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
