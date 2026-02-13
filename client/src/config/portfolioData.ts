// Portfolio Data Configuration
// Edit this file to update your portfolio content

export const portfolioData = {
    // Personal Information
    personal: {
        name: "Punith Aradhya P",
        title: "CSE Student",
        subtitle: "Turning Data into Insights",
        tagline: "Data Analyst Aspirant",
        bio: "Aiming to become a data analyst with a strong interest in Python and Machine Learning. Passionate about solving real-world problems through innovative technology. A dedicated learner eager to contribute to impactful projects and grow in the tech industry.",
        location: "Malavalli, India",
        dob: "17-02-2006",
        email: "punith9632070430@gmail.com",
        phone: "9353234271",
        languages: ["Kannada", "English"],
    },

    // Stats for About Section
    stats: [
        { label: "Years Learning", value: 3 },
        { label: "Projects", value: 2 },
        { label: "Skills", value: 5 },
    ],

    // Skills organized by category
    skills: {
        "Data Analysis": [
            { name: "Python", level: 90, icon: "FaPython", color: "#3776AB" },
            { name: "SQL", level: 85, icon: "SiMysql", color: "#4479A1" },
        ],
        "Machine Learning": [
            { name: "Model Training", level: 80, icon: "Brain", color: "#EC4899" },
            { name: "Agentic AI", level: 75, icon: "Sparkles", color: "#8B5CF6" },
        ],
        "Visualization": [
            { name: "Data Viz", level: 70, icon: "BarChart", color: "#10B981" },
        ],
        "Tools": [
            { name: "C", level: 75, icon: "SiC", color: "#A8B9CC" },
            { name: "Git", level: 80, icon: "FaGit", color: "#F05032" },
        ],
    },

    // Projects
    projects: [
        {
            id: 1,
            title: "Cow Database Management System",
            description: "A comprehensive system helping dairy farms manage cow details and keep records. Features separate dashboards for administrators and users with full CRUD operations and analytics.",
            tech: ["Python", "SQL", "Database", "Dashboard"],
            image: "/cow_database.png",
            github: "#",
            demo: "#",
            featured: true,
        },
        {
            id: 2,
            title: "Pneumonia Detection System",
            description: "AI-powered medical imaging system trained using CNN and EfficientNet models. Serves as a second opinion tool to detect pneumonia from chest X-rays with high accuracy.",
            tech: ["Python", "CNN", "EfficientNet", "Healthcare"],
            image: "/pneumonia_detection.png",
            github: "#",
            demo: "#",
            featured: true,
        },
    ],

    // Experience Timeline
    experience: [
        {
            id: 1,
            type: "education",
            title: "Pre-University Course (PUC)",
            organization: "Bharathi Composite PU College",
            location: "Bharathinagar, India",
            period: "2021 – 2023",
            description: "Percentage: 88%",
            icon: "GraduationCap",
        },
        {
            id: 2,
            type: "education",
            title: "Bachelor of Engineering (CSE)",
            organization: "Maharaja Institute of Technology, Mysore",
            location: "Mysore, India",
            period: "Sep 2023 – Apr 2027",
            description: "CGPA: 8.5",
            icon: "GraduationCap",
        },
        {
            id: 3,
            type: "achievement",
            title: "Hackathon @ MIT Mysore",
            organization: "MIT Mysore",
            period: "2024",
            description: "Participated in a hackathon organized by MIT Mysore. Learned problem-solving approaches and collaborated on real-world challenges.",
            icon: "Trophy",
        },
        {
            id: 4,
            type: "achievement",
            title: "Hackathon @ MIT Thandavapura",
            organization: "MIT Thandavapura",
            period: "2024",
            description: "Attended the hackathon focused on Generative AI. Gained hands-on experience solving problems using modern AI technologies.",
            icon: "Trophy",
        },
    ],

    // Interests
    interests: [
        { name: "Movies", icon: "Film", color: "#8B5CF6" },
        { name: "Driving", icon: "Car", color: "#3B82F6" },
        { name: "Music", icon: "Music", color: "#10B981" },
    ],

    // Social Links
    social: {
        github: "https://github.com/punith-01",
        linkedin: "https://linkedin.com/in/punith2006",
        instagram: "https://instagram.com/punith__aradhya",
    },
};

export default portfolioData;
