import type { ReactNode } from "react";
import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";

import { NewsletterForm } from "../components/newsletter-form";

import styles from "./index.module.css";

type Pain = { title: string; description: string; icon: ReactNode };

const pains: Pain[] = [
  {
    title: "Context-distance tax",
    description:
      "Agents are too slow to watch, for now, so we parallelize and keep switching topics. Every switch reloads the context in our heads, and the further apart the topics, the higher the tax.",
    icon: (
      <>
        <path d="M7 7h10M7 7l3-3M7 7l3 3" />
        <path d="M17 17H7m10 0-3-3m3 3-3 3" />
      </>
    ),
  },
  {
    title: "Review fatigue",
    description:
      "It hits whatever we review: code, visual changes or research summaries. Beyond a threshold, we stop reading and start rubber-stamping.",
    icon: (
      <>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
        <path d="M9 12h6" />
      </>
    ),
  },
  {
    title: "Drift",
    description:
      "The product moves away from the intent through small choices nobody consciously made. Steering late is expensive and leaves leftovers from the bad paths.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v3M12 18v3" />
        <path d="M10 14l5-5-1.5 6.5z" />
      </>
    ),
  },
  {
    title: "Solo-silos",
    description:
      'Each person tunnels through their own feature with their own agents. Nobody overhears "We need X," asks "Why?", and gets back "You\'re right, we don\'t."',
    icon: (
      <>
        <rect x="3" y="4" width="6" height="16" rx="1" />
        <rect x="15" y="4" width="6" height="16" rx="1" />
        <path d="M11 12h2" />
      </>
    ),
  },
];

type Principle = { title: string; summary: ReactNode; to: string };

const principles: Principle[] = [
  {
    title: "Treasure human attention",
    summary: (
      <>
        Agents are cheap, abundant, tireless, parallelizable and rewindable.
        <br />
        Human attention is expensive, scarce, quick to tire, serial and
        unrewindable.
      </>
    ),
    to: "/docs/principles/treasure-human-attention",
  },
  {
    title: "Chart before you sail, but not too much",
    summary:
      "The crew agrees on the intent in a short design doc before any agent writes code. Then it stops charting.",
    to: "/docs/principles/chart-before-you-sail",
  },
  {
    title: "Small, reversible steps",
    summary:
      "Each step is small enough to verify in one sitting and cheap enough to throw away. Rewinding often beats steering.",
    to: "/docs/principles/small-reversible-steps",
  },
  {
    title: "Fast feedback is cheap, slow feedback is a tax",
    summary:
      "Feedback that arrives in seconds finds us still holding the context. An hour later, it costs a context switch.",
    to: "/docs/principles/fast-feedback",
  },
  {
    title: "Care for your readers",
    summary:
      "Everything a human must read competes for the same attention. Keep it short, and keep the signal apart from the noise.",
    to: "/docs/principles/care-for-your-readers",
  },
  {
    title: "Sail as one crew",
    summary:
      "One goal at a time, crucial decisions discussed together, so nobody ends up alone on a knowledge island.",
    to: "/docs/principles/sail-as-one-crew",
  },
];

const romanNumerals = ["I", "II", "III", "IV", "V", "VI"];

