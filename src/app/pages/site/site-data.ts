import { Lang } from './site-content';

/** Coordonnées affichées sur le site. */
export const SITE_CONTACT = {
  phone: '+216 50 319 060',
  phoneHref: 'tel:+21650319060',
  email: 'contact@melqartx.com',
  address: 'Menzel Bouzelfa, Nabeul, Tunisie',
};

/** Tracés SVG (viewBox 0 0 24 24) des icônes, par identifiant. */
export const ICONS: Record<string, string> = {
  'circuit-board': 'M4 4h16v16H4zM8 8h3v3H8zM14 8h2M14 12h2M8 15h8M11 9.5h3M16 8v8',
  'cpu': 'M7 7h10v10H7zM10 10h4v4h-4zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4',
  'rocket': 'M12 3c3 2 5 5.5 5 9l-2.5 3h-5L7 12c0-3.5 2-7 5-9zM12 9.5a1.5 1.5 0 1 0 0 .01M9.5 15 7 19l3.5-1.5M14.5 15 17 19l-3.5-1.5',
  'factory': 'M3 20V10l5 3V10l5 3V6h4v14zM3 20h18M7 16h2M12 16h2',
  'box': 'M12 3 20 7.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12 4 7.5M12 12v9',
  'lightbulb': 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
  'car': 'M5 16h14M6 16l1.5-5h9L18 16M7 16v2m10-2v2',
  'iot': 'M8.5 10.5a5 5 0 0 1 7 0M6 8a8.5 8.5 0 0 1 12 0M12 12a2 2 0 1 0 0 4a2 2 0 0 0 0-4z',
  'fleet': 'M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4a2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4a2 2 0 0 0 0 4z',
  'chip': 'M7 7h10v10H7zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4',
  'flask': 'M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7.5 15h9',
  'pin': 'M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11zM12 12.5a2.5 2.5 0 1 0 0-5a2.5 2.5 0 0 0 0 5z',
  'doc': 'M6 3h9l4 4v14H6zM9 12h7M9 16h5',
};

/** Icône pour chaque industrie de la liste du site (même ordre). */
export const INDUSTRY_ICONS = ['car', 'iot', 'fleet', 'chip', 'flask'];

/** Petits libellés propres à la nouvelle mise en page (FR/EN). */
export const UI: Record<Lang, {
  pages: { about: string; expertise: string; manufacturing: string; industries: string; products: string; resources: string; contact: string };
  leads: { about: string; expertise: string; manufacturing: string; industries: string; products: string; resources: string; contact: string };
  more: string; discover: string; quoteTitle: string; quoteHint: string; gerber: string; gerberSub: string;
  layers: string; qty: string; contactForm: string; name: string; email: string; message: string; messageHint: string; send: string; sendHint: string;
  menuOpen: string; menuClose: string; photoAlt: string;
}> = {
  fr: {
    pages: { about: 'Qui sommes-nous', expertise: 'Expertise', manufacturing: 'Fabrication', industries: 'Industries', products: 'Produits', resources: 'Ressources', contact: 'Contact' },
    leads: {
      about: "Une société d'ingénierie et de fabrication électronique, de l'idée à la production.",
      expertise: "Six compétences réunies pour accompagner vos produits électroniques.",
      manufacturing: "Assemblage PCB, production SMT et validation, du prototype à la série.",
      industries: 'Des secteurs exigeants, des produits fiables.',
      products: 'Nos produits, issus de notre savoir-faire.',
      resources: 'Articles, analyses et actualités.',
      contact: 'Construisons ensemble des solutions fiables.',
    },
    more: 'En savoir plus', discover: 'Découvrir',
    quoteTitle: 'Démarrer votre projet', quoteHint: 'Vous créez votre projet dans votre espace client ; nos ingénieurs étudient vos fichiers et vous envoient le devis.',
    gerber: 'Déposez vos fichiers Gerber (.zip)', gerberSub: 'ou cliquez pour choisir un fichier',
    layers: 'Couches', qty: 'Quantité',
    contactForm: 'Écrivez-nous', name: 'Nom et société', email: 'E-mail', message: 'Votre projet', messageHint: 'Type de produit, quantité, délai souhaité',
    send: 'Envoyer le message', sendHint: "Le message s'ouvre dans votre messagerie.",
    menuOpen: 'Ouvrir le menu', menuClose: 'Fermer le menu', photoAlt: 'Carte électronique assemblée sur une ligne de production',
  },
  en: {
    pages: { about: 'About', expertise: 'Expertise', manufacturing: 'Manufacturing', industries: 'Industries', products: 'Products', resources: 'Resources', contact: 'Contact' },
    leads: {
      about: 'An engineering and electronics manufacturing company, from idea to production.',
      expertise: 'Six capabilities working together to support your electronic products.',
      manufacturing: 'PCB assembly, SMT production and validation, from prototype to series.',
      industries: 'Demanding sectors, reliable products.',
      products: 'Our products, built on our know-how.',
      resources: 'Articles, insights and updates.',
      contact: "Let's build something reliable together.",
    },
    more: 'Learn more', discover: 'Discover',
    quoteTitle: 'Start your project', quoteHint: 'You create your project in your client area; our engineers review your files and send you the quote.',
    gerber: 'Drop your Gerber files (.zip)', gerberSub: 'or click to choose a file',
    layers: 'Layers', qty: 'Quantity',
    contactForm: 'Write to us', name: 'Name and company', email: 'Email', message: 'Your project', messageHint: 'Product type, quantity, target date',
    send: 'Send message', sendHint: 'The message opens in your email app.',
    menuOpen: 'Open menu', menuClose: 'Close menu', photoAlt: 'Assembled electronic board on a production line',
  },
};
