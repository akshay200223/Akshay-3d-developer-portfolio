import {
    mobile,
    backend,
    creator,
    web,
    javascript,
    typescript,
    html,
    css,
    reactjs,
    redux,
    tailwind,
    nodejs,
    mongodb,
    git,
    figma,
    docker,
    meta,
    starbucks,
    tesla,
    shopify,
    carrent,
    jobit,
    tripguide,
    image_search,
    todo_list,
    form_validation,
    threejs,
} from "../assets";

export const navLinks = [
    {
        id: "about",
        title: "About",
    },
    {
        id: "work",
        title: "Work",
    },
    {
        id: "contact",
        title: "Contact",
    },
];

const services = [
    {
        title: "Frontend Developer",
        icon: web,
    },
    {
        title: "React Developer",
        icon: mobile,
    },
    {
        title: "SQL Developer",
        icon: backend,
    },
    {
        title: "Git & Developer Tools",
        icon: creator,
    },
];

const technologies = [
    {
        name: "HTML 5",
        icon: html,
    },
    {
        name: "CSS 3",
        icon: css,
    },
    {
        name: "JavaScript",
        icon: javascript,
    },
    {
        name: "TypeScript",
        icon: typescript,
    },
    {
        name: "React JS",
        icon: reactjs,
    },
    {
        name: "Redux Toolkit",
        icon: redux,
    },
    {
        name: "Tailwind CSS",
        icon: tailwind,
    },
    {
        name: "Node JS",
        icon: nodejs,
    },
    {
        name: "MongoDB",
        icon: mongodb,
    },
    {
        name: "Three JS",
        icon: threejs,
    },
    {
        name: "git",
        icon: git,
    },
    {
        name: "figma",
        icon: figma,
    },
    {
        name: "docker",
        icon: docker,
    },
];

const experiences = [
    {
        title: "Frontend Developer",
        company_name: "Personal Projects",
        icon: web,
        iconBg: "#383E56",
        date: "Dec 2025 - Present",
        points: [
            "Built multiple frontend web applications using JavaScript and React.js.",
            "Developed projects including Image Search Engine, Image Generator, and Form Validation.",
            "Designed responsive and user-friendly interfaces with clean UI.",
            "Handled dynamic user interactions and improved debugging skills through real-world development.",
        ],
    },
    {
        title: "React.js Developer",
        company_name: "Learning & Practice",
        icon: mobile,
        iconBg: "#E6DEDD",
        date: "Dec - 2024",
        points: [
            "Worked with React.js fundamentals including components, props, and state.",
            "Created reusable components and followed component-based architecture while building small applications.",
            "Applied React concepts by developing projects like a Currency Converter and Rock Paper Scissor game.",
            "Managed application logic and user interactions using React hooks and practiced debugging React applications.",
        ],
    },
    {
        title: "SQL Developer",
        company_name: "Database Practice",
        icon: shopify,
        iconBg: "#383E56",
        date: "Feb - 2026",
        points: [
            "Wrote SQL queries for data retrieval, insertion, updating, and deletion.",
            "Worked with joins, subqueries, and SQL functions.",
            "Designed and managed relational database tables.",
            "Practiced query optimization and database fundamentals.",
        ],
    },
    {
        title: "Git & Developer Tools",
        company_name: "Development Workflow",
        icon: meta,
        iconBg: "#E6DEDD",
        date: "Dec - 2025",
        points: [
            "Used Git and GitHub for version control and code management.",
            "Created repositories and maintained clean commit history.",
            "Worked with tools like VS Code, npm, and Vite for development.",
            "Improved productivity using modern development tools.",
        ],
    },
];

const testimonials = [
    {
        testimonial:
            "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
        name: "Sara Lee",
        designation: "CFO",
        company: "Acme Co",
        image: "https://randomuser.me/api/portraits/women/4.jpg",
    },
    {
        testimonial:
            "I've never met a web developer who truly cares about their clients' success like Rick does.",
        name: "Chris Brown",
        designation: "COO",
        company: "DEF Corp",
        image: "https://randomuser.me/api/portraits/men/5.jpg",
    },
    {
        testimonial:
            "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
        name: "Lisa Wang",
        designation: "CTO",
        company: "456 Enterprises",
        image: "https://randomuser.me/api/portraits/women/6.jpg",
    },
];

const projects = [
    {
        name: "Image Search Engine",
        description:
            "An image search engine that allows users to search and view images dynamically using an external API. Focused on API integration, responsive UI, and real-time results.",
        tags: [
            {
                name: "react",
                color: "blue-text-gradient",
            },
            {
                name: "api",
                color: "green-text-gradient",
            },
            {
                name: "javascript",
                color: "pink-text-gradient",
            },
        ],
        image: image_search,
        source_code_link: "https://github.com/",
    },
    {
        name: "To-Do List App",
        description:
            "A task management application that allows users to add, edit, delete, and mark tasks as completed. Built to understand state management and component-based design.",
        tags: [
            {
                name: "react",
                color: "blue-text-gradient",
            },
            {
                name: "javascript",
                color: "green-text-gradient",
            },
            {
                name: "css",
                color: "pink-text-gradient",
            },
        ],
        image: todo_list,
        source_code_link: "https://github.com/",
    },
    {
        name: "Form Validation",
        description:
            "A form validation project that validates user input in real-time using JavaScript and React, ensuring proper data handling and improved user experience.",
        tags: [
            {
                name: "react",
                color: "blue-text-gradient",
            },
            {
                name: "javascript",
                color: "green-text-gradient",
            },
            {
                name: "validation",
                color: "pink-text-gradient",
            },
        ],
        image: form_validation,
        source_code_link: "https://github.com/",
    },
];

export { services, technologies, experiences, testimonials, projects };