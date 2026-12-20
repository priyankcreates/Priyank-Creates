/**
 * CENTRALIZED PRODUCT MANAGEMENT — PRIYANK CREATES
 *
 * Edit this file to update product names, descriptions, features, prices,
 * demo video filenames, poster images, purchase messages, or availability.
 *
 * Currently configured with the exact three official products:
 * 1. Mythology Reel Creation
 * 2. Blender Story Shorts
 * 3. Stickman Animated Video Skill
 */

export type ProductAvailability = 'available' | 'coming_soon' | 'unavailable';

export interface DemoVideoItem {
  id: string;
  title: string;
  caption: string;
  src: string;
  poster: string;
  aspectRatio: '9:16' | '16:9';
  durationLabel?: string;
}

export type AccentThemeId = 'gold' | 'purple' | 'cyan';

export interface ProductAccentTheme {
  id: AccentThemeId;
  badgeClass: string;
  glowClass: string;
  borderHoverClass: string;
  buttonGradientClass: string;
  iconBgClass: string;
  dotColor: string;
}

export const ACCENT_THEMES: Record<AccentThemeId, ProductAccentTheme> = {
  gold: {
    id: 'gold',
    badgeClass: 'border-amber-400/30 bg-amber-500/10 text-amber-300',
    glowClass: 'from-amber-500/20 via-amber-400/5 to-transparent',
    borderHoverClass: 'hover:border-amber-400/45',
    buttonGradientClass:
      'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 hover:from-amber-400 hover:to-orange-400 shadow-lg shadow-amber-500/20',
    iconBgClass: 'bg-amber-500/15 text-amber-300 border-amber-400/25',
    dotColor: '#F59E0B',
  },
  purple: {
    id: 'purple',
    badgeClass: 'border-violet-400/30 bg-violet-500/10 text-violet-300',
    glowClass: 'from-violet-500/20 via-blue-500/10 to-transparent',
    borderHoverClass: 'hover:border-violet-400/45',
    buttonGradientClass:
      'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white hover:from-violet-400 hover:to-blue-400 shadow-lg shadow-violet-500/25',
    iconBgClass: 'bg-violet-500/15 text-violet-300 border-violet-400/25',
    dotColor: '#8B5CF6',
  },
  cyan: {
    id: 'cyan',
    badgeClass: 'border-cyan-400/30 bg-cyan-500/10 text-cyan-300',
    glowClass: 'from-cyan-500/20 via-blue-500/10 to-transparent',
    borderHoverClass: 'hover:border-cyan-400/45',
    buttonGradientClass:
      'bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] text-slate-950 hover:from-blue-400 hover:to-cyan-300 shadow-lg shadow-cyan-500/20',
    iconBgClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/25',
    dotColor: '#22D3EE',
  },
};

export interface Product {
  id: string;
  name: string;
  cardTitle: string;
  slug: string;
  price: number;
  originalPrice: number;
  discountLabel: string;
  offerBadge: string;
  priceLabel: string;
  category: string;
  highlight?: string;
  shortDescription: string;
  description: string;
  howItWorks: string[];
  features: string[];
  benefits: string[];
  whatYouGet: string[];
  videoFormats?: string[];
  videoStyles?: string[];
  compatibility: string[];
  dailyTarget: string;
  importantNote?: string;
  demoVideos: DemoVideoItem[];
  demoPlaceholderNote?: string;
  purchaseMessage: string;
  ctaLabel: string;
  secondaryCtaLabel: string;
  accentColor: ProductAccentTheme;
  availability: ProductAvailability;
}

