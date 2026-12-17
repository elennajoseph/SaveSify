import type { MediaToolKind } from '@/lib/url-validator';

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface ToolQuestionSection {
  heading: string;
  paragraphs: string[];
}

export interface ToolPageData {
  slug: string;
  kind: MediaToolKind;
  tabLabel: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  directAnswer: string;
  sampleUrl: string;
  inputPlaceholder: string;
  sections: ToolQuestionSection[];
  deviceSteps: {
    device: 'iPhone & iPad' | 'Android' | 'Windows & Mac';
    steps: string[];
  }[];
  canDo: string[];
  cannotDo: string[];
  faqs: FaqEntry[];
  relatedLinks: { label: string; href: string }[];
}

export const TOOL_TABS: {
  kind: MediaToolKind;
  label: string;
  href: string;
  sampleUrl: string;
}[] = [
  {
    kind: 'video',
    label: 'Video',
    href: '/instagram-video-downloader',
    sampleUrl: 'https://www.instagram.com/p/DEMO_VIDEO_2026/',
  },
  {
    kind: 'reels',
    label: 'Reels',
    href: '/instagram-reels-downloader',
    sampleUrl: 'https://www.instagram.com/reel/DEMO_REEL_2026/',
  },
  {
    kind: 'photo',
    label: 'Photo & Carousel',
    href: '/instagram-photo-downloader',
    sampleUrl: 'https://www.instagram.com/p/DEMO_CAROUSEL_2026/',
  },
  {
    kind: 'story',
    label: 'Story & Highlights',
    href: '/instagram-story-downloader',
    sampleUrl: 'https://www.instagram.com/stories/public_creator_demo/3901283/',
  },
  {
    kind: 'profile_picture',
    label: 'Profile Picture',
    href: '/instagram-profile-picture-downloader',
    sampleUrl: 'https://www.instagram.com/public_creator_demo/',
  },
];

