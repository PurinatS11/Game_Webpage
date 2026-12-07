import { useEffect, useState } from "react";
import heroArt from "./assets/drifting-steel-hero.png";
import overgrownArt from "./assets/world-overgrown.png";
import desertArt from "./assets/world-desert.png";
import arcticArt from "./assets/world-arctic.png";
import armoryArt from "./assets/gameplay-armory.png";
import combatArt from "./assets/gameplay-combat.png";
import escortArt from "./assets/gameplay-escort.png";

type Page = "home" | "story" | "world" | "gameplay";

const navItems: { label: string; page: Page }[] = [
  { label: "Story", page: "story" },
  { label: "World", page: "world" },
  { label: "Gameplay", page: "gameplay" },
];

const routes: Record<Page, string> = {
  home: "#/",
  story: "#/story",
  world: "#/world",
  gameplay: "#/gameplay",
};

const worldRegions = [
  {
    index: "01",
    sector: "Sector 04 / Verdant exclusion",
    title: "The Green Crown",
    copy: "A drowned metropolis where forests climb through transit towers and old defense systems still guard streets that no longer exist.",
    image: overgrownArt,
  },
  {
    index: "02",
    sector: "Sector 11 / Sirocco reach",
    title: "The Hollow Spires",
    copy: "Arcologies consumed by migrating dunes. Scavenger towns hang from their upper floors, far above the shifting desert.",
    image: desertArt,
  },
  {
    index: "03",
    sector: "Sector 19 / Boreal line",
    title: "Black-Ice Bastion",
    copy: "A fortress cut into the polar shelf, built to survive a dead world and every army still fighting over it.",
    image: arcticArt,
  },
];

const factions = [
  {
    code: "01 / The Compact",
    name: "Helion Compact",
    motto: "Order is survival.",
    copy: "The inheritors of the old military command. Helion protects the largest remaining cities with strict law, rationed technology, and overwhelming force.",
  },
  {
    code: "02 / The Communion",
    name: "Verdant Communion",
    motto: "The world has already chosen.",
    copy: "A network of ecologists, pilgrims, and guerrilla enclaves adapting humanity to the reclaimed wilds rather than forcing the planet to submit again.",
  },
  {
    code: "03 / The Combine",
    name: "Freehold Combine",
    motto: "Nothing is given.",
    copy: "Desert caravans and industrial clans bound by trade. They control salvage, fuel, and the restless routes between isolated settlements.",
  },
];

function getPage(): Page {
  const route = window.location.hash.replace("#/", "");
  return route === "story" || route === "world" || route === "gameplay" ? route : "home";
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3 10h13M12 6l4 4-4 4" />
    </svg>
  );
}

function CrosshairIcon() {
  return (
    <svg className="crosshair" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="8" />
      <path d="M20 2v10M20 28v10M2 20h10M28 20h10" />
    </svg>
  );
}

