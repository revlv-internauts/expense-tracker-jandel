import AppLayout from '@/layouts/app-layout'
import { Head, Link } from '@inertiajs/react'
import { AccountTable } from '@/components/accounts-table'
import { type Account } from '@/types'


interface AccountPageProps {
  accounts: Account[]
}

export default function AccountIndex({ accounts }: AccountPageProps) {
  return (
    <AppLayout>
      {/* Sets the page title in browser tab */}
      <Head title="Accounts" />

      <div className="flex flex-col flex-1 h-full gap-6 p-6">
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">Accounts</h1>
            <p className="text-sm text-gray-500">
              Manage and organize your financial accounts here.
            </p>
          </div>

          {/* Create Button */}
          <Link
            href="/accounts/create"
            className="rounded-md bg-yellow-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-500 focus:outline-none"
          >
            + Add New Account
          </Link>
        </div>

        {/* Main Content: Accounts Table */}
        <div className="bg-white shadow-sm rounded-xl p-4">
          <AccountTable accounts={accounts} />
        </div>
      </div>
    </AppLayout>
  )
}
