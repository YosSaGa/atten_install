import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type Lang = 'th' | 'en' | 'ms';

const th = {
  'meta.title': 'Cirrus EMS — ดาวน์โหลดแอปสำหรับพนักงาน Cirrus Marine Group',
  'meta.description':
    'Cirrus EMS รวมการลงเวลาด้วยรูปและพิกัด งานช่าง รายงานการทำงาน ค่าแรง และใบลา สำหรับพนักงาน Cirrus Marine Group ดาวน์โหลด APK สำหรับ Android โดยตรง',

  'a11y.skip': 'ข้ามไปยังเนื้อหาหลัก',
  'a11y.lang': 'เลือกภาษา',
  'a11y.menuOpen': 'เปิดเมนู',
  'a11y.menuClose': 'ปิดเมนู',
  'a11y.mainNav': 'เมนูหลัก',
  'a11y.logoAlt': 'โลโก้ Cirrus EMS',
  'a11y.groupLogoAlt': 'โลโก้ Cirrus Marine Group',
  'a11y.newTab': 'เปิดในแท็บใหม่',

  'nav.features': 'ฟีเจอร์',
  'nav.screens': 'หน้าจอ',
  'nav.install': 'วิธีติดตั้ง',
  'nav.download': 'ดาวน์โหลด',
  'nav.faq': 'คำถาม',
  'nav.cta': 'ดาวน์โหลด',

  'hero.eyebrow': 'Cirrus Marine Group · แอปภายในองค์กร',
  'hero.title': 'ลงเวลาและงานช่าง ครบในแอปเดียว',
  'hero.lead':
    'Cirrus EMS รวมการลงเวลาด้วยรูปและพิกัด งานช่าง รายงานการทำงาน ค่าแรง และใบลา ไว้ในที่เดียว สำหรับพนักงาน Cirrus Marine Group',
  'hero.primary': 'ดาวน์โหลด APK',
  'hero.secondary': 'ดูฟีเจอร์',
  'hero.factAndroid': 'Android APK',
  'hero.factAccount': 'ต้องมีบัญชีบริษัท',
  'hero.factVersion': 'เวอร์ชัน',
  'hero.scroll': 'เลื่อนดู',
  'hero.demo': 'ข้อมูลตัวอย่าง',

  'features.eyebrow': 'ฟีเจอร์หลัก',
  'features.title': 'สิ่งที่ทำได้ในแอป',
  'features.lead': 'สี่ส่วนงานหลัก ตรงกับที่ใช้จริงในแอป',
  'features.1.title': 'ลงเวลาหน้างาน',
  'features.1.desc': 'ถ่ายรูปพร้อมพิกัด และดูประวัติย้อนหลังได้ทุกเดือน',
  'features.2.title': 'งานช่างครบวงจร',
  'features.2.desc': 'เลือก Job Code เริ่มงาน พักเบรก และปิดงานได้ในหน้าจอเดียว',
  'features.3.title': 'รายงานและค่าแรง',
  'features.3.desc': 'ส่งรายงานพร้อมรูป และดูประมาณการค่าแรงจากชั่วโมงที่ยืนยันแล้ว',
  'features.4.title': 'ใบลาและ PDF',
  'features.4.desc': 'ส่งคำขอลาเข้า HR และดาวน์โหลดใบลาเป็น PDF ได้ทันที',

  'screens.eyebrow': 'ภายในแอป',
  'screens.title': 'จากลงเวลาถึงส่งรายงาน',
  'screens.lead': 'ภาพจำลองอินเทอร์เฟซด้วยข้อมูลตัวอย่าง Somchai Demo / EMP-0000 ไม่มีข้อมูลพนักงานจริง',
  'screens.1.title': 'ลงเวลาที่หน้างาน',
  'screens.2.title': 'เลือก Job Code',
  'screens.3.title': 'ทำงานในกะ',
  'screens.4.title': 'ส่งรายงาน',

  'install.eyebrow': 'ติดตั้ง',
  'install.title': 'ติดตั้งใน 3 ขั้น',
  'install.lead': 'ไฟล์ติดตั้ง Android โดยตรง ไม่ผ่าน Play Store',
  'install.1.title': 'ดาวน์โหลด APK',
  'install.1.desc': 'กดปุ่มดาวน์โหลดในหน้านี้ ไฟล์จะถูกเก็บไว้ในโฟลเดอร์ Downloads',
  'install.2.title': 'อนุญาตให้ติดตั้ง',
  'install.2.desc': 'เมื่อ Android ถาม ให้เปิดอนุญาตติดตั้งจากแหล่งอื่นสำหรับเบราว์เซอร์ที่ใช้โหลด',
  'install.3.title': 'เข้าสู่ระบบ',
  'install.3.desc': 'เปิดแอป Cirrus EMS แล้วเข้าสู่ระบบด้วยบัญชีบริษัท',

  'download.eyebrow': 'ดาวน์โหลด',
  'download.title': 'Cirrus EMS สำหรับ Android',
  'download.lead': 'ไฟล์ติดตั้งโดยตรง ไม่ได้เผยแพร่ผ่าน Play Store',
  'download.status.loading': 'กำลังตรวจสอบไฟล์ที่เผยแพร่…',
  'download.status.empty': 'ยังไม่มีไฟล์ APK เผยแพร่ หน้านี้พร้อมสำหรับบิลด์แรก',
  'download.status.fallback': 'อ่าน version.json ไม่ได้ ลิงก์ไฟล์โดยตรงแสดงอยู่ด้านล่าง',
  'download.status.ready': 'ไฟล์พร้อมดาวน์โหลด ตรวจสอบ SHA-256 หลังดาวน์โหลด',
  'download.version': 'เวอร์ชัน',
  'download.released': 'วันที่เผยแพร่',
  'download.lastUpdated': 'อัปเดตล่าสุด',
  'download.android': 'Android',
  'download.versionCode': 'รหัสเวอร์ชัน',
  'download.size': 'ขนาด',
  'download.checksum': 'SHA-256',
  'download.copy': 'คัดลอก',
  'download.copied': 'คัดลอกแล้ว',
  'download.primaryLabel': 'มือถือรุ่นใหม่ (แนะนำ)',
  'download.primaryHint': 'สำหรับมือถือ Android ส่วนใหญ่ หากติดตั้งไม่ได้ ให้ลองบิลด์ 32-bit ด้านล่าง',
  'download.cta': 'ดาวน์โหลด APK',
  'download.otherSummary': 'เครื่องไม่รองรับ? ดูตัวเลือกอื่น',
  'download.otherHint': 'arm64-v8a สำหรับมือถือส่วนใหญ่ · armeabi-v7a สำหรับเครื่อง 32-bit รุ่นเก่า',
  'download.abi.armv7': 'มือถือรุ่นเก่า (32-bit)',
  'download.abi.x86': 'Emulator เท่านั้น',
  'download.x86Note': 'บิลด์ x86_64 สำหรับ Emulator เท่านั้น',
  'download.emulatorNote': 'ตรวจพบ Emulator ให้ติดตั้งบิลด์ arm64-v8a บนมือถือจริง',
  'download.iosTitle': 'หน้านี้สำหรับแอป Android',
  'download.iosBody': 'เปิดดูหน้านี้บน iPhone หรือ iPad ได้ แต่ไฟล์ APK ติดตั้งได้เฉพาะ Android',
  'download.versionJson': 'เปิด version.json',
  'download.releaseNotes': 'บันทึกการเปลี่ยนแปลง',
  'download.noFile': 'ยังไม่เผยแพร่ไฟล์',
  'download.noNotes': 'ยังไม่มีบันทึกการเปลี่ยนแปลงสำหรับบิลด์นี้',
  'download.template': 'เทมเพลต',

  'requirements.eyebrow': 'ก่อนติดตั้ง',
  'requirements.title': 'สิ่งที่ต้องมี',
  'requirements.android': 'Android {version} ขึ้นไป',
  'requirements.androidDesc': 'ตรวจเวอร์ชันระบบใน Settings > About phone',
  'requirements.source.title': 'อนุญาตติดตั้งจากแหล่งอื่น',
  'requirements.source.desc': 'Android จะถามเมื่อเปิดไฟล์ครั้งแรก เลือกตั้งค่า แล้วเปิดอนุญาตสำหรับเบราว์เซอร์ที่โหลด',
  'requirements.account.title': 'บัญชีบริษัท',
  'requirements.account.desc': 'ใช้บัญชีที่บริษัทออกให้สำหรับเข้าสู่ระบบ',
  'requirements.network.title': 'อินเทอร์เน็ต',
  'requirements.network.desc': 'ใช้ส่งข้อมูลลงเวลาและรายงาน มีคิวส่งซ้ำเมื่อเน็ตหลุด',
  'requirements.notesTitle': 'ข้อควรทราบ',
  'requirements.note1':
    'ค่าแรงในแอปเป็นประมาณการจากชั่วโมงที่ยืนยันแล้ว ไม่ใช่สลิปเงินเดือน',
  'requirements.note2':
    'ใบลาแสดงยอดวันลาคงเหลือไม่ได้ เพราะ Backend ไม่มี endpoint ที่ปลอดภัยสำหรับยอดนี้',
  'requirements.note3':
    'แอปไม่ได้ทำงานออฟไลน์เต็มรูปแบบ แต่จะส่งข้อมูลที่ค้างอยู่ในคิวอีกครั้งเมื่อเน็ตกลับมา',

  'faq.eyebrow': 'คำถาม',
  'faq.title': 'คำถามที่พบบ่อย',
  'faq.1.q': 'ทำไมไม่มีใน Play Store?',
  'faq.1.a': 'แอปใช้ภายในองค์กร จึงแจกไฟล์ติดตั้งจากหน้านี้โดยตรง',
  'faq.2.q': 'ติดตั้งไม่ได้ขึ้นว่าไม่ปลอดภัย?',
  'faq.2.a':
    'เป็นเพราะไฟล์ไม่ได้มาจาก Play Store กดตั้งค่า แล้วเปิดอนุญาตสำหรับเบราว์เซอร์ที่ใช้โหลด',
  'faq.3.q': 'อัปเดตอย่างไร?',
  'faq.3.a':
    'ดาวน์โหลดไฟล์ใหม่จากหน้านี้แล้วติดตั้งทับของเดิม ข้อมูลบัญชีและแบบร่างในเครื่องยังอยู่',
  'faq.4.q': 'ลืมรหัสผ่าน?',
  'faq.4.a': 'ติดต่อผู้ดูแลระบบของบริษัท',
  'faq.5.q': 'ค่าแรงในแอปคือสลิปจริงไหม?',
  'faq.5.a': 'ไม่ใช่ เป็นการประมาณการจากชั่วโมงที่ยืนยันแล้วเท่านั้น',

  'footer.tagline': 'ระบบปฏิบัติงานภายในสำหรับพนักงาน Cirrus Marine Group',
  'footer.internal': 'ใช้ภายในองค์กรเท่านั้น',
  'footer.contact': 'ติดต่อผู้ดูแลระบบของบริษัทหากต้องการความช่วยเหลือ',
  'footer.note': 'ค่าแรงในแอปเป็นเพียงประมาณการ ไม่ใช่สลิปเงินเดือน',
  'footer.package': 'แพ็กเกจ',
  'footer.copyright': '© 2026 Cirrus Marine Group',
};

