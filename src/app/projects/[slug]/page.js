import Link from "next/link";
import Image from "next/image";
import ProjectCover from "@/components/ProjectCover";

const projects = {
  "esm-bank": {
    title: "ESM Bank",
    category: "Full-Stack Web Application",
    description:
      "A full-stack banking app for accounts, authentication, and user management.",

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
      A banking application connecting a user interface to a backend API
      and MongoDB.
    `,

    contribution: `
      Built the interface, integrated backend services and authentication,
      and worked with MongoDB.
    `,

    sections: [
      {
        title: "What I built",
        content: `
          Users can sign in and view banking information in a dashboard.
        `,
      },
      {
        title: "Authentication & security",
        content: `
          JWT authentication and protected routes restrict access to
          signed-in users.
        `,
      },
      {
        title: "Backend & database",
        content: `
          Node.js and Express.js power the API; MongoDB stores application
          data.
        `,
      },
      {
        title: "What I learned",
        content: `
          Gained practical experience with full-stack integration,
          authentication, database design, and debugging.
        `,
      },
    ],
  },

  "library-management": {
    title: "Library Management System",
    category: "Backend Application",
    description: "A backend API for library records and operations.",

    image: "/images/librarymanagement.png",

    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
      "Postman",
    ],

    github: "https://github.com/Vehrah/LibraryManager",

    overview: `An API and database for managing library information.`,

    contribution: `Built API structure and server-side logic backed by MongoDB.`,

    sections: [
      {
        title: "What I built",
        content: `Created endpoints to process and store library data.`,
      },
      {
        title: "Database",
        content: `Used MongoDB to store and manage library records.`,
      },
      {
        title: "API testing",
        content: `Tested API requests and responses with Postman.`,
      },
      {
        title: "What I learned",
        content: `Built experience in backend APIs, databases, and testing.`,
      },
    ],
  },

  "food-chain": {
    title: "Food Chain Supply Management System",
    category: "Collaborative Capstone Project",
    description: "A team capstone for centralized supply management.",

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

    overview: `A collaborative capstone project for centralized supply management.`,

    contribution: `
      Specialized in Authorization & User Management, protecting routes
      and implementing role-based access.
    `,

    sections: [
      {
        title: "My role — Authorization & User Management",
        content: `Focused on access control and user administration.`,
      },
      {
        title: "Route protection",
        content: `Added authentication middleware to protect restricted endpoints.`,
      },
      {
        title: "Role-based access",
        content: `Implemented role checks for different resources and actions.`,
      },
      {
        title: "User management",
        content: `Worked on user listing and update functionality.`,
      },
      {
        title: "Testing",
        content: `Tested protected endpoints and role restrictions with Postman.`,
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

          <div className="mt-10 max-w-4xl">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-[#8A6047]">
              {project.category}
            </p>

            <h1 className="mt-5 text-[clamp(2rem,11vw,3rem)] font-semibold leading-[0.95] tracking-tight md:text-8xl">
              {project.title}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5C554F] md:text-xl">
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
              <ProjectCover {...project.cover} />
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
      <section className="px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.3fr_0.7fr]">

          {/* Sidebar */}
          <aside>
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-[#8A6047]">
              Technologies
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-[#171513]/10 bg-white px-3 py-2 text-sm text-[#5C554F]"
                >
                  {technology}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">

              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#171513] px-5 py-3 text-sm font-medium text-white transition hover:-translate-y-1"
                >
                  Live Demo
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#171513] px-5 py-3 text-sm font-medium transition hover:bg-[#171513] hover:text-white"
                >
                  GitHub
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

              <p className="mt-4 text-base leading-7 text-[#5C554F] md:text-lg">
                {project.overview}
              </p>
            </div>

            <div className="mt-10 border-t border-[#171513]/10 pt-8">
              <p className="text-sm font-medium uppercase tracking-[0.25em] text-[#8A6047]">
                My contribution
              </p>

              <p className="mt-4 text-base leading-7 text-[#5C554F] md:text-lg">
                {project.contribution}
              </p>
            </div>

            <div className="mt-10 space-y-10">
              {project.sections.map((section) => (
                <div
                  key={section.title}
                  className="pt-2"
                >
                  <h2 className="text-2xl font-semibold md:text-3xl">
                    {section.title}
                  </h2>

                  <p className="mt-3 text-base leading-7 text-[#5C554F] md:text-lg">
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

          <p className="text-2xl font-semibold">More projects</p>

          <Link
            href="/#projects"
            className="w-fit rounded-full border border-white/20 px-6 py-3 text-sm transition hover:bg-white hover:text-[#171513]"
          >
            View all projects
          </Link>

        </div>
      </section>

    </main>
  );
}