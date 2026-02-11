import { Transaction, ExpenseCategory, EXPENSE_CATEGORIES } from "@/types";

export type CsvParseResult = {
    transactions: Transaction[];
    errors: string[];
};

/**
 * CSVテキストをパースしてトランザクション配列に変換する
 *
 * 想定フォーマット:
 * date,type,amount,category,description
 * 2025-01-05,expense,1200,food,昼食
 */
export function parseCsv(csvText: string): CsvParseResult {
    const lines = csvText.trim().split("\n");
    const transactions: Transaction[] = [];
    const errors: string[] = [];

    if (lines.length < 2) {
        errors.push("CSVにヘッダーとデータが必要です");
        return { transactions, errors };
    }

    // ヘッダー検証
    const header = lines[0].trim().toLowerCase();
    if (!header.includes("date") || !header.includes("amount")) {
        errors.push("ヘッダーが不正です（date,type,amount,category,description が必要）");
        return { transactions, errors };
    }

    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        const parts = line.split(",").map((s) => s.trim());
        if (parts.length < 5) {
            errors.push(`行 ${i + 1}: カラム数が不足しています`);
            continue;
        }

        const [dateStr, typeStr, amountStr, categoryStr, ...descParts] = parts;
        const description = descParts.join(",");

        // 日付検証
        if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
            errors.push(`行 ${i + 1}: 日付形式が不正です (${dateStr})`);
            continue;
        }

        // 種別検証
        const type = typeStr === "income" ? "income" : typeStr === "expense" ? "expense" : null;
        if (!type) {
            errors.push(`行 ${i + 1}: 種別が不正です (${typeStr})`);
            continue;
        }

        // 金額検証
        const amount = Number(amountStr);
        if (isNaN(amount) || amount <= 0) {
            errors.push(`行 ${i + 1}: 金額が不正です (${amountStr})`);
            continue;
        }

        // カテゴリ検証
        const category = (EXPENSE_CATEGORIES as readonly string[]).includes(categoryStr)
            ? (categoryStr as ExpenseCategory)
            : "other";

        transactions.push({
            id: generateId(),
            date: dateStr,
            type,
            amount: Math.floor(amount),
            category,
            description: description || "",
        });
    }

    return { transactions, errors };
}

function generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

export { generateId };
