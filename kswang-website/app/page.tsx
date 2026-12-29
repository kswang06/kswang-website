import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import portfolio from "./portfolio.module.css";
import Skyline from "./skyline";

const githubProfile = "https://github.com/kswang06";
const portfolioRepository = `${githubProfile}/kswang-website`;

const story = [
  {
    chapter: "Origin",
    title: "I kept leaving one box blank.",
    description: "Whenever a form asked for my personal website, I didn’t have a link to put there. So I decided to make one.",
  },
  {
    chapter: "Next chapter",
    title: "I’m learning by building.",
    description: "This started with a heading and a link. Then I got curious about what CSS could do, and a whole skyline grew out of it.",
  },
  {
    chapter: "Off the clock",
    title: "I’m a Marvel fan.",
    description: "That’s how the Baxter Building, the Daily Bugle, and a few familiar faces found their way into my corner of the web.",
  },
];

export default function Home() {
  const hasPortrait = existsSync(join(process.cwd(), "public", "portrait.jpg"));
  const hasResume = existsSync(join(process.cwd(), "public", "resume.pdf"));

  return (
    <main id="top" className="bg-[#131528] font-sans text-[#f8f0ea]">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#10142d]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-4 px-6 py-5 sm:px-10">
          <a href="#top" className={portfolio.wordmark}>Kevin Wang</a>
          <nav aria-label="Main navigation" className={`${portfolio.navigation} flex gap-4 sm:gap-8`}>
            <a href="#experience" className="hover:text-[#ffbe9f]">Experience</a>
            <a href="#projects" className="hover:text-[#ffbe9f]">Projects</a>
            <a href="#contact" className="hover:text-[#ffbe9f]">Contact</a>
          </nav>
        </div>
      </header>
      <div className={portfolio.comicSequence}>
      <section aria-labelledby="intro-heading" className={`${portfolio.cover} relative isolate flex min-h-[30rem] items-start sm:min-h-[34rem]`}>
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-48 pt-12 text-center sm:px-10 sm:pt-18">
          <div className={portfolio.coverLockup}>
            <div className={portfolio.coverLabels}>
              <span>Portfolio</span>
              <span>Northeastern</span>
            </div>
            <h1 id="intro-heading" className={portfolio.coverTitle}>Kevin Wang</h1>
          </div>
          <a href="#story" className={portfolio.coverScroll}>
            Scroll to read more <span aria-hidden="true">↓</span>
          </a>
        </div>
        <Skyline />
        <div className={portfolio.coverInk} aria-hidden="true" />
        <span className={portfolio.coverPageNumber} aria-hidden="true">1 / {story.length + 1}</span>
      </section>

      <div className={`${portfolio.paper} ${portfolio.storyPaper}`}>
        <div className={portfolio.storyInner}>
          <section id="story" aria-labelledby="story-heading" className={`${portfolio.chapter} ${portfolio.story}`}>
            <div className={portfolio.storyStage}>
              <div className={portfolio.storyIntro}>
                <h2 id="story-heading" className={portfolio.heading}>About me</h2>
              </div>
              <ol className={portfolio.storyPanels}>
                {story.map(({ chapter, title, description }, index) => (
                  <li key={chapter} className={`${portfolio.panel} ${portfolio.storyPanel}`}>
                    <p className={portfolio.captionBox}>{chapter}</p>
                    <h3>{title}</h3>
                    <p className={portfolio.narration}>{description}</p>
                    {hasPortrait && chapter === "Off the clock" ? (
                      <div className={portfolio.storyArt}>
                        <Image src="/portrait.jpg" alt="Portrait of Kevin Wang" fill sizes="33vw" className="object-cover object-center" />
                      </div>
                    ) : (
                      <div className={portfolio.storyArt} aria-hidden="true"><span /></div>
                    )}
                    <span className={portfolio.pageNumber} aria-hidden="true">{index + 2} / {story.length + 1}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </div>
      </div>
      </div>
      <div className={portfolio.paper}>
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <section id="experience" aria-labelledby="experience-heading" className={portfolio.chapter}>
            <h2 id="experience-heading" className={portfolio.heading}>Experience</h2>
            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <article className={`${portfolio.panel} ${portfolio.projectPanel} p-6 sm:p-8`}>
                <h3 className="text-xl font-semibold tracking-tight">Education</h3>
                <p className="mt-3">Northeastern University</p>
              </article>
              <article className={`${portfolio.panel} ${portfolio.projectPanel} p-6 sm:p-8`}>
                <h3 className="text-xl font-semibold tracking-tight">Résumé</h3>
                {hasResume ? (
                  <a href="/resume.pdf" className={`${portfolio.link} mt-3 inline-block font-semibold`}>
                    View résumé (PDF) <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <p className="mt-3">Résumé coming soon.</p>
                )}
              </article>
            </div>
          </section>

          <section id="projects" aria-labelledby="projects-heading" className={portfolio.chapter}>
            <h2 id="projects-heading" className={portfolio.heading}>Projects</h2>
            <article className={`${portfolio.panel} ${portfolio.projectPanel} mt-7 p-6 sm:p-9`}>
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">This portfolio</h3>
              <p className="mt-3 max-w-xl leading-relaxed">
                An animated Marvel skyline built from CSS shapes, gradients, and keyframes. Spider-Man’s webs use the positions of the rooftops on screen, and the cameos are spaced out so the city gets quiet moments too.
              </p>
              <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2 text-xs">
                {["Next.js", "TypeScript", "Tailwind CSS", "CSS animation"].map((technology) => (
                  <li key={technology} className={portfolio.tag}>{technology}</li>
                ))}
              </ul>
              <a href={portfolioRepository} className={`${portfolio.link} mt-7 inline-block font-semibold`}>
                View the source <span aria-hidden="true">↗</span>
              </a>
            </article>
          </section>

          <section id="contact" aria-labelledby="contact-heading" className={`${portfolio.chapter} grid gap-5 sm:grid-cols-[1fr_2fr]`}>
            <h2 id="contact-heading" className={portfolio.heading}>Contact</h2>
            <div>
              <p className="leading-relaxed">You can find me and follow what I’m building on GitHub.</p>
              <a href={githubProfile} className={`${portfolio.link} mt-4 inline-block`}>@kswang06 on GitHub</a>
            </div>
          </section>
          <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[#302638]/25 py-6 text-sm">
            <p>Kevin Wang</p>
            <a href="#top" className={portfolio.link}>Back to top ↑</a>
          </footer>
        </div>
      </div>
    </main>
  );
}
