"use client";
import React from 'react';
import Link from 'next/link';
import { Course } from '@/data/courses';
import { Clock, BookOpen, Star, User } from 'lucide-react';
import { Button } from '@/components/education/ui/Button';

// Extend the interface to match mock data
interface CourseCardProps {
    course: any; // Using any for speed, ideally proper type
}

export default function CourseCard({ course }: CourseCardProps) {
    return (
        <div className="group bg-white rounded-2xl border border-neutral-200 overflow-hidden hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 flex flex-col h-full">
            {/* Thumbnail */}
            <div className="h-48 bg-neutral-200 relative overflow-hidden">
                {/* Placeholder Image */}
                <div className="absolute inset-0 bg-neutral-300 transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-2.5 py-1 rounded text-xs font-bold text-neutral-900 shadow-sm">
                    {course.category}
                </div>
                <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur px-2 py-1 rounded text-xs font-medium text-white flex items-center gap-1">
                    <Star size={12} className="text-yellow-400 fill-yellow-400" />
                    {course.rating}
                </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-neutral-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {course.title}
                </h3>
                <p className="text-neutral-500 text-sm mb-4 line-clamp-2 flex-grow">
                    {course.description}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-4 text-xs text-neutral-500 mb-6">
                    <div className="flex items-center gap-1">
                        <User size={14} />
                        <span>{course.instructor}</span>
                    </div>
                </div>

                <div className="flex items-center justify-between text-xs text-neutral-500 mb-6 border-t border-neutral-100 pt-4">
                    <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{course.duration}</span>
                    </div>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between mt-auto">
                    <span className="text-lg font-bold text-green-600">Free</span>
                    <Link href={`/education/courses/${course.id}`}>
                        <Button variant="secondary" size="sm" className="rounded-full">
                            Start Learning
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
