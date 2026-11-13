import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import CodeBlock from '@theme/CodeBlock';

import styles from './index.module.css';

type Feature = {icon: string; title: string; text: ReactNode};

// The tiles below the highlights: everything that is not about sharing.
const features: Feature[] = [
  {
    icon: '✨',
    title: 'Smart collections',
    text: (
      <>
        A saved search like <code>#recipe vegan</code> collects matching links from the whole space, wherever
        they are saved.
      </>
    ),
  },
  {
    icon: '📰',
    title: 'Headlines',
    text: 'News sites, blogs and patch notes show their latest headlines right on the card – filtered by the words you care about.',
  },
  {
    icon: '🏠',
    title: 'Dashboard',
    text: 'Arrange favorites, hand-picked links and headlines by drag & drop. A start page for your browser or homelab.',
  },
  {
    icon: '📥',
    title: 'Bring your bookmarks',
    text: 'Import the bookmarks of Chrome, Firefox, Safari, Pocket, Raindrop & co. Folders become collections, tags and dates are kept.',
  },
  {
    icon: '📱',
    title: 'Save from anywhere',
    text: 'Install it as an app and share links to it on Android, or use the bookmarklet. Title, description and preview load by themselves.',
  },
  {
    icon: '🔐',
    title: 'Yours to keep',
    text: 'Two-factor authentication, PIN-locked collections, exports, a trash for 30 days and an API with personal tokens.',
  },
];

const compose = `git clone https://github.com/Serbroda/ragbag.git && cd ragbag
cp .env.example .env     # JWT_SECRET, ADMIN_USERS, PUBLIC_URL
docker compose up -d --build`;

function Hero({app}: {app: string}) {
  return (
    <header className={styles.hero}>
      <div className="container">
        <img className={styles.heroLogo} src="/img/logo.svg" alt="" width={88} height={88} />
        <h1 className={styles.heroTitle}>Links for you and your people</h1>
        <p className={styles.heroText}>
          Most bookmark tools are made for one person. Ragbag is made for collecting links <em>together</em> – a
          shared list for your family, a reading list with friends, gift ideas nobody else sees or the start page
          of your team. Use it right away, or host it yourself.
        </p>
        <div className={styles.buttons}>
          <Link className={`button button--lg ${styles.primaryButton}`} href={app}>
            Open Ragbag
          </Link>
          <Link className="button button--lg button--secondary" to="/docs/self-hosting/installation">
            Host it yourself
          </Link>
        </div>
        <AppSketch />
      </div>
    </header>
  );
}

