import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";
import ProjectCover from "@/components/ProjectCover";

const services = [
  {
    number: "01",
    title: "Web development",
    items: [
      "Corporate websites",
      "Business websites",
      "E-commerce websites",
      "School portals",
      "Landing pages",
      "Registration and login",
      "Admin dashboards",
      "Authentication systems",
      "REST APIs",
      "Database integration",
      "Website redesign",
      "Responsive websites",
      "Website maintenance",
      "Performance optimization",
      "Website deployment",
    ],
  },
  {
    number: "02",
    title: "Data & research",
    items: [
      "Data analysis",
      "Data entry",
      "Data organization",
      "Research support",
      "Information gathering",
      "Digital documentation",
      "Report preparation",
    ],
  },
  {
    number: "03",
    title: "Content & digital communication",
    items: [
      "Content creation",
      "Short-form reels",
      "Social media management",
      "Content calendars",
      "Social media content",
      "Caption writing",
      "Digital communication",
      "Content planning",
    ],
  },
];

const skillGroups = [
  {
    number: "01",
    title: "Frontend development",
    items: [
      "JavaScript",
      "React",
      "Next.js",
      "Vue.js",
      "Vite",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Responsive Design",
    ],
  },
  {
    number: "02",
    title: "Backend development",
    items: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "JWT",
      "Authentication",
      "Role-Based Access",
      "Postman",
    ],
  },
  {
    number: "03",
    title: "Development tools",
    items: ["Git", "GitHub", "VS Code", "Vercel", "Postman", "npm"],
  },
  {
    number: "04",
    title: "Digital & content",
    items: [
      "Content Creation",
      "Canva",
      "CapCut",
      "Short-Form Video",
      "Social Media Management",
      "Digital Communication",
      "Content Planning",
      "Research",
      "Data Analysis",
      "Data Entry",
    ],
  },
];

const projects = [
  {
    number: "01",
    category: "Full-stack development",
    title: "ESM Bank",
    description:
      "A banking application focused on account creation, authentication, user management, and secure financial workflows.",
    image: "/images/esm-bank.png",
    imageAlt: "ESM Bank application dashboard",
    technologies: ["Vue.js", "Vite", "Node.js", "Express.js", "MongoDB"],
    detailHref: "/projects/esm-bank",
    liveHref: "https://esm-bank.vercel.app/",
    sourceHref: "https://github.com/Vehrah/esme-bank",
    imageTone: "sand",
  },
  {
    number: "02",
    category: "Backend development",
    title: "Library Management System",
    description:
      "A backend application for managing library operations, including users, books, and borrowing-related workflows through structured REST API endpoints.",
    image: "/images/librarymanagement.png",
    imageAlt: "Library Management System database",
    technologies: ["Node.js", "Express.js", "MongoDB", "REST API"],
    detailHref: "/projects/library-management",
    sourceHref: "https://github.com/Vehrah/LibraryManager",
    imageTone: "sage",
  },
  {
    number: "03",
    category: "Backend · team project",
    title: "Food Chain Supply Management System",
    description:
      "Contributed to a team-built supply management system as the Authorization & User Management specialist. My work focused on authentication middleware, role-based access control, protected routes, and user administration.",
    cover: {
      title: "Food Chain",
      subtitle: "Supply Management System",
      detail: "Authorization · User Management",
      theme: "food-chain",
    },
    technologies: ["Node.js", "Express.js", "MongoDB", "JWT", "Postman"],
    detailHref: "/projects/food-chain",
    sourceHref:
      "https://github.com/Sakawabillz/food-chain-supply-management-system",
    imageTone: "clay",
  },
  {
    number: "04",
    category: "Content & digital communication",
    title: "Imo Digital City",
    description:
      "Contributed to digital communication and content creation for a technology-focused initiative, including content planning, creative development, and digital engagement.",
    image: "/images/experiences/imo-digital-city1.jpg",
    imageAlt: "Group of participants outside the IDCL AI Learning Centre",
    technologies: [
      "Content Creation",
      "Digital Communication",
      "Content Planning",
      "Social Media",
      "CapCut",
    ],
    contactLink: true,
    imageTone: "sage",
  },
  {
    number: "05",
    category: "Content & digital communication",
    title: "Digital Zion",
    description:
      "Worked on digital content development, including content planning, short-form video concepts, and communication designed to engage an online audience.",
    cover: {
      title: "Digital Zion",
      subtitle: "Content & Digital Communication",
      detail: "Content Planning · Short-form Video",
      theme: "digital-zion",
    },
    technologies: [
      "Content Creation",
      "Content Planning",
      "Short-form Video",
      "Canva",
      "CapCut",
    ],
    contactLink: true,
    imageTone: "clay",
  },
  {
    number: "06",
    category: "Mentorship & digital development",
    title: "PN Africa",
    description:
      "Participated in structured remote mentorship sessions focused on professional and digital development, collaboration, and practical learning.",
    cover: {
      title: "PN Africa",
      subtitle: "Mentorship & Digital Development",
      detail: "Professional Development · Collaboration",
      theme: "pn-africa",
    },
    technologies: [
      "Mentorship",
      "Digital Skills",
      "Remote Collaboration",
      "Communication",
    ],
    contactLink: true,
    imageTone: "sand",
  },
  {
    number: "07",
    category: "Professional Development & Technology",
    title: "Founder Dojo Imo",
    description:
      "Participated in the Founder Dojo Imo Bootcamp, engaging in collaborative learning, professional development and practical technology-focused activities.",
    image: "/images/experiences/founder-dojo-bootcamp.jpg",
    imageAlt:
      "Founder Dojo Imo Bootcamp instructor addressing participants in a classroom",
    technologies: [],
    contactLink: true,
    imageTone: "clay",
  },
];

