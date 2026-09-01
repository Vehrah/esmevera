import Navbar from "@/components/Navbar";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F0E8] text-[#171513]">
      {/* Navbar */}
      <Navbar />

            {/* Hero */}
<section
  className="grid min-h-[calc(100vh-90px)] items-center gap-12 bg-[#F7F3ED] px-6 py-12 md:grid-cols-2 md:px-12"
>

  {/* Hero Text */}
  <div>
    <p className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-[#8A6047]">
      Full-Stack Developer · Digital Communicator
    </p>

    <h1 className="animate-fade-up text-6xl font-semibold leading-[0.95] tracking-tight md:text-8xl">
      Hi, I’m
      <br />
      Esme Vera.
    </h1>

    <p className="animate-fade-up-delay mt-8 max-w-xl text-base leading-7 text-[#5C554F] md:text-lg">
      I build digital experiences, create content, and work with
      technology to turn ideas into useful, functional solutions.
    </p>

    <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap gap-4">
      <a
        href="#projects"
        className="rounded-full bg-[#171513] px-7 py-3 text-sm font-medium text-white transition hover:-translate-y-1"
      >
        View My Work →
      </a>

      <a
        href="#contact"
        className="rounded-full border border-[#171513] px-7 py-3 text-sm font-medium transition hover:bg-[#171513] hover:text-white"
      >
        Let’s Talk
      </a>
    </div>

    <div className="mt-10 flex flex-wrap gap-6 text-sm text-[#5C554F]">
      <a
        href="https://www.linkedin.com/in/vera-chinecherem"
        target="_blank"
        rel="noopener noreferrer"
        className="transition hover:text-[#8A6047]"
      >
        LinkedIn
      </a>

      <a
        href="https://github.com/Vehrah"
        target="_blank"
        rel="noopener noreferrer"
        className="transition hover:text-[#8A6047]"
      >
        GitHub
      </a>

      <a
        href="https://linktr.ee/EsmeVera_"
        target="_blank"
        rel="noopener noreferrer"
        className="transition hover:text-[#8A6047]"
      >
        Linktree
      </a>

      <a
        href="mailto:esmeveradigital@gmail.com"
        className="transition hover:text-[#8A6047]"
      >
        Email
      </a>
    </div>
  </div>

  {/* Hero Image */}
  <div className="flex w-full flex-col items-center md:items-end">
    
    {/* Photo */}
    <div className="w-full max-w-md overflow-hidden rounded-[2rem]">
      <Image
        src="/images/profile.jpg"
        alt="Esme Vera"
        width={600}
        height={750}
        priority
        className="aspect-[4/5] w-full object-cover"
      />
    </div>

    {/* Availability */}
    <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#171513]/15 bg-white/70 px-4 py-2 text-sm text-[#5C554F] shadow-sm backdrop-blur-sm">
      <span className="h-2 w-2 animate-pulse rounded-full bg-green-500"></span>
      Available for opportunities
    </div>

  </div>

</section>
     {/* About */}
<section
  id="about"
  className="section-reveal bg-[#E8DDD0] px-6 py-24 md:px-12 md:py-32"
>
  <div className="mx-auto max-w-7xl">

    <div className="grid gap-12 md:grid-cols-[0.35fr_0.65fr] md:gap-20">

      {/* Heading */}
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-[#8A6047]">
          About Me
        </p>

        <h2 className="mt-5 text-5xl font-semibold leading-tight md:text-6xl">
          Digital work,
          <br />
          grounded in
          <br />
          business.
        </h2>
      </div>

      {/* Content */}
      <div className="max-w-3xl">
        <p className="text-xl leading-8 text-[#171513] md:text-2xl md:leading-9">
          I’m Esme Vera, a BSc Business Management graduate and digital
          professional with a focus on full-stack web development,
          content creation, digital communication, research, and technology.
        </p>

        <p className="mt-8 leading-8 text-[#5C554F]">
          I enjoy taking ideas from concept to practical solutions that
          people can actually use. Whether I’m building a web application,
          planning digital content, researching a problem, or working with
          data, I approach each project with curiosity, structure, and a
          willingness to learn.
        </p>

        <p className="mt-8 leading-8 text-[#5C554F]">
          My technical experience includes JavaScript, React, Next.js,
          Vue.js, Vite, Tailwind CSS, Node.js, Express.js, and MongoDB.
          I also work with digital content and communication tools such as
          Canva, CapCut, and social media platforms.
        </p>

        <p className="mt-8 leading-8 text-[#5C554F]">
          My background in Business Management gives me a broader
          perspective when approaching digital work. It helps me think
          beyond the technology itself and consider business needs,
          users, communication, research, and practical problem-solving.
        </p>

        {/* Degree */}
        <div className="mt-12 border-t border-[#171513]/15 pt-8">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#8A6047]">
            Education
          </p>

          <div className="mt-4 flex flex-col justify-between gap-2 md:flex-row">
            <div>
              <h3 className="text-xl font-semibold">
                BSc Business Management
              </h3>

              <p className="mt-1 text-sm text-[#5C554F]">
                Abia State University
              </p>
            </div>

            <p className="text-sm text-[#8A6047]">
              Graduate
            </p>
          </div>
        </div>

      </div>
    </div>
  </div>
</section>
{/* Services */}
<section
  id="services"
  className="section-reveal bg-white px-6 py-24 md:px-12 md:py-32"
>
  <div className="mx-auto max-w-7xl">

    {/* Heading */}
    <div className="grid gap-8 md:grid-cols-[0.4fr_0.6fr] md:gap-16">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-[#8A6047]">
          Services
        </p>

        <h2 className="mt-5 text-5xl font-semibold leading-tight md:text-7xl">
          What I
          <br />
          can help
          <br />
          you build.
        </h2>
      </div>

      <div className="flex items-end">
        <p className="max-w-2xl text-lg leading-8 text-[#5C554F]">
          From websites and web applications to digital content and
          data support, I provide practical digital solutions tailored
          to different project needs.
        </p>
      </div>
    </div>

    {/* Service Categories */}
    <div className="mt-20">

      {/* Web Development */}
      <div className="border-t border-[#171513]/20 py-10">
        <div className="grid gap-8 md:grid-cols-[0.3fr_0.7fr]">
          
          <div>
            <span className="text-sm text-[#8A6047]">01</span>

            <h3 className="mt-3 text-2xl font-semibold">
              Web Development
            </h3>
          </div>

          <div className="flex flex-wrap gap-3">
            {[
              "Corporate Websites",
              "Business Websites",
              "E-commerce Websites",
              "School Portals",
              "Landing Pages",
              "Registration & Login",
              "Admin Dashboards",
              "Authentication Systems",
              "REST APIs",
              "Database Integration",
              "Website Redesign",
              "Responsive Websites",
              "Website Maintenance",
              "Performance Optimization",
              "Website Deployment",
            ].map((service) => (
              <span
                key={service}
                className="rounded-full border border-[#171513]/10 bg-[#E8DDD0] px-4 py-2.5 text-sm text-[#5C554F] transition duration-300 hover:-translate-y-1 hover:border-[#8A6047] hover:bg-[#DCCBB8] hover:text-[#171513]"
              >
                {service}
              </span>
            ))}
          </div>

        </div>
      </div>

      {/* Data & Research */}
      <div className="border-t border-[#171513]/20 py-10">
        <div className="grid gap-8 md:grid-cols-[0.3fr_0.7fr]">

          <div>
            <span className="text-sm text-[#8A6047]">02</span>

            <h3 className="mt-3 text-2xl font-semibold">
              Data & Research
            </h3>
          </div>

          <div className="flex flex-wrap gap-3">
            {[
              "Data Analysis",
              "Data Entry",
              "Data Organization",
              "Research Support",
              "Information Gathering",
              "Digital Documentation",
              "Report Preparation",
            ].map((service) => (
              <span
                key={service}
                className="rounded-full border border-[#171513]/10 bg-[#E8DDD0] px-4 py-2.5 text-sm text-[#5C554F] transition duration-300 hover:-translate-y-1 hover:border-[#8A6047] hover:bg-[#DCCBB8] hover:text-[#171513]"
              >
                {service}
              </span>
            ))}
          </div>

        </div>
      </div>

      {/* Content & Digital Communication */}
      <div className="border-t border-[#171513]/20 py-10">
        <div className="grid gap-8 md:grid-cols-[0.3fr_0.7fr]">

          <div>
            <span className="text-sm text-[#8A6047]">03</span>

            <h3 className="mt-3 text-2xl font-semibold">
              Content & Digital Communication
            </h3>
          </div>

          <div className="flex flex-wrap gap-3">
            {[
              "Content Creation",
              "Short-Form Reels",
              "Social Media Management",
              "Content Calendars",
              "Social Media Content",
              "Caption Writing",
              "Digital Communication",
              "Content Planning",
            ].map((service) => (
              <span
                key={service}
                className="rounded-full border border-[#171513]/10 bg-[#E8DDD0] px-4 py-2.5 text-sm text-[#5C554F] transition duration-300 hover:-translate-y-1 hover:border-[#8A6047] hover:bg-[#DCCBB8] hover:text-[#171513]"
              >
                {service}
              </span>
            ))}
          </div>

        </div>
      </div>

    </div>

    {/* Bottom CTA */}
    <div className="mt-12 border-t border-[#171513]/20 pt-10">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

        <div>
          <p className="text-lg font-medium">
            Have a project in mind?
          </p>

          <p className="mt-1 text-sm text-[#5C554F]">
            Let’s discuss what you’re trying to build.
          </p>
        </div>

        <a
          href="#contact"
          className="inline-flex w-fit rounded-full bg-[#171513] px-7 py-3 text-sm font-medium text-white transition duration-300 hover:-translate-y-1"
        >
          Start a Conversation →
        </a>

      </div>
    </div>

  </div>
</section>
       {/* Skills */}
<section
  id="skills"
  className="section-reveal bg-[#EEE8DF] px-6 py-24 md:px-12 md:py-32"
>
  <div className="mx-auto max-w-7xl">

    {/* Heading */}
    <div className="max-w-3xl">
      <p className="text-sm font-medium uppercase tracking-[0.3em] text-[#8A6047]">
        Skills & Tools
      </p>

      <h2 className="mt-5 text-5xl font-semibold leading-tight md:text-7xl">
        Tools I use
        <br />
        to build.
      </h2>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5C554F]">
        A growing technical toolkit shaped by hands-on projects,
        backend development, web applications, content creation,
        and digital problem-solving.
      </p>
    </div>

    {/* Skills */}
    <div className="mt-16 grid gap-6 md:grid-cols-2">

     {/* Frontend */}
<div className="rounded-[2rem] border border-[#171513]/10 bg-[#F7F3ED] p-8 md:p-10">
  <span className="text-sm text-[#8A6047]">01</span>

  <h3 className="mt-5 text-2xl font-semibold">
    Frontend Development
  </h3>

  <div className="mt-7 flex flex-wrap gap-3">
    {[
      "JavaScript",
      "React",
      "Next.js",
      "Vue.js",
      "Vite",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Responsive Design",
    ].map((skill) => (
      <span
        key={skill}
        className="rounded-full border border-[#171513]/15 bg-white/50 px-4 py-2.5 text-sm text-[#5C554F] transition duration-300 hover:-translate-y-1 hover:bg-white"
      >
        {skill}
      </span>
    ))}
  </div>
</div>

      {/* Backend */}
      <div className="rounded-[2rem] border border-[#171513]/10 bg-[#F7F3ED] p-8 md:p-10">
        <span className="text-sm text-[#8A6047]">02</span>

        <h3 className="mt-5 text-2xl font-semibold">
          Backend Development
        </h3>

        <div className="mt-7 flex flex-wrap gap-3">
          {[
            "Node.js",
            "Express.js",
            "MongoDB",
            "REST APIs",
            "JWT",
            "Authentication",
            "Role-Based Access",
            "Postman",
          ].map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[#171513]/15 bg-white/50 px-4 py-2.5 text-sm text-[#5C554F] transition duration-300 hover:-translate-y-1 hover:bg-white"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Development Tools */}
      <div className="rounded-[2rem] border border-[#171513]/10 bg-[#F7F3ED] p-8 md:p-10">
        <span className="text-sm text-[#8A6047]">03</span>

        <h3 className="mt-5 text-2xl font-semibold">
          Development Tools
        </h3>

        <div className="mt-7 flex flex-wrap gap-3">
          {[
            "Git",
            "GitHub",
            "VS Code",
            "Vercel",
            "Postman",
            "npm",
          ].map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[#171513]/15 bg-white/50 px-4 py-2.5 text-sm text-[#5C554F] transition duration-300 hover:-translate-y-1 hover:bg-white"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Digital & Content */}
      <div className="rounded-[2rem] border border-[#171513]/10 bg-[#F7F3ED] p-8 md:p-10">
        <span className="text-sm text-[#8A6047]">04</span>

        <h3 className="mt-5 text-2xl font-semibold">
          Digital & Content
        </h3>

        <div className="mt-7 flex flex-wrap gap-3">
          {[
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
          ].map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[#171513]/15 bg-white/50 px-4 py-2.5 text-sm text-[#5C554F] transition duration-300 hover:-translate-y-1 hover:bg-white"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

    </div>
  </div>
</section>
                {/* Projects */}
<section
  id="projects"
  className="section-reveal bg-[#171513] px-6 py-24 text-[#F7F3ED] md:px-12 md:py-32"
>
  <div className="mx-auto max-w-6xl">

    {/* Section Heading */}
    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
      <div>
        <p className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-[#B98A6A]">
          Selected Work
        </p>

        <h2 className="text-5xl font-semibold leading-tight md:text-7xl">
          Things I’ve
          <br />
          built & contributed to.
        </h2>
      </div>

      <p className="max-w-md text-base leading-7 text-[#A9A19A]">
        A selection of work across full-stack development, backend
        engineering, content creation, mentorship, and digital communication.
      </p>
    </div>

    {/* Projects */}
    <div className="mt-16 space-y-20">

      {/* ================= ESM BANK ================= */}
      <article className="project-card group  grid gap-8 border-t border-white/15 pt-8 md:grid-cols-[1.2fr_0.8fr] md:gap-12">

        {/* Image + Case Study Link */}
<div>
  <div className="overflow-hidden rounded-[1.5rem] bg-[#D8C6B7]">
          <img
            src="/images/Esm-bank.png"
            alt="ESM Bank dashboard"
            className="h-auto max-h-[520px] w-full object-contain transition duration-500 group-hover:scale-[1.02]"
          />
        </div>

        <a
          href="/projects/esm-bank"
          className="mt-4 inline-flex text-sm font-medium text-[#F5F0E8] transition hover:text-[#B98A6A]"
        >
          Ask Me About It →
        </a>
      </div>

        {/* Information */}
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-sm text-[#B98A6A]">
              01 / Full-Stack Development
            </p>

            <h3 className="mt-4 text-3xl font-semibold">
              ESM Bank
            </h3>

            <p className="mt-5 leading-7 text-[#A9A19A]">
              A banking application focused on account creation,
              authentication, user management, and secure financial
              workflows.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Vue.js",
                "Vite",
                "Node.js",
                "Express.js",
                "MongoDB",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/15 px-3 py-1.5 text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://esm-bank.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#F5F0E8] px-5 py-2.5 text-sm font-medium text-[#171513] transition hover:-translate-y-1"
            >
              Live Demo ↗
            </a>

            <a
              href="https://github.com/Vehrah/esme-bank"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium transition hover:bg-white hover:text-[#171513]"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </article>


      {/* ================= LIBRARY MANAGEMENT ================= */}
     <article className="project-card-delay-1 group grid gap-8 border-t border-white/15 pt-8 md:grid-cols-[1.2fr_0.8fr] md:gap-12">

        {/* Information */}
        <div className="order-2 flex flex-col justify-between md:order-1">
          <div>
            <p className="text-sm text-[#B98A6A]">
              02 / Backend Development
            </p>

            <h3 className="mt-4 text-3xl font-semibold">
              Library Management System
            </h3>

            <p className="mt-5 leading-7 text-[#A9A19A]">
              A backend application for managing library operations,
              including users, books, and borrowing-related workflows
              through structured REST API endpoints.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Node.js",
                "Express.js",
                "MongoDB",
                "REST API",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/15 px-3 py-1.5 text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <a
            href="https://github.com/Vehrah/LibraryManager"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block text-sm uppercase tracking-[0.2em] text-[#B98A6A] transition hover:text-[#F5F0E8]"
          >
            View on GitHub →
          </a>
        </div>

        {/* Image */}
        <div className="order-1 md:order-2">
          <div className="overflow-hidden rounded-[1.5rem] bg-[#8A6047]">
           <img
              src="/images/Library.png"
              alt="Library Management System database"
              className="h-auto max-h-[520px] w-full object-contain transition duration-500 group-hover:scale-[1.02]"
            />
          </div>
          <a
            href="/projects/library-management"
            className="mt-4 inline-flex text-sm font-medium text-[#F5F0E8] transition hover:text-[#B98A6A]"
          >
            Ask Me About It →
          </a>
        </div>
      </article>


      {/* ================= FOOD CHAIN ================= */}
      <article className="project-card-delay-2 group grid gap-8 border-t border-white/15 pt-8 md:grid-cols-[1.2fr_0.8fr] md:gap-12">

        {/* Temporary Image */}
        <div>
          <div className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[1.5rem] bg-[#C8B8A8] p-8 text-center text-[#4F4137] transition duration-500 group-hover:scale-[0.99]">
            <div>
              <p className="text-sm uppercase tracking-[0.2em]">
                Food Chain System
              </p>

              <p className="mt-3 text-xs opacity-60">
                Project image coming soon
              </p>
            </div>
            
          </div>
           <a
              href="/projects/food-chain"
              className="mt-4 inline-flex text-sm font-medium text-[#F5F0E8] transition hover:text-[#B98A6A]"
            >
              Ask Me About It →
            </a>
        </div>

        {/* Information */}
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-sm text-[#B98A6A]">
              03 / Backend · Team Project
            </p>

            <h3 className="mt-4 text-3xl font-semibold">
              Food Chain Supply Management System
            </h3>

            <p className="mt-5 leading-7 text-[#A9A19A]">
              Contributed to a team-built supply management system as the
              Authorization & User Management specialist. My work focused
              on authentication middleware, role-based access control,
              protected routes, and user administration.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Node.js",
                "Express.js",
                "MongoDB",
                "JWT",
                "Postman",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/15 px-3 py-1.5 text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <a
            href="https://github.com/Sakawabillz/food-chain-supply-management-system"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block text-sm uppercase tracking-[0.2em] text-[#B98A6A] transition hover:text-[#F5F0E8]"
          >
            View on GitHub →
          </a>
        </div>
      </article>


      {/* ================= IMO DIGITAL CITY ================= */}
      <article className="project-card-delay-3 group grid gap-8 border-t border-white/15 pt-8 md:grid-cols-[1.2fr_0.8fr] md:gap-12">

        {/* Temporary Image */}
        <div>
          <div className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[1.5rem] bg-[#D8C6B7] p-8 text-center text-[#6B5141] transition duration-500 group-hover:scale-[0.99]">
            <div>
              <p className="text-sm uppercase tracking-[0.2em]">
                Imo Digital City
              </p>

              <p className="mt-3 text-xs opacity-60">
                Project image coming soon
              </p>
            </div>
          </div>
        </div>

        {/* Information */}
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-sm text-[#B98A6A]">
              04 / Content & Digital Communication
            </p>

            <h3 className="mt-4 text-3xl font-semibold">
              Imo Digital City
            </h3>

            <p className="mt-5 leading-7 text-[#A9A19A]">
              Contributed to digital communication and content creation for
              a technology-focused initiative, including content planning,
              creative development, and digital engagement.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Content Creation",
                "Digital Communication",
                "Content Planning",
                "Social Media",
                "CapCut",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/15 px-3 py-1.5 text-xs"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <a
            href="#contact"
            className="mt-8 inline-block text-sm uppercase tracking-[0.2em] text-[#B98A6A] transition hover:text-[#F5F0E8]"
          >
            Ask Me About It →
          </a>
        </div>
      </article>


      {/* ================= DIGITAL ZION ================= */}
     <article className="project-card-delay-4 group grid gap-8 border-t border-white/15 pt-8 md:grid-cols-[1.2fr_0.8fr] md:gap-12">

        {/* Information */}
        <div className="order-2 flex flex-col justify-between md:order-1">
          <div>
            <p className="text-sm text-[#B98A6A]">
              05 / Content & Digital Communication
            </p>

            <h3 className="mt-4 text-3xl font-semibold">
              Digital Zion
            </h3>

            <p className="mt-5 leading-7 text-[#A9A19A]">
              Worked on digital content development, including content
              planning, short-form video concepts, and communication
              designed to engage an online audience.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Content Creation",
                "Content Planning",
                "Short-form Video",
                "Canva",
                "CapCut",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/15 px-3 py-1.5 text-xs"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <a
            href="#contact"
            className="mt-8 inline-block text-sm uppercase tracking-[0.2em] text-[#B98A6A] transition hover:text-[#F5F0E8]"
          >
            Ask Me About It →
          </a>
        </div>

        {/* Temporary Image */}
        <div className="order-1 md:order-2">
          <div className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[1.5rem] bg-[#8A6047] p-8 text-center text-white transition duration-500 group-hover:scale-[0.99]">
            <div>
              <p className="text-sm uppercase tracking-[0.2em]">
                Digital Zion
              </p>

              <p className="mt-3 text-xs opacity-60">
                Project image coming soon
              </p>
            </div>
          </div>
        </div>
      </article>


      {/* ================= PN AFRICA ================= */}
      <article className="project-card-delay-5 group grid gap-8 border-t border-white/15 pt-8 md:grid-cols-[1.2fr_0.8fr] md:gap-12">

        {/* Temporary Image */}
        <div>
          <div className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[1.5rem] bg-[#C8B8A8] p-8 text-center text-[#4F4137] transition duration-500 group-hover:scale-[0.99]">
            <div>
              <p className="text-sm uppercase tracking-[0.2em]">
                PN Africa
              </p>

              <p className="mt-3 text-xs opacity-60">
                Mentorship screenshot coming soon
              </p>
            </div>
          </div>
        </div>

        {/* Information */}
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-sm text-[#B98A6A]">
              06 / Mentorship & Digital Development
            </p>

            <h3 className="mt-4 text-3xl font-semibold">
              PN Africa
            </h3>

            <p className="mt-5 leading-7 text-[#A9A19A]">
              Participated in structured remote mentorship sessions focused
              on professional and digital development, collaboration, and
              practical learning.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Mentorship",
                "Digital Skills",
                "Remote Collaboration",
                "Communication",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/15 px-3 py-1.5 text-xs"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <a
            href="#contact"
            className="mt-8 inline-block text-sm uppercase tracking-[0.2em] text-[#B98A6A] transition hover:text-[#F5F0E8]"
          >
            Ask Me About It →
          </a>
        </div>
      </article>

    </div>
  </div>
</section>
            {/* Experience */}
      <section
        id="experience"
        className="section-reveal bg-[#F7F3ED] px-6 py-24 md:px-12 md:py-32"
      >
        <div className="mx-auto max-w-6xl">
          {/* Heading */}
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-[#8A6047]">
              Experience
            </p>

            <h2 className="text-5xl font-semibold leading-tight md:text-7xl">
              Where I’ve
              <br />
              been learning & building.
            </h2>
          </div>

          {/* Experience list */}
          <div className="mt-16">
            
            {/* Experience 01 */}
            <div className="grid gap-6 border-t border-[#171513]/20 py-10 md:grid-cols-[180px_1fr_180px] md:gap-10">
              <p className="text-sm text-[#8A6047]">
                2026
              </p>

              <div>
                <h3 className="text-2xl font-semibold">
                  PN Africa
                </h3>

                <p className="mt-1 text-sm text-[#6B625B]">
                  Mentorship & Professional Development
                </p>

                <p className="mt-5 max-w-2xl leading-7 text-[#5C554F]">
                  Participated in remote mentorship sessions focused on
                  professional development, learning, collaboration, and
                  building practical workplace skills.
                </p>
              </div>

              <p className="text-sm text-[#6B625B] md:text-right">
                Remote
              </p>
            </div>

            {/* Experience 02 */}
            <div className="grid gap-6 border-t border-[#171513]/20 py-10 md:grid-cols-[180px_1fr_180px] md:gap-10">
              <p className="text-sm text-[#8A6047]">
                2025
              </p>

              <div>
                <h3 className="text-2xl font-semibold">
                  Imo Digital City
                </h3>

                <p className="mt-1 text-sm text-[#6B625B]">
                  Internship · Frontend, Digital & Content
                </p>

                <p className="mt-5 max-w-2xl leading-7 text-[#5C554F]">
                  Built and structured intuitive web interfaces using HTML,
                   CSS, and JavaScript, while driving digital content strategies, 
                   writing engaging copy, and contributing to data-driven team
                    initiatives during a six-month internship
                </p>
              </div>

              <p className="text-sm text-[#6B625B] md:text-right">
                Owerri, Nigeria
              </p>
            </div>

            {/* Experience 03 */}
            <div className="grid gap-6 border-t border-[#171513]/20 py-10 md:grid-cols-[180px_1fr_180px] md:gap-10">
              <p className="text-sm text-[#8A6047]">
                2025
              </p>

              <div>
                <h3 className="text-2xl font-semibold">
                  Digital Zion
                </h3>

                <p className="mt-1 text-sm text-[#6B625B]">
                  Content Creation Lead
                </p>

                <p className="mt-5 max-w-2xl leading-7 text-[#5C554F]">
                  Worked on content planning and creation for digital
                  projects, including short-form video concepts,
                  social media content, and digital communication.
                </p>
              </div>

              <p className="text-sm text-[#6B625B] md:text-right">
                Digital Projects
              </p>
            </div>
          </div>
        </div>
      </section>
            {/* Certificates */}
     <section
          id="certificates"
          className="section-reveal bg-[#DCCBB8] px-6 py-24 md:px-12 md:py-32"
        >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-[#B98A6A]">
              Certifications
            </p>

            <h2 className="text-5xl font-semibold leading-tight md:text-7xl">
              Learning that
              <br />
              keeps moving.
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#A9A19A]">
              A selection of courses and certifications that have
              contributed to my technical and professional development.
            </p>
          </div>

          {/* Certificate List */}
          <div className="mt-16">
            {/* Certificate 01 */}
            <div className="group grid gap-6 border-t border-white/15 py-8 md:grid-cols-[100px_1fr_160px] md:items-center">
              <p className="text-sm text-[#B98A6A]">01</p>

              <div>
                <h3 className="text-xl font-medium">
                  TS Academy — Backend Development
                </h3>

                <p className="mt-2 text-sm text-[#A9A19A]">
                  Certificate · 2026
                </p>
              </div>

              <a
                  href="/certificates/ts-academy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white transition hover:text-[#C49A7A]"
                >
                  View Certificate ↗
               </a>
            </div>

            {/* Certificate 02 */}
            <div className="group grid gap-6 border-t border-white/15 py-8 md:grid-cols-[100px_1fr_160px] md:items-center">
              <p className="text-sm text-[#B98A6A]">02</p>

              <div>
                <h3 className="text-xl font-medium">
                  Nokia — Entrepreneurship
                </h3>

                <p className="mt-2 text-sm text-[#A9A19A]">
                  Certificate . 2025
                </p>
              </div>

              <a
                href="/certificates/nokia-entrepreneurship"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white transition hover:text-[#C49A7A]"
              >
                View Certificate ↗
              </a>
            </div>

          </div>
        </div>
      </section>
      {/* Blog / Notes */}
<section
      id="blog"
      className="section-reveal bg-[#25211E] px-6 py-24 text-[#F7F3ED] md:px-12 md:py-32"
    >
  <div className="mx-auto max-w-7xl">

    {/* Heading */}
    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
      <div className="max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-[#C49A7A]">
          Notes & Insights
        </p>

        <h2 className="mt-5 text-5xl font-semibold leading-tight md:text-7xl">
          Things I’ve
          <br />
          learned along the way.
        </h2>
      </div>

      <p className="max-w-md leading-7 text-white/60">
        Thoughts on development, content creation, data, and the
        lessons that come from actually doing the work.
      </p>
    </div>

    {/* Blog Cards */}
    <div className="mt-16 grid gap-6 md:grid-cols-3">

      {/* Blog 1 */}
      <article className="group flex flex-col rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 transition duration-500 hover:-translate-y-2 hover:bg-white/[0.07]">

        <div className="flex items-center justify-between">
          <span className="text-sm text-[#C49A7A]">
            Development
          </span>

          <span className="text-sm text-white/30">
            01
          </span>
        </div>

        <h3 className="mt-10 text-2xl font-semibold leading-tight">
          The Bug That Taught Me to Stop Guessing
        </h3>

        <p className="mt-5 text-sm leading-7 text-white/55">
          What a stubborn staging bug taught me about debugging,
          assumptions, and understanding the system before changing
          the code.
        </p>

        <a
        href="/blog/the-bug-that-taught-me-to-stop-guessing"
        className="mt-auto pt-10 text-sm font-medium text-white transition group-hover:text-[#C49A7A]"
      >
        Read article →
      </a>
      </article>

      {/* Blog 2 */}
      <article className="group flex flex-col rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 transition duration-500 hover:-translate-y-2 hover:bg-white/[0.07]">

        <div className="flex items-center justify-between">
          <span className="text-sm text-[#C49A7A]">
            Content Creation
          </span>

          <span className="text-sm text-white/30">
            02
          </span>
        </div>

        <h3 className="mt-10 text-2xl font-semibold leading-tight">
          I Thought Content Creation Was One Job
        </h3>

        <p className="mt-5 text-sm leading-7 text-white/55">
          Why I stopped treating content creation as one task and
          started thinking about capture, production, distribution,
          and community as separate parts of the process.
        </p>

       <a
          href="/blog/i-thought-content-creation-was-one-job"
          className="mt-auto pt-10 text-sm font-medium text-white transition group-hover:text-[#C49A7A]"
        >
          Read article →
        </a>
      </article>

      {/* Blog 3 */}
      <article className="group flex flex-col rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 transition duration-500 hover:-translate-y-2 hover:bg-white/[0.07]">

        <div className="flex items-center justify-between">
          <span className="text-sm text-[#C49A7A]">
            Data
          </span>

          <span className="text-sm text-white/30">
            03
          </span>
        </div>

        <h3 className="mt-10 text-2xl font-semibold leading-tight">
          I Stopped Cleaning Data Before Understanding It
        </h3>

        <p className="mt-5 text-sm leading-7 text-white/55">
          How a simple audit changed the way I approach messy
          datasets, missing values, inconsistencies, and repetitive
          manual work.
        </p>

        <a
          href="/blog/i-stopped-cleaning-data-before-understanding-it"
          className="mt-auto pt-10 text-sm font-medium text-white transition group-hover:text-[#C49A7A]"
        >
          Read article →
        </a>
      </article>

    </div>
  </div>
</section>
{/* Testimonials */}
<section
  id="testimonials"
  className="section-reveal bg-[#EEE8DF] px-6 py-24 md:px-12 md:py-32"
>
  <div className="mx-auto max-w-6xl">

    {/* Heading */}
    <div className="max-w-3xl">
      <p className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-[#8A6047]">
        Testimonials
      </p>

      <h2 className="text-5xl font-semibold leading-tight text-[#171513] md:text-7xl">
        What people
        <br />
        say about working with me.
      </h2>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5C554F]">
        A few words from people I’ve worked with, learned from,
        and supported along the way.
      </p>
    </div>

    {/* Testimonials */}
    <div className="mt-16 grid gap-6 md:grid-cols-2">

      {/* Testimonial 01 */}
      <article className="rounded-[2rem] border border-[#171513]/10 bg-white/50 p-7 md:p-9">
        <span className="text-sm text-[#8A6047]">
          01
        </span>

        <p className="mt-6 text-base leading-8 text-[#4F4944]">
          “Throughout her six-month internship at Imo Digital City
          Limited, Chukwuemeka maintained a positive attitude, worked
          well with team members, and conducted herself in a professional
          manner. She was receptive to feedback and consistently showed
          a desire to improve her skills.
        </p>

        <p className="mt-5 text-base leading-8 text-[#4F4944]">
          Based on her performance, dedication, and conduct during her
          internship, I confidently recommend Chukwuemeka Chinecherem
          Vera for any academic, professional, or developmental
          opportunity she chooses to pursue. I am certain she will be a
          valuable asset to any organization.”
        </p>

        <div className="mt-8 border-t border-[#171513]/10 pt-5">
          <p className="font-medium text-[#171513]">
            Imo Digital City Limited
          </p>

          <p className="mt-1 text-sm text-[#8A6047]">
            Internship
          </p>
        </div>
      </article>

      {/* Testimonial 02 */}
<article className="self-start rounded-[2rem] border border-[#171513]/10 bg-white/50 p-7 md:p-9">
  <span className="text-sm text-[#8A6047]">
    02
  </span>

  <p className="mt-6 text-base leading-8 text-[#4F4944]">
    “Dedicated to task assigned and likes taking on challenges.
    Literally a good duo to work with.”
  </p>

  <div className="mt-8 border-t border-[#171513]/10 pt-5">
    <p className="font-medium text-[#171513]">
      David Chukwebuka
    </p>
  </div>
</article>

      {/* Testimonial 03 */}
      <article className="rounded-[2rem] border border-[#171513]/10 bg-white/50 p-7 md:p-9">
        <span className="text-sm text-[#8A6047]">
          03
        </span>

        <p className="mt-6 text-base leading-8 text-[#4F4944]">
          “Chinecherem has been truly exceptional to work with at PN
          Africa. She took on the responsibility of mentoring a team of
          50+ PNAs from diverse tech roles and did an incredible job
          guiding them through the tools, processes, and steps they
          needed to deliver their products successfully.
        </p>

        <p className="mt-5 text-base leading-8 text-[#4F4944]">
          What I genuinely admire was how much heart and intentionality
          she brought into the mentorship. She didn’t just give
          instructions; she paid attention to how each team was
          progressing, provided thoughtful feedback, identified when
          teams were going off track, and quickly redirected them before
          challenges became bigger problems.
        </p>

        <p className="mt-5 text-base leading-8 text-[#4F4944]">
          Her creativity, responsiveness, and commitment have genuinely
          improved the way our team members approach and manage their
          projects. She also consistently shared valuable feedback with
          us on the progress of the teams, which made it easier for us
          to understand where additional support was needed.
        </p>

        <p className="mt-5 text-base leading-8 text-[#4F4944]">
          I genuinely enjoyed working with her and deeply appreciate the
          impact she made during the programme. I would absolutely love
          to continue working with her and have her as part of our future
          plans at PN Africa.”
        </p>

        <div className="mt-8 border-t border-[#171513]/10 pt-5">
          <p className="font-medium text-[#171513]">
            PN Africa
          </p>

          <p className="mt-1 text-sm text-[#8A6047]">
            Mentorship Programme
          </p>
        </div>
      </article>
     {/* Testimonial 04 */}
<article className="self-start rounded-[2rem] border border-[#171513]/10 bg-white/50 p-7 md:p-9">
  <span className="text-sm text-[#8A6047]">
    04
  </span>

  <p className="mt-6 text-base leading-8 text-[#4F4944]">
    “Mentored by Esme Vera through Project Network Africa, I
    gained real clarity and confidence as a software engineer. She
    pushed me to think critically rather than handing me answers,
    gave honest and constructive feedback, and stayed genuinely
    invested in my growth throughout.
  </p>

  <p className="mt-5 text-base leading-8 text-[#4F4944]">
    I’m grateful for her guidance and the progress it helped me
    achieve.”
  </p>

  <div className="mt-8 border-t border-[#171513]/10 pt-5">
    <p className="font-medium text-[#171513]">
      Daniel
    </p>

    <p className="mt-1 text-sm text-[#8A6047]">
      Project Network Africa
    </p>
  </div>
</article>

    </div>
  </div>
</section>
              {/* Contact */}
      <section
        id="contact"
        className="section-reveal bg-[#8A6047] px-6 py-24 text-[#F5F0E8] md:px-12 md:py-32"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-16 md:grid-cols-2 md:items-start">
            
            {/* Heading */}
            <div>
              <p className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-[#E9D9CC]">
                Get In Touch
              </p>

              <h2 className="text-5xl font-semibold leading-[1.05] md:text-7xl">
                Let’s work
                <br />
                together.
              </h2>

              <p className="mt-8 max-w-md text-lg leading-8 text-[#F0E3DA]">
                Have a project, opportunity, or question? Send me a
                message and I’ll get back to you.
              </p>
            </div>

            {/* Contact Form */}
            <ContactForm />
          </div>
          <div className="mt-12">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-white/60">
              Connect with me
            </p>

            <div className="mt-5 flex flex-wrap gap-6 text-sm">
              <a
                href="https://www.linkedin.com/in/vera-chinecherem"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:opacity-70"
              >
                LinkedIn ↗
              </a>

              <a
                href="https://x.com/esmevera_?s=11"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:opacity-70"
              >
                X ↗
              </a>

              <a
                href="https://linktr.ee/EsmeVera_"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:opacity-70"
              >
                Linktree ↗
              </a>

              <a
                href="mailto:esmeveradigital@gmail.com"
                className="transition hover:opacity-70"
              >
                Email ↗
              </a>
            </div>
          </div>
        </div>
      </section>    
    </main>
  );
}