// A drawn impression of the app (space bar, collections, cards) – no real data, no screenshot to keep current.
function AppSketch() {
  const cards = [
    {title: 'Sourdough for beginners', host: 'example.org', tags: ['#recipe', '#bread'], tone: styles.toneA},
    {title: 'Night trains across Europe', host: 'example.com', tags: ['#travel'], tone: styles.toneB},
    {title: 'Self-hosting in 2026', host: 'example.net', tags: ['#homelab'], tone: styles.toneC},
  ];
  return (
    <div className={styles.sketch} aria-hidden="true">
      <div className={styles.spaceBar}>
        <span className={`${styles.spaceDot} ${styles.active}`} />
        <span className={`${styles.spaceDot} ${styles.toneB}`} />
        <span className={`${styles.spaceDot} ${styles.toneC}`} />
        <span className={styles.spaceAdd}>+</span>
      </div>
      <div className={styles.sidebar}>
        <strong>Family</strong>
        <span>📁 Recipes</span>
        <span className={styles.current}>📁 Holidays</span>
        <span className={styles.indent}>📁 Night trains</span>
        <span>🔒 Gift ideas</span>
        <span>✨ Vegan dinners</span>
      </div>
      <div className={styles.cards}>
        {cards.map((card) => (
          <div key={card.title} className={styles.card}>
            <div className={`${styles.preview} ${card.tone}`} />
            <div className={styles.cardBody}>
              <strong>{card.title}</strong>
              <small>{card.host}</small>
              <div className={styles.tags}>
                {card.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// What sets Ragbag apart from bookmark managers for one: people, privacy within a group and sharing beyond it.
function Highlights() {
  return (
    <section className={styles.section}>
      <div className="container">
        <p className={styles.eyebrow}>Made for groups</p>
        <h2 className={styles.sectionTitle}>Collect links with the people they are for</h2>
        <div className={styles.highlights}>
          <Highlight
            title="Spaces bring people together"
            text="Like servers in Discord: a space for the family, one for the book club, one for the team – and one just for you. Invite people with a link in any messenger; owners, admins, contributors and viewers each get the right to do just what they should.">
            <MembersScene />
          </Highlight>
          <Highlight
            title="See what the others found"
            text="A dot marks collections where others added links since your last visit, the bell lists the latest ones. React with an emoji instead of starting a thread – and connect a Discord channel that posts every new link."
            flipped>
            <NewsScene />
          </Highlight>
          <Highlight
            title="Some things stay between a few"
            text="Private collections are visible only to the members you pick – not even to the space's owner. Plan the birthday present in the family space without the birthday child ever seeing it.">
            <PrivateScene />
          </Highlight>
          <Highlight
            title="Share beyond your space"
            text="A public link shows a collection to anybody, no account needed – read-only, without members or private parts. Chat apps show a proper preview, and you revoke it with one click."
            flipped>
            <ShareScene />
          </Highlight>
        </div>
      </div>
    </section>
  );
}

function Highlight({title, text, flipped, children}: {title: string; text: string; flipped?: boolean; children: ReactNode}) {
  return (
    <div className={`${styles.highlight} ${flipped ? styles.flipped : ''}`}>
      <div className={styles.highlightText}>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <div className={styles.scene} aria-hidden="true">
        {children}
      </div>
    </div>
  );
}

function Person({name, tone}: {name: string; tone: string}) {
  return <span className={`${styles.person} ${tone}`}>{name[0]}</span>;
}

function MembersScene() {
  const members = [
    {name: 'Anna', role: 'Owner', tone: styles.toneA},
    {name: 'Ben', role: 'Admin', tone: styles.toneB},
    {name: 'Mia', role: 'Contributor', tone: styles.toneC},
    {name: 'Grandpa', role: 'Viewer', tone: styles.toneD},
  ];
  return (
    <div className={styles.panel}>
      <strong>Family · 4 members</strong>
      {members.map((m) => (
        <div key={m.name} className={styles.row}>
          <Person name={m.name} tone={m.tone} />
          <span>{m.name}</span>
          <span className={styles.badge}>{m.role}</span>
        </div>
      ))}
      <div className={styles.invite}>🔗 Invite link · contributor · 7 days</div>
    </div>
  );
}

function NewsScene() {
  return (
    <div className={styles.panel}>
      <strong>
        What's new <span className={styles.bell}>🔔 3</span>
      </strong>
      <div className={styles.row}>
        <Person name="Ben" tone={styles.toneB} />
        <span>
          <b>Ben</b> added <i>Night trains across Europe</i> to Holidays
        </span>
      </div>
      <div className={styles.row}>
        <Person name="Mia" tone={styles.toneC} />
        <span>
          <b>Mia</b> added <i>Sourdough for beginners</i> to Recipes
        </span>
      </div>
      <div className={styles.reactions}>
        <span>❤️ 3</span>
        <span>😂 1</span>
        <span>👀 2</span>
      </div>
    </div>
  );
}

function PrivateScene() {
  return (
    <div className={styles.panel}>
      <strong>Family</strong>
      <div className={styles.row}>📁 Recipes</div>
      <div className={styles.row}>📁 Holidays</div>
      <div className={`${styles.row} ${styles.secret}`}>
        <span>🎁 Mia's birthday</span>
        <span className={styles.only}>
          <Person name="Anna" tone={styles.toneA} />
          <Person name="Ben" tone={styles.toneB} />
          only
        </span>
      </div>
      <small className={styles.note}>Mia sees Recipes and Holidays – nothing else.</small>
    </div>
  );
}

function ShareScene() {
  return (
    <div className={styles.chat}>
      <div className={styles.bubble}>Our hiking tours for the summer 👇</div>
      <div className={`${styles.bubble} ${styles.linkBubble}`}>
        <div className={`${styles.linkImage} ${styles.toneC}`} />
        <b>Hiking tours · Ragbag</b>
        <small>12 links in 3 collections</small>
        <small className={styles.linkHost}>app.ragbag.dev/share/…</small>
      </div>
      <div className={`${styles.bubble} ${styles.reply}`}>Perfect, thanks! 🙌</div>
    </div>
  );
}

function Features() {
  return (
    <section className={`${styles.section} ${styles.alt}`}>
      <div className="container">
        <h2 className={styles.sectionTitle}>And everything else a bookmark list needs</h2>
        <div className={styles.features}>
          {features.map((feature) => (
            <div key={feature.title} className={styles.feature}>
              <span className={styles.featureIcon}>{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TwoWays({app}: {app: string}) {
  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className={styles.sectionTitle}>Two ways to use it</h2>
        <div className={styles.ways}>
          <div className={styles.way}>
            <h3>On app.ragbag.dev</h3>
            <p>
              Create an account and start collecting. Free, hosted in Germany, no ads and no tracking. Export your
              collections whenever you like.
            </p>
            <Link className={`button ${styles.primaryButton}`} href={app}>
              Create an account
            </Link>
          </div>
          <div className={styles.way}>
            <h3>On your own server</h3>
            <p>
              A single Go binary with the app built in, on SQLite or PostgreSQL. The container image is about
              30&nbsp;MB and needs roughly 20&nbsp;MB of memory.
            </p>
            <CodeBlock language="bash">{compose}</CodeBlock>
            <Link className="button button--secondary" to="/docs/self-hosting/installation">
              Installation guide
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const app = siteConfig.customFields?.app as string;
  return (
    <Layout
      title="Links for you and your people"
      description="Ragbag is an open source place to collect and share links with your family, friends and team – hosted or self-hosted.">
      <Hero app={app} />
      <main>
        <Highlights />
        <Features />
        <TwoWays app={app} />
      </main>
    </Layout>
  );
}
