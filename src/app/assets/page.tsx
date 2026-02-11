"use client";

import { useAppState } from "@/hooks/useAppState";
import AssetManager from "@/components/assets/AssetManager";
import AssetTrendChart from "@/components/assets/AssetTrendChart";
import SavingsGoalManager from "@/components/assets/SavingsGoalManager";

export default function AssetsPage() {
    const { state, dispatch } = useAppState();

    const latestAsset =
        state.monthlyAssets.length > 0
            ? state.monthlyAssets[state.monthlyAssets.length - 1]
            : null;

    return (
        <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="text-lg font-bold text-gray-800">資産管理</h2>

            <AssetManager
                monthlyAssets={state.monthlyAssets}
                currentMonth={state.currentMonth}
                onSet={(asset) =>
                    dispatch({ type: "SET_MONTHLY_ASSET", payload: asset })
                }
            />

            <AssetTrendChart assets={state.monthlyAssets} />

            <SavingsGoalManager
                goal={state.savingsGoal}
                latestAsset={latestAsset}
                onSet={(goal) =>
                    dispatch({ type: "SET_SAVINGS_GOAL", payload: goal })
                }
            />
        </div>
    );
}