export const TOOL_PAGES: Record<string, ToolPageData> = {
  'instagram-video-downloader': {
    slug: 'instagram-video-downloader',
    kind: 'video',
    tabLabel: 'Video',
    seoTitle: 'Instagram Video Downloader for Public Posts | Savesify',
    seoDescription:
      'Save public Instagram video posts you own or have permission to archive in standard MP4 format with no login or stored files.',
    h1: 'Instagram Video Downloader for Public Posts',
    directAnswer:
      'Savesify lets you inspect and save public Instagram video posts that you own or have permission to archive without logging in. Paste a public instagram.com post or video link above to verify availability, review the preview card, and save an MP4 copy directly to your device.',
    sampleUrl: 'https://www.instagram.com/p/DEMO_VIDEO_2026/',
    inputPlaceholder: 'Paste a public instagram.com/p/... or /tv/... video link',
    sections: [
      {
        heading: 'How does the public Instagram video tool work?',
        paragraphs: [
          'When you submit an instagram.com/p/ or instagram.com/tv/ link, Savesify strips tracking query strings, checks the URL against our rightsholder removal blocklist, and asks our configured MediaProvider whether the post is publicly accessible.',
          'Because this server ships in safe Demo Preview mode by default, sample lookups demonstrate the exact validation, caching, and download confirmation flow without scraping private endpoints or storing any video files on disk.',
        ],
      },
      {
        heading: 'Why does Savesify refuse private or login-walled videos?',
        paragraphs: [
          'Instagram restricts access to videos from private accounts, age-gated profiles, and regional blocks behind authenticated sessions. Savesify never accepts user passwords, browser cookies, or session tokens, so any video requiring sign-in is declined with a clear explanation.',
          'Focusing strictly on public posts protects account security and aligns with responsible archiving practices for creators, brand managers, and educators.',
        ],
      },
      {
        heading: 'Which video resolutions and containers are supported?',
        paragraphs: [
          'Standard public feed videos are presented in widely compatible H.264 MP4 containers matching the highest public resolution exposed for that post, typically 1080px wide for landscape or 4:5 portrait clips.',
          'Savesify does not re-encode videos on the server or extract standalone MP3 tracks from copyrighted background music.',
        ],
      },
    ],
    deviceSteps: [
      {
        device: 'iPhone & iPad',
        steps: [
          'Open the public Instagram video post in the Instagram app, tap Share, and choose Copy Link.',
          'Open Safari on iOS, paste the link into Savesify, and tap Fetch Media Info.',
          'Confirm the responsible-use check, tap Download, and find your saved file inside the Files app under Downloads.',
        ],
      },
      {
        device: 'Android',
        steps: [
          'Tap the Share icon on the public video post and select Copy link.',
          'Open Chrome or Firefox, paste the URL into Savesify, and review the preview card.',
          'Confirm permission and tap Download to store the file in your Android Downloads folder.',
        ],
      },
      {
        device: 'Windows & Mac',
        steps: [
          'Copy the address bar URL from a public instagram.com/p/ or /tv/ page in your desktop browser.',
          'Paste the URL into the input box above and press Enter.',
          'Confirm your rights or permission, then save the file directly to your desktop Downloads directory.',
        ],
      },
    ],
    canDo: [
      'Validate public instagram.com/p/ and /tv/ links before lookup',
      'Present MP4 video metadata and file dimensions cleanly',
      'Cache short-lived metadata for up to 6 hours to avoid repeat requests',
      'Respect rightsholder removal blocklists automatically',
    ],
    cannotDo: [
      'Access videos from private Instagram accounts or Close Friends lists',
      'Bypass login prompts, regional locks, or platform rate limits',
      'Extract audio-only MP3 files from licensed music tracks',
      'Store downloaded video files on Savesify servers',
    ],
    faqs: [
      {
        question: 'Do I need an Instagram account to save a public video?',
        answer:
          'No. Savesify never asks you to sign in or share Instagram cookies. It only inspects public links that you own or have permission to save.',
      },
      {
        question: 'Does Savesify keep a copy of the videos I check?',
        answer:
          'No. Savesify never stores media files on its servers. Short-lived metadata may be cached in Redis for at most 6 hours to keep lookups responsive.',
      },
      {
        question: 'Why did my video link return a login-required notice?',
        answer:
          'Instagram sometimes requires authentication for certain posts based on account privacy, age restrictions, or regional rules. When that happens, Savesify stops immediately and refuses the lookup.',
      },
      {
        question: 'Can I download multiple videos at once?',
        answer:
          'No. Savesify processes one public URL at a time with per-IP rate limiting so requests remain predictable and respectful.',
      },
      {
        question: 'What if a creator asks to block their videos from Savesify?',
        answer:
          'Rightsholders can submit any URL or username through our Copyright Removal Request page, and our system permanently blocks those links from future lookups.',
      },
      {
        question: 'Is audio included in downloaded MP4 files?',
        answer:
          'Public video posts retain their original video container when served by a live provider, though Savesify does not offer standalone MP3 or audio-only extraction.',
      },
    ],
    relatedLinks: [
      { label: 'Instagram Reels Downloader', href: '/instagram-reels-downloader' },
      { label: 'How to Save on iPhone & Android', href: '/how-to' },
      { label: 'Responsible Use Policy', href: '/responsible-use' },
    ],
  },

  'instagram-reels-downloader': {
    slug: 'instagram-reels-downloader',
    kind: 'reels',
    tabLabel: 'Reels',
    seoTitle: 'Instagram Reels Downloader for Public Clips | Savesify',
    seoDescription:
      'Archive public Instagram Reels you created or have permission to reuse in vertical 9:16 MP4 format with zero watermarks or logins.',
    h1: 'Instagram Reels Downloader for Public Clips',
    directAnswer:
      'Savesify helps creators and teams back up public Instagram Reels they own or have explicit permission to reuse. Paste a public instagram.com/reel/ link above to inspect the clip metadata, verify responsible-use terms, and save a clean vertical MP4 file without logging in.',
    sampleUrl: 'https://www.instagram.com/reel/DEMO_REEL_2026/',
    inputPlaceholder: 'Paste a public instagram.com/reel/... link',
    sections: [
      {
        heading: 'When should creators back up their own Instagram Reels?',
        paragraphs: [
          'Short-form video teams routinely lose original project files after editing directly inside the Instagram mobile app. Saving your own published Reels ensures you maintain an archive of vertical 9:16 clips for portfolio reels, client reporting, or internal documentation.',
          'Always verify that any music or third-party footage inside a Reel is cleared for offline archival before reusing it outside Instagram.',
        ],
      },
      {
        heading: 'How does Savesify handle /reel/ and /reels/ URLs?',
        paragraphs: [
          'Instagram serves vertical short clips under both /reel/<id>/ and /reels/<id>/ paths, as well as username-prefixed URLs. Our strict validator normalizes the path, removes tracking parameters such as igshid, and routes the request through our pluggable MediaProvider.',
          'If a Reel belongs to a private profile or has been deleted, Savesify displays an explicit refusal instead of attempting workarounds.',
        ],
      },
      {
        heading: 'Can I extract just the background song as an MP3?',
        paragraphs: [
          'No. Savesify intentionally does not offer audio-only or MP3 extraction of licensed Instagram Reels audio. Respecting music licensing protects independent musicians, labels, and creators from unauthorized audio ripping.',
        ],
      },
    ],
    deviceSteps: [
      {
        device: 'iPhone & iPad',
        steps: [
          'Open the public Reel in Instagram, tap the paper-plane Share button, and tap Copy link.',
          'Paste the /reel/ link into Savesify in Safari and tap Fetch Media Info.',
          'Check the permission confirmation and save the Reel to your iOS Downloads folder.',
        ],
      },
      {
        device: 'Android',
        steps: [
          'Tap the three-dot menu or Share arrow on the public Reel and choose Copy link.',
          'Switch to your mobile browser, paste the URL into Savesify, and inspect the result card.',
          'Confirm ownership or permission and tap Download to save directly to device storage.',
        ],
      },
      {
        device: 'Windows & Mac',
        steps: [
          'Open the public Reel on instagram.com in your desktop browser and copy the URL.',
          'Paste it into the Savesify tool above and submit.',
          'Review the preview dimensions (1080 × 1920) and click Download after confirming responsible use.',
        ],
      },
    ],
    canDo: [
      'Normalize /reel/, /reels/, and /username/reel/ public links',
      'Preview vertical 9:16 dimensions before saving',
      'Work across mobile Safari, Chrome, and desktop browsers with no app install',
      'Enforce per-IP rate limits and permanent rightsholder blocklists',
    ],
    cannotDo: [
      'Download Reels from private accounts or restricted creator groups',
      'Strip or extract licensed audio tracks into MP3 files',
      'Run automated bulk scraping across creator profiles',
      'Keep copies of downloaded Reels on Savesify servers',
    ],
    faqs: [
      {
        question: 'Are downloaded Reels free of third-party watermarks?',
        answer:
          'Savesify never stamps its own watermark or logo onto any file. Any overlay burned into the original upload by the creator remains part of the video.',
      },
      {
        question: 'Why are MP3 downloads not available for Reels?',
        answer:
          'Instagram Reels often feature licensed commercial music. To respect music rightsholders, Savesify does not provide audio-only MP3 extraction.',
      },
      {
        question: 'What is the typical resolution of a public Reel?',
        answer:
          'Most public Reels are encoded vertically at 1080 × 1920 pixels (9:16 aspect ratio) in MP4 format.',
      },
      {
        question: 'Can I save a Reel I collaborated on with another brand?',
        answer:
          'Yes, provided the Reel is public and you own the content or have explicit permission from all rightsholders involved.',
      },
      {
        question: 'How long is Reel metadata cached on Savesify?',
        answer:
          'Metadata is cached in Redis for a strict maximum of 6 hours and automatically expires afterward. Media files are never stored.',
      },
      {
        question: 'What happens if I paste a shortened instagr.am Reel link?',
        answer:
          'Savesify accepts both instagram.com and instagr.am allowlisted domains while blocking off-domain redirects for security.',
      },
    ],
    relatedLinks: [
      { label: 'Instagram Video Downloader', href: '/instagram-video-downloader' },
      { label: 'Copyright & Permission Guide', href: '/blog/understanding-instagram-copyright-and-permission' },
      { label: 'Submit a Removal Request', href: '/copyright-removal-request' },
    ],
  },

  'instagram-photo-downloader': {
    slug: 'instagram-photo-downloader',
    kind: 'photo',
    tabLabel: 'Photo & Carousel',
    seoTitle: 'Instagram Photo & Carousel Downloader | Savesify',
    seoDescription:
      'Save individual images from public Instagram photo posts and multi-slide carousels you own or have permission to archive.',
    h1: 'Instagram Photo & Carousel Downloader',
    directAnswer:
      'Savesify lets you inspect and save individual high-resolution images from public Instagram photo posts and multi-slide carousels that you own or have permission to use. Paste a public instagram.com/p/ link above to view each slide separately and save only the frames you need.',
    sampleUrl: 'https://www.instagram.com/p/DEMO_CAROUSEL_2026/',
    inputPlaceholder: 'Paste a public instagram.com/p/... photo or carousel link',
    sections: [
      {
        heading: 'How are multi-slide Instagram carousels handled?',
        paragraphs: [
          'A single Instagram carousel post can hold up to 20 images or mixed media slides under one /p/ URL. Savesify lists each slide individually inside the result card with its own dimensions and download button.',
          'Breaking carousels into individual items lets designers, photographers, and social teams archive specific slides without downloading unwanted duplicates.',
        ],
      },
      {
        heading: 'Which photo aspect ratios and formats can be preserved?',
        paragraphs: [
          'Public Instagram photos typically publish as 1:1 square (1080 × 1080), 4:5 portrait (1080 × 1350), or 1.91:1 landscape frames. Savesify surfaces the original public image format without adding artificial sharpening or compression.',
          'For guidance on choosing between JPG, WebP, and lossless archiving formats for your own brand assets, read our format comparison guide.',
        ],
      },
      {
        heading: 'What permissions are required before saving someone else’s photo?',
        paragraphs: [
          'Photographs published on public profiles are still protected by copyright. Unless a photo is your own work, licensed under a compatible Creative Commons license, or cleared in writing by the photographer, you should not download or republish it.',
        ],
      },
    ],
    deviceSteps: [
      {
        device: 'iPhone & iPad',
        steps: [
          'Open the public photo or carousel post in Instagram and tap Share → Copy link.',
          'Paste the /p/ link into Savesify and tap Fetch Media Info.',
          'Select the specific slide you want, confirm permission, and save the image to Files or Photos.',
        ],
      },
      {
        device: 'Android',
        steps: [
          'Copy the public post link from the Share menu inside the Instagram app.',
          'Open Savesify in Chrome, paste the link, and wait for the slide list to appear.',
          'Confirm responsible use and tap Download on each slide you need.',
        ],
      },
      {
        device: 'Windows & Mac',
        steps: [
          'Navigate to the public /p/ post on desktop and copy its URL from the address bar.',
          'Paste it into Savesify above to view all available carousel items.',
          'Download individual slides cleanly into your project folder.',
        ],
      },
    ],
    canDo: [
      'List every slide in a public carousel post separately',
      'Display image dimensions and file format before downloading',
      'Strip tracking parameters like utm_source and igshid automatically',
      'Block any post or creator listed in the removal blocklist',
    ],
    cannotDo: [
      'Access photos from private accounts or blocked profiles',
      'Scrape entire user galleries or follower photo feeds in bulk',
      'Bypass copyright protections or remove creator watermarks',
      'Store user photos on Savesify servers',
    ],
    faqs: [
      {
        question: 'Can I download just one slide from a 10-photo carousel?',
        answer:
          'Yes. Each slide in a public carousel appears with its own preview item and download button so you only save what you need.',
      },
      {
        question: 'Does Savesify reduce photo quality?',
        answer:
          'No. Savesify does not re-compress images; when connected to a live provider, it passes through the highest public resolution available for the post.',
      },
      {
        question: 'Why does the demo show SVG files for photos?',
        answer:
          'In default Demo Preview mode, Savesify generates lightweight sample cards in memory so you can test the entire workflow without hitting external Instagram servers.',
      },
      {
        question: 'Can I save carousel posts that mix photos and videos?',
        answer:
          'Yes. Mixed public carousels present each slide according to its media type when supported by the active MediaProvider.',
      },
      {
        question: 'Are captions or hashtags downloaded with the photo?',
        answer:
          'Savesify displays a short caption excerpt inside the preview card for context, while downloads deliver only the clean media file.',
      },
      {
        question: 'How do photographers remove their photos from Savesify?',
        answer:
          'Any rightsholder can submit post URLs or their username on our Copyright Removal Request page for immediate permanent blocking.',
      },
    ],
    relatedLinks: [
      { label: 'MP4 vs JPG Archiving Guide', href: '/blog/mp4-vs-jpg-best-formats-for-preserving-social-media' },
      { label: 'Instagram Story & Highlights', href: '/instagram-story-downloader' },
      { label: 'DMCA & Removal Policy', href: '/dmca' },
    ],
  },

  'instagram-story-downloader': {
    slug: 'instagram-story-downloader',
    kind: 'story',
    tabLabel: 'Story & Highlights',
    seoTitle: 'Public Instagram Story & Highlights Downloader | Savesify',
    seoDescription:
      'Save public Instagram Stories and Highlights you own or have permission to archive. Private stories and anonymous viewing are not supported.',
    h1: 'Public Instagram Story & Highlights Downloader',
    directAnswer:
      'Savesify supports saving public Instagram Stories and profile Highlights that you own or have explicit permission to preserve before a 24-hour Story expires. Paste a direct public /stories/ or Highlight link above—private stories, Close Friends lists, and anonymous story viewing are strictly unsupported.',
    sampleUrl: 'https://www.instagram.com/stories/public_creator_demo/3901283/',
    inputPlaceholder: 'Paste a public instagram.com/stories/... or Highlight link',
    sections: [
      {
        heading: 'What is the difference between public Stories and Highlights?',
        paragraphs: [
          'Standard Stories disappear after 24 hours unless the creator pins them to a public Highlight on their profile. Because Highlights remain publicly linked for longer periods, they are often used by brands and educators for tutorials, announcements, and event recaps.',
          'Savesify accepts direct public /stories/<username>/<id>/ links as well as public Highlight URLs when the account is fully public.',
        ],
      },
      {
        heading: 'Why does Savesify refuse anonymous story viewing or private stories?',
        paragraphs: [
          'Viewing Stories anonymously or pulling Close Friends stories requires harvesting authenticated session cookies or automated viewer accounts, which violates platform boundaries and user privacy.',
          'Savesify operates without accounts or cookies and immediately declines any Story link that is private, expired, or gated behind a login screen.',
        ],
      },
      {
        heading: 'How can creators archive their own Stories reliably?',
        paragraphs: [
          'For your own account, enabling Instagram’s built-in Story Archive in account settings is always the primary backup method. Savesify acts as a convenient secondary utility when you need an unbundled copy of a public Highlight frame on another device.',
        ],
      },
    ],
    deviceSteps: [
      {
        device: 'iPhone & iPad',
        steps: [
          'Open the public Story or Highlight, tap More (three dots) or Share, and select Copy link.',
          'Paste the Story URL into Savesify in Safari and tap Fetch Media Info.',
          'Confirm permission and save the public Story frame to your Files app.',
        ],
      },
      {
        device: 'Android',
        steps: [
          'Copy the public Story or Highlight link from Instagram’s Share sheet.',
          'Open Savesify in your browser and paste the URL into the box above.',
          'Verify the responsible-use notice and tap Download.',
        ],
      },
      {
        device: 'Windows & Mac',
        steps: [
          'Open a public Story or Highlight URL from instagram.com in your desktop browser.',
          'Copy the link and paste it into Savesify.',
          'Click Download once the public preview card appears.',
        ],
      },
    ],
    canDo: [
      'Validate public /stories/ and /stories/highlights/ link formats',
      'Refuse private, expired, or login-required Stories transparently',
      'Respect rightsholder blocklists without storing viewer logs',
      'Provide clean device-specific saving instructions',
    ],
    cannotDo: [
      'View or download Stories from private accounts or Close Friends',
      'Provide anonymous story-viewer tracking or profile monitoring',
      'Recover Stories that expired more than 24 hours ago without a Highlight',
      'Use fake accounts or session cookies to bypass Story privacy',
    ],
    faqs: [
      {
        question: 'Can Savesify show me who viewed a public Story?',
        answer:
          'No. Savesify does not inspect viewer lists, follower lists, or any private engagement analytics.',
      },
      {
        question: 'Can I download Stories from a private account I follow?',
        answer:
          'No. Because Savesify never uses your Instagram login or cookies, it cannot see private accounts—even if you personally follow them.',
      },
      {
        question: 'Do expired 24-hour Stories still work?',
        answer:
          'Only if the creator saved them to a public Highlight. Once an unpinned Story expires after 24 hours, it is no longer publicly accessible.',
      },
      {
        question: 'Does the creator get notified if I use Savesify?',
        answer:
          'Savesify does not log into Instagram as a viewer, and in default demo mode it performs zero external Instagram requests.',
      },
      {
        question: 'Can I monitor an account for new Stories automatically?',
        answer:
          'No. Profile monitoring and automated scraping are outside Savesify’s scope and strictly prohibited.',
      },
      {
        question: 'What format are Story frames saved in?',
        answer:
          'Public image stories save as vertical image files (1080 × 1920), while video stories save as vertical MP4 clips when served by an active live provider.',
      },
    ],
    relatedLinks: [
      { label: 'How to Archive Your Own Content Safely', href: '/blog/how-to-archive-your-instagram-content-safely' },
      { label: 'Instagram Profile Picture Tool', href: '/instagram-profile-picture-downloader' },
      { label: 'Full FAQ', href: '/faq' },
    ],
  },

  'instagram-profile-picture-downloader': {
    slug: 'instagram-profile-picture-downloader',
    kind: 'profile_picture',
    tabLabel: 'Profile Picture',
    seoTitle: 'Public Instagram Profile Picture Viewer & Saver | Savesify',
    seoDescription:
      'Inspect and save public Instagram profile pictures you own or have permission to use in clean square resolution without logging in.',
    h1: 'Public Instagram Profile Picture Viewer & Saver',
    directAnswer:
      'Savesify lets you preview and save a public Instagram profile picture when you need an official brand avatar or your own high-resolution square icon. Paste a public instagram.com/username/ link above—Savesify never scrapes private profiles, bios, or follower lists.',
    sampleUrl: 'https://www.instagram.com/public_creator_demo/',
    inputPlaceholder: 'Paste a public instagram.com/username/ profile link',
    sections: [
      {
        heading: 'Why save a public profile picture instead of taking a screenshot?',
        paragraphs: [
          'Instagram displays profile avatars inside small circular crops on mobile and desktop screens, making screenshots blurry and cropped at the corners. Accessing the underlying public square avatar preserves the clean 1:1 image for press kits, media mentions, or personal backups when authorized.',
          'Always verify brand or creator permission before using a profile logo or portrait in external publications.',
        ],
      },
      {
        heading: 'Does this tool reveal private account info or follower lists?',
        paragraphs: [
          'No. Savesify strictly validates single-username profile URLs and refuses any request to harvest follower lists, following lists, likes, or private profile metadata.',
          'If an account owner submits a removal request, their username is permanently added to our blocklist.',
        ],
      },
      {
        heading: 'How does URL normalization protect privacy?',
        paragraphs: [
          'Before checking our blocklist or cache, Savesify strips referral parameters from the profile URL and hashes the lookup key so full profile URLs are never written into server logs.',
        ],
      },
    ],
    deviceSteps: [
      {
        device: 'iPhone & iPad',
        steps: [
          'Open the public Instagram profile, tap the three-dot menu in the top right, and select Copy Profile URL.',
          'Paste the URL into Savesify in Safari and tap Fetch Media Info.',
          'Confirm permission and tap Download to save the square image.',
        ],
      },
      {
        device: 'Android',
        steps: [
          'Tap the top-right menu on the public profile and choose Copy profile URL.',
          'Paste the link into Savesify in Chrome and review the preview.',
          'Accept the responsible-use reminder and download the avatar.',
        ],
      },
      {
        device: 'Windows & Mac',
        steps: [
          'Visit instagram.com/<username>/ in your browser and copy the URL.',
          'Paste it into the Savesify box above and press Enter.',
          'Save the clean 1:1 square file to your computer.',
        ],
      },
    ],
    canDo: [
      'Normalize public instagram.com/<username>/ links cleanly',
      'Preview square 1:1 avatar metadata without circular cropping',
      'Block accounts immediately upon rightsholder removal request',
      'Operate without Instagram login credentials or cookies',
    ],
    cannotDo: [
      'Download avatars from accounts that block public previews or request removal',
      'Extract follower counts, bio emails, or private account posts',
      'Perform automated bulk lookups across lists of usernames',
      'Bypass Instagram privacy controls or rate limits',
    ],
    faqs: [
      {
        question: 'Can I paste just a @username instead of the full URL?',
        answer:
          'For strict URL safety, Savesify requires a full instagram.com/<username>/ link so our allowlist validator can verify the exact domain.',
      },
      {
        question: 'Are downloaded profile pictures circular or square?',
        answer:
          'They are saved as full square 1:1 images without the circular frame cropped out.',
      },
      {
        question: 'Can I view private posts from the same profile URL?',
        answer:
          'No. The profile picture tool only handles the public avatar preview and never accesses private posts, Stories, or follower lists.',
      },
      {
        question: 'How can a brand or creator opt out of profile picture lookups?',
        answer:
          'Use the Copyright Removal Request form with your username or profile URL to permanently block lookups for that account.',
      },
      {
        question: 'Does Savesify store a history of profiles I checked?',
        answer:
          'No. Savesify has no user accounts, keeps no search history, and never logs full URLs.',
      },
      {
        question: 'Why does Demo Mode show a placeholder SVG avatar?',
        answer:
          'Live Instagram lookups are disabled by default so the open-source deployment can be tested safely without touching external endpoints.',
      },
    ],
    relatedLinks: [
      { label: 'Instagram Photo Downloader', href: '/instagram-photo-downloader' },
      { label: 'About & Editorial Policy', href: '/about' },
      { label: 'Copyright Removal Request', href: '/copyright-removal-request' },
    ],
  },
};

