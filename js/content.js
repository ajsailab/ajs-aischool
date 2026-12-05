/* =====================================================================
   AJS AI SCHOOL — WEBSITE CONTENT
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to change words, prices,
   links or projects. Save the file and refresh the browser.

   Rules:
   - Keep the quotes '...' around text.
   - Keep the commas at the end of lines.
   - File paths are relative to the website folder (index.html).
   See EDIT-GUIDE.md for step-by-step examples.
   ===================================================================== */

window.SITE = {

  /* ---------- BRAND ---------- */
  brand: {
    name: 'Arun Joseph Sabu',
    school: 'AJS AI School',
    logo: 'assets/logo/ajs-logo.png',      // full logo (blob + AJS + AI SCHOOL)
    mark: 'assets/logo/ajs-mark.png',      // blob mark only (preloader)
  },

  /* ---------- CONTACT (used everywhere on the site) ---------- */
  contact: {
    email: 'arunjosephsabu1@gmail.com',
    whatsappNumber: '918921839804',         // country code + number, no + or spaces
    phoneDisplay: '8921839804',
    phoneTel: '+918921839804',
    instagramHandle: '@ajs_aischool',
    instagramUrl: 'https://www.instagram.com/ajs_aischool/',
    whatsappDefaultMessage: 'Hi Arun, I saw your website and want to talk about a project.',
  },

  /* ---------- HOMEPAGE VIDEO ---------- */
  hero: {
    video: 'assets/hero/lift.mp4',
    poster: 'assets/hero/lift-first.webp',
    label: 'ARUN JOSEPH SABU',
    line: 'AI ADS · AI FILMS · AI ACADEMY',
    textDelay: 2.2,                          // seconds — text appears as the lift doors open
  },

  /* ---------- CONCEPT / CREATE / PRODUCE ---------- */
  services: {
    words: [
      { word: 'CONCEPT', image: 'assets/refs/svc-concept.webp' },
      { word: 'CREATE',  image: 'assets/refs/svc-create.webp' },
      { word: 'PRODUCE', image: 'assets/refs/svc-produce.webp' },
    ],
    chips: ['AI Advertisements', 'AI Video Creation', 'AI Mentorship'],
  },

  /* ---------- PORTFOLIO ----------
     type:   'video' or 'image'
     shape:  'tall' (vertical 9:16 / posters), 'wide' (16:9), 'square'
     category must match one of the filters below (except 'All').
     For videos: src = full video (with sound), preview = short silent loop,
                 poster = still image shown before it plays.            */
  works: {
    title: 'SELECTED WORK',
    filters: ['All', 'Ads', 'Films', 'Brand', 'Motion'],
    items: [
      { title: 'The Last Walk', client: 'Bata', category: 'Films', type: 'video', shape: 'tall',
        src: 'assets/videos/bata-last-walk.mp4', preview: 'assets/videos/bata-last-walk-preview.mp4', poster: 'assets/works/bata-last-walk-poster.webp' },

      { title: 'Made Inside Arcads', client: 'Spec Ad', category: 'Ads', type: 'video', shape: 'wide',
        src: 'assets/videos/arcads-cleopatra.mp4', preview: 'assets/videos/arcads-cleopatra-preview.mp4', poster: 'assets/works/arcads-cleopatra-poster.webp' },

      { title: 'Tropical Delight', client: 'Falooda Club', category: 'Ads', type: 'video', shape: 'tall',
        src: 'assets/videos/falooda-club.mp4', preview: 'assets/videos/falooda-club-preview.mp4', poster: 'assets/works/falooda-club-poster.webp' },

      { title: 'Sentinali', client: 'AJS Pictures', category: 'Films', type: 'image', shape: 'tall',
        src: 'assets/works/sentinali.webp' },

      { title: 'Happiness… One Bite Away', client: 'Bait Al Kanafa Restaurant', category: 'Ads', type: 'image', shape: 'tall',
        src: 'assets/works/bait-al-kanafa-happiness.webp' },

      { title: 'Gentle Cleanser', client: 'Celesta Glow', category: 'Brand', type: 'video', shape: 'wide',
        src: 'assets/videos/celesta-cleanser.mp4', preview: 'assets/videos/celesta-cleanser-preview.mp4', poster: 'assets/works/celesta-cleanser-poster.webp' },

      { title: 'And I\'m Out Too.', client: 'Celesta Glow', category: 'Brand', type: 'image', shape: 'tall',
        src: 'assets/works/celesta-out-too.webp' },

      { title: 'Subway', client: 'AI Character Reel', category: 'Films', type: 'video', shape: 'tall',
        src: 'assets/videos/subway-character.mp4', preview: 'assets/videos/subway-character-preview.mp4', poster: 'assets/works/subway-character-poster.webp' },

      { title: 'Monk Mode', client: 'AI Comedy Short', category: 'Films', type: 'video', shape: 'wide',
        src: 'assets/videos/monks-party.mp4', preview: 'assets/videos/monks-party-preview.mp4', poster: 'assets/works/monks-party-poster.webp' },

      { title: 'Mustang 429', client: 'Concept Car', category: 'Ads', type: 'image', shape: 'tall',
        src: 'assets/works/mustang-429.webp' },

      { title: 'Luqaimat Honey', client: 'Bait Al Kanafa Restaurant', category: 'Ads', type: 'image', shape: 'tall',
        src: 'assets/works/bait-al-kanafa-luqaimat.webp' },

      { title: 'AJS Ad School Promo', client: 'AJS AI School', category: 'Brand', type: 'video', shape: 'wide',
        src: 'assets/videos/ajs-ad-school-promo.mp4', preview: 'assets/videos/ajs-ad-school-promo-preview.mp4', poster: 'assets/works/ajs-ad-school-promo-poster.webp' },

      { title: 'Chess Café', client: 'AI Character Reel', category: 'Films', type: 'video', shape: 'tall',
        src: 'assets/videos/chess-cafe.mp4', preview: 'assets/videos/chess-cafe-preview.mp4', poster: 'assets/works/chess-cafe-poster.webp' },

      { title: 'Daily Defense SPF 50', client: 'Celesta Glow', category: 'Brand', type: 'image', shape: 'tall',
        src: 'assets/works/celesta-spf50.webp' },

      { title: 'BUBLEE', client: 'Logo Reveal', category: 'Motion', type: 'video', shape: 'tall',
        src: 'assets/videos/bublee.mp4', preview: 'assets/videos/bublee-preview.mp4', poster: 'assets/works/bublee-poster.webp' },

      { title: 'Monks on the Road', client: 'AI Comedy Short', category: 'Films', type: 'video', shape: 'wide',
        src: 'assets/videos/monks-road-trip.mp4', preview: 'assets/videos/monks-road-trip-preview.mp4', poster: 'assets/works/monks-road-trip-poster.webp' },

      { title: 'Less Tired. More You.', client: 'Skincare', category: 'Brand', type: 'image', shape: 'tall',
        src: 'assets/works/less-tired.webp' },

      { title: 'Mango', client: 'Product Visual', category: 'Ads', type: 'image', shape: 'tall',
        src: 'assets/works/mango.webp' },

      { title: 'The Last Walk — Still', client: 'Bata', category: 'Films', type: 'image', shape: 'wide',
        src: 'assets/works/bata-still.webp' },

      { title: 'Sadya', client: 'Sketch × Photo Concept', category: 'Ads', type: 'image', shape: 'tall',
        src: 'assets/works/sadya.webp' },

      { title: 'Arena', client: 'Spec Ad', category: 'Ads', type: 'video', shape: 'wide',
        src: 'assets/videos/arcads-arena.mp4', preview: 'assets/videos/arcads-arena-preview.mp4', poster: 'assets/works/arcads-arena-poster.webp' },

      { title: 'Dermatologist Explainer', client: 'Celesta Glow', category: 'Brand', type: 'image', shape: 'tall',
        src: 'assets/works/dermatologist.webp' },
    ],
  },

  /* ---------- FILM STRIP INTERLUDE ---------- */
  process: {
    label: 'PROMPT  →  FRAME  →  FILM',
  },

  /* ---------- ACADEMY ---------- */
  academy: {
    title: 'THE ACADEMY',
    subtitle: 'Learn AI video and advertising.',
    backdrop: 'assets/refs/academy-statue.webp',
    courses: [
      {
        tag: 'Online Masterclass',
        title: 'AI Video Creation Masterclass',
        price: '₹499',
        badge: '8 online modules',
        chips: ['Image generation', 'Image-to-video', 'Text-to-video', 'Consistency', 'Camera moves', 'Voice & music', 'Reel editing'],
        seats: 0,                             // 0 = no seat dots
        cta: 'Enroll',
        whatsappMessage: 'Hi Arun, I want to join the AI Video Creation Masterclass (₹499).',
      },
      {
        tag: 'Advanced · Live',
        title: 'AI Advertisement & Video Production',
        price: '₹2,499',
        badge: 'Live · Interactive · Limited to 10 members',
        chips: ['Ad concepts', 'Cinematic shots', 'Product consistency', 'Sound & edit', 'Client delivery'],
        seats: 10,                            // shows 10 glowing seat dots
        cta: 'Enroll',
        whatsappMessage: 'Hi Arun, I want to join the AI Advertisement & Video Production Live Class (₹2,499).',
      },
    ],
    follow: 'Follow @ajs_aischool for AI tips',
  },

  /* ---------- ABOUT ---------- */
  about: {
    name: 'ARUN JOSEPH SABU',
    line: 'AI advertising. AI filmmaking. Mentorship.',
    portrait: 'assets/portrait/arun.webp',
  },

  /* ---------- CONTACT SECTION ---------- */
  contactSection: {
    title: 'LET\'S CREATE.',
  },

  footer: {
    copyright: '© 2026 AJS AI School',
  },
};
