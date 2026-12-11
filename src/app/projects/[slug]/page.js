import Link from "next/link";
import Image from "next/image";
import ProjectCover from "@/components/ProjectCover";

const projects = {
  "esm-bank": {
    title: "ESM Bank",
    category: "Full-Stack Web Application",
    description:
      "A banking web application built to handle user accounts, authentication, account information, and banking-related functionality.",

    image: "/images/esm-bank.png",

    technologies: [
      "React",
      "Vite",
      "Vue.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "REST API",
    ],

    liveDemo: "https://esm-bank.vercel.app/",
    github: "https://github.com/Vehrah/esme-bank",

    overview: `
      ESM Bank is a full-stack banking application that I built to
      explore how a real-world financial application can connect a
      frontend interface with a backend API and database.
    `,

    contribution: `
      I worked across both the frontend and backend of the application.
      My work included building the user-facing banking interface,
      connecting the frontend to backend services, working with
      authentication, handling user data, and integrating the application
      with MongoDB.
    `,

    sections: [
      {
        title: "What I built",
        content: `
          I built the application around a user account workflow where
          users can access their account, authenticate themselves, and
          view relevant banking information through the dashboard.
        `,
      },
      {
        title: "Authentication & security",
        content: `
          I implemented authentication using JWT and worked with protected
          routes so that authenticated parts of the application are not
          accessible to unauthenticated users.
        `,
      },
      {
        title: "Backend & database",
        content: `
          The backend was built with Node.js and Express.js, with MongoDB
          used for storing application data. I also worked with REST APIs
          to connect the frontend and backend.
        `,
      },
      {
        title: "What I learned",
        content: `
          This project gave me practical experience working across the
          full stack rather than treating frontend and backend development
          as completely separate tasks. It also helped me understand the
          importance of authentication, API integration, database design,
          and debugging.
        `,
      },
    ],
  },

  "library-management": {
    title: "Library Management System",
    category: "Backend Application",
    description:
      "A backend-focused library management system for managing library records and operations.",

    image: "/images/librarymanagement.png",

    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
      "Postman",
    ],

    github: "https://github.com/Vehrah/LibraryManager",

    overview: `
      The Library Management System is a backend project designed to
      manage library-related information through an API and database.
    `,

    contribution: `
      I worked on the backend of the application, focusing on the API
      structure, server-side logic, and interaction with MongoDB.
    `,

    sections: [
      {
        title: "What I built",
        content: `
          I developed backend functionality for managing library data
          through API endpoints and structured the application so that
          requests could be processed and stored in the database.
        `,
      },
      {
        title: "Database",
        content: `
          MongoDB was used as the database for storing and managing the
          application's information. I worked with the database while
          developing and testing the backend functionality.
        `,
      },
      {
        title: "API testing",
        content: `
          I used Postman to test API endpoints and verify that requests
          and responses were working as expected.
        `,
      },
      {
        title: "What I learned",
        content: `
          This project strengthened my understanding of backend architecture,
          API development, database integration, and testing backend
          functionality independently from the frontend.
        `,
      },
    ],
  },

  "food-chain": {
    title: "Food Chain Supply Management System",
    category: "Collaborative Capstone Project",
    description:
      "A collaborative supply management system developed as a capstone project.",

    cover: {
      title: "Food Chain",
      subtitle: "Supply Management System",
      detail: "Authorization · User Management",
      theme: "food-chain",
    },

    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "REST API",
      "Postman",
    ],

    github:
      "https://github.com/Sakawabillz/food-chain-supply-management-system",

    overview: `
      The Food Chain Supply Management System was developed as a
      collaborative capstone project to address supply management
      through a centralized digital system.
    `,

    contribution: `
      My contribution was focused on Authorization & User Management.
      I worked on protecting routes, managing access permissions,
      and implementing role-based authorization within the application.
    `,

    sections: [
      {
        title: "My role — Authorization & User Management",
        content: `
          I worked as the Authorization & User Management specialist
          for the project. My responsibilities focused on ensuring that
          users could only access resources and actions appropriate to
          their roles.
        `,
      },
      {
        title: "Route protection",
        content: `
          I worked with authentication middleware to protect routes from
          unauthenticated access. This helped ensure that protected
          endpoints required the appropriate authentication credentials.
        `,
      },
      {
        title: "Role-based access",
        content: `
          I implemented role checking so that different users could have
          different levels of access within the application. This included
          working with the roles configuration and authorization middleware.
        `,
      },
      {
        title: "User management",
        content: `
          My work also covered user listing and updating functionality,
          together with the user controller and routes responsible for
          those operations.
        `,
      },
      {
        title: "Testing",
        content: `
          I used Postman to test protected endpoints and verify that
          authentication and role restrictions behaved as expected.
        `,
      },
    ],
  },
};

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projects[slug];

  if (!project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F3ED] px-6">
        <div className="text-center">
          <h1 className="text-4xl font-semibold">
            Project not found
          </h1>

          <Link
            href="/#projects"
            className="mt-6 inline-block rounded-full bg-[#171513] px-6 py-3 text-sm text-white"
          >
            Back to projects
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F3ED] text-[#171513]">

      {/* Header */}
      <section className="px-6 pb-16 pt-10 md:px-12 md:pb-24 md:pt-16">
        <div className="mx-auto max-w-7xl">

          <Link
            href="/#projects"
            className="text-sm text-[#5C554F] transition hover:text-[#8A6047]"
          >
            ← Back to projects
          </Link>

          <div className="mt-14 max-w-4xl">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-[#8A6047]">
              {project.category}
            </p>

            <h1 className="mt-5 text-5xl font-semibold leading-[0.95] tracking-tight md:text-8xl">
              {project.title}
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-[#5C554F] md:text-xl">
              {project.description}
            </p>
          </div>

        </div>
      </section>

      {/* Project visual */}
      <section className="px-6 md:px-12">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#E8DDD0]">
          {project.cover ? (
            <div className="project-detail-cover">
              <ProjectCover number="03" {...project.cover} />
            </div>
          ) : (
            <Image
              src={project.image}
              alt={project.title}
              width={1400}
              height={900}
              priority
              className="h-auto w-full object-cover"
            />
          )}
        </div>
      </section>

      {/* Project Information */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-[0.3fr_0.7fr]">

          {/* Sidebar */}
          <aside>
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-[#8A6047]">
              Technologies
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-[#171513]/10 bg-white px-3 py-2 text-sm text-[#5C554F]"
                >
                  {technology}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">

              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#171513] px-5 py-3 text-sm font-medium text-white transition hover:-translate-y-1"
                >
                  Live Demo ↗
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#171513] px-5 py-3 text-sm font-medium transition hover:bg-[#171513] hover:text-white"
                >
                  GitHub ↗
                </a>
              )}

            </div>
          </aside>

          {/* Content */}
          <div className="max-w-3xl">

            <div>
              <p className="text-sm font-medium uppercase tracking-[0.25em] text-[#8A6047]">
                Overview
              </p>

              <p className="mt-5 text-lg leading-8 text-[#5C554F]">
                {project.overview}
              </p>
            </div>

            <div className="mt-16 border-t border-[#171513]/10 pt-12">
              <p className="text-sm font-medium uppercase tracking-[0.25em] text-[#8A6047]">
                My contribution
              </p>

              <p className="mt-5 text-lg leading-8 text-[#5C554F]">
                {project.contribution}
              </p>
            </div>

            <div className="mt-16 space-y-14">
              {project.sections.map((section) => (
                <div
                  key={section.title}
                  className="border-t border-[#171513]/10 pt-8"
                >
                  <h2 className="text-2xl font-semibold md:text-3xl">
                    {section.title}
                  </h2>

                  <p className="mt-5 text-base leading-8 text-[#5C554F] md:text-lg">
                    {section.content}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Bottom */}
      <section className="bg-[#171513] px-6 py-20 text-[#F7F3ED] md:px-12 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">

          <div>
            <p className="text-2xl font-semibold">
              Want to see more?
            </p>

            <p className="mt-2 text-white/50">
              Explore the rest of my work.
            </p>
          </div>

          <Link
            href="/#projects"
            className="w-fit rounded-full border border-white/20 px-6 py-3 text-sm transition hover:bg-white hover:text-[#171513]"
          >
            View all projects →
          </Link>

        </div>
      </section>

    </main>
  );
}