export const PRODUCTS: Product[] = [
  {
    id: 'mythology-reel-creation',
    name: 'Mythology Reel Skill',
    cardTitle: 'Mythology Reel Skill',
    slug: 'mythology-reel-creation',
    price: 99,
    originalPrice: 499,
    discountLabel: '80% OFF',
    offerBadge: 'Special Launch Offer',
    priceLabel: '₹99 Special Launch Price (Reg. ₹499)',
    category: 'AI Video Creation Skill',
    highlight: 'AI Skill to Create Hindu Mythology Reels & Shorts',
    shortDescription:
      'Get this AI skill to create engaging, cinematic Hindu mythology Instagram Reels and YouTube Shorts without manually editing everything.',
    description:
      'Turn any Hindu mythology story idea or voiceover into a cinematic mythological video. Antigravity writes the script, creates divine characters, builds detailed mythological environments, generates cinematic 3D scenes with dramatic lighting, smooth transitions, and engaging captions, then renders a crisp 9:16 video. Seamlessly accessible on both PC and mobile, giving you the flexibility to create content anytime, anywhere.\n\nNo paid Claude plan, no API keys, no AI video generators.',
    howItWorks: [
      'Add the skill to a supported AI agent.',
      'Enter your mythology topic or script.',
      'Follow the AI-assisted video creation workflow.',
      'Create your mythology video.',
    ],
    features: [
      'AI-based video creation workflow',
      'Mythology topic and script-driven storytelling',
      'Cinematic temple & mythological scene direction',
      'Guidance for compatible AI tools',
      'Vertical 9:16 Reels & Shorts formatting',
      'Beginner-friendly step-by-step workflow',
    ],
    benefits: [
      'Create Hindu mythology Reels and Shorts without manually handling the entire video editing process.',
      'Approximately 3–4 videos daily as a target, depending on workflow and AI tool usage limits.',
      'Compatible free AI tools may help reduce additional video creation costs (free tool usage limits apply).',
    ],
    whatYouGet: [
      'Mythology Reel Creation Skill',
      'AI-based video creation workflow',
      'Mythology video creation assistance',
      'Guidance for compatible AI tools',
    ],
    compatibility: [
      'Claude AI',
      'Google Antigravity',
      'Muse AI',
      'Other compatible AI agents',
    ],
    dailyTarget:
      'Approximately 3–4 videos daily as a target, depending on workflow and AI tool usage limits. Compatible free AI tools may help reduce additional video creation costs. Free tool usage limits apply.',
    importantNote:
      'Output volume and reach depend on AI tool usage limits, workflow setup, content quality, and platform behavior.',
    demoVideos: [
      {
        id: 'follow-karlo-please',
        title: 'Follow Karlo Please – Mythology Reel Sample',
        caption: 'Sample storytelling reel you can create using the Mythology Reel Skill.',
        src: '/videos/mythology/Follow Karlo Pleas.mp4',
        poster: '/posters/follow-karlo-please.jpg',
        aspectRatio: '9:16',
        durationLabel: '00:48',
      },
      {
        id: 'kedarnath-panch-kedar',
        title: 'Kedarnath & Panch Kedar – Mythology Reel Sample',
        caption: 'Sample Hindu mythology storytelling reel you can create using the Mythology Reel Skill.',
        src: '/videos/mythology/Kedarnath_Panch_Kedar.mp4',
        poster: '/posters/kedarnath-panch-kedar.jpg',
        aspectRatio: '9:16',
        durationLabel: '01:07',
      },
    ],
    purchaseMessage:
      'Hi Priyank! I am interested in purchasing the Mythology Reel Skill for ₹99. Please share the payment instructions.',
    ctaLabel: 'Get Mythology Reel Skill – ₹99',
    secondaryCtaLabel: 'Watch Mythology Demo',
    accentColor: {
      id: 'gold',
      badgeClass: 'border-amber-400/30 bg-amber-500/10 text-amber-300',
      glowClass: 'from-amber-500/20 via-amber-400/5 to-transparent',
      borderHoverClass: 'hover:border-amber-400/45',
      buttonGradientClass:
        'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 hover:from-amber-400 hover:to-orange-400 shadow-lg shadow-amber-500/20',
      iconBgClass: 'bg-amber-500/15 text-amber-300 border-amber-400/25',
      dotColor: '#F59E0B',
    },
    availability: 'available',
  },
  {
    id: 'blender-story-shorts',
    name: 'Blender Story Shorts Skill',
    cardTitle: 'Blender Story Shorts Skill',
    slug: 'blender-story-shorts',
    price: 99,
    originalPrice: 499,
    discountLabel: '80% OFF',
    offerBadge: 'Special Launch Offer',
    priceLabel: '₹99 Special Launch Price (Reg. ₹499)',
    category: 'AI 3D Animation Skill',
    highlight: 'AI Skill to Create Complete 3D Animated Story Videos',
    shortDescription:
      'Get this AI skill to create cinematic 3D animated story videos—from Claude AI script and local voice to ForgeGUI, 43 animations, and Blender rendering.',
    description:
      'Turn any story idea or voiceover into a stunning Blender-style 3D animated video. Antigravity writes the script, creates custom 3D characters, builds detailed environments, generates animated scenes with cinematic camera movements, realistic lighting, smooth transitions, and captions, then renders a crisp 9:16 video. Seamlessly accessible on both PC and mobile, giving you the flexibility to create content anytime, anywhere.\n\nNo paid Claude plan, no API keys, no AI video generators.',
    howItWorks: [
      'Claude AI automatically generates the story and script.',
      'Voice generation takes place locally on the computer.',
      'ForgeGUI creates 3D characters and props.',
      'Use 43 included character animations.',
      'Blender rendering creates the animated video.',
      'Final editing adds captions, background music, and sound effects.',
    ],
    features: [
      'AI story generation',
      'Script writing workflow',
      'Local voice generation',
      'ForgeGUI character creation',
      'Prop creation workflow',
      '43 included character animations',
      'Blender rendering workflow',
      'Caption integration',
      'Background music',
      'Sound effects',
    ],
    benefits: [
      'The workflow is designed to minimize the need for manually operating Blender throughout the entire video creation process.',
      'Create vertical 9:16 Reels and Shorts, landscape YouTube videos, and long-form 3D animated stories.',
      'Approximately 3–4 videos daily as a target, depending on computer performance, rendering time, and AI usage limits.',
    ],
    whatYouGet: [
      'Blender Story Shorts Skill',
      'Complete AI-powered 3D animation workflow',
      'Story and script generation assistance',
      'Character and prop creation workflow',
      '43 included character animations',
      'Voice generation workflow',
      'Automatic rendering workflow',
      'Final editing workflow',
    ],
    videoFormats: [
      'Vertical 9:16 Instagram Reels',
      'YouTube Shorts',
      'Landscape YouTube videos',
      'Long-form 3D animated stories',
      'Different video durations',
    ],
    compatibility: [
      'Claude AI',
      'Google Antigravity',
      'Other compatible AI agents and required software',
    ],
    dailyTarget:
      'Approximately 3–4 videos daily as a target, depending on computer performance, rendering time, and AI usage limits.',
    demoVideos: [
      {
        id: 'blender-hold-in-a-sneeze',
        title: 'Hold In A Sneeze – Blender Story Shorts Skill Sample',
        caption: 'Sample animated short showing what you can create using the Blender Story Shorts Skill (video + audio).',
        src: '/videos/blender/Faceless-Short-Hold-In-A-Sneeze.mp4',
        poster: '/posters/blender-hold-in-a-sneeze.jpg',
        aspectRatio: '9:16',
        durationLabel: '00:35',
      },
      {
        id: 'blender-face-mites',
        title: 'Face Mites – Blender Story Shorts Skill Sample',
        caption: 'Sample animated explainer short showing what you can create using the Blender Story Shorts Skill (video + audio).',
        src: '/videos/blender/Faceless-Short-Face-Mites.mp4',
        poster: '/posters/blender-face-mites.jpg',
        aspectRatio: '9:16',
        durationLabel: '00:38',
      },
    ],
    purchaseMessage:
      'Hi Priyank! I am interested in purchasing the Blender Story Shorts Skill for ₹99. Please share the payment instructions.',
    ctaLabel: 'Get Blender Story Shorts Skill – ₹99',
    secondaryCtaLabel: 'Watch Blender Demo',
    accentColor: {
      id: 'purple',
      badgeClass: 'border-violet-400/30 bg-violet-500/10 text-violet-300',
      glowClass: 'from-violet-500/20 via-blue-500/10 to-transparent',
      borderHoverClass: 'hover:border-violet-400/45',
      buttonGradientClass:
        'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white hover:from-violet-400 hover:to-blue-400 shadow-lg shadow-violet-500/25',
      iconBgClass: 'bg-violet-500/15 text-violet-300 border-violet-400/25',
      dotColor: '#8B5CF6',
    },
    availability: 'available',
  },
  {
    id: 'faceless-shorts',
    name: 'Stickman Animated Video Skill',
    cardTitle: 'Stickman Animated Video Skill',
    slug: 'faceless-shorts',
    price: 99,
    originalPrice: 499,
    discountLabel: '80% OFF',
    offerBadge: 'Special Launch Offer',
    priceLabel: '₹99 Special Launch Price (Reg. ₹499)',
    category: 'AI Stickman Video Skill',
    highlight: 'AI Skill: Give a Topic, Create a Stickman Animated Video',
    shortDescription:
      'Get this AI skill to create engaging narrated and animated Stickman YouTube Shorts and Instagram Reels without showing your face.',
    description:
      'Turn any story idea or voiceover into a complete faceless storytelling video. Antigravity writes the script, generates scene-by-scene visuals, creates engaging storytelling sequences, adds AI voiceovers, background music, smooth transitions, and attention-grabbing captions, then renders a crisp 9:16 video. Seamlessly accessible on both PC and mobile, giving you the flexibility to create content anytime, anywhere.\n\nNo paid Claude plan, no API keys, no AI video generators.',
    howItWorks: [
      'Enter a video topic.',
      'AI generates an engaging script.',
      'Create narration and voiceover.',
      'Generate relevant visuals and animations.',
      'Combine the elements into a complete Short.',
    ],
    features: [
      'Topic-to-Short AI-powered workflow',
      'Automatic script generation workflow',
      'Voiceover & narration generation workflow',
      'Animation and visual creation workflow',
      'Five distinct creative video styles',
      'Complete Short assembly assistance',
    ],
    benefits: [
      'Create engaging narrated and animated Stickman Shorts and Reels without ever showing your face on camera.',
      'Switch across five distinct visual storytelling styles for survival, explainer, or educational niches.',
      'Approximately 3–4 videos daily as a target, depending on AI tool usage limits, rendering time, and system performance.',
    ],
    whatYouGet: [
      'Stickman Animated Video Skill',
      'AI-powered video creation workflow',
      'Automatic script generation workflow',
      'Voiceover generation workflow',
      'Animation and visual creation workflow',
      'Five creative video styles',
      'Complete Short creation assistance',
    ],
    videoStyles: [
      'Inked Survival Stories',
      '3D Animated Explainers',
      'Cinematic Storytelling',
      'Illustrated Narration',
      'Engaging Educational Visuals',
    ],
    compatibility: [
      'Claude AI',
      'Google Antigravity',
      'Muse AI',
      'Other compatible AI agents',
    ],
    dailyTarget:
      'Approximately 3–4 videos daily as a target, depending on AI tool usage limits, rendering time, and system performance. Compatible free AI tools may help reduce additional video creation costs. Free usage limits apply.',
    demoVideos: [
      {
        id: 'faceless-emu-war',
        title: 'The Great Emu War (1932) – Stickman Animated Video Skill Sample',
        caption: 'Sample narrated short you can create using the Stickman Animated Video Skill (9:16 vertical format).',
        src: '/videos/faceless/d195ebb7-f242-42b8-96fa-187000aba287.mp4',
        poster: '/posters/faceless-emu-war.jpg',
        aspectRatio: '9:16',
        durationLabel: '00:27',
      },
      {
        id: 'faceless-project-pigeon',
        title: 'Project Pigeon – Stickman Animated Video Skill Sample',
        caption: 'Sample animated storytelling short you can create using the Stickman Animated Video Skill (video + audio).',
        src: '/videos/faceless/Project-Pigeon.mp4',
        poster: '/posters/project-pigeon.jpg',
        aspectRatio: '9:16',
        durationLabel: '00:30',
      },
    ],
    purchaseMessage:
      'Hi Priyank! I am interested in purchasing the Stickman Animated Video Skill for ₹99. Please share the payment instructions.',
    ctaLabel: 'Get Stickman Animated Video Skill – ₹99',
    secondaryCtaLabel: 'Watch Stickman Demo',
    accentColor: {
      id: 'cyan',
      badgeClass: 'border-cyan-400/30 bg-cyan-500/10 text-cyan-300',
      glowClass: 'from-cyan-500/20 via-blue-500/10 to-transparent',
      borderHoverClass: 'hover:border-cyan-400/45',
      buttonGradientClass:
        'bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] text-slate-950 hover:from-blue-400 hover:to-cyan-300 shadow-lg shadow-cyan-500/20',
      iconBgClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/25',
      dotColor: '#22D3EE',
    },
    availability: 'available',
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getRelatedProducts(currentSlug: string): Product[] {
  return PRODUCTS.filter((product) => product.slug !== currentSlug);
}
