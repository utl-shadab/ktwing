
export interface Course {
    id: string;
    title: string;
    description: string;
    category: string;
    classLevel: 'Class 10' | 'Class 12';
    subject: string;
    thumbnail: string;
    instructor: string;
    duration: string;
    rating: number;
    students: number;
    price: string;
    videoId: string; // Single YouTube Video ID (One Shot)
    topics?: string[]; // Optional breakdown of what's inside the video
}

export const courses: Course[] = [
    // --- Class 10 Courses ---
    {
        id: 'c10-maths-oneshot',
        title: 'Class 10 Maths: Complete Syllabus One Shot (2025)',
        description: 'Complete revision of Class 10 Mathematics for Board Exams 2025. Covers Real Numbers, Polynomials, Trigonometry, Circles, Statistics, and more in a single marathon lecture.',
        category: 'Class 10 - Math',
        classLevel: 'Class 10',
        subject: 'Mathematics',
        thumbnail: 'https://i.ytimg.com/vi/uK1Xz4vA7x8/maxresdefault.jpg',
        instructor: 'Pranav Sir (Motion Education)',
        duration: '10+ Hours',
        rating: 4.9,
        students: 150000,
        price: 'Free',
        videoId: 'uK1Xz4vA7x8', // Complete Maths One Shot
        topics: ['Real Numbers', 'Polynomials', 'Quadratic Equations', 'Triangles', 'Coordinate Geometry', 'Trigonometry', 'Circles', 'Surface Areas', 'Statistics', 'Probability']
    },
    {
        id: 'c10-science-oneshot',
        title: 'Class 10 Science: Full Syllabus Maha Revision',
        description: 'One video to master Class 10 Science. Physics, Chemistry, and Biology combined for Board 2025 preparation.',
        category: 'Class 10 - Science',
        classLevel: 'Class 10',
        subject: 'Science',
        thumbnail: 'https://i.ytimg.com/vi/NnFk6Vv05wA/maxresdefault.jpg',
        instructor: 'Vidyakul Team',
        duration: '12 Hours',
        rating: 4.8,
        students: 120000,
        price: 'Free',
        videoId: 'NnFk6Vv05wA', // Class 10 Science One Shot
        topics: ['Chemical Reactions', 'Acids Bases Salts', 'Metals Non-Metals', 'Carbon Compounds', 'Life Processes', 'Control Coordination', 'Reproduction', 'Heredity', 'Light', 'Human Eye', 'Electricity', 'Magnetic Effects']
    },

    // --- Class 12 Courses ---
    {
        id: 'c12-physics-oneshot',
        title: 'Class 12 Physics: Complete Syllabus One Shot',
        description: 'Complete Class 12 Physics for Board Exams 2025. Derivations, Concepts, and PYQs covered in detail.',
        category: 'Class 12 - Physics',
        classLevel: 'Class 12',
        subject: 'Physics',
        thumbnail: 'https://i.ytimg.com/vi/hzK5eeuI1pQ/maxresdefault.jpg',
        instructor: 'Vidyakul Physics Team',
        duration: '14 Hours',
        rating: 4.9,
        students: 200000,
        price: 'Free',
        videoId: 'hzK5eeuI1pQ', // Class 12 Physics One Shot
        topics: ['Electrostatics', 'Current Electricity', 'Magnetism', 'EMI & AC', 'EM Waves', 'Optics', 'Dual Nature', 'Atoms & Nuclei', 'Semiconductors']
    },
    {
        id: 'c12-chemistry-oneshot',
        title: 'Class 12 Chemistry: Maha Revision (Vol 1 & 2)',
        description: 'Physical, Inorganic, and Organic Chemistry complete revision for 2025 Exams.',
        category: 'Class 12 - Chemistry',
        classLevel: 'Class 12',
        subject: 'Chemistry',
        thumbnail: 'https://i.ytimg.com/vi/t8p0qNATJcg/maxresdefault.jpg', // Using Ch 1-5 One Shot as proxy/part 1
        instructor: 'Vidyakul Chemistry Team',
        duration: '10+ Hours',
        rating: 4.8,
        students: 180000,
        price: 'Free',
        videoId: 't8p0qNATJcg', // Chemistry One Shot
        topics: ['Solutions', 'Electrochemistry', 'Chemical Kinetics', 'd & f Block', 'Coordination Compounds', 'Haloalkanes', 'Alcohols', 'Aldehydes', 'Amines', 'Biomolecules']
    },
    {
        id: 'c12-maths-oneshot',
        title: 'Class 12 Maths: Fast Track Revision',
        description: 'All Class 12 Maths chapters in one video. Calculus, Vectors, 3D Geometry, and Probability.',
        category: 'Class 12 - Math',
        classLevel: 'Class 12',
        subject: 'Mathematics',
        thumbnail: 'https://i.ytimg.com/vi/aXLv7MEXVVM/maxresdefault.jpg',
        instructor: 'Vidyakul Maths Team',
        duration: '12 Hours',
        rating: 4.9,
        students: 160000,
        price: 'Free',
        videoId: 'aXLv7MEXVVM', // Class 12 Maths One Shot
        topics: ['Relations & Functions', 'Inverse Trig', 'Matrices', 'Determinants', 'Continuity & Differentiability', 'Integrals', 'Applications of Integrals', 'Differential Equations', 'Vectors', '3D Geometry', 'Probability']
    },
    {
        id: 'c12-biology-oneshot',
        title: 'Class 12 Biology: Complete Biology',
        description: 'Zoology and Botany complete syllabus for Class 12 Board Exams.',
        category: 'Class 12 - Biology',
        classLevel: 'Class 12',
        subject: 'Biology',
        thumbnail: 'https://i.ytimg.com/vi/5Kew-d7vJeg/maxresdefault.jpg',
        instructor: 'Vidyakul Biology Team',
        duration: '11 Hours',
        rating: 4.9,
        students: 220000,
        price: 'Free',
        videoId: '5Kew-d7vJeg', // Class 12 Biology One Shot
        topics: ['Reproduction', 'Genetics', 'Evolution', 'Human Health', 'Biotechnology', 'Ecology']
    },
    {
        id: 'c12-english-oneshot',
        title: 'Class 12 English: Flamingo & Vistas',
        description: 'Complete English Core revision including reading comprehension, writing skills, and literature.',
        category: 'Class 12 - General',
        classLevel: 'Class 12',
        subject: 'General',
        thumbnail: 'https://i.ytimg.com/vi/placeholder-eng/maxresdefault.jpg', // Placeholder
        instructor: 'Simran Sahni (Recommended)',
        duration: '6 Hours',
        rating: 4.7,
        students: 100000,
        price: 'Free',
        videoId: 'vLnPwxZdW4Y', // Simran Sahni English One Shot (Approx)
        topics: ['Reading Comprehension', 'writing Skills', 'Flamingo Prose', 'Flamingo Poetry', 'Vistas']
    }
];