export type Dict = typeof th;

const en: Dict = {
  'meta.title': 'Cirrus EMS — Download the app for Cirrus Marine Group staff',
  'meta.description':
    'Cirrus EMS brings photo and GPS attendance, technician jobs, work reports, pay estimates and leave requests together for Cirrus Marine Group staff. Download the Android APK directly.',

  'a11y.skip': 'Skip to main content',
  'a11y.lang': 'Choose language',
  'a11y.menuOpen': 'Open menu',
  'a11y.menuClose': 'Close menu',
  'a11y.mainNav': 'Main menu',
  'a11y.logoAlt': 'Cirrus EMS logo',
  'a11y.groupLogoAlt': 'Cirrus Marine Group logo',
  'a11y.newTab': 'Opens in a new tab',

  'nav.features': 'Features',
  'nav.screens': 'Screens',
  'nav.install': 'Install',
  'nav.download': 'Download',
  'nav.faq': 'FAQ',
  'nav.cta': 'Download',

  'hero.eyebrow': 'Cirrus Marine Group · Internal app',
  'hero.title': 'Attendance and field work in one app.',
  'hero.lead':
    'Cirrus EMS brings photo and GPS attendance, technician jobs, work reports, pay estimates and leave requests together for Cirrus Marine Group staff.',
  'hero.primary': 'Download APK',
  'hero.secondary': 'See features',
  'hero.factAndroid': 'Android APK',
  'hero.factAccount': 'Company account required',
  'hero.factVersion': 'Version',
  'hero.scroll': 'Scroll',
  'hero.demo': 'Demo data',

  'features.eyebrow': 'Core features',
  'features.title': 'What the app handles',
  'features.lead': 'Four working areas, matching what the app actually does.',
  'features.1.title': 'On-site attendance',
  'features.1.desc': 'Take a photo with GPS coordinates and review every month of history.',
  'features.2.title': 'End-to-end technician flow',
  'features.2.desc': 'Pick a Job Code, start work, take a break and close the job on one screen.',
  'features.3.title': 'Reports and pay estimate',
  'features.3.desc': 'Submit reports with photos and see estimated pay from verified hours.',
  'features.4.title': 'Leave requests and PDF',
  'features.4.desc': 'Send leave requests to HR and download the leave form as a PDF.',

  'screens.eyebrow': 'Inside the app',
  'screens.title': 'From check-in to submitted report',
  'screens.lead': 'Interface mockups use demo data: Somchai Demo / EMP-0000. No real employee data is shown.',
  'screens.1.title': 'Check in on site',
  'screens.2.title': 'Pick the job code',
  'screens.3.title': 'Work the shift',
  'screens.4.title': 'Submit the report',

  'install.eyebrow': 'Install',
  'install.title': 'Three steps to install',
  'install.lead': 'A direct Android install, not distributed through Play Store.',
  'install.1.title': 'Download the APK',
  'install.1.desc': 'Press the download button on this page. The file is saved in your Downloads folder.',
  'install.2.title': 'Allow this source',
  'install.2.desc': 'When Android asks, allow installs from this source for the browser you used.',
  'install.3.title': 'Sign in',
  'install.3.desc': 'Open Cirrus EMS and sign in with your company account.',

  'download.eyebrow': 'Download',
  'download.title': 'Cirrus EMS for Android',
  'download.lead': 'A direct APK, not published through Play Store.',
  'download.status.loading': 'Checking the published build…',
  'download.status.empty': 'No APK is published yet. This page is ready for the first build.',
  'download.status.fallback': 'Could not read version.json. Direct file links are shown below.',
  'download.status.ready': 'Download files are ready. Verify the SHA-256 after downloading.',
  'download.version': 'Version',
  'download.released': 'Released',
  'download.lastUpdated': 'Last updated',
  'download.android': 'Android',
  'download.versionCode': 'Version code',
  'download.size': 'Size',
  'download.checksum': 'SHA-256',
  'download.copy': 'Copy',
  'download.copied': 'Copied',
  'download.primaryLabel': 'Newer phones (recommended)',
  'download.primaryHint': 'For most Android phones. If it does not install, try the 32-bit build below.',
  'download.cta': 'Download APK',
  'download.otherSummary': 'Phone not supported? See other builds',
  'download.otherHint': 'arm64-v8a for most phones · armeabi-v7a for older 32-bit devices',
  'download.abi.armv7': 'Older 32-bit phones',
  'download.abi.x86': 'Emulator only',
  'download.x86Note': 'The x86_64 build is for emulators only.',
  'download.emulatorNote': 'Emulator detected. Install the arm64-v8a build on a real phone.',
  'download.iosTitle': 'This page is for the Android app',
  'download.iosBody': 'You can view this page on iPhone or iPad, but the APK installs on Android only.',
  'download.versionJson': 'Open version.json',
  'download.releaseNotes': 'Release notes',
  'download.noFile': 'File not published yet',
  'download.noNotes': 'No release notes for this build.',
  'download.template': 'Template',

  'requirements.eyebrow': 'Before you install',
  'requirements.title': 'What you need',
  'requirements.android': 'Android {version} or newer',
  'requirements.androidDesc': 'Check the system version in Settings > About phone',
  'requirements.source.title': 'Allow installs from this source',
  'requirements.source.desc': 'Android asks when you open the file. Open Settings and allow it for your browser.',
  'requirements.account.title': 'A company account',
  'requirements.account.desc': 'Sign in with the account issued by the company.',
  'requirements.network.title': 'An internet connection',
  'requirements.network.desc': 'Used to send attendance and reports. Queued items retry when the connection returns.',
  'requirements.notesTitle': 'Accuracy notes',
  'requirements.note1': 'Pay figures are estimates from verified hours. They are not a payslip.',
  'requirements.note2':
    'The app cannot show remaining leave days because the backend has no safe endpoint for that balance.',
  'requirements.note3':
    'The app is not fully offline. It retries queued submissions when the connection returns.',

  'faq.eyebrow': 'FAQ',
  'faq.title': 'Common questions',
  'faq.1.q': 'Why is the app not on Play Store?',
  'faq.1.a': 'It is an internal company app, so the APK is distributed from this page.',
  'faq.2.q': 'The install is blocked as unsafe.',
  'faq.2.a':
    'Android shows this because the file did not come from Play Store. Open Settings and allow installs for the browser you used.',
  'faq.3.q': 'How do I update?',
  'faq.3.a':
    'Download the new APK from this page and install it over the old version. Your account and local drafts stay on the device.',
  'faq.4.q': 'I forgot my password.',
  'faq.4.a': 'Contact your company system administrator.',
  'faq.5.q': 'Is the pay figure a real payslip?',
  'faq.5.a': 'No. It is an estimate from verified hours only.',

  'footer.tagline': 'Internal workforce operations for Cirrus Marine Group staff.',
  'footer.internal': 'Internal use only',
  'footer.contact': 'Contact your company system administrator for help.',
  'footer.note': 'Pay figures in the app are estimates, not payslips.',
  'footer.package': 'Package',
  'footer.copyright': '© 2026 Cirrus Marine Group',
};

