import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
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
    title: 'News feeds',
    text: 'Give a link its RSS or Atom feed: the latest headlines show right on the card, filtered by the words you care about, and the dashboard gathers them into one board.',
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
          Most bookmark managers are made for one person. Ragbag is made for collecting links <em>together</em> – a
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

// Outline icons in the style of the app's (Flowbite) icons, for the drawings
const icons = {
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  star: 'M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z',
  trash: 'M4 7h16M10 7V4h4v3M6 7l1 13h10l1-13',
  folder: 'M3.5 6.5a1 1 0 011-1h4.5l2 2h8.5a1 1 0 011 1v10a1 1 0 01-1 1h-15a1 1 0 01-1-1z',
  filter: 'M4 5h16l-6 7.5V19l-4-2v-4.5z',
  lock: 'M7 11h10v8H7zM9 11V8.5a3 3 0 016 0V11',
  search: 'M10.5 17a6.5 6.5 0 100-13 6.5 6.5 0 000 13zM20 20l-4.8-4.8',
  bell: 'M6.5 16v-5a5.5 5.5 0 0111 0v5l1.5 2h-14zM10 20.5h4',
  plus: 'M12 5v14M5 12h14',
  chevron: 'M7 10l5 5 5-5',
  dots: 'M12 6h.01M12 12h.01M12 18h.01',
  smile: 'M12 20a8 8 0 100-16 8 8 0 000 16zM9 14.5s1 1.5 3 1.5 3-1.5 3-1.5M9.5 10h.01M14.5 10h.01',
};

function Icon({name}: {name: keyof typeof icons}) {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[name]} />
    </svg>
  );
}

type Reaction = [emoji: string, count: number, mine?: boolean];

// Reactions as on the app's cards: the user's own are marked in amber
function Reactions({list, picker}: {list: Reaction[]; picker?: boolean}) {
  return (
    <span className={styles.reactions}>
      {list.map(([emoji, count, mine]) => (
        <span key={emoji} className={mine ? styles.mine : undefined}>
          {emoji} <b>{count}</b>
        </span>
      ))}
      {picker && (
        <i>
          <Icon name="smile" />
        </i>
      )}
    </span>
  );
}

