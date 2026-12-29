/* WaveChord v1.15.1 Showcase Data — Cover-Driven Adaptive Theme System */

window.WAVECHORD_DATA = {
  repo: "SmitroniX/wavechord-releases",
  version: "v1.15.1",
  siteUrl: "https://smitronix.github.io/wavechord-releases/",
  releaseBase: "https://github.com/SmitroniX/wavechord-releases/releases/download/v1.15.1/",

  tracks: [
    {
      id: "blinding-lights",
      title: "Blinding Lights",
      artist: "The Weeknd",
      album: "After Hours · Hi-Res 24-bit",
      duration: 200,
      startAt: 64,
      tint: "#E5483A",
      palette: ["#1F0908", "#E5483A", "#FF8A65", "#5C120E"],
      lyric: "I said, ooh, I'm blinded by the lights",
      format: "FLAC 24-bit / 96 kHz",
      source: "Monochrome"
    },
    {
      id: "levitating",
      title: "Levitating",
      artist: "Dua Lipa",
      album: "Future Nostalgia · Master",
      duration: 203,
      startAt: 41,
      tint: "#E46AA2",
      palette: ["#220A17", "#E46AA2", "#F472B6", "#6B1942"],
      lyric: "You want me, I want you, baby, my sugarboo",
      format: "ALAC 24-bit / 96 kHz",
      source: "Apple Music"
    },
    {
      id: "as-it-was",
      title: "As It Was",
      artist: "Harry Styles",
      album: "Harry's House · Studio",
      duration: 167,
      startAt: 22,
      tint: "#5B86D6",
      palette: ["#091326", "#5B86D6", "#38BDF8", "#1B3B73"],
      lyric: "You know it's not the same as it was",
      format: "FLAC 24-bit / 48 kHz",
      source: "YouTube Music"
    },
    {
      id: "do-i-wanna-know",
      title: "Do I Wanna Know?",
      artist: "Arctic Monkeys",
      album: "AM · Mono Reference",
      duration: 272,
      startAt: 95,
      tint: "#B7C1CC",
      palette: ["#101216", "#B7C1CC", "#64748B", "#262B34"],
      lyric: "Crawling back to you, ever thought of calling?",
      format: "Opus 160 kbps",
      source: "YouTube Music"
    }
  ],

  demoLyrics: [
    { start: 0.0, text: "Turn the lights down low inside my room", words: ["Turn", "the", "lights", "down", "low", "inside", "my", "room"] },
    { start: 3.1, text: "Floating glass lyrics drift smoothly, word by word", words: ["Floating", "glass", "lyrics", "drift", "smoothly,", "word", "by", "word"] },
    { start: 6.5, text: "Double tap any cover to lock into pure focus", words: ["Double", "tap", "any", "cover", "to", "lock", "into", "pure", "focus"] },
    { start: 9.8, text: "Ten providers synced right down to the millisecond", words: ["Ten", "providers", "synced", "right", "down", "to", "the", "millisecond"] }
  ],

  localSources: [
    {
      id: "monochrome",
      name: "Monochrome FLAC",
      tag: "24-bit Lossless",
      items: [
        { title: "After Hours (Hi-Res)", sub: "24-bit / 96 kHz · FLAC · 62.4 MB", badge: "Lossless" },
        { title: "Random Access Memories", sub: "24-bit / 88.2 kHz · FLAC · Relay US-1", badge: "24-bit" },
        { title: "Hurry Up, We're Dreaming", sub: "16-bit / 44.1 kHz · FLAC · Healthy", badge: "Stream" }
      ]
    },
    {
      id: "apple",
      name: "Apple Music",
      tag: "HLS / ALAC",
      items: [
        { title: "Future Nostalgia", sub: "ALAC 24-bit · Storefront US", badge: "ALAC" },
        { title: "Blonde (Mastered)", sub: "AAC-LC / Lossless Tier", badge: "Ready" },
        { title: "Currents", sub: "Seamless gapless preload", badge: "Active" }
      ]
    },
    {
      id: "local",
      name: "Local & WebDAV / SMB",
      tag: "On-Device + NAS",
      items: [
        { title: "/Music/FLAC Vault", sub: "412 tracks · Embedded art & LRC", badge: "Scanned" },
        { title: "nas.local/lossless (SMB)", sub: "Loopback proxy · Instant seek", badge: "Mounted" },
        { title: "cloud.dav/hi-res (WebDAV)", sub: "Basic auth · Cached offline", badge: "Online" }
      ]
    }
  ],

  eqPresets: {
    flat: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    bass: [5.5, 4.5, 3.0, 1.0, 0, -0.5, 0.5, 1.5, 2.0, 1.5],
    clarity: [-1.0, -0.5, 0, 1.0, 2.0, 3.0, 4.0, 4.5, 3.5, 2.5],
    vocal: [-2.0, -1.5, -0.5, 1.5, 3.5, 4.5, 3.5, 1.5, 0.5, 0]
  },

  eqFreqs: ["31", "62", "125", "250", "500", "1k", "2k", "4k", "8k", "16k"],

  buttonDesigns: [
    { id: "morph", label: "Classic", radius: "26px", playScale: 1, style: "solid" },
    { id: "disc", label: "Vinyl", radius: "50%", playScale: 1.04, style: "disc" },
    { id: "squircle", label: "Squircle", radius: "22px", playScale: 1.02, style: "solid" },
    { id: "glass", label: "Glass", radius: "999px", playScale: 1, style: "glass" },
    { id: "walkman", label: "Walkman", radius: "14px", playScale: 1, style: "retro" }
  ],

  screens: [
    {
      title: "Mobile Trio · Lyrics, Home & VinylDeck",
      sub: "Android Compose · Banner Showcase",
      src: "./assets/banner.jpg",
      portrait: false
    },
    {
      title: "Desktop Home & Discovery",
      sub: "Windows & Linux · Search, Shelves & Wavy Seekbar",
      src: "./assets/desktop-home.png",
      portrait: false
    },
    {
      title: "VinylDeck Tactile Turntable",
      sub: "OpenDeck · Articulated Tonearm & Groove Sync",
      src: "./assets/desktop-player.png",
      portrait: false
    },
    {
      title: "Mochy Audio Lab · Parametric EQ",
      sub: "10-Band & Parametric EQ + AutoEQ Headphone Targets",
      src: "./assets/desktop-audiolab.png",
      portrait: false
    },
    {
      title: "WaveChord Desktop Suite",
      sub: "Windows Installer + Linux AppImage",
      src: "./assets/banner-desktop.png",
      portrait: false
    }
  ],

  platforms: [
    {
      id: "android",
      name: "Android",
      badge: "v1.15.1 · APK",
      desc: "Flagship mobile client with WaveChord Accounts & public @handle profiles, QR/code device sign-in, Google Drive folder & Cloud backup, S-curve AutoMix, Remote Seasonal Themes v2, native C++ Oboe USB DAC, and 16 decks.",
      cta: "Download APK (arm64-v8a)",
      file: "WaveChord-v1.15.1_arm64-v8a.apk",
      meta: "Universal, armeabi-v7a & x86_64 also attached"
    },
    {
      id: "ios",
      name: "iPhone & iPad (iOS)",
      badge: "v1.15.1 · IPA",
      desc: "Native Swift iOS/iPadOS shell with WaveChord Accounts, Replay ’26 story & poster export, Cloud & Google Drive backup, Apple-style AutoMix, and background audio.",
      cta: "Download iOS IPA",
      file: "WaveChord-1.15.1-ios.ipa",
      meta: "AltStore · SideStore · Sideloadly · TrollStore"
    },
    {
      id: "mac",
      name: "macOS",
      badge: "v1.15.1 · DMG",
      desc: "Dedicated Electron desktop player for Apple Silicon (M1–M4) and Intel Macs with Apple-style AutoMix (tempo glide & vocal carving), Replay ’26, Cloud backup, and QR device sign-in.",
      cta: "Download DMG (Apple Silicon)",
      file: "WaveChord-1.15.1-mac-arm64.dmg",
      meta: "Intel macOS .dmg also attached"
    },
    {
      id: "windows",
      name: "Windows",
      badge: "v1.15.1 · EXE",
      desc: "Windows x64 installer with native WASAPI Exclusive Bit-Perfect audio, Apple-style AutoMix, WaveChord Accounts & Replay ’26, Google Drive & Cloud backup, and Karaoke ONNX.",
      cta: "Download Windows .exe",
      file: "WaveChord-1.15.1-win-x64.exe",
      meta: "WaveChord-1.15.1-win-x64.exe"
    },
    {
      id: "linux",
      name: "Linux",
      badge: "v1.15.1 · AppImage / DEB",
      desc: "Desktop player for Linux x86_64 with Apple-style AutoMix, WaveChord Accounts, Replay ’26, Google Drive & Cloud backup, and WaveChord Connect discovery.",
      cta: "Download AppImage",
      file: "WaveChord-1.15.1-linux-x86_64.AppImage",
      meta: "Debian/Ubuntu .deb also attached"
    },
    {
      id: "tizen",
      name: "Samsung Smart TV (Tizen)",
      badge: "v1.15.1 · WGT",
      desc: "Ten-foot Samsung Tizen Smart TV app (2020+, Tizen 5.5+) with 2D spatial remote D-pad focus, hardware media & Return keys, and instant QR/code TV sign-in.",
      cta: "Download Tizen .wgt",
      file: "WaveChord-1.15.1-tizen.wgt",
      meta: "Sideload via Tizen Studio sdb install"
    },
    {
      id: "tv",
      name: "Android TV & Google TV",
      badge: "v1.15.1 · Leanback",
      desc: "Ten-foot living room Leanback interface with full D-pad navigation, QR & 8-char code WaveChord sign-in, remote control, and word-synced stage lyrics.",
      cta: "Download TV APK",
      file: "WaveChordTV-v1.15.1.apk",
      meta: "WaveChordTV-v1.15.1.apk"
    },
    {
      id: "wear",
      name: "Wear OS",
      badge: "v1.15.1 · Watch",
      desc: "Standalone & phone-synced watch companion to control your queue, likes, and playback straight from your wrist.",
      cta: "Download Wear APK",
      file: "WaveChordWear-v1.15.1.apk",
      meta: "Also bundled inside Phone app Settings"
    }
  ],

  fallbackReleases: [
    {
      tag: "v1.15.1",
      date: "Latest Release",
      name: "Enterprise v1.15.1: Accounts, Replay ’26, AutoMix & Samsung Tizen TV",
      notes: "WaveChord Accounts with @handle public profiles, instant QR & 8-char code device sign-in, working Google Drive & WaveChord Cloud backup, animated Replay ’26 with 1080×1920 story poster export, Apple-style AutoMix (tempo glide, dynamic vocal carving, loudness staging), Remote Seasonal Themes v2, clean enterprise Settings IA, and new Samsung Tizen Smart TV (.wgt) support.",
      url: "https://github.com/SmitroniX/wavechord-releases/releases/tag/v1.15.1",
      latest: true
    },

    {
      tag: "v1.14.1",
      date: "Previous Release",
      name: "Open Listen Together & Dedicated Backend",
      notes: "Switched live presence stats, Listen Together parties, and invite links (wavechord://party/...) to our dedicated backend on wavechord-api.smitronix.tech, and opened Listen Together to 100 listeners default (up to 500 per room).",
      url: "https://github.com/SmitroniX/wavechord-releases/releases/tag/v1.14.1",
      latest: false
    },

    {
      tag: "v1.14.0",
      date: "Previous Release",
      name: "Remote Seasonal Themes, Full Rebrand & Lock Screen Upgrades",
      notes: "Live remote seasonal themes, complete internal WaveChord rebrand across all platforms and browser extensions, independent per-platform update checks, plus Android foreground Home sync, full shelf queueing, word-by-word Lock Screen lyrics timing, and Lock Screen music video for audio tracks.",
      url: "https://github.com/SmitroniX/wavechord-releases/releases/tag/v1.14.0",
      latest: false
    },

    {
      tag: "v1.13.0",
      date: "Previous Release",
      name: "7-Platform Release: iOS, macOS, Lock Screen Player & Smart Buffering",
      notes: "New iOS/iPadOS (.ipa) and macOS (arm64/x64 .dmg) apps, upgraded Electron PC player (Windows & Linux) with 10-style Automix & keychain scrobbling, Android Lock Screen Player, Smart Track Buffering, Karaoke Vocals-Only fallback, Connect fixes, Persian & Swedish locales, and Android x86_64 APK.",
      url: "https://github.com/SmitroniX/wavechord-releases/releases/tag/v1.13.0",
      latest: false
    },
    {
      tag: "v1.12.0",
      date: "Previous Release",
      name: "WaveChord Connect, Karaoke ONNX & Complete Login Overhaul",
      notes: "Encrypted Phone ↔ PC Connect, native device Google account picker, all-service login fixes (YouTube, Last.fm, ListenBrainz, Resonance, Discord, Spotify, Apple Music), Karaoke SCNet ONNX, Speed Dial, Simple Glassy theme, and Android Auto 4-tab rebuild.",
      url: "https://github.com/SmitroniX/wavechord-releases/releases/tag/v1.12.0",
      latest: false
    },
    {
      tag: "v1.0.0",
      date: "Initial Release",
      name: "Initial Official WaveChord Release",
      notes: "Cross-platform Hi-Res music player by SmitroniX with Audio Lab DSP, 16 tactile & modern decks, floating lyrics, and bit-perfect USB DAC output.",
      url: "https://github.com/SmitroniX/wavechord-releases/releases/tag/v1.0.0",
      latest: false
    }
  ]
};
