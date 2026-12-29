/**
 * Central configuration for the Audira marketing website.
 * Edit this file to replace the APK download URL, social links,
 * screenshots, or developer profile details.
 */

export interface AppScreenshot {
  id: string;
  src: string;
  title: string;
  label: string;
  caption: string;
  alt: string;
  accentHex: string;
}

export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon:
    | 'compass'
    | 'search'
    | 'play'
    | 'mic'
    | 'disc'
    | 'bell'
    | 'download'
    | 'library'
    | 'palette'
    | 'sparkles';
  span?: 'wide' | 'normal';
}

const DEFAULT_APK_URL =
  'https://github.com/samerxryan/Audira/releases/download/v1.0.0/Audira-v1.0.0+2-arm64-v8a-release.apk';

const DEFAULT_WINDOWS_URL =
  'https://github.com/samerxryan/Audira-Desktop/releases/download/v0.5.0/Audira-v0.5.0-windows-x64.zip';

const configuredApkUrl =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_APK_DOWNLOAD_URL) ||
  DEFAULT_APK_URL;

const configuredWindowsUrl =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_WINDOWS_DOWNLOAD_URL) ||
  DEFAULT_WINDOWS_URL;

export const siteConfig = {
  appName: 'Audira',
  tagline: 'Your music, cleanly in hand.',
  description:
    'A Flutter-based Android music app designed for smooth browsing, distraction-free playback, synced lyrics, and offline listening.',

  // Assets (placed in /public/assets/aistudio/)
  assets: {
    logo: './assets/aistudio/logo_7c52aede.png',
    icon: './assets/aistudio/icon_ce5fa4d2.png',
    developerPhoto: './assets/aistudio/Devoloper_photo_cd09c69f.jpg',
  },

  // Download configuration (Android APK)
  // Override via VITE_APK_DOWNLOAD_URL in .env or edit DEFAULT_APK_URL above when publishing a new release.
  download: {
    apkUrl: configuredApkUrl,
    fileName: 'Audira-v1.0.0+2-arm64-v8a-release.apk',
    isPlaceholderUrl: configuredApkUrl.includes('YOUR_GITHUB_USERNAME'),
    platformNote: 'Android APK download',
    releaseLabel: 'v1.0.0 · arm64-v8a · Free',
    repoUrl: 'https://github.com/samerxryan/Audira',
  },

  // Download configuration (Windows Desktop)
  // Override via VITE_WINDOWS_DOWNLOAD_URL in .env or edit DEFAULT_WINDOWS_URL above when publishing a new release.
  desktopDownload: {
    url: configuredWindowsUrl,
    fileName: 'Audira-v0.5.0-windows-x64.zip',
    isPlaceholderUrl: configuredWindowsUrl.includes('YOUR_GITHUB_USERNAME'),
    platformNote: 'Windows x64 (.zip)',
    releaseLabel: 'v0.5.0 · Windows x64 · Free',
    repoUrl: 'https://github.com/samerxryan/Audira-Desktop',
  },

  // Developer profile
  developer: {
    name: 'Samer Nassib',
    role: 'Recently graduated student · DevOps and Cloud Engineer',
    bio: [
      'I built Audira to bring a clean, responsive music listening experience to Android using Flutter. As a recently graduated student focusing on DevOps and Cloud Engineering, I enjoy building practical software from mobile interfaces down to automated delivery.',
      'This project brings together thoughtful everyday usability—fast discovery, steady background playback, and local downloads—without unnecessary visual clutter.',
    ],
    githubUrl: 'https://github.com/samerxryan',
    linkedinUrl: 'https://www.linkedin.com/in/samer-ryan-ncib-984b9b278/',
  },

  // Real Audira app screenshots
  screenshots: [
    {
      id: 'now-playing',
      src: './assets/aistudio/screenshot-3_95b6728a.png',
      title: 'Now Playing',
      label: 'Player',
      caption:
        'Clean full-screen playback with artwork-reactive color ambience, shuffle, skip, repeat, speed adjustment, and a built-in sleep timer.',
      alt: 'Audira Now Playing screen showing album artwork, progress bar, playback controls, speed adjustment, and sleep timer',
      accentHex: '#ef2a39',
    },
    {
      id: 'home',
      src: './assets/aistudio/screenshot-1_81a711f2.png',
      title: 'Home & Discovery',
      label: 'Home',
      caption:
        'Jump straight into mood filters like Relax, Workout, Focus, and Sleep, explore curated playlists, and search directly from the top bar.',
      alt: 'Audira Home screen showing mood filters, curated playlist carousel, search bar, persistent mini player, and bottom navigation',
      accentHex: '#e1493a',
    },
    {
      id: 'lyrics',
      src: './assets/aistudio/screenshot-4_feeabf60.png',
      title: 'Synced Lyrics',
      label: 'Lyrics',
      caption:
        'Follow along with synced lyrics whenever available, with plain-text fallback support and full playback controls kept right beneath.',
      alt: 'Audira synced lyrics view overlaid on an artwork-tinted backdrop with full playback controls below',
      accentHex: '#dc2626',
    },
    {
      id: 'navigation',
      src: './assets/aistudio/screenshot-5_028e8dd6.png',
      title: 'Library & Menu',
      label: 'Library',
      caption:
        'Move effortlessly between Home, Explore, Library, Downloads, Listen together, Liked Music, and Settings from the side drawer.',
      alt: 'Audira navigation drawer listing Home, Explore, Library, Downloads, Listen together, Liked Music playlist, and Settings',
      accentHex: '#a855f7',
    },
    {
      id: 'account',
      src: './assets/aistudio/screenshot-2_0f939353.png',
      title: 'Optional Sign-In',
      label: 'Account',
      caption:
        'Browse right away or sign in optionally to access your supported account playlists, library, home feed, and liked songs.',
      alt: 'Audira Account screen showing the optional Google sign-in card with the mini player remaining active at the bottom',
      accentHex: '#64748b',
    },
  ] satisfies AppScreenshot[],

  // Real Audira Desktop (Windows) screenshots
  desktopScreenshots: [
    {
      id: 'desktop-home',
      src: './assets/aistudio/screenshot-1_9ffae895.png',
      title: 'Desktop Home & Library',
      label: 'Home',
      caption:
        'Browse Listen again, Albums for you, quick-play tracks, and your playlists alongside a clean sidebar and persistent bottom player bar.',
      alt: 'Audira Desktop on Windows showing the home feed, sidebar navigation, search bar, album shelves, and bottom playback bar',
      accentHex: '#ef2a39',
    },
    {
      id: 'desktop-lyrics',
      src: './assets/aistudio/screenshot-3__1__b4527657.png',
      title: 'Full-Window Lyrics',
      label: 'Lyrics',
      caption:
        'Immersive synced lyrics with translated lines displayed over an artwork-tinted backdrop while full playback controls stay anchored below.',
      alt: 'Audira Desktop full-window synced lyrics view with album art, translated lyrics, and bottom playback bar',
      accentHex: '#38bdf8',
    },
    {
      id: 'desktop-themes',
      src: './assets/aistudio/screenshot-2__1__020cf63c.png',
      title: 'Themes & Settings',
      label: 'Themes',
      caption:
        'Customize Audira Desktop with built-in and community themes plus settings for sound, equalizer, lyrics, Discord, downloads, and keyboard shortcuts.',
      alt: 'Audira Desktop Settings window displaying the Themes gallery and navigation options like Equalizer, Lyrics, Discord, and Keyboard shortcuts',
      accentHex: '#f59e0b',
    },
    {
      id: 'desktop-playlists',
      src: './assets/aistudio/screenshot-4__1__9f60e38f.png',
      title: 'Playlist Management',
      label: 'Playlists',
      caption:
        'Create and organize playlists quickly from the sidebar without interrupting your listening session.',
      alt: 'Audira Desktop showing the New playlist dialog modal floating over the home library view',
      accentHex: '#ef2a39',
    },
  ] satisfies AppScreenshot[],

  // Core app features
  features: [
    {
      id: 'discover',
      number: '01',
      title: 'Home & discovery',
      description:
        'Browse home recommendations, moods, charts, and new releases in a relaxed layout built for quick listening.',
      icon: 'compass',
      span: 'wide',
    },
    {
      id: 'moods',
      number: '02',
      title: 'Moods & genres',
      description:
        'Jump into Relax, Workout, Focus, Party, Commute, or Sleep with one-tap filters that keep browsing straightforward.',
      icon: 'sparkles',
    },
    {
      id: 'search',
      number: '03',
      title: 'Fast search',
      description:
        'Find songs, videos, albums, artists, and playlists quickly without digging through layered menus.',
      icon: 'search',
    },
    {
      id: 'playback',
      number: '04',
      title: 'Smooth playback',
      description:
        'Play, pause, seek, skip, shuffle, repeat, adjust playback speed, and set a sleep timer from a calm player interface.',
      icon: 'play',
      span: 'wide',
    },
    {
      id: 'lyrics',
      number: '05',
      title: 'Synced lyrics',
      description:
        'Follow time-synced lyrics when available, with automatic plain-text fallbacks when timing data is not present.',
      icon: 'mic',
    },
    {
      id: 'mini-player',
      number: '06',
      title: 'Persistent mini player',
      description:
        'Keep the current track and quick playback controls visible at the bottom while browsing other screens.',
      icon: 'disc',
    },
    {
      id: 'background',
      number: '07',
      title: 'Background controls',
      description:
        'Control playback directly from Android notifications and the lock screen, or iOS Lock Screen and Control Center.',
      icon: 'bell',
    },
    {
      id: 'downloads',
      number: '08',
      title: 'Offline downloads',
      description:
        'Save supported tracks locally to your device so your listening keeps going when you step offline.',
      icon: 'download',
    },
    {
      id: 'library',
      number: '09',
      title: 'Library & artist pages',
      description:
        'Keep liked songs organized, visit artist pages with top tracks, and view supported account playlists, albums, and history with optional sign-in.',
      icon: 'library',
      span: 'wide',
    },
    {
      id: 'appearance',
      number: '10',
      title: 'Adaptive appearance',
      description:
        'Pick light, dark, or system themes along with optional artwork-based accent colors that shift with the track.',
      icon: 'palette',
    },
  ] satisfies FeatureItem[],

  // Transparent availability & sign-in note
  disclaimer:
    'Account sign-in is experimental and uses a YouTube Music browser cookie. Sessions can expire. Streaming, downloads, and lyrics depend on availability. Use the app in accordance with applicable terms and rights.',
};

/**
 * Initiates a direct APK file download using a temporary anchor element.
 * Returns whether the configured URL looks ready for direct download or is
 * still using the placeholder template value.
 */
export function triggerApkDownload(): { started: boolean; isPlaceholder: boolean } {
  const { apkUrl, fileName, isPlaceholderUrl } = siteConfig.download;

  if (isPlaceholderUrl) {
    return { started: false, isPlaceholder: true };
  }

  const link = document.createElement('a');
  link.href = apkUrl;
  link.setAttribute('download', fileName);
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  return { started: true, isPlaceholder: false };
}
