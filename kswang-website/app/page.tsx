import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import torontoBostonMap from "../public/toronto-boston-map.png";
import codingRoom from "../public/coding-room-comic.jpg";
import portfolio from "./portfolio.module.css";
import Skyline from "./skyline";
import ComicStack from "./comic-stack";
import CoverMotion from "./cover-motion";

const githubProfile = "https://github.com/kswang06";
const portfolioRepository = `${githubProfile}/kswang-website`;

// Add one entry per role or school, most recent first.
const experience: {
  title: string;
  dates: string;
  organization?: string;
  logo?: string;
  location?: string;
  description?: string;
  highlights?: string[];
  technologies?: string[];
}[] = [
  {
    title: "Software Engineer Intern",
    dates: "May–August 2026",
    organization: "Marine Thinking",
    logo: "/marine-thinking.png",
    location: "Nova Scotia, Canada",
    technologies: ["Flutter", "AWS"],
    highlights: [
      "Developed OpenPortus, a full-stack Flutter and AWS application that supports maritime trip planning, vessel availability, and port scheduling for approximately 130 daily users.",
      "Made backend write operations safe to retry by using client-generated request IDs to prevent duplicate writes and side effects.",
      "Replaced hard-coded branding rules with runtime configuration and moved membership and credit logic into shared services, making brand-specific changes easier to maintain.",
    ],
  },
];

// Add a scheduling link (or mailto: address) and your LinkedIn profile URL.
const contactLinks = {
  resume: "https://github.com/kswang06/kswang_resume/blob/main/Resume%20Official.pdf",
  chat: "https://calendly.com/kevinshiwang06/30min",
  linkedin: "https://www.linkedin.com/in/kswang06/",
};

const story = [
  {
    chapter: "Origin",
    photo: "origin-headshot.jpg",
    photoFocus: "52% 37%",
    photoAlt: "Kevin Wang in a light blue shirt outdoors",
    title: "A bit about me",
    description: "Hello! I'm Kevin Wang. \n I am a computer science student at Northeastern, class of '28 and an aspiring software engineer and tinkerer at heart. I love to experiment, pick apart and build things to hopefully create something meaningful! \n I was born in Canada but moved to Massachusetts when I was 3 and have grown up and lived in the Boston area.",
  },
  {
    chapter: "Where I'm At",
    photo: "where-ive-been.jpg",
    photoFocus: "center",
    photoAlt: "Photo from Kevin’s experience",
    title: "I’m learning by building.",
    description: "I like to take a hands-on approach to learning and gaining priceless experience to enrich my knowledge. I am driven by my curiosity and motivated by my willingness to get the job done.",
  },
  {
    chapter: "Work Interlude",
    photo: "off-the-clock-portrait.jpg",
    photoFocus: "48% 29%",
    photoAlt: "Kevin Wang standing in front of an arched stone entrance",
    title: "Off the clock.",
    description: "I love swimming as I have done so since I was 8; having swum competitively for 8 years though nowadays I swim recreationally. \nI have also loved building LEGOs since I was 8; I love getting a fresh set and just building something so unique and artistic and watch how the tiny little pieces breathe so much life into a final product. I even like taking my own spin on something finding ways to combine the bricks to make something of my own. \nFor similar reasons I love oil painting and have been painting since 7th grade having been a part of an art gallery fundraising Michelle Wu's Boston Mayor candidacy. \nI also love watching movies/shows; I like storytelling and being able to see what people have to say about certain topics and themes. I also obviously love movies and shows within the superhero genre as I have loved them for as long as I can remember.",
  },
];

function OriginRoute() {
  return (
    <figure className={portfolio.originRoute}>
      <Image
        src={torontoBostonMap}
        alt="Map with pins at Toronto and Boston connected by a dotted line. Massachusetts is outlined around Boston."
        sizes="(min-width: 768px) 380px, 90vw"
      />
    </figure>
  );
}

function BuildIllustration() {
  return (
    <figure className={portfolio.buildIllustration}>
      <Image
        src={codingRoom}
        alt="A student in a gray hoodie coding at sunset, beside bookshelves."
        fill
        sizes="(min-width: 80rem) 67rem, 90vw"
      />
    </figure>
  );
}

