"use client";
import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import clsx from 'clsx';

export default function ProgressHeatmap() {
    // In a real app, this would come from the store's activityLog
    // For now, we mock some data to visual the heatmap
    const generateMockData = () => {
        const data = [];
        const today = new Date();
        for (let i = 0; i < 365; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            // Random activity level 0-4
            const count = Math.random() > 0.7 ? Math.floor(Math.random() * 5) : 0;
            data.push({ date, count });
        }
        return data.reverse();
    };

    const data = generateMockData();

    const getIntensityClass = (count: number) => {
        if (count === 0) return 'bg-neutral-100';
        if (count === 1) return 'bg-blue-200';
        if (count === 2) return 'bg-blue-400';
        if (count === 3) return 'bg-blue-600';
        return 'bg-blue-800';
    };

    return (
        <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm overflow-hidden">
            <h3 className="text-lg font-bold text-neutral-900 mb-4">Learning Activity</h3>

            <div className="flex gap-1 overflow-x-auto pb-2 scrollbar-hide">
                <div className="grid grid-rows-7 grid-flow-col gap-1">
                    {data.map((day, i) => (
                        <div
                            key={i}
                            className={clsx(
                                "w-3 h-3 rounded-sm transition-colors hover:ring-1 hover:ring-neutral-400",
                                getIntensityClass(day.count)
                            )}
                            title={`${day.date.toLocaleDateString()}: ${day.count} lessons`}
                        />
                    ))}
                </div>
            </div>

            <div className="flex items-center justify-end gap-2 mt-4 text-xs text-neutral-500">
                <span>Less</span>
                <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-sm bg-neutral-100" />
                    <div className="w-3 h-3 rounded-sm bg-blue-200" />
                    <div className="w-3 h-3 rounded-sm bg-blue-400" />
                    <div className="w-3 h-3 rounded-sm bg-blue-600" />
                    <div className="w-3 h-3 rounded-sm bg-blue-800" />
                </div>
                <span>More</span>
            </div>
        </div>
    );
}
