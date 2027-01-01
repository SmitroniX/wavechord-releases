/* WaveChord v1.15.2 Showcase Data — Cover-Driven Adaptive Theme System */

window.WAVECHORD_DATA = {
  repo: "SmitroniX/wavechord-releases",
  version: "v1.15.2",
  siteUrl: "https://smitronix.github.io/wavechord-releases/",
  releaseBase: "https://github.com/SmitroniX/wavechord-releases/releases/download/v1.15.2/",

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
      badge: "v1.15.2 · APK",
      desc: "Flagship mobile client with Google Drive folder backup, S-curve AutoMix, Remote Seasonal Themes v2, native C++ Oboe USB DAC, and 16 decks.",
      cta: "Download APK (arm64-v8a)",
      file: "WaveChord-v1.15.2_arm64-v8a.apk",
      meta: "Universal, armeabi-v7a & x86_64 also attached"
    },
    {
      id: "ios",
      name: "iPhone & iPad (iOS)",
      badge: "v1.15.5 · Native IPA",
      desc: "100% native SwiftUI app matching Android — clean fanned card deck with transport pill, REPLAY'26 top bar, Radio tab, JioSaavn AAC 320 fallback playback, S-curve AutoMix, synced lyrics, 17 player layouts, and full Settings & Diagnostics.",
      cta: "Download iOS IPA",
      file: "WaveChord-1.15.5-ios.ipa",
      releaseBase: "https://github.com/SmitroniX/wavechord-releases/releases/download/v1.15.5/",
      meta: "ldid-signed · SideStore · AltStore · Sideloadly · TrollStore"
    },
    {
      id: "mac",
      name: "macOS",
      badge: "v1.15.5 · Signed DMG",
      desc: "100% native SwiftUI desktop app (3.9 MB, no Electron!) for Apple Silicon (M1–M4) and Intel Macs with JioSaavn AAC 320 fallback, full Settings & Diagnostics, signed with persistent SmitroniX Root CA identity.",
      cta: "Download DMG (Apple Silicon)",
      file: "WaveChord-1.15.5-mac-arm64.dmg",
      releaseBase: "https://github.com/SmitroniX/wavechord-releases/releases/download/v1.15.5/",
      meta: "Intel macOS .dmg & SmitroniX Root CA available"
    },
    {
      id: "windows",
      name: "Windows",
      badge: "v1.15.4 · Signed EXE",
      desc: "Windows x64 installer Authenticode-signed by SmitroniX (DigiCert RFC 3161 timestamped) with native WASAPI Exclusive Bit-Perfect audio, Apple-style AutoMix, Google Drive & local backup, and Karaoke ONNX.",
      cta: "Download Windows .exe",
      file: "WaveChord-1.15.4-win-x64.exe",
      releaseBase: "https://github.com/SmitroniX/wavechord-releases/releases/download/v1.15.4/",
      meta: "Authenticode-signed · WaveChord-1.15.4-win-x64.exe"
    },
    {
      id: "linux",
      name: "Linux",
      badge: "v1.15.4 · AppImage / DEB",
      desc: "Desktop player for Linux x86_64 with Apple-style AutoMix, Google Drive & local backup, and WaveChord Connect discovery.",
      cta: "Download AppImage",
      file: "WaveChord-1.15.4-linux-x86_64.AppImage",
      releaseBase: "https://github.com/SmitroniX/wavechord-releases/releases/download/v1.15.4/",
      meta: "Debian/Ubuntu .deb also attached"
    },
    {
      id: "tizen",
      name: "Samsung Smart TV (Tizen)",
      badge: "v1.15.4 · Signed WGT",
      desc: "Ten-foot Samsung Tizen Smart TV app (Tizen 5.0+) pre-signed with the official Tizen SDK Developer/Distributor W3C DigSig chain for direct sdb install with zero PC re-signing.",
      cta: "Download Tizen .wgt",
      file: "WaveChord-1.15.4-tizen.wgt",
      releaseBase: "https://github.com/SmitroniX/wavechord-releases/releases/download/v1.15.4/",
      meta: "Pre-signed Tizen SDK chain · sdb install"
    },
    {
      id: "tv",
      name: "Android TV & Google TV",
      badge: "v1.15.2 · Leanback",
      desc: "Ten-foot living room Leanback interface with full D-pad navigation, remote control, and word-synced stage lyrics.",
      cta: "Download TV APK",
      file: "WaveChordTV-v1.15.2.apk",
      meta: "WaveChordTV-v1.15.2.apk"
    },
    {
      id: "wear",
      name: "Wear OS",
      badge: "v1.15.2 · Watch",
      desc: "Standalone & phone-synced watch companion to control your queue, likes, and playback straight from your wrist.",
      cta: "Download Wear APK",
      file: "WaveChordWear-v1.15.2.apk",
      meta: "Also bundled inside Phone app Settings"
    }
  ],

  fallbackReleases: [
    {
      tag: "v1.15.5",
      date: "Apple Native",
      name: "WaveChord Apple Native v1.15.5 — Playback Fix & Android-Matched UI",
      notes: "Added native JioSaavn AAC 320 kbps fallback + AVPlayer failure recovery, rebuilt Home/Top Bar/Fanned Card Deck/Radio tab bar to match Android, and expanded Settings (Sources health probe, Customise Studio, Speed/Normalize, ListenBrainz, Diagnostics Log).",
      url: "https://github.com/SmitroniX/wavechord-releases/releases/tag/v1.15.5",
      latest: false
    },
    {
      tag: "v1.15.4",
      date: "Signed Release",
      name: "WaveChord v1.15.4 — Free Code Signing (Apple, Windows & Tizen TV)",
      notes: "Added persistent SmitroniX Root CA code signing for macOS DMGs and Windows EXE (DigiCert RFC 3161 timestamped), official W3C DigSig Tizen SDK Developer/Distributor chain for Samsung Smart TV (.wgt), ldid-signed iOS IPA with official SideStore/AltStore source, and Linux AppImage/DEB.",
      url: "https://github.com/SmitroniX/wavechord-releases/releases/tag/v1.15.4",
      latest: false
    },
    {
      tag: "v1.15.3",
      date: "Apple Native",
      name: "WaveChord Apple Native v1.15.3 (iOS, iPadOS & macOS)",
      notes: "Replaced the web/Electron wrapper with a 100% native SwiftUI multiplatform app (~3.5 MB!) matching Android — liquid-glass navigation, 3D fanned card deck, all 17 player layouts & OpenDeck hardware decks, S-curve AutoMix, synced lyrics, upgraded Replay, Listen Together, and direct ServiceLogin auth.",
      url: "https://github.com/SmitroniX/wavechord-releases/releases/tag/v1.15.3",
      latest: false
    },
    {
      tag: "v1.15.2",
      date: "Latest Release",
      name: "WaveChord v1.15.2: Google Sign-In Fix, Upgraded Replay & Tizen TV",
      notes: "Fixed YouTube Music Google sign-in on Android (direct ServiceLogin without broken AccountPicker/weblogin loop), upgraded Android Replay with a champagne-gold vinyl hero card, streamlined navigation across all platforms, friendly Drive OAuth error guidance, physics-based seasonal fireworks, AutoMix, and Samsung Tizen Smart TV (.wgt) support.",
      url: "https://github.com/SmitroniX/wavechord-releases/releases/tag/v1.15.2",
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
