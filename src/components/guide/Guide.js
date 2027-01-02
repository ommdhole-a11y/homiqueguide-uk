// One reading layout for every guide: advisor guides, cities and calculators.
// A short answer and key numbers first, then full-width sections.
// Text may contain **bold** and [links](/path).
import Link from "next/link";
import {
  ArrowRight, BadgeCheck, Banknote, Bus, CalendarClock, Calculator, Check, ChevronRight, CircleAlert, CircleCheck, CircleX,
  ClipboardCheck, Coins, FileText, Gavel, Handshake, House, KeyRound, Landmark, Layers, HandCoins, Lightbulb, ListChecks, Lock, LockOpen, MapPin, MapPinned,
  PawPrint, Percent, PiggyBank, PoundSterling, ReceiptText, Ruler, Scale, ScrollText, ShieldCheck, Store, TrendingUp, TriangleAlert, Truck, UsersRound, Wallet, X, Zap,
} from "lucide-react";
import { SCENES, linkScenes } from "@/data/scenes";
import Photo from "@/components/ui/Photo";
import Tabs from "@/components/advisor/Tabs";
import CostList from "@/components/advisor/CostList";
import { RentTool, SaleTool, SurveyPick, YieldTool } from "@/components/advisor/Tools";
import "./guide.css";
import "@/components/advisor/tools.css";

const ICONS = {
  alert: TriangleAlert, bank: Landmark, banknote: Banknote, bus: Bus, calculator: Calculator, calendar: CalendarClock, check: ClipboardCheck, coins: Coins,
  deal: Handshake, file: FileText, home: House, key: KeyRound, law: Gavel, layers: Layers, list: ListChecks, map: MapPinned, people: UsersRound, percent: Percent,
  pet: PawPrint, pin: MapPin, pound: PoundSterling, receipt: ReceiptText, rules: ScrollText, ruler: Ruler, safe: ShieldCheck, save: PiggyBank, scale: Scale, shop: Store,
  trend: TrendingUp, truck: Truck, energy: Zap, offer: HandCoins, wallet: Wallet,
};
const TOOLS = { rent: RentTool, sale: SaleTool, survey: SurveyPick, yield: YieldTool };
const Icon = ({ name }) => { const I = ICONS[name] || FileText; return <I aria-hidden="true" />; };

function Rich({ text }) {
  return String(text).split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? <Link key={i} href={m[2]}>{m[1]}</Link> : part;
  });
}

// One of the supplied photos, cropped to its frame.
export function Scene({ name, sizes = "100vw", first = false, decorative = false, className }) {
  const s = SCENES[name];
  return (
    <Photo className={className} src={s.src} srcSet={s.srcSet} sizes={s.srcSet ? sizes : undefined} alt={decorative ? "" : s.alt} width="1600" height="900" style={{ objectPosition: s.pos }} loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} decoding="async" />
  );
}

// scene: a photo behind the whole header, with the numbers on a panel below it.
// slim: a shorter header, for the legal pages.
// stats: [[label, value, note, icon]].
export function GuideHero({ crumbs, title, lead, stats = [], statsNote, ctas = [], scene, slim }) {
  return (
    <header className={`gd-hero ${stats.length ? "" : "no-stats"} ${slim ? "is-slim" : ""}`}>
      <div className="gd-scene"><Scene name={scene} first /></div>
      <div className="container-site">
        <nav aria-label="Breadcrumb" className="gd-crumbs">
          <Link href="/">Home</Link>
          {crumbs.map(([name, path], i) => (
            <span key={path}><ChevronRight aria-hidden="true" />{i === crumbs.length - 1 ? <span aria-current="page">{name}</span> : <Link href={path}>{name}</Link>}</span>
          ))}
        </nav>
        <h1>{title}</h1>
        <p className="gd-lead"><Rich text={lead} /></p>
        {ctas.length > 0 && (
          <div className="gd-ctas">
            {ctas.map(([label, href], i) => <Link key={href} href={href} className={`gd-btn ${i ? "gd-btn-line" : ""}`}>{label} <ArrowRight aria-hidden="true" /></Link>)}
          </div>
        )}
        {stats.length > 0 && (
          <dl className="gd-stats" style={{ "--n": stats.length }}>
            {stats.map(([label, value, note, icon]) => (
              <div key={label}><dt><span className="gd-icon"><Icon name={icon} /></span>{label}</dt><dd><b>{value}</b>{note}</dd></div>
            ))}
          </dl>
        )}
        {statsNote && <p className="gd-stats-note">{statsNote}</p>}
      </div>
    </header>
  );
}

