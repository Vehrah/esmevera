import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";
import ProjectCover from "@/components/ProjectCover";
import FounderDojoGallery from "@/components/FounderDojoGallery";

const services = [
  {
    title: "Web development",
    items: [
      "Business & e-commerce sites",
      "School portals & landing pages",
      "Authentication & admin dashboards",
      "REST APIs & database integration",
      "Responsive redesign, maintenance & deployment",
    ],
  },
  {
    title: "Data & research",
    items: [
      "Research & information gathering",
      "Data entry, organization & analysis",
      "Documentation & reports",
    ],
  },
  {
    title: "Content & digital communication",
    items: [
      "Content creation & planning",
      "Short-form video",
      "Social media management",
      "Copywriting & digital communication",
    ],
  },
];

const skillGroups = [
  {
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
    title: "Development tools",
    items: ["Git", "GitHub", "VS Code", "Vercel", "Postman", "npm"],
  },
  {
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
    category: "Full-stack development",
    title: "ESM Bank",
    description:
      "A full-stack banking app for accounts, authentication, and user management.",
    image: "/images/esm-bank.png",
    imageAlt: "ESM Bank application dashboard",
    technologies: ["Vue.js", "Vite", "Node.js", "Express.js", "MongoDB"],
    detailHref: "/projects/esm-bank",
    liveHref: "https://esm-bank.vercel.app/",
    sourceHref: "https://github.com/Vehrah/esme-bank",
    imageTone: "sand",
  },
  {
    category: "Backend development",
    title: "Library Management System",
    description:
      "A REST API for library users, books, and borrowing.",
    image: "/images/librarymanagement.png",
    imageAlt: "Library Management System database",
    technologies: ["Node.js", "Express.js", "MongoDB", "REST API"],
    detailHref: "/projects/library-management",
    sourceHref: "https://github.com/Vehrah/LibraryManager",
    imageTone: "sage",
  },
  {
    category: "Backend · team project",
    title: "Food Chain Supply Management System",
    description:
      "Team capstone for supply management; contributed authorization and user management.",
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
    category: "Content & digital communication",
    title: "Imo Digital City",
    description:
      "Supported content planning and digital communication for a technology initiative.",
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
    category: "Content & digital communication",
    title: "Digital Zion",
    description:
      "Planned social content and short-form videos for digital projects.",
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
    category: "Mentorship & digital development",
    title: "PN Africa",
    description:
      "Mentored 50+ PNAs across tech roles through remote sessions.",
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
];

const experience = [
  {
    year: "2026",
    organization: "Founder Dojo Imo",
    role: "Founder Dojo Bootcamp · Participant",
    description:
      "Joined the Founder Dojo Imo Bootcamp for collaborative learning and professional development.",
  },
  {
    year: "2026",
    organization: "PN Africa",
    role: "Mentorship & Professional Development",
    description:
      "Mentored 50+ PNAs across tech roles through remote sessions.",
    location: "Remote",
  },
  {
    year: "2025",
    organization: "Imo Digital City Limited",
    role: "Internship · Frontend, Digital & Content",
    description:
      "Built web interfaces with HTML, CSS, and JavaScript; supported content, copywriting, and data-informed work during a six-month internship.",
    location: "Owerri, Nigeria",
  },
  {
    year: "2025",
    organization: "Digital Zion",
    role: "Content Creation Lead",
    description:
      "Planned social content, short-form videos, and digital communications.",
    location: "Digital Projects",
  },
];

const articles = [
  {
    category: "Development",
    title: "The Bug That Taught Me to Stop Guessing",
    description:
      "A staging bug changed how I investigate systems before changing code.",
    href: "/blog/the-bug-that-taught-me-to-stop-guessing",
  },
  {
    category: "Content Creation",
    title: "I Thought Content Creation Was One Job",
    description:
      "Content creation spans planning, production, distribution, and community.",
    href: "/blog/i-thought-content-creation-was-one-job",
  },
  {
    category: "Data",
    title: "I Stopped Cleaning Data Before Understanding It",
    description:
      "Why I audit missing values and inconsistencies before cleaning data.",
    href: "/blog/i-stopped-cleaning-data-before-understanding-it",
  },
];

const testimonials = [
  {
    paragraphs: [
      "She was receptive to feedback and consistently showed a desire to improve her skills.",
    ],
    author: "Imo Digital City Limited",
    context: "Internship",
  },
  {
    paragraphs: [
      "Dedicated to task assigned and likes taking on challenges. Literally a good duo to work with.",
    ],
    author: "David Chukwebuka",
  },
  {
    paragraphs: [
      "She took on the responsibility of mentoring a team of 50+ PNAs from diverse tech roles...",
    ],
    author: "PN Africa",
    context: "Mentorship Programme",
  },
  {
    paragraphs: [
      "She pushed me to think critically rather than handing me answers, gave honest and constructive feedback, and stayed genuinely invested in my growth throughout.",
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
              <h1 id="hero-title">
                Hi, I’m
                <br />
                <em>Esme Vera.</em>
              </h1>
              <p className="hero-role">
                Full-stack developer & digital communicator
              </p>
              <p className="hero-intro">
                I build web applications and create digital content.
              </p>
              <div className="hero-actions">
                <a className="button button-dark" href="#contact">
                  Contact me
                </a>
                <a className="text-link" href="#projects">
                  View projects
                </a>
              </div>
              <p className="availability">
                Available for opportunities
              </p>
            </div>

            <figure className="hero-photo-frame">
              <div className="hero-photo">
                <Image
                  src="/images/esme-profile.jpg"
                  alt="Esme Vera wearing glasses and a dark grey blazer with arms crossed in front of a sunlit wall"
                  fill
                  priority
                  loading="eager"
                  sizes="(max-width: 760px) 80vw, (max-width: 1050px) 42vw, 520px"
                />
              </div>
            </figure>
          </div>
        </section>

        <section id="about" className="section section-about">
          <div className="page-container about-layout">
            <div className="about-heading">
              <p className="eyebrow">About</p>
              <h2>
                Digital work,
                <br />
                grounded in
                <br />
                <em>business.</em>
              </h2>
            </div>
            <div className="about-content">
              <div className="about-bio-grid">
                <div className="about-bio-text">
                  <p className="about-lead">
                    I’m a Business Management graduate working across full-stack
                    development, digital communication, and content creation.
                  </p>
                  <p>
                    I build useful web applications and create digital content
                    with a practical business perspective.
                  </p>
                </div>
                <figure className="about-photo-frame">
                  <div className="about-photo">
                    <Image
                      src="/images/esme-profile1.jpg"
                      alt="Esme Vera in a taupe blazer standing beside warm-lit wooden shelving"
                      fill
                      loading="lazy"
                      sizes="(max-width: 760px) 78vw, (max-width: 1050px) 220px, 260px"
                    />
                  </div>
                </figure>
              </div>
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
              eyebrow="Services"
              title={
                <>
                  Web, data &
                  <br />
                  <em>digital content.</em>
                </>
              }
            />
            <div className="service-list">
              {services.map((service) => (
                <article className="service-row" key={service.title}>
                  <div className="service-title">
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
              <p>Have a project in mind?</p>
              <a className="text-link" href="#contact">
                Contact me
              </a>
            </div>
          </div>
        </section>

        <section id="skills" className="section section-skills">
          <div className="page-container">
            <SectionHeading
              eyebrow="Skills"
              title={
                <>
                  Tools I use
                </>
              }
            />
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <article className="skill-card" key={group.title}>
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
              eyebrow="Projects"
              title={
                <>
                  Selected work
                </>
              }
              description="Web apps, APIs, digital content, and mentorship."
              light
            />
            <div className="project-list">
              {projects.map((project) => (
                <article className="project-case" key={project.title}>
                  <a
                    className={`project-visual project-visual-${project.imageTone}`}
                    href={project.detailHref || "#contact"}
                    aria-label={`View ${project.title}${
                      project.detailHref ? " case study" : ""
                    }`}
                  >
                    {project.cover ? (
                      <ProjectCover {...project.cover} />
                    ) : (
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        width={1200}
                        height={850}
                        sizes="(max-width: 760px) 100vw, 58vw"
                      />
                    )}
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
                          Explore case study
                        </a>
                      )}
                      {project.contactLink && (
                        <a className="project-link-primary" href="#contact">
                          Ask me about it
                        </a>
                      )}
                      {project.liveHref && (
                        <a
                          href={project.liveHref}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live demo
                        </a>
                      )}
                      {project.sourceHref && (
                        <a
                          href={project.sourceHref}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="founder-dojo" className="section section-founder-dojo">
          <div className="page-container">
            <SectionHeading
              eyebrow="Bootcamp · 2026"
              title={
                <>
                  Founder <em>Dojo Imo.</em>
                </>
              }
              description="Participated in the Founder Dojo Imo Bootcamp, engaging in collaborative learning, mentorship, and practical technology-focused activities."
            />
            <FounderDojoGallery />
          </div>
        </section>

        <section id="experience" className="section section-experience">
          <div className="page-container">
            <SectionHeading
              eyebrow="Experience"
              title={
                <>
                  Roles & programmes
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
              eyebrow="Certifications"
              title={
                <>
                  Education & training
                </>
              }
              description="Backend development and entrepreneurship."
            />
            <div className="certificate-list">
              <Link href="/certificates/ts-academy">
                <span>
                  <strong>TS Academy — Backend Development</strong>
                  <small>Certificate · 2026</small>
                </span>
                <span className="certificate-link">View certificate</span>
              </Link>
              <Link href="/certificates/nokia-entrepreneurship">
                <span>
                  <strong>Nokia — Entrepreneurship</strong>
                  <small>Certificate · 2025</small>
                </span>
                <span className="certificate-link">View certificate</span>
              </Link>
            </div>
          </div>
        </section>

        <section id="blog" className="section section-notes">
          <div className="page-container">
            <SectionHeading
              eyebrow="Writing"
              title={
                <>
                  Recent notes
                </>
              }
              light
            />
            <div className="notes-grid">
              {articles.map((article) => (
                <article className="note-card" key={article.href}>
                  <div className="note-meta">
                    <span>{article.category}</span>
                  </div>
                  <h3>{article.title}</h3>
                  <p>{article.description}</p>
                  <a href={article.href}>
                    Read article
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="section section-testimonials">
          <div className="page-container">
            <SectionHeading
              eyebrow="Testimonials"
              title={
                <>
                  What others say
                </>
              }
            />
            <div className="testimonials-grid">
              {testimonials.map((testimonial) => (
                <figure className="testimonial-card" key={testimonial.author}>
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

        <section className="section section-closing-portrait" aria-label="Closing note">
          <div className="page-container closing-portrait-layout">
            <figure className="closing-portrait-frame">
              <div className="closing-portrait-photo">
                <Image
                  src="/images/esme-profile2.jpg"
                  alt="Black-and-white studio portrait of Esme Vera wearing glasses and a tailored blazer"
                  fill
                  loading="lazy"
                  sizes="(max-width: 760px) 84vw, (max-width: 1050px) 38vw, 420px"
                />
              </div>
            </figure>
            <div className="closing-portrait-copy">
              <p className="eyebrow">Collaboration</p>
              <h2>
                Built with care,
                <br />
                ready to <em>ship.</em>
              </h2>
              <p>
                Whether you need a full-stack web application, cleaner digital
                operations, or thoughtful content strategy, I’m open to new
                teams and projects.
              </p>
              <a className="button button-dark" href="#contact">
                Start a conversation
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="section section-contact">
          <div className="page-container contact-layout">
            <div className="contact-copy">
              <p className="eyebrow">Contact</p>
              <h2>Let’s talk.</h2>
              <p>Have a project or opportunity? Send me a message.</p>
              <a className="contact-email" href="mailto:esmeveradigital@gmail.com">
                esmeveradigital@gmail.com
              </a>
              <nav className="contact-socials" aria-label="Contact and social links">
                <a
                  href="https://www.linkedin.com/in/vera-chinecherem"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href="https://x.com/esmevera_?s=11"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  X
                </a>
                <a
                  href="https://linktr.ee/EsmeVera_"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Linktree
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
          <nav aria-label="Footer social links">
            <a
              href="https://www.linkedin.com/in/vera-chinecherem"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://x.com/esmevera_?s=11"
              target="_blank"
              rel="noopener noreferrer"
            >
              X
            </a>
            <a
              href="https://linktr.ee/EsmeVera_"
              target="_blank"
              rel="noopener noreferrer"
            >
              Linktree
            </a>
          </nav>
        </div>
        <div className="page-container footer-bottom">
          <span>© {new Date().getFullYear()} Esme Vera</span>
          <a href="#main-content">Back to top</a>
        </div>
      </footer>
    </>
  );
}
