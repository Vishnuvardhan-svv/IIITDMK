export const siteConfig = {
    name: "IIITDMK",
    tagline: "Engineering, design and manufacturing for real-world impact",
    established: "Academic operations began in 2015 · Institute of National Importance since 2017",
    location: "Jagannathagattu Hill, Kurnool, Andhra Pradesh",
};

export const images = {
    hero: "https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014920/campus_lnna9a.avif",
    campus1: "https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014920/campuss_uehbkc.avif",
    campus2: "https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014917/campus2_zf54py.jpg",
    collegeOutdoor: "https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014919/college_outdoor_fjyaux.avif",
    collegeClassroom: "https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014917/college_classroom_exefui.avif",
    students: "https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014918/students_mxoblc.avif",
    moreStudents: "https://res.cloudinary.com/dpvbaiyus/image/upload/v1772099852/Gemini_Generated_Image_w1wdytw1wdytw1wd_mcx5pd.png",
    fest: "https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014920/fest_us0xrh.avif",
    universityFest: "https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014920/university_fest_yfozy0.avif",
    recruter1: "https://res.cloudinary.com/dpvbaiyus/image/upload/v1772099817/comapny2_bxy1wd.png",
    recruter2: "https://res.cloudinary.com/dpvbaiyus/image/upload/v1772100414/mnc_comapnies_k3o8pm.png",
    tech1: "https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014921/technology1_pyglce.png",
    tech2: "https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014918/technology_2_ygoerk.jpg",
    tech3: "https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014918/technology3_adezvo.jpg",
    tech4: "https://res.cloudinary.com/dpvbaiyus/image/upload/v1772014919/tech4_grbl1u.jpg",
};

export const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "#about" },
    { label: "Programs", href: "#courses" },
    { label: "Departments", href: "#mentors" },
    { label: "Campus", href: "#campus" },
    { label: "Placements", href: "#placements" },
];

export const aboutContent = {
    title: "About IIITDM Kurnool",
    subtitle: "An Institute of National Importance",
    description: "The Indian Institute of Information Technology Design and Manufacturing Kurnool is an autonomous Centrally Funded Technical Institution under the Ministry of Education, Government of India. Academic operations began in 2015, and the institute received Institute of National Importance status in 2017. Its permanent campus is on Jagannathagattu Hill in Kurnool, Andhra Pradesh.",
    highlights: [
        { value: "2015", label: "Academic operations began" },
        { value: "2017", label: "Institute of National Importance" },
        { value: "151 acres", label: "Campus land allocation" },
        { value: "MoE", label: "Centrally Funded Institution" },
    ],
};

export const achievementsContent = {
    stats: [
        { value: "₹7.64 LPA", label: "Average package · 2024–25" },
        { value: "₹22 LPA", label: "Highest listed package · 2024–25" },
        { value: "71", label: "Offers · 2023–24" },
        { value: "59%", label: "Students placed · 2023–24" },
    ],
};

export const coursesContent = {
    btech: [
        { name: "Computer Science and Engineering", duration: "4 years" },
        { name: "Artificial Intelligence and Data Science", duration: "4 years" },
        { name: "Electronics and Communication Engineering", duration: "4 years", note: "Design and Manufacturing specialization" },
        { name: "Mechanical Engineering", duration: "4 years", note: "Design and Manufacturing specialization" },
    ],
    dualDegree: [
        "Computer Science and Engineering",
        "Electronics and Communication Engineering",
        "Mechanical Engineering",
    ],
    mtech: [
        "Computer Science and Engineering",
        "Artificial Intelligence and Data Science",
        "Cyber Security",
        "VLSI and Embedded Systems",
        "Drones and IoT",
        "Smart Manufacturing",
        "Robotics and Automation",
    ],
    phd: "Doctoral research is offered across engineering and science disciplines. Current areas and admissions are announced through institute notifications.",
};

export const placementHighlights = [
    {
        year: "2024–25",
        average: "₹7.64 LPA",
        highest: "₹22 LPA",
        note: "The report includes a post-doctoral researcher entry at ₹22 LPA and a PPO entry that is not stated as conventional annual CTC.",
        employers: ["Infosys", "Mu-Sigma", "Atlas (Hugosave)", "MBIT Wireless", "PharmEasy", "Apollo 24*7", "MAQ Software", "Minfy Technologies", "TCS-INI"],
    },
    {
        year: "2023–24",
        average: "₹8.2 LPA",
        highest: "₹32.5 LPA",
        placed: "59 of 100 registered students",
        offers: "71 offers",
        employers: ["Zycus", "Pega Systems", "MosChip", "DeltaX", "Google", "TCS", "Infosys", "Flipkart", "Capgemini", "Mahindra & Mahindra"],
    },
];

export const departmentsContent = [
    { name: "Computer Science and Engineering", focus: "Computer science, software, AI, data science and cybersecurity." },
    { name: "Electronics and Communication Engineering", focus: "Electronics, communication, VLSI, embedded systems, IoT and drones." },
    { name: "Mechanical Engineering", focus: "Design, manufacturing, robotics and automation." },
    { name: "Sciences", focus: "Mathematics, physics, English and interdisciplinary foundations." },
];

export const campusFeatures = [
    { title: "Engineering Labs", desc: "Dedicated laboratories support practical and project-based learning.", image: images.tech1 },
    { title: "Central Library", desc: "A central library supports study, teaching and research.", image: images.collegeClassroom },
    { title: "Classrooms", desc: "Air-conditioned classrooms support academic activities.", image: images.campus1 },
    { title: "Sports Facilities", desc: "Cricket, basketball, badminton, table tennis, volleyball, football and tennis.", image: images.collegeOutdoor },
    { title: "Health Centre", desc: "The campus health centre has a doctor and pharmaceutical assistant available.", image: images.campus2 },
    { title: "Campus Services", desc: "The campus lists banking services, an ATM, post office, supermarket and cafeteria.", image: images.students },
];

export const eventsGallery = [
    { title: "SOLASTA 2K19 · historical fest", image: images.fest },
    { title: "Women's Day celebrations", image: images.students },
    { title: "Independence Day celebrations", image: images.collegeOutdoor },
    { title: "Workshops and NSS activities", image: images.tech4 },
];

export const quotesContent = [
    { text: "Education is the most powerful weapon which you can use to change the world.", author: "Nelson Mandela" },
    { text: "The beautiful thing about learning is that no one can take it away from you.", author: "B.B. King" },
    { text: "An investment in knowledge pays the best interest.", author: "Benjamin Franklin" },
];

export const contactInfo = {
    officePhone: "08518-289114",
    admissionsPhone: "08518-289121",
    email: "office@iiitk.ac.in",
    address: "Jagannathagattu Hill, Dinnedevarapadu Village, Kurnool – 518008, Andhra Pradesh, India",
    contactUrl: "https://iiitk.ac.in/Contact-Us/page",
    website: "https://iiitk.ac.in/",
    admissionsUrl: "https://admissions.iiitk.ac.in/",
};