function Block({ b }) {
  if (b.p) return <p><Rich text={b.p} /></p>;
  if (b.h) return <h3>{b.h}</h3>;
  if (b.ul) return <ul className="gd-ticks">{b.ul.map((t) => <li key={t}><Check aria-hidden="true" /><span><Rich text={t} /></span></li>)}</ul>;
  if (b.ol) return <ol className="gd-steps">{b.ol.map((t, i) => <li key={t}><span aria-hidden="true">{i + 1}</span><div><Rich text={t} /></div></li>)}</ol>;
  // steps: [[title, text]].
  if (b.steps) return <ol className="gd-steps">{b.steps.map(([title, text], i) => <li key={title}><span aria-hidden="true">{i + 1}</span><div><h3>{title}</h3><p><Rich text={text} /></p></div></li>)}</ol>;
  if (b.tip) return <div className="gd-tip"><Lightbulb aria-hidden="true" /><p><Rich text={b.tip} /></p></div>;
  if (b.warn) return <div className="gd-tip gd-warn"><CircleAlert aria-hidden="true" /><p><Rich text={b.warn} /></p></div>;
  if (b.table) return <Table {...b.table} />;
  if (b.bars) {
    const max = Math.max(...b.bars.map((x) => x[1]));
    return (
      <div>
        <dl className="gd-bars">
          {b.bars.map(([label, n, shown]) => <div key={label}><dt>{label}</dt><dd>{shown}</dd><i aria-hidden="true"><i style={{ width: `${Math.round((n / max) * 100)}%` }} /></i></div>)}
        </dl>
        {b.note && <p className="gd-note"><Rich text={b.note} /></p>}
      </div>
    );
  }
  // places: [[name, text]], a plain list with pins.
  if (b.places) return <dl className="gd-places">{b.places.map(([t, d]) => <div key={t}><MapPin aria-hidden="true" /><dt>{t}</dt><dd><Rich text={d} /></dd></div>)}</dl>;
  // split: two lists side by side, [[title, [items], note, true for a list of things that do not apply]].
  if (b.split) return <div className="gd-split">{b.split.map(([t, list, note, no]) => <div key={t}><h3>{t}</h3><ul className="gd-ticks">{list.map((x) => <li key={x}>{no ? <X aria-hidden="true" /> : <Check aria-hidden="true" />}<span><Rich text={x} /></span></li>)}</ul>{note && <p>{note}</p>}</div>)}</div>;
  // fixes: [[mistake, what to do]].
  if (b.fixes) return <ul className="gd-fixes">{b.fixes.map(([bad, good]) => <li key={bad}><h3><CircleX aria-hidden="true" />{bad}</h3><p><CircleCheck aria-hidden="true" /><span><Rich text={good} /></span></p></li>)}</ul>;
  // person: a cut-out beside a short note. ({ photo } is placed by GuideBody.)
  if (b.person) return (
    <div className="gd-person">
      <div><h3>{b.person.title}</h3><p><Rich text={b.person.text} /></p></div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={b.person.src} alt={b.person.alt} width={b.person.width} height={b.person.height} loading="lazy" decoding="async" />
    </div>
  );
  // numbers: [[figure, what it means]].
  if (b.numbers) return <dl className="gd-numbers">{b.numbers.map(([n, t]) => <div key={n}><dt>{n}</dt><dd><Rich text={t} /></dd></div>)}</dl>;
  // panels: lists set against each other.
  if (b.panels) return <div className="gd-panels">{b.panels.map(([icon, t, list, note]) => <div key={t}><h3><span className="gd-icon"><Icon name={icon} /></span>{t}</h3><ul className="gd-ticks">{list.map((x) => <li key={x}><Check aria-hidden="true" /><span><Rich text={x} /></span></li>)}</ul>{note && <p>{note}</p>}</div>)}</div>;
  // guided: steps opened one at a time. steps: [[icon, title, text, have ready]]. bind: first step that commits both sides.
  if (b.guided) {
    const { steps, bind, free, bound, look, label } = b.guided;
    return <Tabs label={label} look={look} items={steps.map(([icon, name, text, ready], i) => {
      const locked = i + 1 >= bind;
      return { name, bound: locked, panel: <>
        <span className="gd-icon"><Icon name={icon} /></span>
        <p className="ad-state">{locked ? <Lock aria-hidden="true" /> : <LockOpen aria-hidden="true" />}{locked ? bound : free}</p>
        <h3>{name}</h3><p><Rich text={text} /></p>
        {ready && <p className="ad-ready"><b>Have ready:</b> {ready}</p>}
      </> };
    })} />;
  }
  // tabs: [[icon, name, blocks]], look: "top" or "side". ask: [[icon, question, verdict, text]].
  if (b.tabs) return <Tabs label={b.label} look={b.look} items={b.tabs.map(([icon, name, blocks]) => ({ name, icon: <Icon name={icon} />, panel: <>{b.look === "side" && <span className="gd-icon"><Icon name={icon} /></span>}{blocks.map((x, i) => <Block key={i} b={x} />)}</> }))} />;
  if (b.ask) return <Tabs label={b.label} look="ask" items={b.ask.map(([icon, name, verdict, text]) => ({ name, icon: <Icon name={icon} />, panel: <><h3 className="sr-only">{name}</h3><p className="ad-verdict">{verdict}</p><p><Rich text={text} /></p></> }))} />;
  if (b.facts) return <dl className="ad-facts">{b.facts.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>;
  // tick: a checklist, [[icon, name, text]].
  if (b.tick) return <CostList items={b.tick.map(([icon, name, text]) => [name, name, text, <Icon key={name} name={icon} />])} done={b.done} grid={b.grid} />;
  if (b.tool) { const Tool = TOOLS[b.tool]; return <Tool />; }
  // cols: two columns of blocks.
  if (b.cols) return <div className="gd-cols">{b.cols.map((col, i) => <div key={i} className="gd-text">{col.map((x, j) => <Block key={j} b={x} />)}</div>)}</div>;
  return b.node || null;
}

// Columns of figures line up on the right. A table of short cells stays a table on
// phones; one with longer text turns into a block for each row.
const isFigure = (c) => /^[+\-\u2212\u2013]?£?\d[\d,.]*(%|\*)*$/.test(String(c).replace(/\*\*/g, "").trim());

function Table({ head, rows, note }) {
  const figures = head.map((_, i) => i > 0 && rows.every((r) => isFigure(r[i])));
  const fits = head.length === 2 || head.length <= 4 && rows.every((r) => r.every((c, i) => (i ? figures[i] : String(c).length <= 26)));
  const cls = (i) => (figures[i] ? "is-figure" : undefined);
  return (
    <div>
      <div className="gd-table-frame">
        <table className={`gd-table ${fits ? "" : "is-stacked"}`}>
          <thead><tr>{head.map((h, i) => <th key={h} scope="col" className={cls(i)}>{h}</th>)}</tr></thead>
          <tbody>{rows.map((r) => <tr key={r.join()}>{r.map((c, i) => i ? <td key={i} data-label={head[i]} className={cls(i)}><span><Rich text={c} /></span></td> : <th key={i} scope="row"><Rich text={c} /></th>)}</tr>)}</tbody>
        </table>
      </div>
      {note && <p className="gd-note"><Rich text={note} /></p>}
    </div>
  );
}

// look: "wide" sets the heading above the content, "dark" does so on an indigo band.
// Full-width sections. A section with a photo sets it beside the text, left and
// right in turn. The others keep their heading beside the content.
// checked: plain words on where the facts come from. related: [[title, text, href]].
export function GuideBody({ sections, related = [], checked }) {
  let photos = 0;
  return (
    <article className="gd-article">
      {sections.map((s) => {
        const photo = s.blocks.find((b) => b.photo)?.photo;
        const layout = photo ? (photos++ % 2 ? "has-photo is-left" : "has-photo") : "";
        const heading = <h2><span className="gd-icon"><Icon name={s.icon} /></span><span>{s.title.split(/(\S+-\S+)/).map((w, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{w}</span> : w))}</span></h2>;
        const text = s.blocks.filter((b) => !b.photo).map((b, i) => <Block key={i} b={b} />);
        return (
          <section key={s.id} id={s.id} className={s.look && `is-${s.look}`}>
            <div className={`gd-row container-site ${layout}`}>
              {photo ? <><div className="gd-text">{heading}{text}</div><figure className="gd-figure"><Scene name={photo} sizes="(min-width: 1000px) 560px, 92vw" /></figure></> : <>{heading}<div className="gd-text">{text}</div></>}
            </div>
          </section>
        );
      })}
      {(related.length > 0 || checked) && <NextCards related={related} checked={checked} tinted={sections.length % 2 === 1} />}
    </article>
  );
}

// [label, icon, what the link does] for each part of the site.
const KINDS = {
  advisor: ["Advisor", "list", "Open the guide"], calculators: ["Calculator", "calculator", "Open the calculator"],
  "top-uk-cities": ["City guide", "pin", "See prices and rents"], blog: ["Guide", "file", "Read the guide"],
};

function NextCards({ related, checked, tinted }) {
  const photos = linkScenes(related.map(([, , href]) => href));
  return (
    <div className={`gd-next ${tinted ? "is-tinted" : ""}`}>
      <div className="container-site">
        {related.length > 0 && (
          <nav aria-labelledby="useful-next">
            <h2 id="useful-next">Useful next</h2>
            <ul className={`gd-cards has-${related.length}`}>
              {related.map(([title, text, href], i) => {
                const [label, icon, action] = KINDS[href.split("/")[1]] || ["Page", "file", "Open the page"];
                return (
                  <li key={href}>
                    <Link href={href}>
                      <span className="gd-card-photo"><Scene name={photos[i]} decorative sizes="(min-width: 1000px) 400px, 92vw" /></span>
                      <span className="gd-card-kind"><Icon name={icon} />{label}</span>
                      <h3>{title}</h3>
                      <span className="gd-card-text">{text}</span>
                      <span className="gd-card-go">{action}<ArrowRight aria-hidden="true" /></span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
        {checked && <p className="gd-checked"><BadgeCheck aria-hidden="true" /><span>{checked} This page is general information, not financial, tax or legal advice.</span></p>}
      </div>
    </div>
  );
}
