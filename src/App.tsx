import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { HeroMontage, type HeroClip } from "@/components/ui/hero-montage";
import { FloatingNav } from "@/components/ui/floating-nav";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Reveal } from "@/components/ui/reveal";
import { VideoLightbox } from "@/components/ui/video-lightbox";
import { CopyBibtex } from "@/components/ui/copy-bibtex";
import { VideoTile } from "@/components/ui/video-tile";

const ARXIV_URL = "https://arxiv.org/abs/2607.18362";
const GITHUB_URL = "https://github.com/Atarilab/faro";
const YOUTUBE_URL = "https://youtu.be/R6qCHoCormQ";

const HERO_CLIPS: HeroClip[] = [
  "./static/videos/teasers/1.mp4",
  "./static/videos/teasers/2.mp4",
  "./static/videos/teasers/3.mp4",
  "./static/videos/teasers/4.mp4",
  "./static/videos/teasers/5.mp4",
];

const numberedVideos = (folder: string, count: number) =>
  Array.from({ length: count }, (_, index) =>
    `./static/videos/${folder}/${index + 1}.mp4`
  );

const TREE_SEARCH_VIDEOS = numberedVideos("tree_search", 9);
const LLM_EVAL_VIDEOS = numberedVideos("llm_evals", 12);
const HUMAN_INPUT_VIDEOS = numberedVideos("human_input", 8);

const BIBTEX = `@misc{ciebielski2026farofeasibilityaware,
      title={{FARO}: Feasibility-Aware Robot Motion Optimization},
      author={Michal Ciebielski and Shafeef Omar and Aaron M. Johnson and Majid Khadiv},
      year={2026},
      eprint={2607.18362},
      archivePrefix={arXiv},
      primaryClass={cs.RO},
      url={https://arxiv.org/pdf/2607.18362},
}`;

