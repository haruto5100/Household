import {
    Transaction,
    ExpenseCategory,
    CATEGORY_LABELS,
    Budget,
} from "@/types";

/**
 * 指定月のトランザクションをフィルタリング
 */
export function getTransactionsForMonth(
    transactions: Transaction[],
    month: string
): Transaction[] {
    return transactions.filter((t) => t.date.startsWith(month));
}

/**
 * 月間収入合計
 */
export function getMonthlyIncome(transactions: Transaction[]): number {
    return transactions
        .filter((t) => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0);
}

/**
 * 月間支出合計
 */
export function getMonthlyExpense(transactions: Transaction[]): number {
    return transactions
        .filter((t) => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0);
}

/**
 * カテゴリ別支出集計
 */
export function getExpenseByCategory(
    transactions: Transaction[]
): { category: ExpenseCategory; label: string; amount: number }[] {
    const expenses = transactions.filter((t) => t.type === "expense");
    const categoryMap = new Map<ExpenseCategory, number>();

    for (const t of expenses) {
        categoryMap.set(t.category, (categoryMap.get(t.category) || 0) + t.amount);
    }

    return Array.from(categoryMap.entries())
        .map(([category, amount]) => ({
            category,
            label: CATEGORY_LABELS[category] || category,
            amount,
        }))
        .sort((a, b) => b.amount - a.amount);
}

/**
 * 日別支出集計
 */
export function getDailyExpenses(
    transactions: Transaction[]
): Map<string, number> {
    const dailyMap = new Map<string, number>();

    for (const t of transactions) {
        if (t.type === "expense") {
            dailyMap.set(t.date, (dailyMap.get(t.date) || 0) + t.amount);
        }
    }

    return dailyMap;
}

/**
 * 予算進捗計算
 */
export function getBudgetProgress(
    transactions: Transaction[],
    budgets: Budget[]
): {
    category: ExpenseCategory;
    label: string;
    budget: number;
    spent: number;
    percentage: number;
    status: "safe" | "warning" | "danger";
}[] {
    const expenseByCategory = getExpenseByCategory(transactions);

    return budgets
        .filter((b) => b.amount > 0)
        .map((b) => {
            const spent =
                expenseByCategory.find((e) => e.category === b.category)?.amount || 0;
            const percentage = b.amount > 0 ? (spent / b.amount) * 100 : 0;
            let status: "safe" | "warning" | "danger" = "safe";
            if (percentage >= 100) status = "danger";
            else if (percentage >= 80) status = "warning";

            return {
                category: b.category,
                label: CATEGORY_LABELS[b.category] || b.category,
                budget: b.amount,
                spent,
                percentage: Math.min(percentage, 100),
                status,
            };
        });
}

/**
 * 前月比較フィードバック生成
 */
export function generateFeedback(
    currentMonthTx: Transaction[],
    prevMonthTx: Transaction[]
): string[] {
    const messages: string[] = [];

    const currentExpense = getMonthlyExpense(currentMonthTx);
    const prevExpense = getMonthlyExpense(prevMonthTx);
    const currentIncome = getMonthlyIncome(currentMonthTx);
    const prevIncome = getMonthlyIncome(prevMonthTx);

    if (prevExpense > 0 && currentExpense > 0) {
        const expenseDiff = currentExpense - prevExpense;
        const expenseRate = Math.round(
            (Math.abs(expenseDiff) / prevExpense) * 100
        );

        if (expenseDiff < 0) {
            messages.push(`🎉 先月より支出が${expenseRate}%減りました！`);
        } else if (expenseDiff > 0) {
            messages.push(
                `📊 支出が先月より¥${expenseDiff.toLocaleString()}増えています`
            );
        } else {
            messages.push("📊 支出は先月と同額です");
        }
    }

    if (prevIncome > 0 && currentIncome > 0) {
        const incomeDiff = currentIncome - prevIncome;
        if (incomeDiff > 0) {
            messages.push(
                `💰 収入が先月より¥${incomeDiff.toLocaleString()}増えました！`
            );
        }
    }

    // カテゴリ別の変化
    const currentByCategory = getExpenseByCategory(currentMonthTx);
    const prevByCategory = getExpenseByCategory(prevMonthTx);

    for (const current of currentByCategory) {
        const prev = prevByCategory.find((p) => p.category === current.category);
        if (prev && prev.amount > 0) {
            const diff = current.amount - prev.amount;
            if (diff > 5000) {
                messages.push(
                    `⚠️ ${current.label}が先月より¥${diff.toLocaleString()}増えています`
                );
            } else if (diff < -5000) {
                messages.push(
                    `✨ ${current.label}を¥${Math.abs(diff).toLocaleString()}節約しました！`
                );
            }
        }
    }

    if (messages.length === 0 && prevExpense === 0 && prevIncome === 0) {
        messages.push("📝 先月のデータがありません。今月から記録を始めましょう！");
    }

    return messages;
}

/**
 * 金額フォーマット
 */
export function formatYen(amount: number): string {
    return `¥${amount.toLocaleString("ja-JP")}`;
}

/**
 * 月ラベル（例：2025年1月）
 */
export function formatMonthLabel(month: string): string {
    const [year, m] = month.split("-");
    return `${year}年${parseInt(m)}月`;
}

/**
 * 前月を取得
 */
export function getPrevMonth(month: string): string {
    const [year, m] = month.split("-").map(Number);
    const d = new Date(year, m - 2, 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

/**
 * 翌月を取得
 */
export function getNextMonth(month: string): string {
    const [year, m] = month.split("-").map(Number);
    const d = new Date(year, m, 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}
