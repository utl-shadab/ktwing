"use client";
import React, { useState, useMemo } from 'react';
import { courses } from '@/data/courses';
import CourseCard from '@/components/education/CourseCard';
import { Search, Filter, BookOpen } from 'lucide-react';
import { Input } from '@/components/education/ui/Input';
import { Button } from '@/components/education/ui/Button';

export default function CourseListPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTab, setSelectedTab] = useState<'All' | 'Class 10' | 'Class 12'>('Class 12'); // Default to Class 12
    const [selectedSubject, setSelectedSubject] = useState('All');

    const subjects = ['All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Science', 'General'];

    const filteredCourses = useMemo(() => {
        return courses.filter(course => {
            const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                course.description.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesTab = selectedTab === 'All' || course.classLevel === selectedTab;
            const matchesSubject = selectedSubject === 'All' || course.subject === selectedSubject;

            return matchesSearch && matchesTab && matchesSubject;
        });
    }, [searchQuery, selectedTab, selectedSubject]);

    return (
        <div className="container mx-auto px-4 py-8 space-y-8">
            {/* Header & Tabs */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-neutral-900">Explore Courses</h1>
                    <p className="text-neutral-500 mt-2">One Shot full syllabus revisions for your Board Exams.</p>
                </div>

                {/* Tabs */}
                <div className="flex bg-neutral-100 p-1 rounded-xl">
                    {['Class 10', 'Class 12'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setSelectedTab(tab as any)}
                            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${selectedTab === tab
                                ? 'bg-white text-blue-600 shadow-sm'
                                : 'text-neutral-500 hover:text-neutral-700'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-2xl border border-neutral-200 shadow-sm">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={20} />
                    <Input
                        placeholder="Search for subjects..."
                        className="pl-10"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                {/* Filters - fixed legacy block */}
            </div>

            {/* Course Grid */}
            {filteredCourses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredCourses.map(course => (
                        <CourseCard key={course.id} course={course} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20">
                    <div className="flex flex-col items-center">
                        <p className="text-neutral-500 mb-4">No courses found matching your criteria.</p>
                        <Button
                            variant="outline"
                            onClick={() => { setSearchQuery(''); setSelectedSubject('All'); setSelectedTab('Class 12'); }}
                        >
                            Clear filters
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
