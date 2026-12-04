// HTML-Elemente auslesen
const navbar = document.querySelector('.navbar');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-links a');

// Funktion zum Umschalten des Navbar-Hintergrunds (Transparent vs. Opak)
function checkScroll() {
    // Auf Unterseiten ohne Hero-Bereich bleibt die Navbar immer opak
    if (document.body.classList.contains('no-hero')) {
        navbar.classList.add('scrolled');
        return;
    }

    // Wenn mehr als 20 Pixel gescrollt wurde ODER das mobile Menü offen ist, wird die Navbar opak
    if (window.scrollY > 20 || navMenu.classList.contains('active')) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Helfer: Menü-Zustand setzen (inkl. A11y-Attribute für Screenreader)
function setMobileMenu(open) {
    mobileMenuBtn.classList.toggle('active', open);
    navMenu.classList.toggle('active', open);
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileMenuBtn.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
}

// Event Listener für den Hamburger-Button (Mobilgeräte)
mobileMenuBtn.addEventListener('click', () => {
    const isOpen = !navMenu.classList.contains('active');
    setMobileMenu(isOpen);
    checkScroll(); // Zustand direkt prüfen, damit geöffnete Mobil-Menüs nie transparent im Hintergrund sind
});

// Schließt das Menü automatisch, wenn ein Link angeklickt wird
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        setMobileMenu(false);
        // Nach dem Klick gleitet die Seite zum Anker – die Navbar soll sofort opak werden
        navbar.classList.add('scrolled');
    });
});

// Überwacht das Scrollen des Nutzers – mit requestAnimationFrame gedrosselt und passiv
let scrollScheduled = false;

window.addEventListener('scroll', () => {
    if (scrollScheduled) return;

    scrollScheduled = true;
    window.requestAnimationFrame(() => {
        checkScroll();
        scrollScheduled = false;
    });
}, { passive: true });

// Einmal beim Laden ausführen, falls der User die Seite mitten drin neu lädt
checkScroll();