const experience = [
  {
    year: "2026",
    organization: "Founder Dojo Imo",
    role: "Founder Dojo Bootcamp · Participant",
    description:
      "Participated in the Founder Dojo Imo Bootcamp as part of the Founder Dojo ecosystem, with a focus on professional development.",
  },
  {
    year: "2026",
    organization: "PN Africa",
    role: "Mentorship & Professional Development",
    description:
      "Participated in remote mentorship sessions focused on professional development, learning, collaboration, and building practical workplace skills.",
    location: "Remote",
  },
  {
    year: "2025",
    organization: "Imo Digital City Limited",
    role: "Internship · Frontend, Digital & Content",
    description:
      "Built and structured intuitive web interfaces using HTML, CSS, and JavaScript, while driving digital content strategies, writing engaging copy, and contributing to data-driven team initiatives during a six-month internship.",
    location: "Owerri, Nigeria",
  },
  {
    year: "2025",
    organization: "Digital Zion",
    role: "Content Creation Lead",
    description:
      "Worked on content planning and creation for digital projects, including short-form video concepts, social media content, and digital communication.",
    location: "Digital Projects",
  },
];

const articles = [
  {
    category: "Development",
    title: "The Bug That Taught Me to Stop Guessing",
    description:
      "What a stubborn staging bug taught me about debugging, assumptions, and understanding the system before changing the code.",
    href: "/blog/the-bug-that-taught-me-to-stop-guessing",
  },
  {
    category: "Content Creation",
    title: "I Thought Content Creation Was One Job",
    description:
      "Why I stopped treating content creation as one task and started thinking about capture, production, distribution, and community as separate parts of the process.",
    href: "/blog/i-thought-content-creation-was-one-job",
  },
  {
    category: "Data",
    title: "I Stopped Cleaning Data Before Understanding It",
    description:
      "How a simple audit changed the way I approach messy datasets, missing values, inconsistencies, and repetitive manual work.",
    href: "/blog/i-stopped-cleaning-data-before-understanding-it",
  },
];

