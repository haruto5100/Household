"use client";

import { useAppState } from "@/hooks/useAppState";
import { formatMonthLabel, getPrevMonth, getNextMonth } from "@/lib/analysis";

export default function MonthSelector() {
    const { state, dispatch } = useAppState();

    const handlePrev = () => {
        dispatch({
            type: "SET_CURRENT_MONTH",
            payload: getPrevMonth(state.currentMonth),
        });
    };

    const handleNext = () => {
        dispatch({
            type: "SET_CURRENT_MONTH",
            payload: getNextMonth(state.currentMonth),
        });
    };

    return (
        <div className="flex items-center justify-center gap-4 py-3">
            <button
                onClick={handlePrev}
                className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
                aria-label="前月"
            >
                ◀
            </button>
            <span className="text-base font-semibold text-gray-700 min-w-[120px] text-center">
                {formatMonthLabel(state.currentMonth)}
            </span>
            <button
                onClick={handleNext}
                className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
                aria-label="翌月"
            >
                ▶
            </button>
        </div>
    );
}
