"use client";

import { useMemo } from "react";
import { useAppState } from "@/hooks/useAppState";
import ExpenseCalendar from "@/components/calendar/ExpenseCalendar";
import { getTransactionsForMonth } from "@/lib/analysis";

export default function CalendarPage() {
    const { state } = useAppState();

    const monthTx = useMemo(
        () => getTransactionsForMonth(state.transactions, state.currentMonth),
        [state.transactions, state.currentMonth]
    );

    return (
        <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="text-lg font-bold text-gray-800">カレンダー</h2>
            <ExpenseCalendar
                transactions={monthTx}
                currentMonth={state.currentMonth}
            />
        </div>
    );
}
