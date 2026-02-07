"use client";
import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { courses } from '@/data/courses';
import { Button } from '@/components/education/ui/Button';
import { useDispatch, useSelector } from 'react-redux';
import { enrollCourse } from '@/store/slices/educationSlice';
import { RootState } from '@/store/store';
import { Clock, BookOpen, User, Star, CheckCircle, PlayCircle, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function CourseDetailPage() {
    const params = useParams();
    const router = useRouter();
    const dispatch = useDispatch();
    const { isAuthenticated, enrolledCourses } = useSelector((state: RootState) => state.education.user);

    const courseId = params.id as string;
    const course = courses.find(c => c.id === courseId);

    const isEnrolled = enrolledCourses.includes(courseId);

    if (!course) {
        return (
            <div className="flex flex-col items-center justify-center py-32 space-y-4">
                <h1 className="text-3xl font-bold text-neutral-900">Course Not Found</h1>
                <Link href="/education/courses">
                    <Button variant="outline">Browse Courses</Button>
                </Link>
            </div>
        );
    }

    const handleEnroll = () => {
        if (!isAuthenticated) {
            router.push('/education/login');
            return;
        }
        dispatch(enrollCourse(course.id));
        router.push('/education/dashboard');
    };

    return (
        <div className="space-y-12">
            {/* Header Hero */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <div className="flex items-center gap-2">
                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                            {course.category}
                        </span>
                        <div className="flex items-center text-yellow-500 gap-1 text-sm font-bold">
                            <Star size={16} fill="currentColor" />
                            <span>{course.rating}</span>
                            <span className="text-neutral-400 font-normal">({course.students} students)</span>
                        </div>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 leading-tight">
                        {course.title}
                    </h1>

                    <p className="text-lg text-neutral-600 leading-relaxed">
                        {course.description}
                    </p>

                    <div className="flex flex-wrap gap-6 text-sm text-neutral-600 font-medium">
                        <div className="flex items-center gap-2">
                            <User size={18} className="text-neutral-400" />
                            {course.instructor}
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock size={18} className="text-neutral-400" />
                            {course.duration}
                        </div>
                    </div>

                    <div className="pt-4 flex items-center gap-4">
                        {isEnrolled ? (
                            <Link href={`/education/courses/${course.id}/learn`}>
                                <Button size="lg" className="rounded-full px-8">
                                    <PlayCircle size={20} className="mr-2" />
                                    Continue Learning
                                </Button>
                            </Link>
                        ) : (
                            <Button size="lg" className="rounded-full px-8" onClick={handleEnroll}>
                                Start Learning - Free
                            </Button>
                        )}

                        {!isAuthenticated && (
                            <p className="text-xs text-neutral-400 mt-2">
                                30-day money-back guarantee.
                            </p>
                        )}
                    </div>
                </div>

                {/* Course Visual */}
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-neutral-200 relative group">
                    {/* Overlay Play Button Mockup */}
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/10 transition-colors cursor-pointer">
                        <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center text-blue-600 shadow-xl group-hover:scale-110 transition-transform">
                            <PlayCircle size={40} fill="currentColor" className="ml-1" />
                        </div>
                    </div>
                    {/* Placeholder Thumbnail - in real app use Next/Image */}
                    <div
                        className="bg-neutral-200 aspect-video w-full bg-cover bg-center"
                        style={{ backgroundImage: `url(${course.thumbnail})` }}
                    />
                </div>
            </div>

            {/* Content Tabs / Syllabus */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 border-t border-neutral-200 pt-12">
                <div className="lg:col-span-2 space-y-8">
                    <h2 className="text-2xl font-bold text-neutral-900">What you'll learn</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                            "Complete understanding of core concepts",
                            "Problem-solving strategies for advanced exams",
                            "Time management techniques for papers",
                            "Real-world applications of theories",
                            "Detailed breakdown of complex topics",
                            "Mock tests and performance analysis"
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-start gap-3">
                                <CheckCircle size={20} className="text-green-500 mt-0.5 flex-shrink-0" />
                                <span className="text-neutral-700">{item}</span>
                            </div>
                        ))}
                    </div>

                    <h2 className="text-2xl font-bold text-neutral-900 pt-8">Course Topics</h2>
                    <div className="space-y-4">
                        {course.topics && course.topics.length > 0 ? (
                            course.topics.map((topic, idx) => (
                                <div key={idx} className="border border-neutral-200 rounded-xl p-4 hover:border-blue-200 transition-colors bg-white flex justify-between items-center group cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
                                            {idx + 1}
                                        </div>
                                        <h3 className="font-bold text-neutral-900 group-hover:text-blue-600 transition-colors">{topic}</h3>
                                    </div>
                                    <PlayCircle size={20} className="text-neutral-300 group-hover:text-blue-500 transition-colors" />
                                </div>
                            ))
                        ) : (
                            <p className="text-neutral-500 italic">Topics will be loaded from the playlist.</p>
                        )}
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                        <h3 className="font-bold text-blue-900 mb-4 flex items-center gap-2">
                            <ShieldCheck size={20} />
                            Included in this course
                        </h3>
                        <ul className="space-y-3 text-sm text-blue-800/80">
                            <li className="flex items-center gap-2">• {course.duration} on-demand video</li>
                            <li className="flex items-center gap-2">• Full lifetime access</li>
                            <li className="flex items-center gap-2">• Access on mobile and TV</li>
                            <li className="flex items-center gap-2">• Certificate of completion</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
