"use client";

import {
    createContext,
    useContext,
    useReducer,
    useEffect,
    useRef,
    ReactNode,
} from "react";
import {
    AppState,
    AppAction,
    Transaction,
    EXPENSE_CATEGORIES,
} from "@/types";
import { loadAppState, saveAppState, getInitialState } from "@/lib/storage";
import { generateId } from "@/lib/csvParser";

// ========== Reducer ==========
function appReducer(state: AppState, action: AppAction): AppState {
    switch (action.type) {
        case "INIT":
            return action.payload;

        case "SET_CURRENT_MONTH":
            return { ...state, currentMonth: action.payload };

        case "ADD_TRANSACTION":
            return {
                ...state,
                transactions: [...state.transactions, action.payload],
            };

        case "DELETE_TRANSACTION":
            return {
                ...state,
                transactions: state.transactions.filter(
                    (t) => t.id !== action.payload
                ),
            };

        case "IMPORT_TRANSACTIONS":
            return {
                ...state,
                transactions: [...state.transactions, ...action.payload],
            };

        case "ADD_FIXED_EXPENSE":
            return {
                ...state,
                fixedExpenses: [...state.fixedExpenses, action.payload],
            };

        case "DELETE_FIXED_EXPENSE":
            return {
                ...state,
                fixedExpenses: state.fixedExpenses.filter(
                    (f) => f.id !== action.payload
                ),
            };

        case "APPLY_FIXED_EXPENSES": {
            const month = action.payload;
            if (state.appliedFixedExpenseMonths.includes(month)) return state;

            const newTransactions: Transaction[] = state.fixedExpenses.map((f) => ({
                id: generateId(),
                date: `${month}-01`,
                type: "expense" as const,
                amount: f.amount,
                category: f.category,
                description: `[固定費] ${f.name}`,
            }));

            return {
                ...state,
                transactions: [...state.transactions, ...newTransactions],
                appliedFixedExpenseMonths: [
                    ...state.appliedFixedExpenseMonths,
                    month,
                ],
            };
        }

        case "SET_BUDGET": {
            const budgets = state.budgets.map((b) =>
                b.category === action.payload.category ? action.payload : b
            );
            // カテゴリが存在しなければ追加
            if (!budgets.find((b) => b.category === action.payload.category)) {
                budgets.push(action.payload);
            }
            return { ...state, budgets };
        }

        case "SET_MONTHLY_ASSET": {
            const assets = state.monthlyAssets.filter(
                (a) => a.month !== action.payload.month
            );
            assets.push(action.payload);
            assets.sort((a, b) => a.month.localeCompare(b.month));
            return { ...state, monthlyAssets: assets };
        }

        case "SET_SAVINGS_GOAL":
            return { ...state, savingsGoal: action.payload };

        default:
            return state;
    }
}

// ========== Context ==========
type AppContextType = {
    state: AppState;
    dispatch: React.Dispatch<AppAction>;
};

const AppContext = createContext<AppContextType | null>(null);

// ========== Provider ==========
export function AppProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(appReducer, getInitialState());
    const isInitialized = useRef(false);

    // 初回マウント時にLocalStorageから読み込み
    useEffect(() => {
        const saved = loadAppState();
        dispatch({ type: "INIT", payload: saved });
        isInitialized.current = true;
    }, []);

    // 固定費の自動適用（現在月に対して）
    useEffect(() => {
        if (
            isInitialized.current &&
            state.fixedExpenses.length > 0 &&
            !state.appliedFixedExpenseMonths.includes(state.currentMonth)
        ) {
            dispatch({ type: "APPLY_FIXED_EXPENSES", payload: state.currentMonth });
        }
    }, [
        state.currentMonth,
        state.fixedExpenses,
        state.appliedFixedExpenseMonths,
    ]);

    // 状態変更時にLocalStorageに保存
    useEffect(() => {
        if (isInitialized.current) {
            saveAppState(state);
        }
    }, [state]);

    return (
        <AppContext.Provider value={{ state, dispatch }}>
            {children}
        </AppContext.Provider>
    );
}

// ========== Hook ==========
export function useAppState() {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error("useAppState must be used within AppProvider");
    }
    return context;
}

// ========== ヘルパー: 初期budgetsを確保 ==========
export function ensureBudgets(state: AppState): AppState {
    if (!state.budgets || state.budgets.length === 0) {
        return {
            ...state,
            budgets: EXPENSE_CATEGORIES.map((cat) => ({ category: cat, amount: 0 })),
        };
    }
    return state;
}
