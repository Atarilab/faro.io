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
                      {/* <span className="link-block">
                        <a
                          href="https://github.com/Atarilab/faro.io"
                          className="external-link button is-normal is-rounded is-dark"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className="icon">
                            <i className="fab fa-github"></i>
                          </span>
                          <span>Code</span>
                        </a>
                      </span> */}
                      <span className="link-block">
                        <a
                          href={YOUTUBE_URL}
                          className="external-link button is-normal is-rounded is-dark"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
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
