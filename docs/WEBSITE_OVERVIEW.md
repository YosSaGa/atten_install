# Cirrus EMS Website Overview

The Cirrus EMS website introduces the employee app and distributes its Android installation files. It helps Cirrus Marine Group employees understand the app, choose an appropriate APK, and follow the installation steps.

## What the website includes

- An overview of photo and GPS attendance, technician workflows, work reports, pay estimates, leave requests, and PDF export.
- Illustrated app screens and a walkthrough of the field-work flow.
- Installation instructions, device requirements, and answers to common questions.
- APK download choices for different device architectures, with release information, file size, and SHA-256 values.
- English, Thai, and Bahasa Melayu, responsive layouts, and reduced-motion support.

## Scope and release data

This repository contains the installation website and distribution files, not the Flutter application or the backend. The app requires a company account. Pay figures are estimates, and the app is not fully offline.

The portal reads [`public/downloads/version.json`](../public/downloads/version.json). It considers an entry available when its file size is greater than zero and its SHA-256 field is nonempty; it does not verify those values against the APK. Publishers should check the actual files and checksums using the [build and release guide](../BUILD.md).
