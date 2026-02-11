"use client";

import { useMemo } from "react";
import { useAppState } from "@/hooks/useAppState";
import MonthlySummary from "@/components/dashboard/MonthlySummary";
import ExpensePieChart from "@/components/dashboard/ExpensePieChart";
import MonthlyTrendChart from "@/components/dashboard/MonthlyTrendChart";
import BudgetProgress from "@/components/dashboard/BudgetProgress";
import FeedbackMessage from "@/components/dashboard/FeedbackMessage";
import {
  getTransactionsForMonth,
  getMonthlyIncome,
  getMonthlyExpense,
  getExpenseByCategory,
  getBudgetProgress,
  generateFeedback,
  getPrevMonth,
} from "@/lib/analysis";

export default function DashboardPage() {
  const { state } = useAppState();

  const monthTx = useMemo(
    () => getTransactionsForMonth(state.transactions, state.currentMonth),
    [state.transactions, state.currentMonth]
  );

  const prevMonthTx = useMemo(
    () =>
      getTransactionsForMonth(
        state.transactions,
        getPrevMonth(state.currentMonth)
      ),
    [state.transactions, state.currentMonth]
  );

  const income = useMemo(() => getMonthlyIncome(monthTx), [monthTx]);
  const expense = useMemo(() => getMonthlyExpense(monthTx), [monthTx]);
  const categoryData = useMemo(
    () => getExpenseByCategory(monthTx),
    [monthTx]
  );
  const budgetProgress = useMemo(
    () => getBudgetProgress(monthTx, state.budgets),
    [monthTx, state.budgets]
  );
  const feedback = useMemo(
    () => generateFeedback(monthTx, prevMonthTx),
    [monthTx, prevMonthTx]
  );

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      <h2 className="text-lg font-bold text-gray-800">ダッシュボード</h2>

      <MonthlySummary income={income} expense={expense} />

      <FeedbackMessage messages={feedback} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ExpensePieChart data={categoryData} />
        <BudgetProgress items={budgetProgress} />
      </div>

      <MonthlyTrendChart
        transactions={state.transactions}
        currentMonth={state.currentMonth}
      />
    </div>
  );
}
