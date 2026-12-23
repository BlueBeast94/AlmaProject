/** Every word the site says, in both languages. Nothing in this file affects layout. */

export type Lang = 'es' | 'en';
export const langs: Lang[] = ['es', 'en'];

export const substack = 'https://almaproyect.substack.com/';

/** Where each page lives in each language. */
export const routes = {
  home: { es: '/', en: '/en/' },
  manifesto: { es: '/manifiesto/', en: '/en/manifesto/' },
  about: { es: '/about/', en: '/en/about/' },
  work: { es: '/que-hacemos/', en: '/en/what-we-do/' },
} as const;
export type Page = keyof typeof routes;

const es = {
  htmlLang: 'es',
  wordmark: 'Proyecto ALMA',
  description:
    'Una plataforma cultural independiente que explora el vínculo entre la cultura y las ideas de la libertad.',
  ui: {
    homeLabel: 'Proyecto ALMA, inicio',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    menu: 'Menú',
    mainNav: 'Principal',
    language: 'Idioma',
    switchTo: 'Ver en inglés',
    prev: 'Foto anterior',
    next: 'Foto siguiente',
    gallery: 'Galería',
    galleryTrack: 'Fotografías. Usá las flechas para moverte.',
    carousel: 'carrusel',
    ofN: 'de',
  },
  menu: {
    home: 'Inicio',
    manifesto: 'Manifiesto',
    about: 'About',
    work: 'Qué hacemos',
    essays: 'Ensayos e ideas',
    donate: 'Donar',
    contact: 'Get in touch',
  },
  home: {
    where: 'Argentina · Francia · Estados Unidos',
    readManifesto: 'Leer el manifiesto',
    seeAll: 'Ver todo',
    line: 'Una invitación a mirar la <em>libertad</em> desde nuevas perspectivas.',
    rooms: [
      { letter: 'A', rest: 'rte', line: 'La belleza también es un argumento.', alt: 'Copas, una botella de vino y flores sobre la mesa de un entremés.' },
      { letter: 'L', rest: 'ibertad', line: 'Nos atraviesa, sin consignas.', alt: 'Invitados conversando bajo las luces de un patio de noche.' },
      { letter: 'M', rest: 'ercado', line: 'Conectar mundos que parecen no tener vínculo.', alt: 'Dulces con banderitas argentinas servidos en una bandeja.' },
      { letter: 'A', rest: 'cción', line: 'No sólo hablamos: lo hacemos en comunidad.', alt: 'La comunidad de ALMA brindando con bengalas.' },
    ],
    method: [
      { word: 'Concepto', line: 'Todo comienza con una pregunta.' },
      { word: 'Estética', line: 'Las ideas necesitan una forma.' },
      { word: 'Experiencia', line: 'Las conversaciones necesitan comunidad.' },
    ],
    moment: {
      title: 'Entremés #004',
      line: 'Un momento, un concepto.',
      soon: 'Próximamente',
      alt: 'Cartera de carey y una copa de vino sobre una pila de libros.',
    },
    circle: {
      label: 'Founding Circle',
      title: 'Un grupo reducido de personas comprometidas con una plataforma <em>independiente.</em>',
      cta: 'Sumarse',
      mailSubject: 'Founding Circle',
      alt: 'Bandeja de plata con la tarjeta de Proyecto ALMA.',
    },
  },
  manifesto: {
    title: 'Manifiesto',
    paragraphs: [
      'Proyecto ALMA (Arte – Libertad – Mercado – Acción) es una plataforma creativa concebida para explorar el vínculo entre la cultura y las ideas de la libertad.',
      'Nuestro leitmotiv es conectar mundos y/o ámbitos que aparentan no tener vínculo alguno y desde allí explorar, potenciar y difundir la fuerza creativa y profundamente humana del liberalismo más allá del enfoque tradicional ideológico.',
      'En nuestra propuesta se funde lo conceptual, lo estético y lo experiencial bajo formatos detalladamente curados para nuestra comunidad.',
      'La libertad nos atraviesa integrándose de manera orgánica a nuestra cultura y todos sus vehículos: el cine, la riqueza, la tecnología, la belleza, la literatura, la moda, el diseño, el ocio, la fotografía, la arquitectura, el estilo de vida y las múltiples maneras en las que los individuos construyen y expresan significado. Bajo esa mirada, nuestro proyecto no es otro think tank, sino una plataforma de producción cultural e institucional.',
    ],
  },
  about: {
    title: 'About',
    paragraphs: [
      'Proyecto ALMA nace a partir de intereses y curiosidades compartidas por un grupo de amigos ubicados entre Argentina, Francia y Estados Unidos. De esa convergencia, a la vez, surgió un propósito: crear una plataforma para la experimentación y fusión de ideas, estéticas, disciplinas y experiencias vinculadas a la cultura contemporánea.',
      'Nuestra propuesta abarca lo conceptual, lo estético y lo experiencial, incorporando tanto la práctica curatorial como el enfoque estratégico en cada proyecto abordado.',
      'ALMA es una invitación a experimentar la libertad desde nuevas perspectivas.',
    ],
    teamLabel: 'Quiénes somos',
    photoSoon: 'Foto próximamente',
  },
  work: {
    title: 'Qué hacemos',
    events: 'Eventos temáticos & curados',
    term: 'Entremés',
    termText:
      'Nuestros entremeses son eventos pensados para reunir a la comunidad de ALMA en torno a una temática o eje de discusión a través de diversos formatos. Cada entremés está pensado desde lo conceptual, lo estético y lo experiencial, bajo propuestas que integran tanto la exploración creativa como la práctica curatorial y la visión estratégica.',
    items: [
      'Proyectos editoriales',
      'Gestión cultural e institucional',
      'Publicación de ensayos y artículos',
      'Networking building',
      'Proyectos interdisciplinarios',
      'Listas y recomendaciones curadas',
    ],
  },
  notFound: { title: 'No encontramos esta página.', back: 'Volver al inicio' },
};

