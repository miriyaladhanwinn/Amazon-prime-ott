// ═══════════════════════════════════════════════
//  PRIME OTT — GLOBAL DATA STORE
// ═══════════════════════════════════════════════

const MOVIES = [
  {
    id: 1, title: 'KGF Chapter 2', img: 'assets/kgf.jpg', video: 'kgf.mp4',
    year: 2022, rating: 8.4, genre: 'Action', duration: '2h 48m', language: 'Kannada',
    director: 'Prashanth Neel', cast: ['Yash', 'Sanjay Dutt', 'Raveena Tandon'],
    badge: '🔥 Hot', premium: false, new: false,
    chapters: [
      { time: 0,    label: 'Opening' },
      { time: 210,  label: 'Rocky Returns' },
      { time: 600,  label: 'Confrontation' },
      { time: 1200, label: 'Final Battle' },
    ],
    desc: "Rocky's rise to power continues in the gold mines of Kolar. An epic saga of ambition, love and revenge against all odds.",
    trailer: null
  },
  {
    id: 2, title: 'RRR', img: 'assets/rrr.jpg', video: 'rrr.mp4',
    year: 2022, rating: 8.0, genre: 'Drama', duration: '3h 7m', language: 'Telugu',
    director: 'SS Rajamouli', cast: ['Ram Charan', 'Jr NTR', 'Alia Bhatt'],
    badge: 'Top Pick', premium: false, new: false,
    chapters: [
      { time: 0,   label: 'Prologue' },
      { time: 300, label: 'Meeting' },
      { time: 900, label: 'Friendship' },
      { time: 1500, label: 'Climax' },
    ],
    desc: 'A fictional story about two legendary revolutionaries and their journey far from home before they began to fight for their country in 1920s India.',
    trailer: null
  },
  {
    id: 3, title: 'Leo', img: 'assets/leo.jpg', video: 'leo.mp4',
    year: 2023, rating: 7.1, genre: 'Thriller', duration: '2h 44m', language: 'Tamil',
    director: 'Lokesh Kanagaraj', cast: ['Vijay', 'Trisha', 'Sanjay Dutt'],
    badge: null, premium: true, new: false,
    chapters: [
      { time: 0,   label: 'Peaceful Life' },
      { time: 400, label: 'First Attack' },
      { time: 800, label: 'The Truth' },
    ],
    desc: 'A mild-mannered man runs a cafe in Theog when his peaceful life is disrupted by criminals who mistake him for someone else.',
    trailer: null
  },
  {
    id: 4, title: 'Pushpa', img: 'assets/pushpa.jpg', video: 'pushpa.mp4',
    year: 2021, rating: 7.6, genre: 'Action', duration: '2h 59m', language: 'Telugu',
    director: 'Sukumar', cast: ['Allu Arjun', 'Rashmika Mandanna', 'Fahadh Faasil'],
    badge: null, premium: false, new: false,
    chapters: [
      { time: 0,   label: 'Beginning' },
      { time: 500, label: 'Rise' },
      { time: 1000, label: 'Power' },
    ],
    desc: 'A laborer rises through the ranks of a red sandalwood smuggling syndicate, clashing with a ruthless police officer determined to stop him.',
    trailer: null
  },
  {
    id: 5, title: 'Jailer', img: 'assets/jailer.jpg', video: 'jailer.mp4',
    year: 2023, rating: 7.3, genre: 'Drama', duration: '2h 48m', language: 'Tamil',
    director: 'Nelson Dilipkumar', cast: ['Rajinikanth', 'Tamannaah', 'Ramya Krishnan'],
    badge: null, premium: true, new: true,
    chapters: [
      { time: 0,   label: 'Retirement' },
      { time: 350, label: 'Discovery' },
      { time: 900, label: 'Hunt' },
    ],
    desc: "A retired jailer embarks on a dangerous mission to find and punish his son's killers, revealing his fearsome past.",
    trailer: null
  },
  {
    id: 6, title: 'Vikram', img: 'assets/vikram.jpg', video: 'vikram.mp4',
    year: 2022, rating: 8.4, genre: 'Thriller', duration: '2h 54m', language: 'Tamil',
    director: 'Lokesh Kanagaraj', cast: ['Kamal Haasan', 'Vijay Sethupathi', 'Fahadh Faasil'],
    badge: '⭐ Top Rated', premium: false, new: false,
    chapters: [
      { time: 0,   label: 'The Case' },
      { time: 400, label: 'First Lead' },
      { time: 900, label: 'Revelation' },
      { time: 1400, label: 'Showdown' },
    ],
    desc: 'A special agent is tasked with identifying and neutralizing a vigilante serial killer targeting police officers in Chennai.',
    trailer: null
  },
];

const PLANS = [
  {
    id: 'free', name: 'Free', price: 0, period: 'forever',
    features: ['480p streaming', '1 screen', 'With ads', 'Limited library'],
    color: '#5a6e7e', cta: 'Current Plan'
  },
  {
    id: 'basic', name: 'Basic', price: 99, period: 'month',
    features: ['720p HD streaming', '1 screen', 'Ad-free', 'Full library'],
    color: '#00d4e8', cta: 'Subscribe'
  },
  {
    id: 'premium', name: 'Premium', price: 299, period: 'month',
    features: ['4K Ultra HD', '4 screens', 'Ad-free', 'Downloads', 'Dolby Atmos', 'Early access'],
    color: '#ffd700', cta: 'Go Premium', popular: true
  },
];

const LANGUAGES = ['All', 'Hindi', 'Tamil', 'Telugu', 'Kannada', 'Malayalam'];
const GENRES    = ['All', 'Action', 'Drama', 'Thriller', 'Comedy', 'Romance'];

// ── Storage helpers ──
const Store = {
  get: (k, def = null) => { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch { return def; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del: (k)    => localStorage.removeItem(k),
};

// ── Auth helpers ──
const Auth = {
  isLoggedIn: () => Store.get('primeLoggedIn') === true,
  user:       () => Store.get('primeUser', {}),
  name:       () => Store.get('primeUserName', 'User'),
  plan:       () => Store.get('primePlan', 'free'),
  guard:      () => { if (!Auth.isLoggedIn()) { window.location.href = 'login.html'; return false; } return true; },
  logout:     () => { Store.del('primeLoggedIn'); window.location.href = 'login.html'; },
};
