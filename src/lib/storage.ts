import { AppState, EXPENSE_CATEGORIES } from "@/types";
import { format } from "date-fns";

const STORAGE_KEY = "household-insight-data";

export function getInitialState(): AppState {
    return {
        transactions: [],
        fixedExpenses: [],
        budgets: EXPENSE_CATEGORIES.map((cat) => ({ category: cat, amount: 0 })),
        monthlyAssets: [],
        savingsGoal: null,
        currentMonth: format(new Date(), "yyyy-MM"),
        appliedFixedExpenseMonths: [],
    };
}

export function loadAppState(): AppState {
    if (typeof window === "undefined") return getInitialState();

    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return getInitialState();

        const parsed = JSON.parse(saved) as AppState;
        // currentMonth はセッションごとに今日の月にリセット
        parsed.currentMonth = format(new Date(), "yyyy-MM");

        // budgets が未設定の場合は初期化
        if (!parsed.budgets || parsed.budgets.length === 0) {
            parsed.budgets = EXPENSE_CATEGORIES.map((cat) => ({
                category: cat,
                amount: 0,
            }));
        }

        return parsed;
    } catch {
        return getInitialState();
    }
}

export function saveAppState(state: AppState): void {
    if (typeof window === "undefined") return;

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
        console.error("LocalStorageへの保存に失敗しました");
    }
}