// A drawn impression of the app (space rail, sidebar, cards) – no real data, no screenshot to keep current.
function AppSketch() {
  const cards: {title: string; host: string; text: string; tags: string[]; by: string; reactions: Reaction[]; tone: string}[] = [
    {
      title: 'Night trains across Europe',
      host: 'example.com',
      text: 'Every route, sleeper and couchette from Hamburg to Rome.',
      tags: ['#travel', '#train'],
      by: 'Ben',
      reactions: [['❤️', 3, true], ['🔥', 1]],
      tone: styles.toneB,
    },
    {
      title: 'Packing list for kids',
      host: 'example.org',
      text: 'What to take for a week by the sea – and what to leave at home.',
      tags: ['#packing'],
      by: 'Anna',
      reactions: [['🙏', 2]],
      tone: styles.toneA,
    },
    {
      title: 'Camping by the fjords',
      host: 'example.net',
      text: 'The ten most beautiful campsites in western Norway.',
      tags: ['#camping', '#norway'],
      by: 'Mia',
      reactions: [['😮', 2], ['👍', 1]],
      tone: styles.toneC,
    },
  ];
  return (
    <div className={styles.sketch} aria-hidden="true">
      <div className={styles.rail}>
        <img className={styles.railLogo} src="/img/logo.svg" alt="" />
        <span className={styles.railLine} />
        <span className={`${styles.railSpace} ${styles.railActive} ${styles.toneA}`}>🏡</span>
        <span className={`${styles.railSpace} ${styles.toneB}`}>🎮</span>
        <span className={`${styles.railSpace} ${styles.toneC}`}>📚</span>
        <span className={styles.railAdd}>
          <Icon name="plus" />
        </span>
      </div>
      <div className={styles.sidebar}>
        <div className={styles.spaceHeader}>
          <span className={`${styles.spaceIcon} ${styles.toneA}`}>🏡</span>
          <strong>Family</strong>
          <Icon name="chevron" />
        </div>
        <div className={styles.nav}>
          <span>
            <Icon name="home" />
            Dashboard
          </span>
          <span>
            <Icon name="star" />
            Favorites
          </span>
          <span>
            <Icon name="trash" />
            Trash
          </span>
        </div>
        <div className={styles.navLabel}>
          Collections <Icon name="plus" />
        </div>
        <div className={styles.nav}>
          <span>
            <Icon name="folder" />
            🍝 Recipes
          </span>
          <span className={styles.current}>
            <Icon name="folder" />
            ✈️ Holidays
          </span>
          <span className={styles.indent}>
            <Icon name="folder" />
            Night trains
          </span>
          <span>
            <Icon name="folder" />
            🎁 Gift ideas
            <i className={styles.mark}>
              <Icon name="lock" />
            </i>
          </span>
          <span>
            <Icon name="filter" />
            Vegan dinners
          </span>
        </div>
        <div className={styles.userBar}>
          <Person name="Anna" tone={styles.toneD} />
          <span>
            <b>Anna</b>
            <small>Owner</small>
          </span>
        </div>
      </div>
      <div className={styles.main}>
        <div className={styles.topBar}>
          <span className={styles.crumbs}>
            Family <i>›</i> <b>✈️ Holidays</b>
          </span>
          <span className={styles.search}>
            <Icon name="search" />
            Search Family
          </span>
          <span className={styles.bellIcon}>
            <Icon name="bell" />
          </span>
        </div>
        <div className={styles.content}>
          <div className={styles.titleRow}>
            <strong>Holidays</strong>
            <span className={styles.addButton}>
              <Icon name="plus" />
              Add link
            </span>
            <span className={styles.menuButton}>
              <Icon name="dots" />
            </span>
          </div>
          <div className={styles.cards}>
            {cards.map((card) => (
              <div key={card.title} className={styles.card}>
                <div className={`${styles.preview} ${card.tone}`} />
                <div className={styles.cardBody}>
                  <small className={styles.host}>
                    <span className={`${styles.favicon} ${card.tone}`} />
                    {card.host}
                  </small>
                  <strong>{card.title}</strong>
                  <p>{card.text}</p>
                  <div className={styles.tags}>
                    {card.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className={styles.cardFooter}>
                    <span>{card.by} · 2 days ago</span>
                    <Reactions list={card.reactions} picker />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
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
            text="A dot marks collections where others added links since your last visit, the bell lists the latest ones. React to a link with an emoji instead of starting a thread – and connect a Discord channel that posts every new link."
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

// The bell lists new links; reactions belong to the link's card, as in the app
function NewsScene() {
  return (
    <div className={styles.stack}>
      <div className={styles.panel}>
        <strong>
          What's new
          <span className={styles.bell}>
            <Icon name="bell" />3
          </span>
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
      </div>
      <div className={`${styles.panel} ${styles.linkCard}`}>
        <div className={`${styles.linkStrip} ${styles.toneB}`}>
          <span className={styles.newBadge}>New</span>
        </div>
        <small className={styles.host}>
          <span className={`${styles.favicon} ${styles.toneB}`} />
          example.com
        </small>
        <b>Night trains across Europe</b>
        <div className={styles.cardFooter}>
          <span>Ben · 1 hour ago</span>
          <Reactions list={[['❤️', 3, true], ['😂', 1], ['😮', 2]]} picker />
        </div>
      </div>
    </div>
  );
}

function PrivateScene() {
  return (
    <div className={styles.panel}>
      <strong>Family</strong>
      <div className={styles.row}>
        <Icon name="folder" />
        🍝 Recipes
      </div>
      <div className={styles.row}>
        <Icon name="folder" />
        ✈️ Holidays
      </div>
      <div className={`${styles.row} ${styles.secret}`}>
        <Icon name="folder" />
        <span>🎁 Mia's birthday</span>
        <i className={styles.mark}>
          <Icon name="lock" />
        </i>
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

// Other groups than the family of the highlights, each with the features that matter to it.
function Stories() {
  return (
    <section className={`${styles.section} ${styles.alt}`}>
      <div className="container">
        <p className={styles.eyebrow}>Not just for families</p>
        <h2 className={styles.sectionTitle}>Every group collects something</h2>
        <div className={styles.stories}>
          <Story
            title="Your gaming group"
            text="Builds, guides and clips in one place instead of buried in the chat. Follow the news feeds of your games: patch notes and news show up right on the link's card. New links appear in your Discord channel, and reactions on the links decide what you play next."
            uses={['News feeds', 'Discord channel', 'Reactions']}>
            <GamingScene />
          </Story>
          <Story
            title="Your audience"
            text="Creators keep the links from their videos in one place: the gear, the recipes, the books. A public link in the bio opens it without an account – followers who sign up join the space as viewers and see what's new."
            uses={['Public links', 'Public spaces', 'Viewers']}>
            <CreatorScene />
          </Story>
        </div>
      </div>
    </section>
  );
}

function Story({title, text, uses, children}: {title: string; text: string; uses: string[]; children: ReactNode}) {
  return (
    <div className={styles.story}>
      <div className={styles.scene} aria-hidden="true">
        {children}
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      <div className={styles.uses}>
        {uses.map((use) => (
          <span key={use}>{use}</span>
        ))}
      </div>
    </div>
  );
}

type ListLink = {title: string; host: string; meta?: string; reactions?: Reaction[]; tone: string};

// The app's "one line per link" view: favicon, title, address and who added it, reactions at the end
function LinkList({links, publicView}: {links: ListLink[]; publicView?: boolean}) {
  return (
    <div className={styles.linkList}>
      {links.map((link) => (
        <div key={link.title} className={styles.listRow}>
          <span className={`${styles.listIcon} ${link.tone}`} />
          <span className={styles.listText}>
            <b>{link.title}</b>
            <small>
              {link.host}
              {link.meta && ` · ${link.meta}`}
            </small>
          </span>
          {link.reactions && <Reactions list={link.reactions} />}
          {!publicView && (
            <i className={styles.listMenu}>
              <Icon name="dots" />
            </i>
          )}
        </div>
      ))}
    </div>
  );
}

function CollectionTitle({children}: {children: ReactNode}) {
  return (
    <div className={styles.collectionTitle}>
      <Icon name="folder" />
      {children}
    </div>
  );
}

function GamingScene() {
  return (
    <div className={styles.stack}>
      {/* A link with a news feed: its latest headlines show on the card */}
      <div className={`${styles.card} ${styles.headlineCard}`}>
        <div className={styles.cardBody}>
          <small className={styles.host}>
            <span className={`${styles.favicon} ${styles.toneD}`} />
            example.com
          </small>
          <strong>Patch notes</strong>
          <ul className={styles.headlines}>
            <li className={styles.fresh}>
              <time>2h</time>Season 3 is live: new raid and class changes
            </li>
            <li className={styles.fresh}>
              <time>9h</time>Hotfixes for the frost mage talents
            </li>
            <li>
              <time>2d</time>Developer notes on the next dungeon
            </li>
          </ul>
        </div>
      </div>
      {/* A collection with a link per game; the reactions are on the links, there is no poll */}
      <div>
        <CollectionTitle>What we play next</CollectionTitle>
        <LinkList
          links={[
            {title: 'Deep Rock Galactic', host: 'store.steampowered.com', meta: 'Jonas', reactions: [['👍', 5, true]], tone: styles.toneA},
            {title: 'Valheim', host: 'store.steampowered.com', meta: 'Mia', reactions: [['👍', 3], ['🔥', 1]], tone: styles.toneC},
          ]}
        />
      </div>
      <div className={`${styles.panel} ${styles.discord}`}>
        <div className={styles.embed}>
          <small>Ragbag · # links</small>
          <b>Frost mage build for season 3</b>
          <span>Jonas added it to Builds &amp; guides</span>
        </div>
      </div>
    </div>
  );
}

// The public link of a collection shows no authors, reactions or menus
function CreatorScene() {
  return (
    <div className={styles.stack}>
      <div className={styles.appPage}>
        <div className={styles.shareHeader}>
          <strong>Lena cooks</strong>
          <span className={styles.badge}>Public link</span>
        </div>
        <div className={styles.chips}>
          <span className={styles.current}>Kitchen gear</span>
          <span>Recipes</span>
          <span>Books</span>
        </div>
        <LinkList
          publicView
          links={[
            {title: 'The pan I use in every video', host: 'example.com', tone: styles.toneA},
            {title: 'Ramen from episode 12', host: 'example.org', tone: styles.toneD},
            {title: 'My favorite cookbook', host: 'example.net', tone: styles.toneB},
            {title: 'The knife I keep recommending', host: 'example.com', tone: styles.toneC},
          ]}
        />
      </div>
      <small className={styles.shareNote}>🔗 Link in bio · no account needed</small>
    </div>
  );
}

function Features() {
  return (
    <section className={styles.section}>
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
    <section className={`${styles.section} ${styles.alt}`}>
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

// What search engines show: the name first, then what it is in the words people search for.
const pageTitle = 'Ragbag – Shared bookmark manager, open source and self-hosted';
const pageDescription =
  'An open source bookmark manager for groups: collect and share links with family, friends or your team. Free at app.ragbag.dev, or self-hosted with Docker.';

// schema.org description of the site and the app (JSON-LD), so search engines know what Ragbag is
function structuredData(url: string, app: string, repo: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${url}/#website`,
        url: `${url}/`,
        name: 'Ragbag',
        description: pageDescription,
        inLanguage: 'en',
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${url}/#app`,
        name: 'Ragbag',
        url: `${url}/`,
        description: pageDescription,
        image: `${url}/img/og-image.png`,
        applicationCategory: 'ProductivityApplication',
        applicationSubCategory: 'Bookmark manager',
        operatingSystem: 'Web, Linux, Docker',
        installUrl: app,
        downloadUrl: repo,
        sameAs: [repo],
        license: 'https://opensource.org/license/mit',
        isAccessibleForFree: true,
        offers: {'@type': 'Offer', price: '0', priceCurrency: 'EUR'},
        featureList: [
          'Shared spaces with members and roles',
          'Private collections',
          'Public links to collections',
          'Smart collections',
          'News feeds (RSS and Atom)',
          'Import of browser bookmarks',
          'REST API',
          'Self-hosting on SQLite or PostgreSQL',
        ],
      },
    ],
  };
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const app = siteConfig.customFields?.app as string;
  const repo = siteConfig.customFields?.repo as string;
  return (
    <Layout description={pageDescription}>
      <Head>
        <title>{pageTitle}</title>
        <meta property="og:title" content={pageTitle} />
        <script type="application/ld+json">{JSON.stringify(structuredData(siteConfig.url, app, repo))}</script>
      </Head>
      <Hero app={app} />
      <main>
        <Highlights />
        <Stories />
        <Features />
        <TwoWays app={app} />
      </main>
    </Layout>
  );
}
