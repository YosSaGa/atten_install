# Cirrus EMS

เว็บไซต์แนะนำและดาวน์โหลดแอป Cirrus EMS สำหรับพนักงานของ Cirrus Marine Group พัฒนาด้วย React, TypeScript และ Vite รองรับภาษาไทย อังกฤษ และ Bahasa Melayu

## เริ่มต้นใช้งาน

ต้องมี Node.js 20.19 ขึ้นไป หรือ 22.12 ขึ้นไป และ npm

```bash
npm install
npm run dev
```

เปิด URL ที่แสดงใน terminal เพื่อดูเว็บไซต์ในเครื่อง

## Build

```bash
npm run build
npm run preview
```

ไฟล์สำหรับเผยแพร่อยู่ใน `dist/` และต้องให้บริการผ่านเว็บเซิร์ฟเวอร์

## ไฟล์ดาวน์โหลด

ข้อมูลเวอร์ชันและไฟล์ APK อยู่ใน `public/downloads/` ดูขั้นตอนการจัดเตรียมไฟล์ การตรวจสอบ checksum และการเผยแพร่ได้ใน [BUILD.md](BUILD.md)