function App() {
  const reduce = useReducedMotion();
  const [lightbox, setLightbox] = useState<{ src: string; poster?: string } | null>(
    null
  );

  const heroContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };
  const heroItem = {
    hidden: { opacity: 0, y: 26, filter: "blur(10px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <>
      <div className="grain" aria-hidden />
      <ScrollProgress />
      <FloatingNav />

      {/* ===================================================== HERO ===== */}
      <section id="top" className="hero hero-with-video-bg">
        <HeroMontage clips={HERO_CLIPS} />

        <div className="hero-body">
          <div className="container is-max-desktop hero-body-container">
            <motion.div
              className="columns is-centered"
              variants={heroContainer}
              initial={reduce ? false : "hidden"}
              animate="show"
            >
              <div className="column has-text-centered">
                {/* <motion.div variants={heroItem}>
                  <span className="hero-eyebrow">
                    <span className="gem">◇</span> Automated Skill Discovery
                  </span>
                </motion.div> */}
                <motion.h1
                  className="title publication-title has-text-centered"
                  variants={heroItem}
                >
                  <span className="publication-title-main">
                    <span className="title-faro">FARO</span>
                    <img
                      className="faro-logo"
                      src="./static/images/faro_logo.png"
                      alt=""
                      aria-hidden="true"
                    />
                  </span>
                  <span className="publication-title-sub">
                    Feasibility-Aware Robot Motion Optimization
                  </span>
                </motion.h1>
              </div>
            </motion.div>

            <div className="columns is-centered hero-bottom-content">
              <div className="column has-text-centered">
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: reduce ? 0 : 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="is-size-5 publication-authors">
                    <span className="author-block">
                      <strong>Michal Ciebielski</strong>
                      <sup>1</sup>,
                    </span>
                    <span className="author-block">
                      <a
                        href="https://shafeef901.github.io/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <strong>Shafeef Omar</strong>
                      </a>
                      <sup>1</sup>,
                    </span>
                    <span className="author-block">
                      <a
                        href="https://www.linkedin.com/in/aaron-johnson-47b6772a/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Aaron Johnson
                      </a>
                      <sup>2</sup>,
                    </span>
                    <span className="author-block">
                      <a
                        href="https://www.ce.cit.tum.de/en/aipd/home/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Majid Khadiv
                      </a>
                      <sup>1</sup>
                    </span>
                  </div>

                  <div className="is-size-6 publication-authors">
                    <span className="author-block">
                      <sup>1</sup>Technical University of Munich, Germany,&nbsp;
                    </span>
                    <span className="author-block">
                      <sup>2</sup>Carnegie Mellon University, USA
                    </span>
                  </div>

                  <div className="has-text-centered mt-6">
                    <div className="publication-links">
                      <span className="link-block">
                        <a
                          href={ARXIV_URL}
                          className="external-link button is-normal is-rounded is-dark"
                        >
                          <span className="icon">
                            <i className="ai ai-arxiv"></i>
                          </span>
                          <span>arXiv</span>
                        </a>
                      </span>
                      <span className="link-block">
                        <a
                          href={GITHUB_URL}
                          className="external-link button is-normal is-rounded is-dark"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className="icon" aria-hidden="true">
                            <svg viewBox="0 0 496 512" width="20" height="20" fill="currentColor" focusable="false">
                              <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z" />
                            </svg>
                          </span>
                          <span>Code</span>
                        </a>
                      </span>
                      <span className="link-block">
                        <a
                          href={YOUTUBE_URL}
                          className="external-link button is-normal is-rounded is-dark"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className="icon" aria-hidden="true">
                            <svg viewBox="0 0 576 512" width="20" height="20" fill="currentColor" focusable="false">
                              <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
                            </svg>
                          </span>
                          <span>Video</span>
                        </a>
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================= ABSTRACT ===== */}
      <section id="abstract" className="section section-abstract">
        <div className="container is-max-desktop">
          <Reveal>
            <div className="columns is-centered has-text-centered">
              <div className="column is-four-fifths">
                <h2 className="title is-3">Abstract</h2>
                <div className="content has-text-justified">
                  <p>
                    Fast planning of novel behaviors in unseen scenarios remains a fundamental
                    challenge in robotics. The high-dimensional, hybrid, and underactuated
                    nature of humanoid loco-manipulation continues to hinder the realization of
                    this goal. In this paper, we address this challenge by proposing a nested
                    kino-dynamic framework for rapid feasibility checking and dynamically
                    consistent trajectory generation given a candidate contact sequence. By
                    integrating this module with a feasibility-guided tree search and a Large
                    Language Model (LLM)-based contact plan sampling strategy, we demonstrate
                    that the proposed framework can substantially improve the search process.
                    Furthermore, we show that the generated trajectories can be tracked using a
                    reinforcement learning (RL)-based controller and show that the resulting
                    trajectories are of sufficiently high quality for execution in real-world
                    loco-manipulation scenarios.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================= OVERVIEW ===== */}
      <section id="overview" className="section section-overview">
        <div className="container is-max-desktop has-text-centered">
          <Reveal>
            <h2 className="title is-2 section-main-title">Overview</h2><br/>
          </Reveal>
          <Reveal delay={0.08}>
            <figure className="overview-figure">
              <img
                src="./static/images/overview.png"
                alt="Overview of the FARO framework for generating and evaluating candidate contact-mode sequences."
              />
            </figure>
            <p className="overview-caption">
              The scene defines the robot, movable objects, environment geometry, and available
              contact interfaces from which candidate contact-mode sequences are generated. The
              contact sequence generator may use search-based, user-specified, or LLM-based
              methods to produce candidate contact plans. These plans are evaluated by a
              hierarchy of increasingly restrictive feasibility checks consisting of mode/edge
              optimization, kinematic sequence optimization, and trajectory optimization.
              Results of mode/edge feasibility checks are stored in a cache, allowing previously
              evaluated modes and transitions to be accepted or rejected without resolving the
              corresponding optimization. Dynamically feasible plans produce whole-body,
              multi-object loco-manipulation motions, while infeasible plans can provide feedback
              to the contact sequence generator, which continues proposing and evaluating new
              contact sequences.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ======================================== TREE SEARCH EVALUATION ===== */}
      <section id="tree-search" className="section section-results">
        <div className="container is-max-desktop">
          <Reveal>
            <div className="has-text-centered">
              <h2 className="title is-2 section-main-title">
                Tree Search Evaluation
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="evaluation-grid evaluation-grid--three">
              {TREE_SEARCH_VIDEOS.map((src) => (
                <VideoTile
                  key={src}
                  src={src}
                  onExpand={(src) => setLightbox({ src })}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================== LLM CONTACT PLAN SAMPLING ===== */}
      <section id="llm-sampling" className="section section-simulation">
        <div className="container is-max-desktop">
          <Reveal>
            <div className="has-text-centered">
              <h2 className="title is-2 section-main-title">LLM Contact Plan Sampling</h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="evaluation-grid evaluation-grid--four">
              {LLM_EVAL_VIDEOS.map((src) => (
                <VideoTile
                  key={src}
                  src={src}
                  onExpand={(src) => setLightbox({ src })}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================= CONTACT PLANS FROM HUMAN INPUT ===== */}
      <section id="human-input" className="section section-human-input">
        <div className="container is-max-desktop">
          <Reveal>
            <div className="has-text-centered">
              <h2 className="title is-2 section-main-title">Contact Plans from Human Input</h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="evaluation-grid evaluation-grid--two">
              {HUMAN_INPUT_VIDEOS.map((src) => (
                <VideoTile
                  key={src}
                  src={src}
                  onExpand={(src) => setLightbox({ src })}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================================== BIBTEX ===== */}
      <section id="bibtex" className="section section-bibtex">
        <div className="container is-max-desktop has-text-centered">
          <Reveal>
            <h2 className="title is-2 section-main-title">Citation</h2>
            <CopyBibtex bibtex={BIBTEX} />
          </Reveal>
        </div>
      </section>

      {/* =================================================== FOOTER ===== */}
      <footer className="footer">
        <div className="container">
          <div className="columns is-centered">
            <div className="column is-8 has-text-centered">
              <div className="content">
                <p>
                  Page template borrowed from{" "}
                  <a href="https://nerfies.github.io/" target="_blank" rel="noopener noreferrer">
                    Nerfies
                  </a> and modified with Claude :)
                </p>

                <p>FARO · Technical University of Munich · 2026</p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <VideoLightbox
        src={lightbox?.src ?? null}
        poster={lightbox?.poster}
        onClose={() => setLightbox(null)}
      />
    </>
  );
}

export default App;
