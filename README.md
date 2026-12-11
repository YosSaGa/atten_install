<div align="center">
  <img src="docs/assets/readme-hero.svg" alt="Cirrus EMS — From the field to the finish line. Your Android installation portal." width="100%" />

  <br />
  <p><strong>One place to discover the app, find the right build, and get to work.</strong></p>
  <p>The Android installation portal for Cirrus Marine Group's workforce.</p>

  <p>
    <a href="https://atten-install.vercel.app/"><img src="https://img.shields.io/badge/OPEN_PORTAL-32D5C0?style=for-the-badge&amp;logo=googlechrome&amp;logoColor=102D40" alt="Open the Cirrus EMS portal" /></a>
    <a href="https://github.com/YosSaGa/cirrus-ems-app"><img src="https://img.shields.io/badge/EXPLORE_THE_APP-102D40?style=for-the-badge&amp;logo=flutter&amp;logoColor=32D5C0" alt="Explore the Cirrus EMS app repository" /></a>
  </p>
  <p>
    <img src="https://img.shields.io/badge/React-19-102D40?style=flat-square&amp;logo=react&amp;logoColor=32D5C0" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5.9-102D40?style=flat-square&amp;logo=typescript&amp;logoColor=32D5C0" alt="TypeScript 5.9" />
    <img src="https://img.shields.io/badge/Vite-7-102D40?style=flat-square&amp;logo=vite&amp;logoColor=32D5C0" alt="Vite 7" />
    <img src="https://img.shields.io/badge/Motion-Framer_Motion-102D40?style=flat-square&amp;logo=framer&amp;logoColor=32D5C0" alt="Framer Motion" />
    <img src="https://img.shields.io/badge/Android-7.0%2B-0F766E?style=flat-square&amp;logo=android&amp;logoColor=white" alt="Android 7.0 or newer" />
    <img src="https://img.shields.io/badge/Language-EN_%2F_TH_%2F_MS-0F766E?style=flat-square" alt="English, Thai and Bahasa Melayu" />
  </p>
  <p><a href="#the-portal">The portal</a> &nbsp;·&nbsp; <a href="#from-visit-to-sign-in">Install flow</a> &nbsp;·&nbsp; <a href="#how-it-works">How it works</a> &nbsp;·&nbsp; <a href="#getting-started">Getting started</a> &nbsp;·&nbsp; <a href="#project-guide">Project guide</a></p>
</div>

---

## The portal

Cirrus EMS helps employees manage attendance and field work. This website introduces the mobile app and makes its Android builds available directly, with the guidance employees need to install them.

<table>
  <tr>
    <td width="50%" valign="top"><h3>01 &nbsp;·&nbsp; Meet the app</h3>Explore attendance with photo and GPS, technician jobs, work reports, pay estimates, and leave requests through a guided overview.</td>
    <td width="50%" valign="top"><h3>02 &nbsp;·&nbsp; Find the right build</h3>Download the recommended <code>arm64-v8a</code> APK or choose a 32-bit or emulator build. Release details, file size, and SHA-256 are displayed alongside.</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><h3>03 &nbsp;·&nbsp; Install with confidence</h3>Follow the installation steps, check device requirements, and find answers to common setup questions.</td>
    <td width="50%" valign="top"><h3>04 &nbsp;·&nbsp; Made for every screen</h3>Browse a responsive experience in English, Thai, or Bahasa Melayu, with support for reduced-motion preferences.</td>
  </tr>
</table>

## From visit to sign-in

<div align="center">
  <img src="docs/assets/readme-install-flow.svg" alt="Explore Cirrus EMS, download the appropriate Android APK, allow installation from the browser, and sign in with a company account" width="100%" />
</div>

> [!NOTE]
> Cirrus EMS requires a company account. The mobile app's pay figures are estimates; the app is not fully offline.

## How it works

<div align="center">
  <img src="docs/assets/readme-architecture.svg" alt="The React and Vite portal reads version.json to show release metadata and links to APK files in public/downloads" width="100%" />
</div>

The frontend reads [`public/downloads/version.json`](public/downloads/version.json) for release information and APK paths. A download is shown as available when its entry contains a positive file size and a SHA-256 value. **Publishers must verify that this metadata matches the actual APK**; the website does not calculate or verify the checksum itself.

This repository contains the installation website and its distribution files. The [mobile app](https://github.com/YosSaGa/cirrus-ems-app) and its backend are separate projects.

## Getting started

**Requirements:** Node.js `^20.19.0` or `>=22.12.0` and npm.

```sh
npm ci
npm run dev
```

Open the local URL shown by Vite. To check and build the site:

```sh
npm run typecheck  # Check TypeScript
npm run build      # Type-check and build into dist/
npm run preview    # Preview the production build
```

## Project guide

| Resource | Purpose |
| --- | --- |
| [Website overview](docs/WEBSITE_OVERVIEW.md) | Purpose, content, and boundaries of the portal |
| [Build and release guide](BUILD.md) | Prepare APKs, verify checksums, build, and deploy |
| [Release metadata](public/downloads/version.json) | App version, release notes, and download entries |
| [Cirrus EMS mobile app](https://github.com/YosSaGa/cirrus-ems-app) | Flutter app for attendance and field operations |

<div align="center">
  <br />
  <strong>CIRRUS EMS</strong><br />
  <sub>Built for the people behind the operation.</sub><br /><br />
  <sub>Cirrus Marine Group · Internal workforce operations</sub>
</div>
