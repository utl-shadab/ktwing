"use client";
import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { RootState } from '@/store/store';
import ProgressHeatmap from '@/components/education/dashboard/ProgressHeatmap';
import { Flame, Clock, Trophy, PlayCircle, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { courses } from '@/data/courses';

export default function DashboardPage() {
    const user = useSelector((state: RootState) => state.education.user);
    const { isAuthenticated } = user;
    const router = useRouter();

    useEffect(() => {
        // Protect route
        if (!isAuthenticated) {
            router.push('/education/login');
        }
    }, [isAuthenticated, router]);

    if (!isAuthenticated) return null;

    // Get courses from watch history
    const historyCourses = user.watchHistory
        .map(h => courses.find(c => c.id === h.courseId))
        .filter(c => c !== undefined) as typeof courses;

    const completedCount = user.completedCourses.length;
    const inProgressCount = historyCourses.length;

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-neutral-900">
                        Welcome back, {user?.name}
                    </h1>
                    <p className="text-neutral-500">
                        Keep up your learning streak!
                    </p>
                </div>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2 px-4 py-2 bg-orange-50 text-orange-600 rounded-lg border border-orange-100">
                        <Flame size={20} />
                        <span className="font-bold">3 Day Streak</span>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                        <PlayCircle size={24} />
                    </div>
                    <div>
                        <p className="text-neutral-500 text-sm">Courses in Progress</p>
                        <p className="text-2xl font-bold text-neutral-900">{inProgressCount}</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center">
                        <Clock size={24} />
                    </div>
                    <div>
                        <p className="text-neutral-500 text-sm">Hours Learned</p>
                        <p className="text-2xl font-bold text-neutral-900">-</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center">
                        <Trophy size={24} />
                    </div>
                    <div>
                        <p className="text-neutral-500 text-sm">Completed</p>
                        <p className="text-2xl font-bold text-neutral-900">{completedCount}</p>
                    </div>
                </div>
            </div>

            {/* Heatmap */}
            <ProgressHeatmap />

            {/* Continue Learning */}
            <div>
                <h2 className="text-xl font-bold text-neutral-900 mb-4">Continue Watching</h2>
                {historyCourses.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {historyCourses.map(course => (
                            <Link key={course.id} href={`/education/courses/${course.id}/learn`}>
                                <div className="group bg-white rounded-xl border border-neutral-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col">
                                    <div className="h-40 bg-neutral-200 relative overflow-hidden">
                                        {/* Placeholder Image */}
                                        <div className="absolute inset-0 bg-neutral-300 transition-transform duration-500 group-hover:scale-105" />
                                        {/* In real app, use next/image with course.thumbnail */}
                                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-2.5 py-1 rounded text-xs font-bold text-neutral-900 shadow-sm">
                                            {course.category}
                                        </div>
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                                            <PlayCircle size={48} className="text-white drop-shadow-lg" />
                                        </div>
                                    </div>
                                    <div className="p-6 flex flex-col flex-grow">
                                        <h3 className="font-bold text-lg text-neutral-900 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors">
                                            {course.title}
                                        </h3>
                                        <div className="flex justify-between items-center text-sm text-neutral-500 mt-auto pt-4 border-t border-neutral-100">
                                            <span>{course.duration}</span>
                                            <span className="text-blue-600 font-medium flex items-center gap-1">
                                                Resume <PlayCircle size={14} />
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-10 bg-neutral-50 rounded-2xl border border-neutral-100">
                        <p className="text-neutral-500 mb-4">You haven't started any courses yet.</p>
                        <Link href="/education/courses">
                            <button className="text-blue-600 font-medium hover:underline">
                                Browse Courses
                            </button>
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
