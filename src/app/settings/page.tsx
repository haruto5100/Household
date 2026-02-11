"use client";

import { useAppState } from "@/hooks/useAppState";
import FixedExpenseManager from "@/components/settings/FixedExpenseManager";
import BudgetManager from "@/components/settings/BudgetManager";

export default function SettingsPage() {
    const { state, dispatch } = useAppState();

    return (
        <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="text-lg font-bold text-gray-800">固定費・予算設定</h2>

            <FixedExpenseManager
                fixedExpenses={state.fixedExpenses}
                onAdd={(fe) =>
                    dispatch({ type: "ADD_FIXED_EXPENSE", payload: fe })
                }
                onDelete={(id) =>
                    dispatch({ type: "DELETE_FIXED_EXPENSE", payload: id })
                }
            />

            <BudgetManager
                budgets={state.budgets}
                onSet={(budget) =>
                    dispatch({ type: "SET_BUDGET", payload: budget })
                }
            />
        </div>
    );
}
