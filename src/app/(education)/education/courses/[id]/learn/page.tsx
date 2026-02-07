"use client";
import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { courses } from '@/data/courses';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store/store';
import { ArrowLeft, CheckCircle, PlayCircle, Lock } from 'lucide-react';
import { Button } from '@/components/education/ui/Button';
import Link from 'next/link';
import { markCourseComplete, addToHistory } from '@/store/slices/educationSlice';

export default function LessonPlayerPage() {
    const params = useParams();
    const router = useRouter();
    const dispatch = useDispatch();
    const { isAuthenticated, enrolledCourses, completedCourses } = useSelector((state: RootState) => state.education.user);

    const courseId = params.id as string;
    const course = courses.find(c => c.id === courseId);

    // Auth Check & History Tracking
    useEffect(() => {
        if (!isAuthenticated) {
            router.push('/education/login');
        } else if (courseId) {
            dispatch(addToHistory(courseId));
        }
    }, [isAuthenticated, router, courseId, dispatch]);

    if (!isAuthenticated || !course) return null;

    const isCompleted = completedCourses.includes(courseId);

    const handleMarkComplete = () => {
        dispatch(markCourseComplete(courseId));
    };

    return (
        <div className="min-h-screen bg-neutral-900 text-white flex flex-col">
            {/* Player Header */}
            <header className="h-16 border-b border-white/10 flex items-center justify-between px-4 bg-neutral-900 shrink-0">
                <div className="flex items-center gap-4">
                    <Link href={`/education/courses/${courseId}`} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="font-bold text-sm md:text-base line-clamp-1">{course.title}</h1>
                        <p className="text-xs text-neutral-400 hidden md:block">{course.category}</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <Button
                        size="sm"
                        variant={isCompleted ? "primary" : "outline"}
                        className={isCompleted ? "bg-green-600 hover:bg-green-700 border-none" : "border-white/20 text-white hover:bg-white/10"}
                        onClick={handleMarkComplete}
                    >
                        {isCompleted ? (
                            <>
                                <CheckCircle size={16} className="mr-2" />
                                Completed
                            </>
                        ) : (
                            "Mark as Completed"
                        )}
                    </Button>
                </div>
            </header>

            {/* Main Content Area */}
            <div className="flex-1 overflow-hidden relative">
                <div className="absolute inset-0 bg-black flex items-center justify-center">
                    {/* YouTube Embed */}
                    <iframe
                        width="100%"
                        height="100%"
                        src={`https://www.youtube.com/embed/${course.videoId}?autoplay=1&modestbranding=1&rel=0`}
                        title="YouTube video player"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        className="w-full h-full"
                    ></iframe>
                </div>
            </div>
        </div>
    );
}