const ms: Dict = {
  'meta.title': 'Cirrus EMS — Muat turun aplikasi untuk kakitangan Cirrus Marine Group',
  'meta.description':
    'Cirrus EMS menghimpunkan kehadiran dengan foto dan GPS, kerja juruteknik, laporan kerja, anggaran gaji dan permohonan cuti untuk kakitangan Cirrus Marine Group. Muat turun APK Android secara terus.',

  'a11y.skip': 'Langkau ke kandungan utama',
  'a11y.lang': 'Pilih bahasa',
  'a11y.menuOpen': 'Buka menu',
  'a11y.menuClose': 'Tutup menu',
  'a11y.mainNav': 'Menu utama',
  'a11y.logoAlt': 'Logo Cirrus EMS',
  'a11y.groupLogoAlt': 'Logo Cirrus Marine Group',
  'a11y.newTab': 'Dibuka dalam tab baharu',

  'nav.features': 'Ciri',
  'nav.screens': 'Paparan',
  'nav.install': 'Pasang',
  'nav.download': 'Muat turun',
  'nav.faq': 'Soalan',
  'nav.cta': 'Muat turun',

  'hero.eyebrow': 'Cirrus Marine Group · Aplikasi dalaman',
  'hero.title': 'Kehadiran dan kerja lapangan, dalam satu aplikasi.',
  'hero.lead':
    'Cirrus EMS menghimpunkan kehadiran dengan foto dan GPS, kerja juruteknik, laporan kerja, anggaran gaji dan permohonan cuti untuk kakitangan Cirrus Marine Group.',
  'hero.primary': 'Muat turun APK',
  'hero.secondary': 'Lihat ciri',
  'hero.factAndroid': 'Android APK',
  'hero.factAccount': 'Akaun syarikat diperlukan',
  'hero.factVersion': 'Versi',
  'hero.scroll': 'Tatal ke bawah',
  'hero.demo': 'Data demo',

  'features.eyebrow': 'Ciri utama',
  'features.title': 'Apa yang aplikasi uruskan',
  'features.lead': 'Empat bidang kerja, sepadan dengan fungsi sebenar aplikasi.',
  'features.1.title': 'Kehadiran di lokasi',
  'features.1.desc': 'Ambil foto dengan koordinat GPS dan semak sejarah setiap bulan.',
  'features.2.title': 'Aliran juruteknik lengkap',
  'features.2.desc': 'Pilih Job Code, mula kerja, rehat dan tamatkan kerja pada satu skrin.',
  'features.3.title': 'Laporan dan anggaran gaji',
  'features.3.desc': 'Hantar laporan dengan foto dan lihat anggaran gaji daripada jam yang disahkan.',
  'features.4.title': 'Permohonan cuti dan PDF',
  'features.4.desc': 'Hantar permohonan cuti kepada HR dan muat turun borang cuti sebagai PDF.',

  'screens.eyebrow': 'Dalam aplikasi',
  'screens.title': 'Daripada daftar masuk hingga laporan dihantar',
  'screens.lead': 'Paparan antara muka menggunakan data demo: Somchai Demo / EMP-0000. Tiada data kakitangan sebenar.',
  'screens.1.title': 'Daftar masuk di lokasi',
  'screens.2.title': 'Pilih Job Code',
  'screens.3.title': 'Jalankan syif',
  'screens.4.title': 'Hantar laporan',

  'install.eyebrow': 'Pemasangan',
  'install.title': 'Pasang dalam tiga langkah',
  'install.lead': 'Pemasangan Android secara terus, tidak diedarkan melalui Play Store.',
  'install.1.title': 'Muat turun APK',
  'install.1.desc': 'Tekan butang muat turun di halaman ini. Fail disimpan dalam folder Muat Turun.',
  'install.2.title': 'Benarkan sumber ini',
  'install.2.desc': 'Apabila Android bertanya, benarkan pemasangan daripada sumber ini untuk pelayar anda.',
  'install.3.title': 'Log masuk',
  'install.3.desc': 'Buka Cirrus EMS dan log masuk dengan akaun syarikat.',

  'download.eyebrow': 'Muat turun',
  'download.title': 'Cirrus EMS untuk Android',
  'download.lead': 'Fail APK terus, tidak diterbitkan melalui Play Store.',
  'download.status.loading': 'Menyemak binaan yang diterbitkan…',
  'download.status.empty': 'Belum ada APK diterbitkan. Halaman ini sedia untuk binaan pertama.',
  'download.status.fallback': 'version.json tidak dapat dibaca. Pautan fail terus dipaparkan di bawah.',
  'download.status.ready': 'Fail muat turun tersedia. Sahkan SHA-256 selepas memuat turun.',
  'download.version': 'Versi',
  'download.released': 'Tarikh terbit',
  'download.lastUpdated': 'Kemas kini terakhir',
  'download.android': 'Android',
  'download.versionCode': 'Kod versi',
  'download.size': 'Saiz',
  'download.checksum': 'SHA-256',
  'download.copy': 'Salin',
  'download.copied': 'Disalin',
  'download.primaryLabel': 'Telefon baharu (disyorkan)',
  'download.primaryHint': 'Untuk kebanyakan telefon Android. Jika gagal dipasang, cuba binaan 32-bit di bawah.',
  'download.cta': 'Muat turun APK',
  'download.otherSummary': 'Telefon tidak disokong? Lihat binaan lain',
  'download.otherHint': 'arm64-v8a untuk kebanyakan telefon · armeabi-v7a untuk peranti 32-bit lama',
  'download.abi.armv7': 'Telefon 32-bit lama',
  'download.abi.x86': 'Emulator sahaja',
  'download.x86Note': 'Binaan x86_64 hanya untuk emulator.',
  'download.emulatorNote': 'Emulator dikesan. Pasang binaan arm64-v8a pada telefon sebenar.',
  'download.iosTitle': 'Halaman ini untuk aplikasi Android',
  'download.iosBody': 'Anda boleh melihat halaman ini pada iPhone atau iPad, tetapi APK hanya boleh dipasang pada Android.',
  'download.versionJson': 'Buka version.json',
  'download.releaseNotes': 'Nota keluaran',
  'download.noFile': 'Fail belum diterbitkan',
  'download.noNotes': 'Tiada nota keluaran untuk binaan ini.',
  'download.template': 'Templat',

  'requirements.eyebrow': 'Sebelum memasang',
  'requirements.title': 'Apa yang diperlukan',
  'requirements.android': 'Android {version} atau lebih baharu',
  'requirements.androidDesc': 'Semak versi sistem dalam Tetapan > Perihal telefon',
  'requirements.source.title': 'Benarkan pemasangan daripada sumber ini',
  'requirements.source.desc': 'Android akan bertanya apabila fail dibuka. Buka Tetapan dan benarkan untuk pelayar anda.',
  'requirements.account.title': 'Akaun syarikat',
  'requirements.account.desc': 'Log masuk dengan akaun yang dikeluarkan oleh syarikat.',
  'requirements.network.title': 'Sambungan internet',
  'requirements.network.desc': 'Digunakan untuk menghantar kehadiran dan laporan. Item dalam baris gilir dicuba semula.',
  'requirements.notesTitle': 'Nota ketepatan',
  'requirements.note1': 'Angka gaji ialah anggaran daripada jam yang disahkan. Ia bukan slip gaji.',
  'requirements.note2':
    'Aplikasi tidak dapat memaparkan baki hari cuti kerana backend tiada endpoint selamat untuk baki itu.',
  'requirements.note3':
    'Aplikasi tidak berfungsi sepenuhnya luar talian. Ia mencuba semula penghantaran dalam baris gilir.',

  'faq.eyebrow': 'Soalan',
  'faq.title': 'Soalan lazim',
  'faq.1.q': 'Mengapa aplikasi tiada di Play Store?',
  'faq.1.a': 'Aplikasi ini untuk kegunaan dalaman syarikat, jadi fail APK diedarkan dari halaman ini.',
  'faq.2.q': 'Pemasangan disekat sebagai tidak selamat.',
  'faq.2.a':
    'Android memaparkan amaran ini kerana fail bukan dari Play Store. Buka Tetapan dan benarkan pemasangan untuk pelayar anda.',
  'faq.3.q': 'Bagaimana saya mengemas kini?',
  'faq.3.a':
    'Muat turun APK baharu dari halaman ini dan pasang di atas versi lama. Akaun dan draf dalam peranti kekal.',
  'faq.4.q': 'Saya lupa kata laluan.',
  'faq.4.a': 'Hubungi pentadbir sistem syarikat.',
  'faq.5.q': 'Adakah angka gaji ialah slip gaji sebenar?',
  'faq.5.a': 'Tidak. Ia hanya anggaran daripada jam yang disahkan.',

  'footer.tagline': 'Operasi tenaga kerja dalaman untuk kakitangan Cirrus Marine Group.',
  'footer.internal': 'Untuk kegunaan dalaman sahaja',
  'footer.contact': 'Hubungi pentadbir sistem syarikat untuk bantuan.',
  'footer.note': 'Angka gaji dalam aplikasi ialah anggaran, bukan slip gaji.',
  'footer.package': 'Pakej',
  'footer.copyright': '© 2026 Cirrus Marine Group',
};