export default function Home() {

  return (
    <div id="top" tabIndex={-1} data-portfolio-root="" className={`${portfolio.portfolioRoot} font-sans`}>
      <header className={`${portfolio.siteHeader} sticky top-0 z-20 border-b backdrop-blur-sm`}>
        <a href="#main-content" className={`${portfolio.skipLink} sr-only focus:not-sr-only`}>Skip to content</a>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-3 sm:gap-y-4 sm:px-10 sm:py-5">
          <a href="#top" className={portfolio.wordmark}>Kevin Wang</a>
          <nav aria-label="Main navigation" className={`${portfolio.navigation} flex flex-wrap gap-4 sm:gap-8`}>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>
      <main id="main-content" tabIndex={-1} className={portfolio.mainContent}>
        <ComicStack className={portfolio.comicBook}>
          <section aria-labelledby="intro-heading" data-comic-page="" className={`${portfolio.cover} relative isolate`}>
            <div className={portfolio.comicLeaf}>
              <div data-comic-sheet="" className={portfolio.coverSheet}>
                <CoverMotion skyline={<Skyline />}>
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
                </CoverMotion>
                <div className={portfolio.coverInk} aria-hidden="true" />
                <span className={portfolio.coverPageNumber} aria-hidden="true">1 / {story.length + 1}</span>
              </div>
            </div>
            <span data-comic-turn="" className={portfolio.comicTurn} aria-hidden="true" />
          </section>

          <div className={`${portfolio.paper} ${portfolio.storyPaper}`}>
            <div className={portfolio.storyInner}>
              <section aria-labelledby="story-heading" className={`${portfolio.chapter} ${portfolio.story}`}>
                <div className={portfolio.storyStage}>
                  <h2 id="story-heading" className="sr-only">About me</h2>
                  <ol className={portfolio.storyPanels}>
                    {story.map(({ chapter, title, description, photo, photoAlt, photoFocus }, index) => {
                      const hasPhoto = existsSync(join(process.cwd(), "public", photo));
                      const hasIllustration = index === 1 && !hasPhoto;

                      return (
                        <li
                          key={chapter}
                          id={index === 0 ? "story" : undefined}
                          aria-labelledby={index === 0 ? "origin-heading" : undefined}
                          tabIndex={index === 0 ? -1 : undefined}
                          data-comic-page=""
                          className={portfolio.comicPage}
                        >
                          <div className={portfolio.comicLeaf}>
                            <div data-comic-sheet="" className={`${portfolio.panel} ${portfolio.storyPanel}`}>
                              <div className={portfolio.storyScene} data-chapter={index}
                                data-has-photo={hasPhoto ? "" : undefined}
                                data-building-illustration={hasIllustration ? "" : undefined}
                              >
                                <div className={portfolio.storyGutters}>
                                  <div className={portfolio.storyMasthead}>
                                    <p className={portfolio.captionBox}>{chapter}</p>
                                    <h3 id={index === 0 ? "origin-heading" : undefined}>{title}</h3>
                                  </div>
                                  {description.split("\n").map((paragraph) => paragraph.trim()).filter(Boolean).map((paragraph, paragraphIndex) => (
                                    <p key={paragraphIndex} className={portfolio.narration}>{paragraph}</p>
                                  ))}
                                  {chapter === "Origin" && <OriginRoute />}
                                </div>
                                {hasIllustration ? (
                                  <BuildIllustration />
                                ) : <figure className={portfolio.storyPhoto}>
                                  {/* Save the photo in public/ and edit its filename and alt text in the story entry above. */}
                                  {hasPhoto ? (
                                    <Image src={`/${photo}`} alt={photoAlt} fill sizes="(min-width: 768px) 62vw, 90vw" className="object-cover" style={{ objectPosition: photoFocus }} />
                                  ) : (
                                    <span>Photo panel</span>
                                  )}
                                </figure>}
                              </div>
                              <span className={portfolio.pageNumber} aria-hidden="true">{index + 2} / {story.length + 1}</span>
                            </div>
                          </div>
                          {index < story.length - 1 && <span data-comic-turn="" className={portfolio.comicTurn} aria-hidden="true" />}
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </section>
            </div>
          </div>
        </ComicStack>
        <div className={portfolio.paper}>
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <section id="experience" aria-labelledby="experience-heading" className={portfolio.chapter}>
              <h2 id="experience-heading" className={portfolio.heading}>Experience</h2>
              <ol className={portfolio.experienceTimeline}>
                {experience.map(({ title, dates, organization, logo, location, description, highlights, technologies }) => (
                  <li className={portfolio.experienceEntry} key={`${title}-${dates}`}>
                    <div className="flex flex-col items-start gap-3">
                      <p className={portfolio.experienceDate}>{dates}</p>
                      {logo && <Image src={logo} alt="" width={320} height={320} sizes="(min-width: 640px) 22vw, 160px" className="h-auto w-40 max-w-full rounded-sm object-contain sm:w-full" />}
                    </div>
                    <div>
                        <div>
                          <h3>{title}</h3>
                          {(organization || location) && (
                            <p className="mt-1">
                              {organization && <span className="font-semibold">{organization}</span>}
                              {organization && location && " · "}
                              {location}
                            </p>
                          )}
                        </div>
                      {description && <p className="mt-1">{description}</p>}
                      {highlights && (
                        <ul className="mt-3 list-disc space-y-2 pl-5">
                          {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                        </ul>
                      )}
                      {technologies && (
                        <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2 text-xs">
                          {technologies.map((technology) => <li key={technology} className={portfolio.tag}>{technology}</li>)}
                        </ul>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section id="projects" aria-labelledby="projects-heading" className={portfolio.chapter}>
              <h2 id="projects-heading" className={portfolio.heading}>Projects</h2>
              <div className="mt-7 grid gap-6 md:grid-cols-2">
                {[
                  {
                    title: "This portfolio",
                    description: "A comic-book portfolio with scroll-driven page turns, illustrated chapters about me, and an experience timeline inspired by comic panels. The opening cover features an animated city skyline built with CSS shapes and keyframes.",
                    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "CSS animation"],
                    href: portfolioRepository,
                    linkLabel: "View portfolio source on GitHub",
                  },
                  {
                    title: "KAZOO",
                    description: "I collaborated on a full-stack multiplayer gaming platform. I built dynamic ad delivery, integrated Stripe Checkout with our backend for ad-free subscriptions, and implemented Pictionary’s player interactions, turn progression, and scoring.",
                    technologies: ["React", "TypeScript", "Stripe Checkout"],
                    href: "https://fa26-fp-group-107.onrender.com/",
                    linkLabel: "Open the KAZOO live app",
                  },
                ].map(({ title, description, technologies, href, linkLabel }) => (
                  <article key={title} className={`${portfolio.panel} ${portfolio.projectPanel} ${portfolio.projectCard}`}>
                    <h3 className="pr-14 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h3>
                    <a href={href} className={portfolio.projectArrow} aria-label={linkLabel}>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <p className="mt-3 leading-relaxed">{description}</p>
                    <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-2 pt-6 text-xs">
                      {technologies.map((technology) => <li key={technology} className={portfolio.tag}>{technology}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
              <div className="mt-7 flex justify-center">
                <a href={`${githubProfile}?tab=repositories`} className={portfolio.projectPill}>
                  View all projects on GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </section>

            <section id="contact" aria-labelledby="contact-heading" className={`${portfolio.chapter} ${portfolio.contactChapter}`}>
              <h2 id="contact-heading" className={portfolio.heading}>Let’s connect.</h2>
              <ul className={portfolio.contactStrip}>
                {[
                  { category: "Document", label: "View résumé", href: contactLinks.resume },
                  { category: "Calendar", label: "Schedule a chat", href: contactLinks.chat },
                  { category: "Network", label: "View LinkedIn", href: contactLinks.linkedin },
                ].map(({ category, label, href }) => (
                  <li key={label}>
                    <a href={href} className={portfolio.contactCard}>
                      <small><span aria-hidden="true">→ </span>{category}</small>
                      <span>{label} <span aria-hidden="true">↗</span></span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>
      <footer className={portfolio.siteFooter}>
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <div className={`${portfolio.footerContent} grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-t py-6 text-sm`}>
            <p>Kevin Wang</p>
            <p className={portfolio.excelsior}>Excelsior!</p>
            <a href="#top" className={`${portfolio.link} ${portfolio.paperAction} justify-self-end text-right`}>Back to top <span aria-hidden="true">↑</span></a>
          </div>
          <p className="pb-5 text-center text-xs">© 2026 kswang. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
