<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="img/logo_.svg">
    <img src="img/logo.svg" width="220" alt="Fabian Grote – Logo">
  </picture>
</p>

# fabiangrote.de

Website der IT-Beratung Fabian Grote in Bremen — statisch, schnell und ohne Tracking.

[![Hosting: GitHub Pages](https://img.shields.io/badge/hosting-GitHub%20Pages-181717?logo=github)](https://pages.github.com)
[![Stack: HTML + CSS + Vanilla JS](https://img.shields.io/badge/stack-HTML%20%2B%20CSS%20%2B%20Vanilla%20JS-e34f26)](#gestaltung-und-technik)
[![Lizenz: CC BY-SA 4.0](https://img.shields.io/badge/lizenz-CC%20BY--SA%204.0-lightgrey)](LICENCE.md)

**Live:** https://fabiangrote.de

Wer ich bin, was ich anbiete und wie man mich erreicht: Die Seite ist der
Online-Auftritt meiner IT-Beratung in Bremen. Im Mittelpunkt stehen die Leistungen —
IT-Support, Websites, Datei- und Dokumentenverwaltung sowie sichere Kommunikation —
und ein kurzer Blick auf meine Arbeitsweise.

- **Auf den Punkt:** ein One-Pager mit vier Abschnitten, dazu Impressum, Datenschutz und eine eigene 404-Seite.
- **Schnell:** lokale Schriften, responsive WebP-Bilder, kein Framework und kein Build.
- **Datensparsam:** keine Cookies, kein Analytics, keine externen Requests.
- **Barrierearm:** Tastaturbedienung, Skip-Link und reduzierte Bewegung werden respektiert.

<p align="center">
  <img src="img/og-image.png" width="640" alt="Vorschaukarte der Website: Fabian Grote – IT-Beratung in Bremen">
</p>

## Inhalt

- [Was ist das?](#was-ist-das)
- [Seiten](#seiten)
- [Funktionen](#funktionen)
- [Lokal ansehen](#lokal-ansehen)
- [Live schalten](#live-schalten)
- [Gestaltung und Technik](#gestaltung-und-technik)
- [Projektstruktur](#projektstruktur)
- [Inhalte pflegen](#inhalte-pflegen)
- [Entstehung](#entstehung)
- [Lizenz](#lizenz)

## Was ist das?

Die Seite richtet sich an Einzelpersonen, gemeinnützig orientierte Organisationen und
kleine Firmen, die technische Unterstützung suchen. Sie erklärt in vier Abschnitten,
was ich anbiete, wie ich arbeite und wie man mich erreicht: von der Begrüßung über
vier Leistungs-Karten und vier Arbeitsprinzipien bis hin zum Kontakt mit vorbereitetem
Betreff für ein kostenloses Erstgespräch.

Alles ist von Hand geschrieben — HTML, ein Stylesheet, ein kleines Skript für die
Navigation. Ausgeliefert wird die Seite über GitHub Pages unter der eigenen Domain
`fabiangrote.de`; Impressum, Datenschutzerklärung und eine 404-Seite liegen als eigene
Seiten daneben.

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

| Bereich | Was die Seite bietet |
|---|---|
| Hero | Vollflächiges Hintergrundbild mit Farbverlauf und zwei Handlungsaufrufen |
| Navigation | Fixierte Leiste, die über dem Hero transparent startet und beim Scrollen zu Milchglas wechselt |
| Mobiles Menü | Hamburger-Button blendet auf schmalen Bildschirmen (≤ 768 px) ein flächenfüllendes Menü ein und schließt sich beim Klick auf einen Link |
| Leistungen | Vier Karten in einem CSS-Grid; darunter vier Prinzipien mit editorialer Nummerierung |
| Über mich | Porträt mit versetztem Rahmen, Werdegang und Skill-Badges |
| Kontakt | Direkte `mailto:`-Links, Standortangabe und vorbereiteter Betreff fürs Erstgespräch |
| Vorschau & Auffindbarkeit | Open Graph und Twitter Card mit 1200×630-Bild, JSON-LD-Person, Canonical, Sitemap und `robots.txt` |
| Recht & Datenschutz | Eigene Seiten für Impressum und Datenschutz; keine Cookies, kein Analytics, keine externen Ressourcen |
| Barrierefreiheit | Skip-Link, sichtbare Fokus-Ringe, `aria-expanded` am Mobilmenü und `prefers-reduced-motion` |

## Lokal ansehen

```bash
git clone git@github.com:fabiangr/fabiangr.github.io.git
cd fabiangr.github.io
python3 -m http.server 8000
```

Danach im Browser http://localhost:8000 öffnen. Die Pfade sind relativ, daher
funktioniert auch ein direkter Aufruf von `index.html`; der kleine Server liegt aber
näher am späteren Verhalten.

## Live schalten

- Änderung committen und nach `main` pushen — GitHub Pages liefert das
  Wurzelverzeichnis direkt aus, ohne CI und ohne Build.
- Die Datei `CNAME` hält die Domain `fabiangrote.de` bei jedem Deploy fest; die
  DNS-Einträge zeigen auf GitHub Pages, das TLS-Zertifikat stellt GitHub bereit.
- `.nojekyll` schaltet die Jekyll-Verarbeitung ab, damit Dateien und Ordner mit
  Unterstrich unverändert ausgeliefert werden.
- Die Navigation steht in jeder HTML-Datei; vor dem Push lohnt ein Blick auf alle
  Seiten und die mobile Ansicht.

## Gestaltung und Technik

Die Palette ist aus dem Logo abgeleitet und liegt zentral in `:root`.

| Variable | Wert | Verwendung |
|---|---|---|
| `--color-primary` | `#3d4a56` | Überschriften, Footer, primäre Buttons |
| `--color-accent-blue` | `#a4c2d4` | Bildrahmen, Prinzipien-Nummern, Badge-Flächen |
| `--color-accent-mint` | `#add8ce` | Akzentlinien, Statement-Box, Link-Unterstreichungen |
| `--color-bg-warm` | `#fdfbf7` | Seitenhintergrund, Milchglas-Navbar |
| `--color-text-dark` / `--color-text-light` | `#2c353d` / `#475569` | Fließtext und Sekundärtext |

Plus Jakarta Sans (500/700) trägt Überschriften, Navigation und Buttons, Roboto (400)
den Fließtext; beide Schriften liegen lokal in `fonts/`.

Technisch bleibt es schlicht: handgeschriebenes HTML5, ein Stylesheet und ein kleines
Skript für Navbar und Mobilmenü, ein Breakpoint bei 768 px, Hero-Bild in zwei Größen.
Ohne JavaScript bleiben alle Inhalte lesbar.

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
├── LICENCE.md          Lizenztext (CC BY-SA 4.0)
└── README.md           diese Datei
```

## Inhalte pflegen

- **Texte:** direkt im jeweiligen HTML. Die Startseite duzt, die Datenschutzerklärung
  bleibt in der Sie-Form ihrer Vorlage — das bitte je Seite beibehalten.
- **Navigation:** der Kopfbereich ist in allen vier HTML-Dateien dupliziert. Ein neuer
  Menüpunkt muss deshalb überall ergänzt werden; auf Unterseiten zeigen die Links auf
  `index.html#…`.
- **Neue Seite:** HTML-Datei anlegen, `canonical` auf die Domain setzen, Navigation und
  Footer übernehmen und die URL in `sitemap.xml` ergänzen.
- **Farben, Schriften, Branding:** Palette und Fonts liegen in `css/style.css`; ändern
  sich Logo oder Anspruch, sollten `og-image.png` (1200×630) und
  `apple-touch-icon.png` (180×180) mit aktualisiert werden.

## Entstehung

Entworfen und umgesetzt von Fabian Grote, mit Unterstützung von
[Cline](https://cline.bot).

## Lizenz

Die Inhalte dieser Website stehen unter der Lizenz
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.de). Der vollständige
Lizenztext liegt in [LICENCE.md](LICENCE.md); auch der Footer jeder Seite verweist
darauf. Copyright © 2026 Fabian Grote.
