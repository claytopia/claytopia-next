import Link from 'next/link';
import { Container } from './components/Container';
import {
  TeaIllustration,
  PhoneIllustration,
  CoilPotIllustration,
  BowlIllustration,
} from './components/home/Illustrations';
import { HomeNewsletterForm } from './components/home/HomeNewsletterForm';

// Gemeinsame Klassen für wiederkehrende Elemente
const eyebrow = 'text-[13px] font-semibold uppercase tracking-[0.14em] text-primary';
const sectionTitle = 'font-serif font-normal! text-[clamp(32px,4vw,48px)] leading-[1.15]';
const bodyText = 'text-base leading-[1.65] text-foreground-muted';
const pillLight =
  'inline-block rounded-full bg-background px-8 py-[18px] text-base font-semibold text-foreground transition-opacity hover:opacity-90';

const moments = [
  { title: 'Ankommen', text: 'Schürze um, Tee in die Hand. Der Tag bleibt draußen.', Illustration: TeaIllustration },
  { title: 'Handy weg', text: 'Mit Ton an den Fingern scrollt es sich schlecht. Genau darum geht es.', Illustration: PhoneIllustration },
  { title: 'Versinken', text: 'Du formst, verwirfst, fängst neu an. In deinem Tempo, ohne Ziel von außen.', Illustration: CoilPotIllustration },
  { title: 'Mitnehmen', text: 'Etwas Selbstgemachtes, das du dir vorher nicht zugetraut hättest.', Illustration: BowlIllustration },
];

const quotes = [
  { quote: 'Es ist nicht das Ergebnis, das zählt, sondern der Weg dorthin. Einfach machen und gucken, was passiert, Spaß muss es machen.', name: 'Diana, Clay Club' },
  { quote: 'Ich hätte nie gedacht, dass ich beim ersten Mal Töpfern so etwas zustande bringe.', name: 'Christina, erster Workshop' },
  { quote: 'Dieser Raum. Das tut so gut! Hier kann man einfach so gut abtauchen.', name: 'Eva, Clay Club' },
];

const ways = [
  {
    href: '/workshops',
    title: '„Ich hab noch nie getöpfert.“',
    text: 'Im Workshop zeige ich dir Schritt für Schritt, wie aus einem Klumpen Ton dein erstes Stück wird. Wechselnde Themen, kleine Runde.',
    meta: 'Workshops · ab 69,-€',
    cta: 'Workshop-Termine ansehen →',
  },
  {
    href: '/clay-club',
    title: '„Ich will regelmäßig raus aus dem Alltag.“',
    text: 'Im Clay Club töpferst du frei und im eigenen Tempo, in kleiner Runde. Dienstags und donnerstags abends, freitags vormittags.',
    meta: 'Clay Club · offenes Töpfern · ab 23,-€',
    cta: 'Clay Club entdecken →',
  },
  {
    id: 'bemalen',
    href: '#newsletter',
    badge: 'Coming soon',
    title: '„Ich will einfach mal was Schönes machen.“',
    text: 'An den Mal-Nachmittagen bemalst du Keramik nach deinen Ideen. Du musst nichts können, nur Lust auf Farbe haben.',
    meta: 'Keramik bemalen · Termine in Planung',
    cta: 'Sag mir Bescheid, wenn es losgeht →',
  },
];

