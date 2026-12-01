# Vorlage: Weihnachtswerkstatt (Themenworkshop)

Dieser Workshop-Block war bis zum 01.12.2026 auf der Workshop-Seite
(`app/workshops/page.tsx`) aktiv (Termin: So. 22.11.2026) und wurde dort
entfernt. Er ist hier unverändert abgelegt, damit er jederzeit wieder
eingesetzt werden kann.

## So aktivierst du ihn wieder

1. `app/workshops/page.tsx` öffnen.
2. Im Abschnitt `{/* UPCOMING WORKSHOPS */}` steht innerhalb von
   `<div className="space-y-12">` ein Workshop-Block pro Workshop.
3. Den Code unten an der passenden Stelle einfügen — die Blöcke stehen
   aufsteigend nach Datum sortiert. Den Hinweis „Termine für 2027“ dann entfernen.
4. Datum, Uhrzeit und Preis anpassen.
5. Falls noch nicht vorhanden, oben in der Datei den Import ergänzen:
   `import { WorkshopDescription } from '../components/WorkshopDescription';`

Das Bild `public/20251116_130246.jpg` liegt weiterhin im Projekt.

## Der Block

```tsx
          <div id="weihnachtswerkstatt" className="scroll-mt-24 bg-background rounded-sm shadow-lg ring-1 ring-primary/20 border-t-4 border-primary overflow-hidden flex flex-col lg:flex-row">
            <div className="lg:w-2/5 relative min-h-[300px] lg:min-h-full">
               <Image
                src="/20251116_130246.jpg"
                alt="Weihnachtswerkstatt"
                fill
                className="object-cover"
              />
            </div>
            <div className="lg:w-3/5 p-8 lg:p-12 space-y-6">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                 <div className="space-y-2">
                   <span className="inline-block uppercase tracking-widest text-xs font-semibold text-primary/80 bg-primary/10 px-3 py-1 rounded-sm">
                     Themenworkshop
                   </span>
                   <h3 className="font-serif text-3xl md:text-4xl text-primary">Weihnachtswerkstatt</h3>
                 </div>
                 <span className="bg-primary text-white rounded-full w-24 h-24 flex items-center justify-center text-2xl font-bold shadow-md shrink-0">
                   59&nbsp;€
                 </span>
              </div>

              <p className="text-lg font-medium text-foreground">
                So. 22.11.2026 - 14 bis 17 Uhr
              </p>

              <WorkshopDescription
                summary={
                  <>
                    <p>
                      Töpfern für die schönste Zeit des Jahres – willkommen in der Weihnachtswerkstatt! ✨
                    </p>
                    <p>
                      In diesem 3-stündigen Workshop kannst du deine ganz persönlichen Weihnachtsstücke aus Ton gestalten. Ob als selbstgemachtes Geschenk für deine Lieblingsmenschen oder als kleine Keramik-Schätze für dein eigenes Zuhause – hier darf nach Herzenslust ausprobiert und gestaltet werden.
                    </p>
                    <p>
                      Also: Schnapp dir deine Lieblingsmenschen, komm in Weihnachtsstimmung und töpfere schon mal die ersten Geschenke für unter den Weihnachtsbaum.
                    </p>
                  </>
                }
                details={
                  <>
                    <p>
                      Nach dem Workshop kümmere ich mich um den Rest: Deine fertigen Stücke werden von mir nach dem ersten Brand mit einer einfarbigen Glasur deiner Wahl glasiert und anschließend ein zweites Mal gebrannt.
                    </p>
                    <p>
                      Du möchtest deine Stücke lieber selbst glasieren? Kein Problem! Wie bei allen meinen Workshops kannst du deine Keramik auch selbst im Clay Club nach deinen eigenen Vorstellungen glasieren – gegen Aufpreis.
                    </p>
                    <p>
                      ClayClubbies erhalten einen Rabatt – sprich mich einfach darauf an.
                    </p>
                    <p className="font-medium text-foreground">
                      Das Event findet ab 4 Teilnehmenden statt und ist auf 10 Teilnehmer*innen begrenzt.
                    </p>
                    <p className="font-medium text-foreground">Keine Vorkenntnisse nötig – All levels welcome!</p>
                    <p className="font-semibold text-foreground !mt-8">Das ist inklusive</p>
                    <ul>
                      <li>alle Materialien und Werkzeuge</li>
                      <li>individuelle Anleitung und Unterstützung</li>
                      <li>eine große Auswahl an weihnachtlichen Vorlagen und Dekorationen</li>
                      <li>beide Brände</li>
                      <li>einfarbige Glasur deiner Wahl, aufgetragen von mir</li>
                    </ul>
                  </>
                }
              />

              <div className="pt-6">
                <a href="mailto:hello@claytopia.de?subject=Anmeldung Weihnachtswerkstatt" className="inline-block bg-primary text-white px-8 py-3 rounded-sm hover:bg-primary/90 transition-colors">
                  Jetzt Anfragen
                </a>
              </div>
            </div>
          </div>
```
