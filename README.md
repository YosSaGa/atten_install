<div align="center">
  <img src="docs/assets/readme-hero.svg" alt="Cirrus EMS — Android installation portal" width="100%" />

  <p><strong>Everything your team needs to get started with Cirrus EMS.</strong></p>
  <p>แนะนำแอป ดูวิธีติดตั้ง และดาวน์โหลด Android APK ได้ในที่เดียว</p>

  <p>
    <img src="https://img.shields.io/badge/React-19-102D40?style=flat-square&amp;logo=react&amp;logoColor=32D5C0" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5.9-102D40?style=flat-square&amp;logo=typescript&amp;logoColor=32D5C0" alt="TypeScript 5.9" />
    <img src="https://img.shields.io/badge/Vite-7-102D40?style=flat-square&amp;logo=vite&amp;logoColor=32D5C0" alt="Vite 7" />
    <img src="https://img.shields.io/badge/Android-7.0%2B-0F766E?style=flat-square&amp;logo=android&amp;logoColor=white" alt="Android 7.0 or newer" />
    <img src="https://img.shields.io/badge/Language-EN%20%2F%20TH%20%2F%20MS-0F766E?style=flat-square" alt="English, Thai and Bahasa Melayu" />
  </p>

  <p><a href="https://atten-install.vercel.app/">เปิดเว็บไซต์</a> · <a href="#เกี่ยวกับเว็บไซต์">เกี่ยวกับเว็บไซต์</a> · <a href="#เริ่มต้นพัฒนา">เริ่มต้นพัฒนา</a> · <a href="#เอกสาร">เอกสาร</a></p>
</div>

---

## เกี่ยวกับเว็บไซต์

เว็บไซต์สำหรับพนักงาน Cirrus Marine Group เพื่อแนะนำแอป Cirrus EMS และแจกจ่ายไฟล์ติดตั้ง Android โดยตรง ภายในเว็บมีภาพตัวอย่างการใช้งาน ขั้นตอนติดตั้ง ความต้องการของอุปกรณ์ และคำถามที่พบบ่อย

| ส่วน | รายละเอียด |
| --- | --- |
| **App overview** | แนะนำการลงเวลา งานช่าง รายงาน ประมาณการค่าแรง และการขอลา |
| **Installation guide** | อธิบายขั้นตอนดาวน์โหลด ติดตั้ง และเข้าสู่ระบบด้วยบัญชีบริษัท |
| **Android downloads** | แสดงเวอร์ชัน ขนาดไฟล์ และ SHA-256 พร้อมตัวเลือกตามสถาปัตยกรรมอุปกรณ์ |
| **Accessible experience** | รองรับมือถือ สามภาษา และการตั้งค่าลดการเคลื่อนไหว |

> [!NOTE]
> Repository นี้เป็นเว็บไซต์แนะนำและดาวน์โหลด ไม่ใช่ตัวแอปหรือ backend ของ Cirrus EMS ดูแอปได้ที่ [cirrus-ems-app](https://github.com/YosSaGa/cirrus-ems-app)

## เริ่มต้นพัฒนา

ต้องใช้ Node.js `^20.19.0` หรือ `>=22.12.0` และ npm

```sh
npm ci
npm run dev
```

เปิด URL ที่แสดงใน terminal แล้วใช้คำสั่งต่อไปนี้เพื่อตรวจสอบและ build:

```sh
npm run typecheck  # ตรวจสอบ TypeScript
npm run build      # ตรวจสอบและสร้างไฟล์ใน dist/
npm run preview    # ดู production build ในเครื่อง
```

## เอกสาร

| เอกสาร | เนื้อหา |
| --- | --- |
| [ภาพรวมเว็บไซต์](docs/WEBSITE_OVERVIEW.md) | จุดประสงค์ เนื้อหา และขอบเขตของเว็บ |
| [คู่มือ Build และเผยแพร่](BUILD.md) | การติดตั้ง อัปเดต APK ตรวจสอบ checksum และนำเว็บขึ้นเซิร์ฟเวอร์ |
| [ข้อมูลเวอร์ชัน](public/downloads/version.json) | ข้อมูล release และไฟล์ดาวน์โหลดที่เว็บไซต์ใช้แสดงผล |

<div align="center">
  <br />
  <strong>Cirrus EMS</strong><br />
  <sub>Internal workforce operations · Cirrus Marine Group</sub>
</div>