const faqs = [
  { q: 'Brauche ich Vorkenntnisse?', a: 'Nein! Sowohl für einen Workshop, als auch für den Clay Club benötigst du keine Vorkenntnisse. Der Unterschied ist, dass die Workshop-Themen auf alle Kenntnisstände zugeschnitten sind und du von mir kleinschrittig angeleitet wirst. Im Clay Club arbeitest du eigenständig an den Projekten, die du gerne umsetzen möchtest. In diesem Rahmen kannst du dich richtig in die Materie Ton einfühlen und dich ausprobieren. Ich bin immer als Ansprechpartnerin vor Ort.' },
  { q: 'Was muss ich mitbringen?', a: 'Es stehen dir ausreichend Werkzeuge und Materialien zur Verfügung. Wenn du aber ein Lieblingswerkzeug, Stempel, Template oder Muster hast, darfst du das natürlich gerne mitbringen. Nimm dir am besten etwas Warmes zum Überziehen mit, da es im Werkraum manchmal frisch werden kann.' },
  { q: 'Wann kann ich mein Stück abholen?', a: 'Wenn du an einem Workshop teilgenommen hast, sind die Stücke in der Regel nach 3–4 Wochen fertig. Nach dem Workshop trocknen sie für ca. 7–14 Tage, danach werden sie ein erstes Mal gebrannt. Im Anschluss glasiere ich sie, brenne sie erneut und gebe dir dann Bescheid, wenn sie fertig sind.\n\nIm Clay Club kommt es auch immer darauf an, wie du es schaffst, an deinen Stücken zu arbeiten. Hier gibt es keine Deadline, du kannst dir alle Zeit der Welt lassen (sofern der Ton das mitmacht 😉).' },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section id="top" className="relative flex min-h-[660px] flex-col justify-end bg-[#5C4033] text-background">
        <Container className="flex flex-col gap-7 pb-[88px] pt-40">
          <h1 className="m-0 max-w-[820px] font-serif text-[clamp(44px,7vw,88px)] font-normal! tracking-normal! leading-[1.05]">
            Zeit für dich.
            <br />
            <span className="italic">Der Rest kann warten.</span>
          </h1>
          <p className="max-w-[520px] text-xl leading-relaxed text-[#EDE5DA]">
            Drei Stunden, in denen nichts anderes zählt.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/clay-club" className={pillLight}>Komm in den Clay Club</Link>
            <a href="#wege" className="py-3.5 text-base text-background underline underline-offset-4 hover:opacity-80">
              Noch nie getöpfert? So fängst du an
            </a>
          </div>
        </Container>
      </section>

      {/* SO FÜHLT SICH DAS AN */}
      <section>
        <Container className="flex flex-col gap-14 py-[120px]">
          <div className="flex max-w-[640px] flex-col gap-4">
            <div className={eyebrow}>Dein Abend</div>
            <h2 className={sectionTitle}>So fühlt sich das an</h2>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {moments.map(({ title, text, Illustration }) => (
              <div key={title} className="flex flex-col gap-4">
                <Illustration />
                <h3 className="font-serif text-2xl font-normal!">{title}</h3>
                <p className={bodyText}>{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ZITATE */}
      <section className="bg-background-alt">
        <Container className="flex flex-col gap-12 py-[104px]">
          <div className={eyebrow}>Was andere sagen</div>
          <div className="grid grid-cols-1 gap-x-14 gap-y-12 md:grid-cols-3">
            {quotes.map((item) => (
              <figure key={item.quote} className="m-0 flex flex-col gap-5">
                <blockquote className="font-serif text-[26px] italic leading-[1.4]">„{item.quote}“</blockquote>
                <figcaption className="text-sm text-foreground-muted">{item.name}</figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* DEIN EINSTIEG */}
      <section id="wege" className="scroll-mt-24">
        <Container className="flex flex-col gap-14 py-[120px]">
          <div className="flex max-w-[640px] flex-col gap-4">
            <div className={eyebrow}>Dein Einstieg</div>
            <h2 className={sectionTitle}>Was passt gerade zu dir?</h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {ways.map((way) => (
              <Link
                key={way.title}
                id={way.id}
                href={way.href}
                className="group flex scroll-mt-24 flex-col gap-5 rounded-md bg-surface p-10 transition-shadow hover:shadow-md"
              >
                {way.badge && (
                  <span className="self-start rounded-full bg-foreground px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-background">
                    {way.badge}
                  </span>
                )}
                <h3 className="font-serif text-[28px] font-normal! italic leading-tight">{way.title}</h3>
                <p className={bodyText}>{way.text}</p>
                <div className="text-sm text-foreground-muted">{way.meta}</div>
                <span className="mt-auto pt-2 text-base font-semibold text-primary group-hover:underline">{way.cta}</span>
              </Link>
            ))}
          </div>
          <div className="flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-border py-4">
              <p className={bodyText}>Du töpferst zuhause und brauchst einen Ofen?</p>
              <Link href="/brennservice" className="py-3 font-semibold hover:text-primary">Zum Brennservice →</Link>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-border py-4">
              <p className={bodyText}>Kindergeburtstag mit Keramik bemalen?</p>
              <Link href="/contact" className="py-3 font-semibold hover:text-primary">Zur Anfrage →</Link>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section>
        <Container className="flex flex-wrap gap-x-20 gap-y-12 py-[120px]">
          <div className="flex flex-[1_1_280px] flex-col gap-4">
            <div className={eyebrow}>Gut zu wissen</div>
            <h2 className={sectionTitle}>Bevor du kommst</h2>
          </div>
          <div className="flex flex-[2_1_480px] flex-col border-b border-border">
            {faqs.map((item) => (
              <div key={item.q} className="flex flex-col gap-2 border-t border-border py-6">
                <h3 className="font-sans! text-lg font-semibold! tracking-normal!">{item.q}</h3>
                {/* Absätze in einer Antwort mit \n\n trennen */}
                {item.a.split('\n\n').map((paragraph) => (
                  <p key={paragraph} className={bodyText}>{paragraph}</p>
                ))}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* NEWSLETTER */}
      <section id="newsletter" className="scroll-mt-20 bg-background-alt">
        <Container className="flex flex-col items-center gap-6 py-24 text-center">
          <h2 className="max-w-[620px] font-serif font-normal! text-[clamp(28px,3.5vw,40px)] leading-[1.2]">
            Gerade keine Zeit? Ich sag dir Bescheid, wenn es neue Workshops und Mal-Nachmittage gibt.
          </h2>
          <HomeNewsletterForm />
          <p className="text-sm text-foreground-muted">Selten, nur wenn es etwas Neues gibt. Jederzeit abbestellbar.</p>
        </Container>
      </section>
    </div>
  );
}