function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.heroContent}>
        <p className={styles.eyebrow}>
          <span className={styles.blink} />A set of practices for software
          engineering crews
        </p>
        <h1 id="hero-title" className={styles.heroTitle}>
          Chart before
          <br />
          you sail
        </h1>
        <p className={styles.heroSubtitle}>But not too much</p>
        <p className={styles.heroLead}>
          <span>Building software is relatively easy.</span>
          <span>Keeping it working is harder.</span>
          <strong>Keeping it cheap to change is the real challenge.</strong>
        </p>
        <div className={styles.actions}>
          <Link className={styles.buttonPrimary} to="/docs/intro">
            Read the method
          </Link>
          <a className={styles.buttonGhost} href="#principles">
            See the principles
          </a>
        </div>
      </div>

      <div className={styles.voyage} aria-hidden="true">
        <div className={styles.route}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <path
              d="M0 78 C 22 74, 30 18, 56 20 S 90 92, 100 100"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <span
            className={styles.routeStart}
            style={{ left: "0%", top: "78%" }}
          />
          <span
            className={styles.routeWaypoint}
            style={{ left: "56%", top: "20%" }}
          />
        </div>
        <div className={styles.boat}>
          <svg viewBox="0 0 240 200" width="100%">
            <path d="M120 18 L148 27 L120 36 Z" fill="#FF7A45" />
            <line
              x1="120"
              y1="16"
              x2="120"
              y2="148"
              stroke="#E8F1F2"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M126 30 L126 140 L206 140 Z"
              fill="#E8F1F2"
              stroke="#9FB6C7"
              strokeWidth="1"
            />
            <path
              d="M115 22 C 58 38, 18 98, 30 145 Q 70 147, 110 140 Q 116 80, 115 22 Z"
              fill="#C9D9E3"
              stroke="#9FB6C7"
              strokeWidth="1"
              strokeLinejoin="round"
            />
            <path
              d="M14 148 L226 148 L196 186 L44 186 Z"
              fill="#0E2C47"
              stroke="#E8F1F2"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <line
              x1="28"
              y1="160"
              x2="214"
              y2="160"
              stroke="#FF7A45"
              strokeWidth="3"
            />
            <circle cx="86" cy="172" r="4" fill="#E2B04A" />
            <circle cx="120" cy="172" r="4" fill="#E2B04A" />
            <circle cx="154" cy="172" r="4" fill="#E2B04A" />
          </svg>
        </div>
      </div>

      <Wave className={styles.waveBack} fill="#0D2B46" crest={22} />
      <Wave className={styles.waveMid} fill="#103452" crest={85} />
      <Wave className={styles.waveFront} fill="#0A2036" crest={12} />
    </section>
  );
}

function Wave({
  className,
  fill,
  crest,
}: {
  className: string;
  fill: string;
  crest: number;
}) {
  const segments = Array.from(
    { length: 15 },
    (_, i) => `T${(i + 2) * 180} 60`,
  ).join(" ");
  return (
    <div className={`${styles.wave} ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 2880 120"
        preserveAspectRatio="none"
        width="100%"
        height="100%"
      >
        <path
          d={`M0 60 Q90 ${crest} 180 60 ${segments} L2880 120 L0 120 Z`}
          fill={fill}
        />
      </svg>
    </div>
  );
}

function Pains() {
  return (
    <section className={styles.pains} aria-labelledby="pains-title">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 id="pains-title" className={styles.sectionTitle}>
            Four pains that sink crews
          </h2>
          <p className={styles.sectionLead}>
            Human attention is the scarcest and most fragile resource a crew
            has. When it runs out, nobody notices the software drifting off
            course, and the cost of change climbs.
          </p>
        </div>
        <div className={styles.painGrid}>
          {pains.map((pain) => (
            <article key={pain.title} className={styles.painCard}>
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FF7A45"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {pain.icon}
              </svg>
              <h3>{pain.title}</h3>
              <p>{pain.description}</p>
            </article>
          ))}
        </div>
        <Link className={styles.textLink} to="/docs/why">
          Why Charted Coding →
        </Link>
      </div>
    </section>
  );
}

function Principles() {
  return (
    <section
      id="principles"
      className={styles.principles}
      aria-labelledby="principles-title"
    >
      <div className={styles.principlesLayout}>
        <div className={styles.principlesIntro}>
          <h2 id="principles-title" className={styles.sectionTitle}>
            Six principles
          </h2>
          <p className={styles.sectionLead}>That answer the four pains.</p>
        </div>
        <div className={styles.principlesBody}>
          <ol className={styles.principleList}>
            {principles.map((principle, index) => (
              <li key={principle.title}>
                <span className={styles.numeral}>{romanNumerals[index]}</span>
                <div>
                  <Link to={principle.to} className={styles.principleTitle}>
                    {principle.title}
                  </Link>
                  <p>{principle.summary}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className={styles.practicesBridge}>
            <p className={styles.sectionLead}>
              Each principle is put to work by a handful of practices: the
              design doc, spikes, waypoints, tests as the contract,
              single-intent commits and chorus programming.
            </p>
            <Link className={styles.textLink} to="/docs/practices">
              Explore the practices →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Chart before you sail"
      description="Charted Coding: a set of practices for software engineering crews."
    >
      <main className={styles.page}>
        <Hero />
        <Pains />
        <Principles />
        <section className={styles.newsletter}>
          <NewsletterForm />
        </section>
      </main>
    </Layout>
  );
}
