"use client";

type Props = {
    messages: string[];
};

export default function FeedbackMessage({ messages }: Props) {
    if (messages.length === 0) return null;

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
            <h3 className="text-sm font-semibold text-gray-500 mb-3">
                前月比較フィードバック
            </h3>
            <ul className="space-y-2">
                {messages.map((msg, i) => (
                    <li
                        key={i}
                        className="text-sm text-gray-700 bg-gray-50 rounded-lg px-3 py-2"
                    >
                        {msg}
                    </li>
                ))}
            </ul>
        </div>
    );
}
