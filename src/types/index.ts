// ========== カテゴリ ==========
export const EXPENSE_CATEGORIES = [
    "food",
    "housing",
    "entertainment",
    "transportation",
    "other",
] as const;

export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

export const CATEGORY_LABELS: Record<string, string> = {
    food: "食費",
    housing: "住居",
    entertainment: "娯楽",
    transportation: "交通",
    other: "その他",
};

export const CATEGORY_COLORS: Record<string, string> = {
    food: "#f97316",
    housing: "#3b82f6",
    entertainment: "#a855f7",
    transportation: "#22c55e",
    other: "#6b7280",
};

// ========== トランザクション ==========
export type TransactionType = "income" | "expense";

export type Transaction = {
    id: string;
    date: string; // YYYY-MM-DD
    type: TransactionType;
    amount: number;
    category: ExpenseCategory;
    description: string;
};

// ========== 固定費 ==========
export type FixedExpense = {
    id: string;
    name: string;
    amount: number;
    category: ExpenseCategory;
};

// ========== 予算 ==========
export type Budget = {
    category: ExpenseCategory;
    amount: number;
};

// ========== 資産 ==========
export type MonthlyAsset = {
    month: string; // YYYY-MM
    amount: number;
};

// ========== 貯金目標 ==========
export type SavingsGoal = {
    name: string;
    targetAmount: number;
};

// ========== アプリ全体の状態 ==========
export type AppState = {
    transactions: Transaction[];
    fixedExpenses: FixedExpense[];
    budgets: Budget[];
    monthlyAssets: MonthlyAsset[];
    savingsGoal: SavingsGoal | null;
    currentMonth: string; // YYYY-MM
    appliedFixedExpenseMonths: string[];
};

// ========== アクション ==========
export type AppAction =
    | { type: "INIT"; payload: AppState }
    | { type: "SET_CURRENT_MONTH"; payload: string }
    | { type: "ADD_TRANSACTION"; payload: Transaction }
    | { type: "DELETE_TRANSACTION"; payload: string }
    | { type: "IMPORT_TRANSACTIONS"; payload: Transaction[] }
    | { type: "ADD_FIXED_EXPENSE"; payload: FixedExpense }
    | { type: "DELETE_FIXED_EXPENSE"; payload: string }
    | { type: "APPLY_FIXED_EXPENSES"; payload: string }
    | { type: "SET_BUDGET"; payload: Budget }
    | { type: "SET_MONTHLY_ASSET"; payload: MonthlyAsset }
    | { type: "SET_SAVINGS_GOAL"; payload: SavingsGoal | null };