const testimonials = [
  {
    number: "01",
    paragraphs: [
      "Throughout her six-month internship at Imo Digital City Limited, Chukwuemeka maintained a positive attitude, worked well with team members, and conducted herself in a professional manner. She was receptive to feedback and consistently showed a desire to improve her skills.",
      "Based on her performance, dedication, and conduct during her internship, I confidently recommend Chukwuemeka Chinecherem Vera for any academic, professional, or developmental opportunity she chooses to pursue. I am certain she will be a valuable asset to any organization.",
    ],
    author: "Imo Digital City Limited",
    context: "Internship",
  },
  {
    number: "02",
    paragraphs: [
      "Dedicated to task assigned and likes taking on challenges. Literally a good duo to work with.",
    ],
    author: "David Chukwebuka",
  },
  {
    number: "03",
    paragraphs: [
      "Chinecherem has been truly exceptional to work with at PN Africa. She took on the responsibility of mentoring a team of 50+ PNAs from diverse tech roles and did an incredible job guiding them through the tools, processes, and steps they needed to deliver their products successfully.",
      "What I genuinely admire was how much heart and intentionality she brought into the mentorship. She didn’t just give instructions; she paid attention to how each team was progressing, provided thoughtful feedback, identified when teams were going off track, and quickly redirected them before challenges became bigger problems.",
      "Her creativity, responsiveness, and commitment have genuinely improved the way our team members approach and manage their projects. She also consistently shared valuable feedback with us on the progress of the teams, which made it easier for us to understand where additional support was needed.",
      "I genuinely enjoyed working with her and deeply appreciate the impact she made during the programme. I would absolutely love to continue working with her and have her as part of our future plans at PN Africa.",
    ],
    author: "PN Africa",
    context: "Mentorship Programme",
  },
  {
    number: "04",
    paragraphs: [
      "Mentored by Esme Vera through Project Network Africa, I gained real clarity and confidence as a software engineer. She pushed me to think critically rather than handing me answers, gave honest and constructive feedback, and stayed genuinely invested in my growth throughout.",
      "I’m grateful for her guidance and the progress it helped me achieve.",
    ],
    author: "Daniel",
    context: "Project Network Africa",
  },
];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`section-heading${light ? " section-heading-light" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-intro">{description}</p>}
    </div>
  );
}

function TagList({ items }) {
  return (
    <ul className="tag-list" aria-label="Technologies and skills">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="site-main">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="page-container hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">
                Full-stack development <span aria-hidden="true">/</span>{" "}
                Digital communication
              </p>
              <h1 id="hero-title">
                Hi, I’m
                <br />
                <em>Esme Vera.</em>
              </h1>
              <p className="hero-role">
                Full-stack developer <span aria-hidden="true">&</span> digital
                communicator
              </p>
              <p className="hero-intro">
                I build digital experiences, create content, and work with
                technology to turn ideas into useful, functional solutions.
              </p>
              <div className="hero-actions">
                <a className="button button-dark" href="#contact">
                  Contact me <span aria-hidden="true">↗</span>
                </a>
                <a className="text-link" href="#projects">
                  View projects <span aria-hidden="true">↘</span>
                </a>
              </div>
              <div className="hero-socials" aria-label="Social links">
                <a
                  href="https://www.linkedin.com/in/vera-chinecherem"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
                <a
                  href="https://github.com/Vehrah"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
                <a
                  href="https://linktr.ee/EsmeVera_"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Linktree <span aria-hidden="true">↗</span>
                </a>
                <a href="mailto:esmeveradigital@gmail.com">Email</a>
              </div>
              <p className="availability">
                <span aria-hidden="true" />
                Available for opportunities
              </p>
            </div>

            <figure className="hero-photo-frame">
              <div className="hero-photo">
                <Image
                  src="/images/esme-profile.jpg"
                  alt="Esme Vera seated in a cream dress"
                  fill
                  priority
                  sizes="(max-width: 700px) 88vw, (max-width: 1100px) 46vw, 560px"
                />
              </div>
              <span className="hero-photo-index" aria-hidden="true">
                01 — 09
              </span>
            </figure>
          </div>
          <div className="hero-bottom-line page-container">
            <span>Business perspective. Digital craft.</span>
            <a href="#about">
              Scroll to explore <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section id="about" className="section section-about">
          <div className="page-container about-layout">
            <div className="about-heading">
              <p className="eyebrow">01 / About</p>
              <h2>
                Digital work,
                <br />
                grounded in
                <br />
                <em>business.</em>
              </h2>
              <span className="about-mark" aria-hidden="true">
                EV
              </span>
            </div>
            <div className="about-content">
              <p className="about-lead">
                I’m Esme Vera, a BSc Business Management graduate and digital
                professional with a focus on full-stack web development,
                content creation, digital communication, research, and
                technology.
              </p>
              <p>
                I enjoy taking ideas from concept to practical solutions that
                people can actually use. Whether I’m building a web
                application, planning digital content, researching a problem,
                or working with data, I approach each project with curiosity,
                structure, and a willingness to learn.
              </p>
              <p>
                My technical experience includes JavaScript, React, Next.js,
                Vue.js, Vite, Tailwind CSS, Node.js, Express.js, and MongoDB.
                I also work with digital content and communication tools such
                as Canva, CapCut, and social media platforms.
              </p>
              <p>
                My background in Business Management gives me a broader
                perspective when approaching digital work. It helps me think
                beyond the technology itself and consider business needs,
                users, communication, research, and practical problem-solving.
              </p>
              <div className="education-note">
                <p className="eyebrow">Education</p>
                <div>
                  <h3>BSc Business Management</h3>
                  <p>Abia State University <span>·</span> Graduate</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="section section-services">
          <div className="page-container">
            <SectionHeading
              eyebrow="02 / What I do"
              title={
                <>
                  Practical skills.
                  <br />
                  <em>Useful outcomes.</em>
                </>
              }
              description="From web applications to digital content and data support, I bring a clear process and a practical point of view to every project."
            />
            <div className="service-list">
              {services.map((service) => (
                <article className="service-row" key={service.number}>
                  <div className="service-title">
                    <span className="eyebrow">{service.number}</span>
                    <h3>{service.title}</h3>
                  </div>
                  <ul className="service-tags">
                    {service.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <div className="services-cta">
              <p>
                Have a project in mind?
                <span>Let’s discuss what you’re trying to build.</span>
              </p>
              <a className="text-link" href="#contact">
                Start a conversation <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section id="skills" className="section section-skills">
          <div className="page-container">
            <SectionHeading
              eyebrow="03 / Skills & tools"
              title={
                <>
                  A toolkit built
                  <br />
                  <em>through doing.</em>
                </>
              }
              description="A growing technical toolkit shaped by hands-on projects, backend development, web applications, content creation, and digital problem-solving."
            />
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <article className="skill-card" key={group.number}>
                  <span className="eyebrow">{group.number}</span>
                  <h3>{group.title}</h3>
                  <TagList items={group.items} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section section-projects">
          <div className="page-container">
            <SectionHeading
              eyebrow="04 / Selected work"
              title={
                <>
                  Built with care.
                  <br />
                  <em>Made to matter.</em>
                </>
              }
              description="A selection of work across full-stack development, backend engineering, digital communication, mentorship, and professional development."
              light
            />
            <div className="project-list">
              {projects.map((project) => (
                <article className="project-case" key={project.number}>
                  <a
                    className={`project-visual project-visual-${project.imageTone}`}
                    href={project.detailHref || "#contact"}
                    aria-label={`View ${project.title}${
                      project.detailHref ? " case study" : ""
                    }`}
                  >
                    <span className="project-visual-number">
                      {project.number} /{" "}
                      {String(projects.length).padStart(2, "0")}
                    </span>
                    {project.cover ? (
                      <ProjectCover
                        number={project.number}
                        {...project.cover}
                      />
                    ) : (
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        width={1200}
                        height={850}
                        sizes="(max-width: 760px) 100vw, 58vw"
                      />
                    )}
                    <span className="project-visual-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                  <div className="project-details">
                    <p className="eyebrow">{project.category}</p>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    {project.technologies?.length > 0 && (
                      <TagList items={project.technologies} />
                    )}
                    <div className="project-links">
                      {project.detailHref && (
                        <a className="project-link-primary" href={project.detailHref}>
                          Explore case study <span aria-hidden="true">↗</span>
                        </a>
                      )}
                      {project.contactLink && (
                        <a className="project-link-primary" href="#contact">
                          Ask me about it <span aria-hidden="true">↗</span>
                        </a>
                      )}
                      {project.liveHref && (
                        <a
                          href={project.liveHref}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live demo <span aria-hidden="true">↗</span>
                        </a>
                      )}
                      {project.sourceHref && (
                        <a
                          href={project.sourceHref}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          GitHub <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section section-experience">
          <div className="page-container">
            <SectionHeading
              eyebrow="05 / Experience"
              title={
                <>
                  Where I’ve been
                  <br />
                  <em>learning & building.</em>
                </>
              }
            />
            <div className="experience-list">
              {experience.map((item) => (
                <article className="experience-row" key={item.organization}>
                  <span className="experience-year">{item.year}</span>
                  <div className="experience-main">
                    <h3>{item.organization}</h3>
                    <p className="experience-role">{item.role}</p>
                    <p className="experience-description">
                      {item.description}
                    </p>
                  </div>
                  {item.location && (
                    <span className="experience-location">
                      {item.location}
                    </span>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="certificates" className="section section-certificates">
          <div className="page-container certificates-layout">
            <SectionHeading
              eyebrow="06 / Certifications"
              title={
                <>
                  Learning that
                  <br />
                  <em>keeps moving.</em>
                </>
              }
              description="A selection of courses and certifications that have contributed to my technical and professional development."
            />
            <div className="certificate-list">
              <Link href="/certificates/ts-academy">
                <span className="certificate-number">01</span>
                <span>
                  <strong>TS Academy — Backend Development</strong>
                  <small>Certificate · 2026</small>
                </span>
                <span className="certificate-link">
                  View certificate <span aria-hidden="true">↗</span>
                </span>
              </Link>
              <Link href="/certificates/nokia-entrepreneurship">
                <span className="certificate-number">02</span>
                <span>
                  <strong>Nokia — Entrepreneurship</strong>
                  <small>Certificate · 2025</small>
                </span>
                <span className="certificate-link">
                  View certificate <span aria-hidden="true">↗</span>
                </span>
              </Link>
            </div>
          </div>
        </section>

        <section id="blog" className="section section-notes">
          <div className="page-container">
            <SectionHeading
              eyebrow="07 / Notes & insights"
              title={
                <>
                  Lessons from
                  <br />
                  <em>doing the work.</em>
                </>
              }
              description="Thoughts on development, content creation, data, and the lessons that come from actually doing the work."
              light
            />
            <div className="notes-grid">
              {articles.map((article, index) => (
                <article className="note-card" key={article.href}>
                  <div className="note-meta">
                    <span>{article.category}</span>
                    <span>0{index + 1}</span>
                  </div>
                  <h3>{article.title}</h3>
                  <p>{article.description}</p>
                  <a href={article.href}>
                    Read article <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="section section-testimonials">
          <div className="page-container">
            <SectionHeading
              eyebrow="08 / Kind words"
              title={
                <>
                  Good work is
                  <br />
                  <em>better together.</em>
                </>
              }
              description="A few words from people I’ve worked with, learned from, and supported along the way."
            />
            <div className="testimonials-grid">
              {testimonials.map((testimonial) => (
                <figure className="testimonial-card" key={testimonial.number}>
                  <span className="testimonial-number">
                    {testimonial.number}
                  </span>
                  <blockquote>
                    {testimonial.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </blockquote>
                  <figcaption>
                    <strong>{testimonial.author}</strong>
                    {testimonial.context && <span>{testimonial.context}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section section-contact">
          <div className="page-container contact-layout">
            <div className="contact-copy">
              <p className="eyebrow">09 / Get in touch</p>
              <h2>
                Let’s make
                <br />
                something <em>useful.</em>
              </h2>
              <p>
                Have a project, opportunity, or question? Send me a message
                and I’ll get back to you.
              </p>
              <a className="contact-email" href="mailto:esmeveradigital@gmail.com">
                esmeveradigital@gmail.com <span aria-hidden="true">↗</span>
              </a>
              <nav className="contact-socials" aria-label="Contact and social links">
                <a
                  href="https://www.linkedin.com/in/vera-chinecherem"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
                <a
                  href="https://x.com/esmevera_?s=11"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  X <span aria-hidden="true">↗</span>
                </a>
                <a
                  href="https://linktr.ee/EsmeVera_"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Linktree <span aria-hidden="true">↗</span>
                </a>
              </nav>
            </div>
            <div className="contact-form-wrap">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="page-container footer-main">
          <a className="footer-wordmark" href="#top" aria-label="Esme Vera, home">
            E<span>V</span>
          </a>
          <p>Thoughtful digital work, made useful.</p>
          <nav aria-label="Footer social links">
            <a
              href="https://www.linkedin.com/in/vera-chinecherem"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://x.com/esmevera_?s=11"
              target="_blank"
              rel="noopener noreferrer"
            >
              X ↗
            </a>
            <a
              href="https://linktr.ee/EsmeVera_"
              target="_blank"
              rel="noopener noreferrer"
            >
              Linktree ↗
            </a>
          </nav>
        </div>
        <div className="page-container footer-bottom">
          <span>© {new Date().getFullYear()} Esme Vera</span>
          <a href="#main-content">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