export interface BlogArticle {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  imageAlt: string;
  publishedAt: string;
  publishedIso: string;
  readTime: string;
  category: string;
  authorName: string;
  authorRole: string;
  sections: { heading: string; paragraphs: string[] }[];
  relatedToolHref: string;
  relatedToolLabel: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'how-to-archive-your-instagram-content-safely',
    title: 'How to Archive Your Own Instagram Content Safely in 2026',
    seoTitle: 'How to Archive Your Own Instagram Content Safely | Savesify',
    seoDescription:
      'Learn how creators and small brands back up public Reels, carousels, and captions cleanly using official exports and public-link tools.',
    excerpt:
      'A practical backup checklist for creators and brand managers who want resilient offline copies of their published videos, Reels, and carousels.',
    imageAlt:
      'Creator desk with matte black laptop, external SSD storage, and organized media folders under subtle pink studio lighting.',
    publishedAt: 'December 12, 2026',
    publishedIso: '2026-12-12',
    readTime: '5 min read',
    category: 'Creator Workflows',
    authorName: 'Maya Lin',
    authorRole: 'Technical Archiving Editor, Savesify',
    sections: [
      {
        heading: 'Start with Instagram’s native Accounts Center export',
        paragraphs: [
          'If you need a complete historical archive of everything you have ever posted—including private drafts, archived posts, and message history—Instagram’s official Download Your Information workflow inside Accounts Center should always be your first step.',
          'Official account exports deliver ZIP bundles containing original uploads alongside JSON metadata, making them ideal for annual full-account backups.',
        ],
      },
      {
        heading: 'When single-link public saving makes daily work faster',
        paragraphs: [
          'Waiting hours for a full ZIP export is impractical when a client asks for yesterday’s published Reel or a designer needs slide 3 from last week’s public carousel. That is where single-URL public lookup tools complement native exports.',
          'By pasting a single public link, you can inspect dimensions and grab an individual file without downloading gigabytes of older posts.',
        ],
      },
      {
        heading: 'Organize your local folder structure by year and format',
        paragraphs: [
          'Avoid dumping saved files into a generic Downloads folder where filenames blend together. Create a simple Year → Month → Campaign folder structure and keep your project captions in a companion Markdown or CSV file.',
          'Never rely on third-party web tools for permanent cloud storage—Savesify intentionally deletes nothing because it never stores your media on its servers in the first place.',
        ],
      },
    ],
    relatedToolHref: '/instagram-reels-downloader',
    relatedToolLabel: 'Open Instagram Reels Tool',
  },
  {
    slug: 'understanding-instagram-copyright-and-permission',
    title: 'Understanding Instagram Copyright, Permission, and Fair Use',
    seoTitle: 'Instagram Copyright, Permission, and Fair Use | Savesify',
    seoDescription:
      'What public availability actually means under copyright law, how to ask creators for reuse permission, and how takedown blocklists work.',
    excerpt:
      'Publicly visible does not mean copyright-free. Here is a plain-English guide to ownership, written permission, and creator rights.',
    imageAlt:
      'Matte black camera lens, dark notebook, fountain pen, and glass prism casting a rose-pink refraction.',
    publishedAt: 'December 8, 2026',
    publishedIso: '2026-12-08',
    readTime: '6 min read',
    category: 'Rights & Policy',
    authorName: 'David Okafor',
    authorRole: 'Policy & Compliance Lead, Savesify',
    sections: [
      {
        heading: 'Public visibility is not a license to republish',
        paragraphs: [
          'One of the most common misconceptions online is that any photo or video visible without a password is free to download and repost. Under copyright law in nearly every country, creators automatically hold copyright the moment they record a video or take a photo.',
          'Savesify is built specifically for saving content you own, content published under an explicit open license, or material for which you have direct permission from the rightsholder.',
        ],
      },
      {
        heading: 'How to request and document creator permission',
        paragraphs: [
          'If you manage a community page or editorial publication and want to feature someone else’s public Reel or photo, send a clear message specifying where the file will appear, whether it will be edited, and how credit will be given.',
          'Keep a screenshot or email copy of that written confirmation alongside your saved file so your team always has a clear record.',
        ],
      },
      {
        heading: 'Respecting rightsholder removal requests',
        paragraphs: [
          'Responsible tools should make opting out effortless. If a creator or brand contacts Savesify via our Copyright Removal Request form, we add their URLs and account handle to a permanent blocklist that refuses future lookups.',
        ],
      },
    ],
    relatedToolHref: '/responsible-use',
    relatedToolLabel: 'Read Responsible Use Guidelines',
  },
  {
    slug: 'mp4-vs-jpg-best-formats-for-preserving-social-media',
    title: 'MP4 vs. JPG vs. WebP: Best Formats for Preserving Social Media',
    seoTitle: 'MP4 vs JPG vs WebP for Preserving Social Media | Savesify',
    seoDescription:
      'Understand container formats, aspect ratios, and why re-encoding social media videos degrades quality when archiving.',
    excerpt:
      'Why keeping original container formats matters when archiving vertical 9:16 videos, 4:5 carousels, and square brand avatars.',
    imageAlt:
      'Dark calibrated video and photography editing workstation displaying frame timelines and rose-pink studio accents.',
    publishedAt: 'December 3, 2026',
    publishedIso: '2026-12-03',
    readTime: '4 min read',
    category: 'Technical Guides',
    authorName: 'Maya Lin',
    authorRole: 'Technical Archiving Editor, Savesify',
    sections: [
      {
        heading: 'Why avoiding extra transcoding preserves visual sharpness',
        paragraphs: [
          'Social platforms already compress uploaded photos and videos to fit strict bandwidth budgets. Passing an already-compressed video through a second web converter introduces blocky artifacts around motion and text overlays.',
          'Keeping the native MP4 or JPEG stream without unnecessary server-side re-encoding preserves every bit of available detail.',
        ],
      },
      {
        heading: 'Aspect ratios across Instagram media types',
        paragraphs: [
          'Reels and Stories target 9:16 vertical framing (1080 × 1920), feed carousels favor 4:5 portrait (1080 × 1350) or 1:1 square (1080 × 1080), and profile avatars sit inside a 1:1 square frame even though the app masks them into a circle.',
        ],
      },
      {
        heading: 'Checking compatibility on iPhone, Android, and desktop',
        paragraphs: [
          'H.264 MP4 plays natively in Apple QuickTime, iOS Photos, Android Gallery, Windows Media Player, and every modern browser without installing extra codecs. For images, standard JPG and WebP open across all desktop and mobile operating systems.',
        ],
      },
    ],
    relatedToolHref: '/instagram-photo-downloader',
    relatedToolLabel: 'Open Photo & Carousel Tool',
  },
  {
    slug: 'saving-public-reels-without-losing-quality',
    title: 'Saving Public Reels in Crisp 9:16 Framing Without Watermarks',
    seoTitle: 'Saving Public Reels in 9:16 Without Watermarks | Savesify',
    seoDescription:
      'Best practices for backing up vertical 1080×1920 Reels you created, normalizing /reel/ URLs, and respecting music licensing rules.',
    excerpt:
      'Keep clean 1080×1920 vertical copies of your own published Reels without adding third-party watermarks or losing crisp motion.',
    imageAlt:
      'Smartphone mounted on a black vertical video cinema rig in a dark studio lit with soft pink backlighting.',
    publishedAt: 'November 28, 2026',
    publishedIso: '2026-11-28',
    readTime: '5 min read',
    category: 'Video & Reels',
    authorName: 'Maya Lin',
    authorRole: 'Technical Archiving Editor, Savesify',
    sections: [
      {
        heading: 'Keep your camera-roll master before adding platform audio',
        paragraphs: [
          'Whenever possible, export a clean master from your editing app before publishing a Reel. When you only have the published public link left—for example after switching phones—a public-link lookup gives you an unwatermarked container copy of the clip.',
        ],
      },
      {
        heading: 'Understanding /reel/, /reels/, and shortened links',
        paragraphs: [
          'Instagram shares vertical clips using /reel/ID/ or username-prefixed URLs packed with tracking query parameters. Savesify cleans away tracking tags automatically and validates that only public allowlisted domains are processed.',
        ],
      },
      {
        heading: 'Why licensed background songs require separate clearance',
        paragraphs: [
          'Commercial music cleared inside the Instagram app does not extend automatically to external ads, websites, or client decks. That is why Savesify refuses audio-only MP3 extraction of licensed tracks.',
        ],
      },
    ],
    relatedToolHref: '/instagram-reels-downloader',
    relatedToolLabel: 'Open Reels Tool',
  },
  {
    slug: 'mobile-saving-guide-iphone-android-browsers',
    title: 'iPhone, Android & Desktop: Where Saved Instagram Files Go',
    seoTitle: 'Where Saved Files Go on iPhone, Android & Desktop | Savesify',
    seoDescription:
      'Find your downloaded public MP4 videos and JPG photos immediately in iOS Safari Files, Android Downloads, Windows, and macOS Finder.',
    excerpt:
      'A quick device-by-device map showing exactly where Safari, Chrome, and Firefox store your saved public files without extra apps.',
    imageAlt:
      'Hands holding a black smartphone beside a sleek tablet on dark slate lit with a soft rose-pink rim reflection.',
    publishedAt: 'November 21, 2026',
    publishedIso: '2026-11-21',
    readTime: '4 min read',
    category: 'Device Workflows',
    authorName: 'David Okafor',
    authorRole: 'Policy & Compliance Lead, Savesify',
    sections: [
      {
        heading: 'Locating saved media on iPhone & iPad Safari',
        paragraphs: [
          'Safari on iOS and iPadOS places downloaded files into the Apple Files app inside On My iPhone → Downloads rather than placing them straight into Camera Roll. Tap the blue downward arrow in Safari’s address bar, open the file, and choose Save Video or Save Image if you want it in Photos.',
        ],
      },
      {
        heading: 'Finding downloads on Android Chrome and Firefox',
        paragraphs: [
          'Chrome and Firefox on Android save MP4 and image files straight into your internal /Download directory. Google Files and your device Gallery typically index new media within a few seconds.',
        ],
      },
      {
        heading: 'Organizing desktop browser saves on Windows and Mac',
        paragraphs: [
          'On Windows and macOS, desktop browsers route saved media directly into your user Downloads folder. When downloading multi-slide carousels, label folders by campaign date right away so slides never get mixed up.',
        ],
      },
    ],
    relatedToolHref: '/how-to',
    relatedToolLabel: 'View All Device Guides',
  },
];

export const HOME_FAQS: FaqEntry[] = [
  {
    question: 'Does Savesify require my Instagram login or password?',
    answer:
      'No. Savesify never asks for an Instagram account, password, or session cookie. It only inspects public links.',
  },
  {
    question: 'Can I save posts from private Instagram accounts?',
    answer:
      'No. Private accounts, Close Friends stories, and login-protected posts are strictly unsupported and will always be refused.',
  },
  {
    question: 'Are any videos or photos stored on Savesify servers?',
    answer:
      'Never. Savesify does not host or store downloaded media files. Short-lived metadata may be cached in Redis for up to 6 hours.',
  },
  {
    question: 'Why does the site show Demo Preview results right now?',
    answer:
      'Live Instagram lookups are turned off by default via a server feature flag. The built-in Demo Provider lets you test URL validation, blocklists, refusals, and downloads safely without scraping.',
  },
  {
    question: 'Can I extract MP3 audio from Instagram Reels?',
    answer:
      'No. Savesify does not support audio-only or MP3 extraction of licensed music tracks.',
  },
  {
    question: 'How do copyright owners block their content from Savesify?',
    answer:
      'Rightsholders can submit URLs or an Instagram username on our Copyright Removal Request page to permanently block them from all future lookups.',
  },
];