const en: typeof es = {
  htmlLang: 'en',
  wordmark: 'ALMA Project',
  description:
    'An independent cultural platform exploring the link between culture and the ideas of freedom.',
  ui: {
    homeLabel: 'Proyecto ALMA, home',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    menu: 'Menu',
    mainNav: 'Main',
    language: 'Language',
    switchTo: 'Ver en español',
    prev: 'Previous photo',
    next: 'Next photo',
    gallery: 'Gallery',
    galleryTrack: 'Photographs. Use the arrow keys to move.',
    carousel: 'carousel',
    ofN: 'of',
  },
  menu: {
    home: 'Home',
    manifesto: 'Manifesto',
    about: 'About',
    work: 'What we do',
    essays: 'Essays & ideas',
    donate: 'Donate',
    contact: 'Get in touch',
  },
  home: {
    where: 'Argentina · France · United States',
    readManifesto: 'Read the manifesto',
    seeAll: 'See all',
    line: 'An invitation to look at <em>freedom</em> from new perspectives.',
    rooms: [
      { letter: 'A', rest: 'rt', line: 'Beauty is also an argument.', alt: 'Glasses, a bottle of wine and flowers on the table of an entremés.' },
      { letter: 'L', rest: 'iberty', line: 'It runs through us, without slogans.', alt: 'Guests talking under the lights of a patio at night.' },
      { letter: 'M', rest: 'arket', line: 'Connecting worlds that seem to have no link.', alt: 'Sweets with little Argentine flags served on a tray.' },
      { letter: 'A', rest: 'ction', line: 'We don’t just talk: we do it, as a community.', alt: 'The ALMA community toasting with sparklers.' },
    ],
    method: [
      { word: 'Concept', line: 'It all begins with a question.' },
      { word: 'Aesthetics', line: 'Ideas need a form.' },
      { word: 'Experience', line: 'Conversations need community.' },
    ],
    moment: {
      title: 'Entremés #004',
      line: 'A moment, a concept.',
      soon: 'Coming soon',
      alt: 'A tortoiseshell bag and a glass of wine on a stack of books.',
    },
    circle: {
      label: 'Founding Circle',
      title: 'A small group of people committed to an <em>independent</em> platform.',
      cta: 'Join',
      mailSubject: 'Founding Circle',
      alt: 'A silver tray with the Proyecto ALMA card.',
    },
  },
  manifesto: {
    title: 'Manifesto',
    paragraphs: [
      'Proyecto ALMA (Arte – Libertad – Mercado – Acción; Art – Liberty – Market – Action) is a creative platform conceived to explore the link between culture and the ideas of freedom.',
      'Our leitmotif is to connect worlds and fields that seem to have nothing in common, and from there to explore, strengthen and spread the creative and deeply human force of liberalism, beyond the traditional ideological approach.',
      'Our proposal fuses the conceptual, the aesthetic and the experiential, in formats carefully curated for our community.',
      'Freedom runs through us, blending organically into our culture and all its vehicles: film, wealth, technology, beauty, literature, fashion, design, leisure, photography, architecture, lifestyle, and the many ways in which individuals build and express meaning. From that standpoint, our project is not another think tank, but a platform for cultural and institutional production.',
    ],
  },
  about: {
    title: 'About',
    paragraphs: [
      'Proyecto ALMA was born from the shared interests and curiosities of a group of friends based between Argentina, France and the United States. From that convergence came a purpose: to create a platform for the experimentation and fusion of ideas, aesthetics, disciplines and experiences tied to contemporary culture.',
      'Our proposal spans the conceptual, the aesthetic and the experiential, bringing curatorial practice and a strategic approach to every project we take on.',
      'ALMA is an invitation to experience freedom from new perspectives.',
    ],
    teamLabel: 'Who we are',
    photoSoon: 'Photo coming soon',
  },
  work: {
    title: 'What we do',
    events: 'Themed & curated events',
    term: 'Entremés',
    termText:
      'Our entremeses are events designed to bring the ALMA community together around a theme or a line of discussion, in a variety of formats. Each entremés is conceived from the conceptual, the aesthetic and the experiential, through proposals that bring together creative exploration, curatorial practice and strategic vision.',
    items: [
      'Editorial projects',
      'Cultural & institutional management',
      'Publication of essays and articles',
      'Network building',
      'Interdisciplinary projects',
      'Curated lists & recommendations',
    ],
  },
  notFound: { title: 'We couldn’t find this page.', back: 'Back to home' },
};

export const copy = { es, en };
