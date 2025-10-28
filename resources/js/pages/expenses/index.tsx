import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { ExpenseTable } from '@/components/expenses-table';

export interface Expense {
  id: number;
  description: string;
  amount: number;
  date: string;
  category_id?: number;
  account_id?: number;
}

interface ExpensePageProps {
  expenses: Expense[];
}

export default function ExpenseIndex({ expenses }: ExpensePageProps) {
  // ✅ Calculate total
  const totalAmount = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount || 0),
    0
  );

  return (
    <AppLayout>
      <Head title="Expenses" />

      {/* Main page content */}
      <div className="flex flex-col min-h-screen">
        {/* Content area */}
        <div className="flex-1 p-6 space-y-6 pb-24">
          <h1 className="text-2xl font-semibold text-gray-900">Expenses</h1>
            <p className="text-sm text-gray-500">
              Track, manage, and analyze your spending.
            </p>
          {/* Table */}
          <ExpenseTable expenses={expenses} />
        </div>

        {/* ✅ Sticky Footer Total */}
        <footer className="fixed bottom-0 left-64 right-0 bg-yellow-600 text-white shadow-lg py-4 px-8 flex justify-end z-50">
          <p className="text-lg font-medium">
            Total Expenses:{' '}
            <span className="font-bold">
              ₱
              {totalAmount.toLocaleString(undefined, {
                minimumFractionDigits: 2,
              })}
            </span>
          </p>
        </footer>
      </div>
    </AppLayout>
  );
}