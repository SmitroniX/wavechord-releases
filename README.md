<div align="center">

<br/>

<img src="Logo.png" alt="WaveChord Logo — Hi-Res Music Client & Tactile Hardware Decks" width="144" />

# WaveChord

### Hi-Res YouTube Music Client, Desktop Player & Tactile Hardware Decks

Ad-free, lossless Hi-Res music streaming for **Android**, **iPhone & iPad (iOS)**, **macOS**, **Windows**, **Linux**, **Samsung Smart TV (Tizen)**, **Android TV**, **Wear OS**, and **Web** — featuring **Google Drive & Local Backup**, **Apple-style AutoMix**, **Remote Seasonal Themes v2**, **bit-perfect USB DAC** output, **Audio Lab DSP/EQ**, **16 decks**, and **Karaoke ONNX**.

<br/>

[![Official Website](https://img.shields.io/badge/Official_Website-WaveChord-D97706?style=for-the-badge&logo=googlechrome&logoColor=white)](https://smitronix.github.io/wavechord-releases/)
[![Latest Release](https://img.shields.io/github/v/release/SmitroniX/wavechord-releases?style=for-the-badge&labelColor=0d1117)](https://github.com/SmitroniX/wavechord-releases/releases/latest)
[![Listening Now](https://wavechord-api.smitronix.tech/api/stats/live/badge.svg)](https://smitronix.github.io/wavechord-releases/#activity)
[![Downloads](https://img.shields.io/github/downloads/SmitroniX/wavechord-releases/total?style=for-the-badge&labelColor=0d1117)](https://github.com/SmitroniX/wavechord-releases/releases)
[![License](https://img.shields.io/badge/License-Proprietary_All_Rights_Reserved-1F2937?style=for-the-badge)](LICENSE)

<br/>

[**Official Website**](https://smitronix.github.io/wavechord-releases/) · [**Web App**](https://wavechord.smitronix.tech) · [**Download Latest**](https://github.com/SmitroniX/wavechord-releases/releases/latest) · [**All Releases**](https://github.com/SmitroniX/wavechord-releases/releases) · [**Platforms**](#download) · [**License**](#license)

</div>

> [!IMPORTANT]
> WaveChord is developed and owned exclusively by **Asmit Jogdand (SmitroniX)**. Not affiliated with, endorsed by, or connected to YouTube or Google in any way. Use it at your own discretion.

---

<div align="center">

<a href="https://smitronix.github.io/wavechord-releases/">
  <img src="Banner-Desktop.png" alt="WaveChord — Hi-Res Audio Suite for Android, Android TV, Wear OS, Windows, and Linux" width="100%" />
</a>

<br/><br/>

<img src="Banner.jpg" alt="WaveChord Mobile Showcase Banner" width="100%" />

</div>

---

## Download

Grab the latest signed installers, portable archives, and APKs from [**Releases**](https://github.com/SmitroniX/wavechord-releases/releases/latest) or the [**WaveChord Download Hub**](https://smitronix.github.io/wavechord-releases/#download):

| Platform / Architecture | Asset Filename | Notes |
| --- | --- | --- |
| **Android (`arm64-v8a`)** | `WaveChord-v1.15.2_arm64-v8a.apk` | Recommended for modern Android phones & tablets |
| **Android (Universal)** | `WaveChord-v1.15.2.apk` | Works on all Android ABIs (`arm64`, `armv7`, `x86_64`) |
| **Android (`armeabi-v7a`)** | `WaveChord-v1.15.2_armeabi-v7a.apk` | Older 32-bit Android phones |
| **Android (`x86_64`)** | `WaveChord-v1.15.2_x86_64.apk` | Chromebooks, emulators & x86 tablets |
| **Android TV** | `WaveChordTV-v1.15.2.apk` | Leanback TV interface with D-pad navigation |
| **Samsung Smart TV (Tizen)** | `WaveChord-1.15.4-tizen.wgt` | Pre-signed Tizen SDK Developer/Distributor chain (`sdb install`, Tizen 5.0+) |
| **Wear OS** | `WaveChordWear-v1.15.2.apk` | Also bundled inside the Phone app Settings |
| **iOS / iPadOS** | `WaveChord-1.15.5-ios.ipa` | 100% native SwiftUI app (Android-matched UI, JioSaavn AAC 320 fallback, ldid-signed) · [SideStore](sidestore://source?url=https://smitronix.github.io/wavechord-releases/altstore-source.json) / [AltStore](altstore://source?url=https://smitronix.github.io/wavechord-releases/altstore-source.json) source |
| **macOS (Apple Silicon)** | `WaveChord-1.15.5-mac-arm64.dmg` | Signed native SwiftUI app for M1–M4 Macs ([Root CA](https://smitronix.github.io/wavechord-releases/certs/SmitroniX-Root-CA.cer) optional trust; `xattr -cr` if Gatekeeper warns) |
| **macOS (Intel)** | `WaveChord-1.15.5-mac-x64.dmg` | Signed native SwiftUI app for Intel Macs ([Root CA](https://smitronix.github.io/wavechord-releases/certs/SmitroniX-Root-CA.cer) optional trust; `xattr -cr` if Gatekeeper warns) |
| **Windows (`x64`)** | `WaveChord-1.15.4-win-x64.exe` | Authenticode-signed NSIS installer (DigiCert RFC 3161 timestamped) with WASAPI Exclusive audio |
| **Linux (AppImage)** | `WaveChord-1.15.4-linux-x86_64.AppImage` | Portable universal Linux build |
| **Linux (Debian / Ubuntu)** | `WaveChord-1.15.4-linux-amd64.deb` | `.deb` package installer |
| **Web App** | [`wavechord.smitronix.tech`](https://wavechord.smitronix.tech) | Browser player + `wavechord-extension-*` (Chrome & Firefox) |
| **Free Signing Trust / Repo** | [`SmitroniX-Root-CA.cer`](https://smitronix.github.io/wavechord-releases/certs/SmitroniX-Root-CA.cer) · [`altstore-source.json`](https://smitronix.github.io/wavechord-releases/altstore-source.json) | Optional one-time root CA trust (Windows/macOS) & free Apple ID AltStore/SideStore source |
| **Automix & Karaoke ONNX Models** | `model_*.onnx` | Downloaded on demand by the app for Automix & Karaoke |
| **Checksums** | `SHA256SUMS.txt` | SHA-256 verification checksums for every release file |

> On Android, enable **"Install unknown apps"** when sideloading. In-app auto-updates check this repository independently per platform. **v1.15.2:** Google Drive folder & local backup, Apple-style AutoMix (smooth tempo glide & vocal carving), Remote Seasonal Themes v2, and new Samsung Tizen Smart TV (`.wgt`) support.

---

## License

Copyright © 2026 **Asmit Jogdand (SmitroniX)**. **All Rights Reserved.**

WaveChord is proprietary software. Official binaries are provided free of charge for personal, non-commercial use only. See [LICENSE](LICENSE) for full terms and restrictions.
