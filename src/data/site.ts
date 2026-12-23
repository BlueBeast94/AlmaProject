/** Contact details, the hero photo and the people. The words themselves live in i18n.ts. */

export const site = {
  title: 'Proyecto ALMA',
  email: 'almaproyect.arg@gmail.com',
  instagram: 'https://www.instagram.com/almaproyect_arg/',
  whatsapp: 'https://wa.me/5493854893169',
};

/** The room revealed when the doors open in the hero. PLACEHOLDER (Unsplash id). */
export const hero = { photo: 'photo-1761409337593-4fd5a5ddf4e9' };

/**
 * PLACEHOLDER carousel photos (Unsplash ids).
 * These only show while src/assets/gallery/ is empty. See the README.
 */
export const gallery = [
  { id: 'photo-1638303322580-5e6aacd59c0d', alt: 'Naturaleza muerta con botellas y un drapeado.' },
  { id: 'photo-1784130299079-0b78f73fff23', alt: 'Techo barroco ornamentado.' },
  { id: 'photo-1491841651911-c44c30c34548', alt: 'Libros antiguos encuadernados en cuero.' },
  { id: 'photo-1731345356052-fa162523666d', alt: 'Azucarera de plata antigua.' },
  { id: 'photo-1527576539890-dfa815648363', alt: 'Edificios curvos vistos desde abajo.' },
  { id: 'photo-1508093989287-061d64de7324', alt: 'Vela encendida en la oscuridad.' },
];

/**
 * The people shown on /about.
 * Put each photo in src/assets/team/ and write its file name in `photo`.
 * Without a photo, a monogram placeholder shows.
 */
export const people: { name: string; photo?: string; es: string; en: string }[] = [
  { name: 'Agustina Sosa', photo: 'agsosa.jpeg', es: 'Founder, Directora Ejecutiva y Curadora de Proyectos', en: 'Founder, Executive Director and Project Curator' },
  { name: 'Eloy Vera', photo: 'eloyvera.jpeg', es: 'Co-Founder, Director de Comunicación y Editor', en: 'Co-Founder, Communications Director and Editor' },
  { name: 'Alan Francia', photo: 'alanfrancia.jpeg', es: 'Director de Estrategia y Planificación', en: 'Director of Strategy and Planning' },
];