function Header({ page }: { page: Page }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={page === "home" ? "topbar" : "topbar topbar-solid"}>
      <a className="brand-mark" href={routes.home} onClick={() => setMenuOpen(false)}>
        <span className="brand-hex">DS</span>
        <span className="brand-name">
          DRIFTING <strong>STEEL</strong>
        </span>
      </a>
      <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Primary navigation">
        {navItems.map((item) => (
          <a
            className={page === item.page ? "active" : ""}
            key={item.page}
            href={routes[item.page]}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <a className="nav-cta" href={routes.home + "wishlist"}>
        Wishlist now <ArrowIcon />
      </a>
      <button
        className="menu-button"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}

function Footer() {
  return (
    <footer>
      <a className="brand-mark footer-brand" href={routes.home}>
        <span className="brand-hex">DS</span>
        <span className="brand-name">
          DRIFTING <strong>STEEL</strong>
        </span>
      </a>
      <p>© 2026 Northstar Forge. All rights reserved.</p>
      <div>
        <a href="#privacy">Privacy</a>
        <a href="#terms">Terms</a>
        <a href="#press">Press kit</a>
      </div>
    </footer>
  );
}

function PageHero({
  index,
  eyebrow,
  title,
  intro,
  image,
  position,
}: {
  index: string;
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  position?: string;
}) {
  return (
    <section
      className="page-hero"
      style={{ backgroundImage: `url(${image})`, backgroundPosition: position }}
    >
      <div className="page-hero-shade" />
      <div className="page-hero-content">
        <span className="page-index">{index}</span>
        <div className="eyebrow">
          <span />
          {eyebrow}
        </div>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
      <div className="page-hero-coordinates">35.6762° N&nbsp;&nbsp; / &nbsp;&nbsp;139.6503° E</div>
    </section>
  );
}

function HomePage() {
  return (
    <main>
      <section id="/" className="hero" style={{ backgroundImage: `url(${heroArt})` }}>
        <div className="hero-shade" />
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="eyebrow">
            <span />
            An original mech strategy game
          </div>
          <h1>
            DRIFTING
            <span>STEEL</span>
          </h1>
          <p>
            Take contracts. Build your machine. Decide which vision of humanity deserves to survive.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#/wishlist">
              Wishlist now
            </a>
            <a className="text-button" href={routes.story}>
              Discover the story
            </a>
          </div>
        </div>
        <div className="hero-meta">
          <span>Single player</span>
          <span>Coming 2026</span>
          <span>PC · PS5 · XBOX X|S</span>
        </div>
        <a className="scroll-cue" href="#/discover" aria-label="Scroll to explore">
          <span>Scroll to explore</span>
          <i />
        </a>
      </section>

      <section id="/discover" className="dispatch-section">
        <div className="dispatch-heading">
          <div className="section-kicker">Enter the wasteland</div>
          <h2>Every contract leaves a mark.</h2>
        </div>
        <div className="dispatch-grid">
          <a href={routes.story}>
            <span>01 / Story</span>
            <h3>A war with three futures</h3>
            <p>Work for every faction. Then decide who you are willing to become.</p>
          </a>
          <a href={routes.world}>
            <span>02 / World</span>
            <h3>Ruins worth fighting for</h3>
            <p>Cross overgrown cities, buried arcologies, and the frozen last line.</p>
          </a>
          <a href={routes.gameplay}>
            <span>03 / Gameplay</span>
            <h3>Plan. Commit. Survive.</h3>
            <p>Turn-based mech combat where loadout and positioning decide the fight.</p>
            <ArrowIcon />
          </a>
        </div>
      </section>

      <Wishlist />
    </main>
  );
}

function StoryPage() {
  return (
    <main className="inner-page">
      <PageHero
        index="01"
        eyebrow="The story"
        title="Three flags. No clean hands."
        intro="Civilization survived the end of the world only to divide itself over what should rise from the wreckage."
        image={overgrownArt}
        position="center 42%"
      />

      <section className="premise-section">
        <div className="section-kicker">The year is 2187</div>
        <div>
          <h2>You belong to no one. Yet.</h2>
          <p>
            You are a Drifter: a mercenary mech pilot with a secondhand frame, a growing reputation,
            and permission to cross borders that stop ordinary people. Each faction offers
            contracts, resources, and a different story about how humanity can endure.
          </p>
          <p>
            Take work from all three. Earn their trust. Learn what they hide. When their cold war
            turns hot, join one of their causes—or risk everything to raise a banner of your own.
          </p>
        </div>
      </section>

      <section className="faction-section">
        <div className="section-kicker">The powers that remain</div>
        <div className="faction-grid">
          {factions.map((faction) => (
            <article key={faction.name}>
              <span>{faction.code}</span>
              <CrosshairIcon />
              <h3>{faction.name}</h3>
              <em>{faction.motto}</em>
              <p>{faction.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="choice-section">
        <span className="section-kicker">Your campaign. Your allegiance.</span>
        <h2>Choose a side—or become the fourth.</h2>
        <div className="choice-path">
          <span>Mercenary</span>
          <i />
          <span>Trusted operator</span>
          <i />
          <span className="choice-final">Final allegiance</span>
        </div>
        <a className="primary-button" href={routes.world}>
          Explore the world <ArrowIcon />
        </a>
      </section>
    </main>
  );
}

function WorldPage() {
  return (
    <main className="inner-page">
      <PageHero
        index="02"
        eyebrow="The world"
        title="The surface remembers."
        intro="The Collapse erased borders, flooded capitals, and turned once-inhabitable land into a continent of beautiful, lethal frontiers."
        image={desertArt}
        position="center 54%"
      />

      <section className="world-intro">
        <div className="section-kicker">A continent in fragments</div>
        <h2>Every biome tells a different story of the end.</h2>
        <p>
          Travel aboard your crawler between faction territories and unclaimed zones. Conditions,
          visibility, and hazards reshape every operation before the first shot is fired.
        </p>
      </section>

      <section className="region-list">
        {worldRegions.map((region) => (
          <article key={region.title}>
            <div className="region-image" style={{ backgroundImage: `url(${region.image})` }}>
              <span>{region.index}</span>
            </div>
            <div className="region-copy">
              <span>{region.sector}</span>
              <h2>{region.title}</h2>
              <p>{region.copy}</p>
              <div className="region-data">
                <span>Threat / Severe</span>
                <span>Signal / Intermittent</span>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="next-page">
        <span>Next transmission / 03</span>
        <h2>Win the fight before it starts.</h2>
        <a className="primary-button" href={routes.gameplay}>
          See gameplay <ArrowIcon />
        </a>
      </section>
    </main>
  );
}

function GameplayPage() {
  return (
    <main className="inner-page">
      <PageHero
        index="03"
        eyebrow="Gameplay"
        title="Think in tons of steel."
        intro="Command a fully customized mech through tense, turn-based operations where every move spends heat, armor, and opportunity."
        image={heroArt}
        position="70% center"
      />

      <section className="mission-loop">
        <div className="section-kicker">Mission-based progression</div>
        <div className="loop-heading">
          <h2>The contract is only the beginning.</h2>
          <p>
            Choose who to work for, study the field, and deploy. Success unlocks salvage and trust;
            failure changes the strategic map and the contracts that follow.
          </p>
        </div>
        <div className="mission-art" style={{ backgroundImage: `url(${escortArt})` }}>
          <div className="mission-art-label">
            <span>Contract 07 / Freehold Combine</span>
            <strong>Keep the convoy moving</strong>
          </div>
          <div className="mission-art-status">
            <span>Objective / Escort cargo</span>
            <span>Threat / Ambush likely</span>
          </div>
        </div>
        <div className="loop-grid">
          {[
            [
              "01",
              "Accept",
              "Compare faction objectives, rewards, risks, and hidden consequences.",
            ],
            [
              "02",
              "Prepare",
              "Read field intelligence and tune your frame for the terrain and target.",
            ],
            ["03", "Deploy", "Lead your lance through handcrafted turn-based combat encounters."],
            [
              "04",
              "Salvage",
              "Recover parts, repair damage, and decide who receives what you found.",
            ],
          ].map(([number, title, copy]) => (
            <article key={title}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="combat-section">
        <div className="combat-art" style={{ backgroundImage: `url(${combatArt})` }}>
          <div className="tactical-ui tactical-a">AP 04</div>
          <div className="tactical-ui tactical-b">TARGET / LOCKED</div>
          <CrosshairIcon />
        </div>
        <div className="combat-copy">
          <div className="section-kicker">Turn-based combat</div>
          <h2>Commit to every move.</h2>
          <p>
            Spend action points to move, brace, scan, fire, or vent heat. Break armor by facing,
            control sightlines, and exploit terrain before the enemy can answer.
          </p>
          <ul>
            <li>
              <span>01</span> Directional armor and component damage
            </li>
            <li>
              <span>02</span> Destructible cover and elevation
            </li>
            <li>
              <span>03</span> Heat, stability, and action economy
            </li>
          </ul>
        </div>
      </section>

      <section className="loadout-section">
        <div className="loadout-art" style={{ backgroundImage: `url(${armoryArt})` }}>
          <span>Bay 03 / Mobile armory</span>
          <strong>Frame ready for refit</strong>
        </div>
        <div className="loadout-copy">
          <div className="section-kicker">Custom loadouts</div>
          <h2>Build for the job.</h2>
          <p>
            Every weapon, armor plate, reactor, and mobility system changes your silhouette and
            tactical role. There is no universal build—only the right machine for the next contract.
          </p>
        </div>
        <div className="loadout-grid">
          {[
            ["L-ARM", "Kestrel railgun", "Long range / Armor pierce"],
            ["R-ARM", "Mako shield", "Kinetic guard / Bash"],
            ["CORE", "Helios IX", "8 AP / High heat ceiling"],
            ["LEGS", "Drift actuators", "Strafe / Reposition"],
          ].map(([slot, item, detail]) => (
            <div key={slot}>
              <span>{slot}</span>
              <strong>{item}</strong>
              <small>{detail}</small>
            </div>
          ))}
        </div>
      </section>

      <Wishlist />
    </main>
  );
}

function Wishlist() {
  return (
    <section id="/wishlist" className="wishlist-section">
      <span className="section-kicker">The signal is live</span>
      <h2>Take back the surface.</h2>
      <p>Wishlist Drifting Steel and be the first to receive field updates.</p>
      <a className="light-button" href="#/">
        Add to wishlist <ArrowIcon />
      </a>
      <div className="platforms">
        <span>STEAM</span>
        <span>PLAYSTATION 5</span>
        <span>XBOX SERIES X|S</span>
      </div>
    </section>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>(getPage);

  useEffect(() => {
    const onHashChange = () => {
      const nextPage = getPage();
      setPage((currentPage) => {
        if (currentPage !== nextPage) {
          window.scrollTo(0, 0);
        }
        return nextPage;
      });

      if (nextPage === "home" && window.location.hash !== routes.home) {
        window.setTimeout(() => {
          document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
        }, 0);
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return (
    <div className="site-shell">
      <Header page={page} />
      {page === "story" && <StoryPage />}
      {page === "world" && <WorldPage />}
      {page === "gameplay" && <GameplayPage />}
      {page === "home" && <HomePage />}
      <Footer />
    </div>
  );
}