const dictionaries: Record<Lang, Dict> = { th, en, ms };

const storageKey = 'cirrus-site-lang';
const langs: Lang[] = ['th', 'en', 'ms'];

function readStoredLang(): Lang {
  try {
    const stored = window.localStorage.getItem(storageKey);
    if (stored && langs.includes(stored as Lang)) return stored as Lang;
  } catch {
    // Storage can be blocked; fall back to English.
  }
  return 'en';
}

type LanguageValue = {
  lang: Lang;
  languageChanged: boolean;
  setLang: (lang: Lang) => void;
  t: (key: keyof Dict) => string;
};

const LanguageContext = createContext<LanguageValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStoredLang);
  const [languageChanged, setLanguageChanged] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(storageKey, lang);
    } catch {
      // Ignore storage errors.
    }
  }, [lang]);

  const t = useCallback((key: keyof Dict) => dictionaries[lang][key], [lang]);

  useEffect(() => {
    document.title = t('meta.title');
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = t('meta.description');
  }, [lang, t]);

  const value = useMemo<LanguageValue>(
    () => ({
      lang,
      languageChanged,
      setLang: (next) => {
        if (langs.includes(next) && next !== lang) {
          setLanguageChanged(true);
          setLangState(next);
        }
      },
      t,
    }),
    [lang, languageChanged, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage must be used inside LanguageProvider');
  return value;
}
