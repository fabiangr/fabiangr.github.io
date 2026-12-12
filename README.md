<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="img/logo_.svg">
    <img src="img/logo.svg" width="220" alt="Fabian Grote – Logo">
  </picture>
</p>

# fabiangrote.de

Website der IT-Beratung Fabian Grote in Bremen — statisch, schnell und ohne Tracking.

[![Hosting: GitHub Pages](https://img.shields.io/badge/hosting-GitHub%20Pages-181717?logo=github)](https://pages.github.com)
[![Stack: HTML + CSS + Vanilla JS](https://img.shields.io/badge/stack-HTML%20%2B%20CSS%20%2B%20Vanilla%20JS-e34f26)](#technik)
[![Build: keiner](https://img.shields.io/badge/build-keiner-success)](#deployment)
[![Tracking: keins](https://img.shields.io/badge/tracking-keins-success)](#datenschutz)
[![Lizenz: CC BY-SA 4.0](https://img.shields.io/badge/lizenz-CC%20BY--SA%204.0-lightgrey)](https://creativecommons.org/licenses/by-sa/4.0/deed.de)

**Live:** https://fabiangrote.de

Vier HTML-Seiten, ein Stylesheet, 61 Zeilen JavaScript: Die Seite erklärt, was ich als
IT-Berater in Bremen anbiete, wer dahintersteht und wie man mich erreicht.
Kein Framework, kein Build-Schritt, kein CMS — was im Repository liegt, ist genau das,
was der Browser bekommt.

- **Statisch:** GitHub Pages liefert die Dateien direkt aus `main`; es gibt nichts zu kompilieren.
- **Schnell:** Lokal gehostete WOFF2-Schriften, responsive WebP-Bilder und ein Hero-Bild, das passend zur Fensterbreite vorgeladen wird.
- **Barrierearm:** Skip-Link, sichtbare Fokus-Ringe, `aria-expanded` am Mobilmenü, `prefers-reduced-motion` und beschriftete Bilder.
- **Ehrlich:** keine Cookies, kein Analytics, keine externen Requests — alle Assets liegen im Repo.
- **Pflegeleicht:** Farben und Schriften stehen zentral in `:root`; Texte werden direkt im HTML geändert.

<p align="center">
  <img src="img/og-image.png" width="640" alt="Vorschaukarte der Website: Fabian Grote – IT-Beratung in Bremen">
</p>

## Inhalt

- [Was ist das?](#was-ist-das)
- [Seiten](#seiten)
- [Funktionen](#funktionen)
- [Voraussetzungen](#voraussetzungen)
- [Lokal starten](#lokal-starten)
- [Deployment](#deployment)
- [Technik](#technik)
- [Farben und Typografie](#farben-und-typografie)
- [Projektstruktur](#projektstruktur)
- [Bilder und Icons](#bilder-und-icons)
- [SEO und Metadaten](#seo-und-metadaten)
- [Datenschutz](#datenschutz)
- [Inhalte pflegen](#inhalte-pflegen)
- [Fehlerbehebung](#fehlerbehebung)
- [Mitmachen](#mitmachen)
- [Entstehung](#entstehung)
- [Lizenz](#lizenz)

## Was ist das?

Eine persönliche Website als Aushängeschild der freiberuflichen IT-Beratung: Die
Startseite führt in einem One-Pager von der Begrüßung über die Leistungen und die
Arbeitsweise bis zu den Kontaktdaten. Impressum und Datenschutzerklärung liegen auf
eigenen Seiten, eine 404-Seite fängt falsche Links im Stil der Seite ab.

Technisch ist das Projekt bewusst schlicht: handgeschriebenes HTML5, ein einziges
Stylesheet und ein kleines Skript für die Navigation. Es gibt keinen Build, keine
Paketverwaltung und keine externen Abhängigkeiten zur Laufzeit — dadurch bleibt die
Seite wartbar, schnell und datensparsam. Ausgeliefert wird sie über GitHub Pages unter
der eigenen Domain `fabiangrote.de`.

## Seiten

| Datei | Zweck |
|---|---|
| `index.html` | Startseite mit Hero, Leistungen, Arbeitsweise, Über mich und Kontakt |
| `impressum.html` | Anbieterkennzeichnung nach § 5 DDG |
| `datenschutz.html` | Datenschutzerklärung inklusive Hosting-Hinweis |
| `404.html` | Fehlerseite im Seitenstil, `noindex` für Suchmaschinen |

Die Startseite ist in vier Ankerbereiche gegliedert, die auch die Navigation nutzt:

```
index.html
├── #home        Hero mit Hintergrundbild und zwei Handlungsaufrufen
├── #leistungen  Vier Leistungs-Karten und vier Arbeitsprinzipien
├── #ueber-mich  Porträt, Werdegang und Skill-Badges
└── #kontakt     E-Mail, Standort und CTA fürs Erstgespräch
```

## Funktionen

| Bereich | Umsetzung |
|---|---|
| Hero | Vollflächiges Hintergrundbild mit Farbverlauf-Overlay, zwei CTAs; auf großen Bildschirmen mit Parallax (`background-attachment: fixed`), auf Mobilgeräten bewusst ohne |
| Navigation | Fixierte Leiste, die über dem Hero transparent startet und nach 20 Pixeln Scroll zu Milchglas wechselt; auf Unterseiten über `body.no-hero` dauerhaft opak |
| Mobiles Menü | Hamburger-Button blendet ein flächenfüllendes Menü unter der Leiste ein, setzt `aria-expanded` und `aria-label` und schließt sich beim Klick auf einen Link |
| Leistungen | Vier Karten in einem CSS-Grid; darunter vier Prinzipien mit editorialer Nummerierung und feiner Akzentlinie |
| Über mich | Porträt mit versetztem Rahmen, Werdegang und Skill-Badges als umbrechende Pill-Liste |
| Kontakt | Direkte `mailto:`-Links, Standortangabe und vorbereiteter Betreff fürs Erstgespräch |
| Recht & 404 | Eigene Seiten mit derselben Navigation und demselben Footer; 404 ohne Indexierung |
| Vorschaubilder | Open-Graph- und Twitter-Card-Metadaten mit eigenem 1200×630-Bild |
| Barrierefreiheit | Skip-Link, `:focus-visible`-Ringe, beschriftete Bilder, `aria-labelledby` an den Abschnitten, reduzierte Bewegung respektiert |
| Schriften | Plus Jakarta Sans und Roboto als lokale WOFF2-Dateien mit `font-display: swap` und `preload` |

## Voraussetzungen

Zum Ansehen genügt ein aktueller Browser. Zum Bearbeiten und lokalen Testen hilft ein
Editor und ein einfacher Dateiserver; mehr wird nicht gebraucht.

| Werkzeug | Wofür | Hinweis |
|---|---|---|
| Browser | Darstellung | jeder moderne Browser; die Seite nutzt nur Standard-HTML, CSS und DOM-APIs |
| `git` | Versionierung | Repository klonen und Änderungen committen |
| `python3` | Lokaler Vorschauserver | `http.server` ist Teil der Standardbibliothek |
| Editor | Pflege der Inhalte | jeder Texteditor; das Projekt nutzt keine Formatierungswerkzeuge |

## Lokal starten

```bash
git clone git@github.com:fabiangr/fabiangr.github.io.git
cd fabiangr.github.io
python3 -m http.server 8000
```

Danach im Browser http://localhost:8000 öffnen. Der Server ist nicht zwingend — die
Pfade sind relativ, daher funktioniert auch ein direkter Aufruf von `index.html` per
`file://`. Für realistische Tests (Cache, Preload, 404) ist der lokale Server aber
näher am späteren Verhalten.

## Deployment

GitHub Pages veröffentlicht den Branch `main` direkt aus dem Wurzelverzeichnis. Ein
Push genügt, es gibt keinen CI-Workflow und keinen Build-Schritt.

1. Änderung committen und nach `main` pushen.
2. GitHub Pages übernimmt die Dateien automatisch; der Build-Status steht unter
   *Settings → Pages* im Repository.
3. Die Datei `CNAME` enthält `fabiangrote.de` und hält die eigene Domain bei jedem
   Deploy fest.
4. `.nojekyll` schaltet die Jekyll-Verarbeitung ab, damit Dateien und Ordner mit
   Unterstrich unverändert ausgeliefert werden.
5. Beim Domain-Anbieter zeigen die DNS-Einträge auf GitHub Pages (`A`/`AAAA` für die
   Apex-Domain, `CNAME` für `www`); das TLS-Zertifikat stellt GitHub bereit.

Vor dem Push lohnt ein Blick im lokalen Server: Navigation, mobiles Menü und die
Rechtstexte liegen in jeder HTML-Datei als eigenständiges Markup.

## Technik

- **HTML:** semantische Struktur mit `<header>`, `<main>`, `<section>` und
  `<footer>`; jede Sektion ist über `aria-labelledby` mit ihrer Überschrift
  verknüpft.
- **CSS:** Custom Properties für Palette und Schriften, Grid für die Karten- und
  Prinzipien-Raster, Flexbox für Navigation und Badges, ein Breakpoint bei 768 px.
- **JavaScript:** eine Datei ohne Abhängigkeiten. Sie schaltet die Navbar-Transparenz,
  steuert das mobile Menü und drosselt den Scroll-Handler per
  `requestAnimationFrame` mit `{ passive: true }`.
- **Bilder:** WebP mit zwei Hero-Größen; die passende Datei wird sowohl per
  `<link rel="preload" media="…">` als auch per CSS-Media-Query bei 1024 px gewählt.
- **Ohne JavaScript:** alle Inhalte bleiben lesbar und die Anker erreichbar; die
  Milchglas-Navbar und das mobile Menü entfallen als Komfortfunktionen.

## Farben und Typografie

Alle Farben stehen als Custom Properties in `css/style.css` und sind aus dem Logo
abgeleitet.

| Variable | Wert | Verwendung |
|---|---|---|
| `--color-primary` | `#3d4a56` | Überschriften, Footer, primäre Buttons |
| `--color-accent-blue` | `#a4c2d4` | Bildrahmen, Prinzipien-Nummern, Badge-Flächen |
| `--color-accent-mint` | `#add8ce` | Akzentlinien, Statement-Box, Link-Unterstreichungen |
| `--color-bg-warm` | `#fdfbf7` | Seitenhintergrund, Milchglas-Navbar |
| `--color-text-dark` | `#2c353d` | Fließtext |
| `--color-text-light` | `#475569` | Sekundärtext, Taglines |
| `--color-off-white` | `#fdfbf7` | Karten, Text auf dunklem Grund |

| Schrift | Schnitte | Einsatz |
|---|---|---|
| Plus Jakarta Sans | 500, 700 | Überschriften, Navigation, Buttons, Badges, Taglines |
| Roboto | 400 | Fließtext |

Beide Schriften liegen als WOFF2 in `fonts/` und werden lokal ausgeliefert; die
Startseite lädt alle drei Schnitte per `preload` vor.

## Projektstruktur

```
.
├── index.html          Startseite: Hero, Leistungen, Über mich, Kontakt
├── impressum.html      Anbieterkennzeichnung (§ 5 DDG)
├── datenschutz.html    Datenschutzerklärung
├── 404.html            Fehlerseite (noindex)
├── css/style.css       sämtliche Styles, Palette und Breakpoints
├── js/navbar.js        Navbar-Transparenz und mobiles Menü
├── fonts/              lokal gehostete WOFF2-Schriften
├── img/                Logo, Favicon, Hero, Porträt, Vorschaubild
├── CNAME               Custom Domain fabiangrote.de
├── robots.txt          Crawling erlaubt, Verweis auf die Sitemap
├── sitemap.xml         die drei öffentlichen URLs
├── .nojekyll           GitHub Pages ohne Jekyll
└── README.md           diese Datei
```

## Bilder und Icons

| Datei | Maße | Zweck |
|---|---|---|
| `img/logo.svg` | 1010×214 (Vektor) | dunkle Wortmarke für die gescrollte Navbar und diese README |
| `img/logo_.svg` | 1010×214 (Vektor) | helle Wortmarke für die transparente Navbar über dem Hero |
| `img/favicon.svg` | Vektor | Favicon im Browser-Tab |
| `img/apple-touch-icon.png` | 180×180 | Homescreen-Icon auf iOS |
| `img/hero.webp` | 1920×1440 | Hero-Hintergrund ab 1024 px Fensterbreite |
| `img/hero-1280.webp` | 1280×960 | Hero-Hintergrund unter 1024 px |
| `img/portrait.webp` | 661×800 | Porträt im Abschnitt „Über mich“ |
| `img/og-image.png` | 1200×630 | Vorschau in sozialen Netzwerken und Messengern |

`img/favicon.webp` liegt als Raster-Variante bei, wird derzeit aber nicht eingebunden.

## SEO und Metadaten

- Eigener `<title>` und eine `meta description` je Seite, dazu `lang="de"`.
- `link rel="canonical"` auf die jeweilige Adresse unter `https://fabiangrote.de`.
- Open Graph und Twitter Card mit Titel, Beschreibung, Locale und 1200×630-Bild.
- JSON-LD als `Person`-Schema mit Berufsbezeichnung, Adresse und Kenntnisbereichen.
- `robots.txt` erlaubt alles und verweist auf `sitemap.xml`; die Sitemap listet Start-,
  Impressums- und Datenschutzseite.
- Die 404-Seite trägt `noindex` und taucht nicht in der Sitemap auf.

## Datenschutz

Die Seite setzt keine Cookies, bindet kein Analytics ein und lädt keine Ressourcen von
fremden Servern: Schriften, Bilder, Styles und Skript kommen aus dem Repository. Es
gibt keine Formulare; Kontakt läuft ausschließlich über `mailto:`-Links.

Gehostet wird über GitHub Pages (Microsoft). Was dabei an technischen Daten anfällt,
beschreibt `datenschutz.html`; die Anbieterkennzeichnung steht in `impressum.html`.

## Inhalte pflegen

- **Texte:** direkt im jeweiligen HTML. Die Startseite duzt, die Datenschutzerklärung
  bleibt in der Sie-Form ihrer Vorlage — das bitte je Seite beibehalten.
- **Navigation:** der Kopfbereich ist in allen vier HTML-Dateien dupliziert. Ein neuer
  Menüpunkt muss deshalb überall ergänzt werden; auf Unterseiten zeigen die Links auf
  `index.html#…`.
- **Neue Seite:** HTML-Datei anlegen, `CNAME`-Domain in `canonical` setzen, Navigation
  und Footer übernehmen und die URL in `sitemap.xml` ergänzen.
- **Farben und Schriften:** zentral in `:root` bzw. den `@font-face`-Blöcken in
  `css/style.css`.
- **Branding:** Ändert sich Logo oder Anspruch, sollten `og-image.png` (1200×630) und
  `apple-touch-icon.png` (180×180) mit aktualisiert werden.

## Fehlerbehebung

| Symptom | Ursache und Lösung |
|---|---|
| Styles oder Skript fehlen | Die Pfade sind relativ (`css/…`, `js/…`); Seite aus der Repo-Wurzel öffnen oder den lokalen Server nutzen |
| Eigene Domain zeigt eine 404 von GitHub | `CNAME` fehlt oder die DNS-Einträge zeigen nicht auf GitHub Pages |
| Änderung ist online nicht zu sehen | Falscher Branch, Pages-Build noch nicht durch oder Browser-Cache — mit `Strg+Shift+R` neu laden |
| Mobiles Menü reagiert nicht | `js/navbar.js` wird nicht geladen oder JavaScript ist blockiert |
| Navbar bleibt auf einer Unterseite transparent | `class="no-hero"` am `<body>` fehlt |
| Umlaute werden falsch dargestellt | Datei ist nicht UTF-8 gespeichert; `<meta charset="UTF-8">` muss erhalten bleiben |
| Hero ist auf großen Displays unscharf | Es wird nur `hero-1280.webp` geladen — Media-Query bei 1024 px prüfen |
| Seiten mit Unterstrich fehlen | `.nojekyll` wurde gelöscht und Jekyll filtert die Dateien |

## Mitmachen

Beiträge sind willkommen — Fehlerberichte und Pull Requests über
[GitHub Issues](https://github.com/fabiangr/fabiangr.github.io/issues) bzw.
[Pull Requests](https://github.com/fabiangr/fabiangr.github.io/pulls).

- Änderungen im Browser in Desktop- und Mobilbreite prüfen, inklusive Tastaturbedienung.
- Keine externen Ressourcen, Tracker oder Frameworks ohne vorherige Absprache — die
  Null-Abhängigkeiten sind Teil des Konzepts.
- Neue oder geänderte Inhalte auf Deutsch; Commit-Nachrichten im Stil
  `<bereich>: <änderung>` (z. B. `leistungen: Kartenabstand vereinheitlicht`).
- Barrierefreiheit und Datenschutz gehören zur Definition of Done: Kontraste,
  Fokus-Sichtbarkeit und `prefers-reduced-motion` mitdenken.
- Sicherheitslücken bitte **nicht** als öffentliches Issue melden, sondern vertraulich
  an den Maintainer (Kontakt über das GitHub-Profil).

## Entstehung

Entworfen und umgesetzt von Fabian Grote, mit Unterstützung von
[Cline](https://cline.bot).

## Lizenz

Die Inhalte dieser Seite stehen unter der Lizenz
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.de), so wie es der
Footer jeder Seite angibt. Eine separate `LICENSE`-Datei liegt im Repository derzeit
nicht; wer Code oder Bilder über die Lizenz hinaus nachnutzen möchte, meldet sich
bitte kurz per E-Mail.
