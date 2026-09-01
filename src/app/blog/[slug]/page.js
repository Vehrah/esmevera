import Link from "next/link";

const articles = {
  "the-bug-that-taught-me-to-stop-guessing": {
    category: "Development",
    title: "The Bug That Taught Me to Stop Guessing",

    paragraphs: [
      "I spent almost four days trying to fix a bug that wasn’t actually in the code I was looking at.",

      "I was about eight months into my first real developer job when a feature that worked perfectly on my machine started failing randomly in staging. It would work three times and then break on the fourth.",

      "So I did what I thought I was supposed to do: rewrote functions, added console.log everywhere, restarted the server, and tried one fix after another.",

      "Nothing worked.",

      "Eventually, I stopped trying to fix it and started trying to understand the whole system. I mapped out the request flow and found a caching layer I didn’t even know existed.",

      "The problem was a configuration value: 3000 had been entered instead of 300. What looked like a random bug was actually a timing issue.",

      "That experience changed how I debug.",

      "I used to immediately ask, “What did I write wrong?” Now I ask, “What am I assuming about this system that might not be true?”",

      "Sometimes the problem isn’t in the function you’re staring at. It’s in the configuration, database, API, environment, or some old system nobody thought to document.",

      "Real software is messy. It has history, old decisions, temporary fixes, and things you have to figure out as you go.",

      "The biggest lesson wasn’t finding the bug.",

      "It was learning that when something doesn’t make sense, slowing down and understanding the system is often faster than guessing.",
    ],
  },

  "i-thought-content-creation-was-one-job": {
    category: "Content & Digital Communication",
    title: "I Thought Content Creation Was One Job",

    paragraphs: [
      "When I first started creating content, I treated everything as one task.",

      "Come up with an idea. Write the hook. Film it. Edit it. Post it. Reply to comments. Repeat.",

      "Eventually, I realised why it felt exhausting: those are completely different skills.",

      "Writing a hook isn’t the same as filming. Editing isn’t the same as community management. Hosting a long conversation requires a different skill set from creating a 30-second Reel.",

      "So I started separating the work.",

      "Some days are for capturing — filming, recording, collecting ideas and raw footage.",

      "Other days are for shaping — editing and turning that raw material into something worth watching.",

      "Then there’s distribution and community: posting, responding, and paying attention to what people actually engage with.",

      "I also stopped treating views as the only sign that something worked.",

      "A video can get thousands of views and still give you very little. What matters more to me is whether someone watches, remembers you, and comes back.",

      "Views tell you that you got attention. A returning audience tells you that you earned it.",

      "Content creation looks purely creative from the outside.",

      "In practice, a lot of it is systems: planning, production, editing, distribution, analytics and consistency.",

      "The ideas matter.",

      "But having a process that keeps you creating when things inevitably go wrong matters just as much.",
    ],
  },

  "i-stopped-cleaning-data-before-understanding-it": {
    category: "Data & Research",
    title: "I Stopped Cleaning Data Before Understanding It",

    paragraphs: [
      "I used to open a messy dataset and immediately start fixing things.",

      "Remove duplicates. Correct spellings. Fill blanks. Standardise formats.",

      "It felt productive.",

      "Then I realised I was sometimes fixing problems I hadn’t even properly understood.",

      "Now, before touching a dataset, I do a quick audit.",

      "How many duplicates are there? How many missing values? Which formats are inconsistent? Are different categories actually describing the same thing?",

      "That small step changes everything.",

      "A few inconsistent entries might be a five-minute cleanup. But if hundreds of records are inconsistent because different people have been collecting information differently, the problem isn’t really the spreadsheet.",

      "It’s the process behind it.",

      "I also stopped assuming that manual checking is automatically more accurate. Going through hundreds of rows by hand at 2am doesn’t make me careful. It makes me tired.",

      "If a formula, validation rule, or script can reliably identify the problem, I’d rather automate that part and use my attention where it’s actually needed.",

      "The goal of data cleaning isn’t to make a spreadsheet look perfect.",

      "It’s to make the information trustworthy enough to use.",
    ],
  },
};

export default async function BlogArticle({ params }) {
  const { slug } = await params;
  const article = articles[slug];

  if (!article) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F3ED] px-6 text-[#171513]">
        <div className="text-center">
          <h1 className="text-4xl font-semibold">
            Article not found
          </h1>

          <Link
            href="/#blog"
            className="mt-6 inline-block rounded-full bg-[#171513] px-6 py-3 text-sm text-white"
          >
            ← Back to articles
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F3ED] text-[#171513]">

      {/* Header */}
      <section className="bg-[#25211E] px-6 pb-20 pt-10 text-[#F7F3ED] md:px-12 md:pb-28 md:pt-14">
        <div className="mx-auto max-w-5xl">

          <Link
            href="/#blog"
            className="text-sm text-white/50 transition hover:text-[#C49A7A]"
          >
            ← Back to articles
          </Link>

          <div className="mt-16">

            <p className="text-sm font-medium uppercase tracking-[0.3em] text-[#C49A7A]">
              {article.category}
            </p>

            <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
              {article.title}
            </h1>

          </div>
        </div>
      </section>

      {/* Article */}
      <article className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-3xl">

          {article.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className={`mb-8 text-lg leading-9 text-[#5C554F] md:text-xl md:leading-10 ${
                index === 0
                  ? "text-xl font-medium leading-9 text-[#171513] md:text-2xl md:leading-10"
                  : ""
              }`}
            >
              {paragraph}
            </p>
          ))}

        </div>
      </article>

      {/* Bottom */}
      <section className="bg-[#171513] px-6 py-16 text-[#F7F3ED] md:px-12">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-6 md:flex-row md:items-center">

          <div>
            <p className="text-xl font-semibold">
              Enjoyed the article?
            </p>

            <p className="mt-2 text-sm text-white/50">
              Read more of my notes and experiences.
            </p>
          </div>

          <Link
            href="/#blog"
            className="w-fit rounded-full border border-white/20 px-6 py-3 text-sm transition hover:bg-white hover:text-[#171513]"
          >
            More articles →
          </Link>

        </div>
      </section>

    </main>
  );
}