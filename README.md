# Cirrus EMS — Landing & Download Site (Spec for AI Agent)

สถานะ: **สเปกเท่านั้น ยังไม่เริ่มสร้าง**
โฟลเดอร์นี้เป็นรากของเว็บไซต์ (static site) แยกจาก repo แอป Flutter ที่ `C:\Users\yossa\Downloads\attendance_app-main`

เป้าหมาย: หน้าเว็บ 1 หน้า สำหรับ **แนะนำว่าแอปคืออะไร** และ **แจกไฟล์ APK พร้อมวิธีติดตั้ง** ให้พนักงานดาวน์โหลดเองได้

---

## 1. ขอบเขต

ทำ:
- Landing page แบบ static (HTML/CSS/JS ไม่ต้องมี framework)
- หน้าแนะนำฟีเจอร์ + ภาพหน้าจอ + วิธีติดตั้ง + กล่องดาวน์โหลด
- ระบบเลือกไฟล์ APK ตามสถาปัตยกรรมเครื่อง พร้อม checksum
- รองรับมือถือเป็นหลัก (ผู้ใช้เปิดจากมือถือเพื่อโหลด APK)

ไม่ทำ:
- ไม่แก้โค้ด Flutter ใน `attendance-app-main` (อ่านอย่างเดียว)
- ไม่ทำ backend, ระบบ login, ระบบ analytics, ระบบนับยอดดาวน์โหลด
- ไม่ทำ Play Store listing, ไม่ทำ iOS build
- ไม่แต่งตัวเลขผู้ใช้ จำนวนบริษัท รีวิว หรือสถิติใด ๆ ที่ไม่มีข้อมูลจริง

---

## 2. ข้อมูลจริงของแอป (ใช้คำเหล่านี้เท่านั้น)

| รายการ | ค่า |
|---|---|
| ชื่อที่แสดง | Cirrus EMS |
| เจ้าของ | Cirrus Marine Group |
| Package / applicationId | `com.cirrusgroup.ems` |
| Flutter package name | `cirrus_app` |
| เวอร์ชันปัจจุบัน | `1.0.0+1` (อ่านจาก `pubspec.yaml` ตอน build) |
| แพลตฟอร์มที่แจก | Android (APK) |
| ช่องทางแจก | โหลด APK จากเว็บนี้ ไม่ผ่าน Play Store |
| Backend | `https://api.cirrusmarine.site/api/v1/ems` |
| ต้องล็อกอิน | ใช่ ใช้บัญชีบริษัท |
| ต้องต่ออินเทอร์เน็ต | ใช่ (มี retry queue แต่ไม่ใช่ offline-first) |

ขนาดไฟล์ APK (อ้างอิงบิลด์ล่าสุดใน `build\app\outputs\flutter-apk\` — ค่าเปลี่ยนทุกบิลด์ ห้าม hardcode ใน HTML):

| ABI | ไฟล์ | ขนาดโดยประมาณ |
|---|---|---|
| arm64-v8a | `app-arm64-v8a-release.apk` | ~23 MB |
| armeabi-v7a | `app-armeabi-v7a-release.apk` | ~21 MB |
| x86_64 | `app-x86_64-release.apk` | ~24 MB (emulator เท่านั้น) |

ฟีเจอร์ที่พูดถึงได้ (ตรงกับโค้ดจริง ห้ามเกินนี้):
1. **ลงเวลา** — ถ่ายรูป + พิกัด GPS, ไทม์ไลน์ 4 ช่วงต่อวัน, ประวัติรายเดือน, คิวส่งซ้ำเมื่อเน็ตหลุด, ปิดรับสแกนหลัง 23:00 ตามเวลาประเทศไทย
2. **โหมดช่าง** — เลือก Job Code, Check In / พักเบรก / Check Out, โควต้าพัก 1 ชม./วัน พร้อมกลับเข้าทำงานอัตโนมัติ, บังคับส่งรายงานการทำงานหลังจบกะพร้อมรูปอย่างน้อย 1 รูป (สูงสุด 4), แก้รายงานที่ถูกตีกลับได้, ตารางงานรายสัปดาห์
3. **ค่าแรงและใบลา** — ประมาณการค่าแรงจากชั่วโมงที่ยืนยันแล้ว, คำนวณจากฐานเงินเดือน ÷ 30 วัน ÷ 8 ชม. (ถ้าไม่มีฐานเงินเดือนใช้ 300 บาท/8 ชม.), Pay Simulator ฝั่งเครื่อง, ส่งใบลาเข้า HR, PDF ใบลาไทย/อังกฤษ
4. **อื่น ๆ** — 3 ธีม (Default / Pure White / Obsidian Black), 3 ภาษา (English / ไทย / Bahasa Melayu), สลับบัญชี, เก็บ token แบบเข้ารหัสในเครื่อง

ข้อความที่ต้องมีเพื่อความถูกต้อง:
- ค่าแรงในแอปเป็น **ประมาณการ** ไม่ใช่สลิปเงินเดือน
- ใบลาแสดงยอดวันลาคงเหลือไม่ได้ (Backend ไม่มี endpoint ที่ปลอดภัย)
- ห้ามอ้างว่าแอปทำงานออฟไลน์เต็มรูปแบบ

---

## 3. โครงหน้า (เรียงตามลำดับ)

1. **Sticky header** — โลโก้ + ชื่อ Cirrus EMS + ปุ่ม `ดาวน์โหลด` (เลื่อนไป section 5)
2. **Hero** — tagline, คำอธิบาย 2 บรรทัด, ปุ่มหลัก `ดาวน์โหลด APK`, ปุ่มรอง `ดูฟีเจอร์`, ภาพมือถือ 1 ภาพ (mockup)
3. **สรุป 4 ฟีเจอร์** — การ์ด 4 ใบ (ไอคอน + หัวข้อ + 1 ประโยค) ตรงกับข้อ 2
4. **ภาพหน้าจอ** — 3–4 ภาพแนวตั้ง เรียงเป็นขั้นตอน: ลงเวลา → Job Code → กำลังทำงาน → รายงาน
5. **วิธีติดตั้ง 3 ขั้น** — ต้องอยู่ก่อนกล่องดาวน์โหลดหรือติดกัน เพื่อไม่ให้ผู้ใช้หลง
6. **กล่องดาวน์โหลด** — ระบุเวอร์ชัน/วันที่/ขนาด/ABI, ปุ่มหลัก arm64, ปุ่มพับสำหรับ ABI อื่น, checksum ให้คัดลอก, ลิงก์ `version.json`
7. **ความต้องการของเครื่อง** — Android, ต้องอนุญาตติดตั้งจากแหล่งอื่น, ต้องมีบัญชีบริษัท, ต้องต่ออินเทอร์เน็ต
8. **FAQ** — 3–5 ข้อ (ติดตั้งไม่ได้ / อัปเดตยังไง / ลืมรหัสผ่าน / ทำไมไม่มีใน Play Store / ข้อมูลค่าแรง)
9. **Footer** — Cirrus Marine Group, ช่องทางแจ้งปัญหา, หมายเหตุว่าใช้ภายในองค์กร

ห้ามเพิ่ม section ขายของเชิงการตลาด เช่น รีวิวลูกค้า ตัวเลขประหยัดเวลา โล่รางวัล

---

## 4. Design system

ใช้ token เดียวกับแอป (`DESIGN.md` ของ repo):

```css
:root{
  --canvas:#F3F6F7;
  --surface:#FAFCFC;
  --navy:#102D40;
  --teal:#32D5C0;
  --muted:#536575;
  --border:#DFE8EC;
  --radius-pill:999px;
  --radius-hero:28px;
  --radius-card:24px;
  --radius-input:16px;
}
```

- Typography: หัวข้ออังกฤษ `Bebas Neue` (letter-spacing บวก), เนื้อหา/ไทย `IBMPlexSansThai` น้ำหนัก 400/500/600/700
- ฟอนต์มีใน repo แอปที่ `assets\fonts\` — คัดลอกมาไว้ `assets/fonts/` ของเว็บ พร้อมไฟล์ OFL license
- โลโก้: `lib\assets\Cirrus_app_logo.svg` (ใช้เป็นหลัก), `cirrus_group_logo.png` สำหรับ footer
- สัดส่วนสี: off-white 60% / navy 30% / teal 10% — teal ใช้เป็น accent เท่านั้น
- ห้ามใช้ `AppColors.textPrimary` (ไม่มีในระบบ) — ใช้ `--navy` หรือ navy ที่ลด alpha
- ปุ่มพื้น navy ต้องใช้ตัวอักษรสีอ่อนที่อ่านชัด (`#F1F5F9` ขึ้นไป) ไม่ใช่ teal บน teal
- Spacing ใช้สเกล 4px, section padding แนวตั้ง 64–96px desktop / 40–56px mobile
- Breakpoint: 360 / 480 / 768 / 1024 / 1280; เนื้อหาสูงสุด 1120px
- Motion: fade/slide เข้า 200–300ms, `prefers-reduced-motion: reduce` → ปิดทั้งหมด, ห้าม parallax หนักหรือ shader
- Accessibility: contrast ≥ 4.5:1 สำหรับข้อความ, ปุ่ม/ลิงก์สูง ≥ 48px, มี `:focus-visible`, ภาพทุกภาพมี `alt`, `<html lang="th">` (หรือสลับตามภาษา)

---

## 5. สถาปัตยกรรมไฟล์ (แนะนำ)

```
atten_install/
  README.md                  # ไฟล์นี้
  index.html
  assets/
    css/site.css
    js/download.js           # เลือก ABI + checksum + ปุ่มคัดลอก
    fonts/                   # Bebas Neue + IBMPlexSansThai + OFL
    img/                     # โลโก้ + ภาพหน้าจอ (webp/jpg ย่อแล้ว)
  downloads/
    app-arm64-v8a-release.apk
    app-armeabi-v7a-release.apk
    app-x86_64-release.apk
    version.json
  .nojekyll                  # ถ้าใช้ GitHub Pages
```

- ไม่ใช้ bundler, ไม่ใช้ CDN ภายนอก (ฟอนต์/ไอคอน self-host)
- ไอคอนใช้ SVG inline หรือไฟล์ใน `assets/img/` ห้ามโหลด icon font จากภายนอก
- ภาพหน้าจอ: กว้างไม่เกิน 900px, webp คุณภาพ 80, ใส่ `width`/`height` กัน layout shift, `loading="lazy"`

---

## 6. ระบบดาวน์โหลด

### 6.1 `version.json`

แหล่งความจริงเดียวของหน้าเว็บ — JS อ่านไฟล์นี้แล้วเติมข้อความ ไม่ hardcode ใน HTML

```json
{
  "appName": "Cirrus EMS",
  "version": "1.0.0",
  "versionCode": 1,
  "releaseDate": "2026-12-04",
  "minAndroid": "8.0",
  "mandatory": false,
  "releaseNotes": ["แจ้งเตือนงานที่มอบหมายเมื่อเปิดแอป", "กันส่งรายงานซ้ำ"],
  "downloads": [
    {
      "abi": "arm64-v8a",
      "label": "มือถือรุ่นใหม่ (แนะนำ)",
      "file": "downloads/app-arm64-v8a-release.apk",
      "sizeBytes": 0,
      "sha256": "<คำนวณตอนปล่อยบิลด์>"
    },
    {
      "abi": "armeabi-v7a",
      "label": "มือถือรุ่นเก่า (32-bit)",
      "file": "downloads/app-armeabi-v7a-release.apk",
      "sizeBytes": 0,
      "sha256": "<คำนวณตอนปล่อยบิลด์>"
    },
    {
      "abi": "x86_64",
      "label": "Emulator เท่านั้น",
      "file": "downloads/app-x86_64-release.apk",
      "sizeBytes": 0,
      "sha256": "<คำนวณตอนปล่อยบิลด์>"
    }
  ]
}
```

- `sizeBytes`/`sha256` ต้องคำนวณจากไฟล์จริงทุกครั้งที่ปล่อยบิลด์ ไม่ลอกจากบิลด์เก่า (`sizeBytes: 0` = ยังไม่กรอก ห้ามเดาตัวเลข)
- `minAndroid` ยืนยันจาก `flutter.minSdkVersion` ตอน build (Flutter 3.50) อย่าเดา
- รูปแบบนี้ตั้งใจให้ตรงกับแผน In-App Self-Update ที่ค้างใน `TASK_STATUS.md` เพื่อใช้ไฟล์เดียวกันในอนาคต

### 6.2 พฤติกรรมหน้าเว็บ

1. ปุ่มหลักชี้ `arm64-v8a` เสมอ (มือถือจริงส่วนใหญ่)
2. ถ้าตรวจ `navigator.userAgent` เจอ `x86_64`/`emulator` ให้แสดงแบนเนอร์เตือนว่ากำลังใช้เครื่องจำลอง
3. ปุ่ม ABI อื่นอยู่ใน `<details>` "เครื่องไม่รองรับ? ดูตัวเลือกอื่น"
4. แสดงค่า `version`, `releaseDate`, `sizeBytes` (จัดรูปแบบ MB), `sha256` (ตัด 12 ตัวแรก + ปุ่มคัดลอกค่าเต็ม)
5. ถ้าโหลด `version.json` ไม่ได้ → แสดงข้อความ fallback + ลิงก์ไฟล์ตรง ห้ามปล่อยปุ่มตาย
6. ลิงก์ทุกปุ่มเป็น `<a download>` ไม่ใช้ JS สร้าง blob

### 6.3 วิธีปล่อยบิลด์ใหม่ (เขียนไว้ให้ agent ทำซ้ำ)

1. build: `F:\bin\flutter.bat build apk --release --split-per-abi --obfuscate --split-debug-info=build/app/outputs/symbols -t lib/main.dart`
2. คัดลอก APK 3 ตัวจาก `build\app\outputs\flutter-apk\` ไป `downloads\` (ทับไฟล์เดิม เปลี่ยนชื่อให้คงที่)
3. คำนวณขนาด + SHA-256:
   `Get-FileHash .\downloads\app-arm64-v8a-release.apk -Algorithm SHA256`
4. อัปเดต `version.json` (version, versionCode, releaseDate, releaseNotes, sizeBytes, sha256)
5. ตรวจลิงก์ทั้ง 3 ไฟล์เปิดได้จริงและ checksum ตรง

---

## 7. เนื้อหาพร้อมใช้

### 7.1 ภาษาไทย

Hero:
> **ลงเวลาและงานช่าง ครบในแอปเดียว**
> Cirrus EMS รวมการลงเวลาด้วยรูปและพิกัด งานช่าง รายงานการทำงาน ค่าแรง และใบลา ไว้ในที่เดียว สำหรับพนักงาน Cirrus Marine Group

ปุ่ม: `ดาวน์โหลด APK` · `ดูฟีเจอร์`

การ์ด 4 ใบ:
1. **ลงเวลาหน้างาน** — ถ่ายรูปพร้อมพิกัด และดูประวัติย้อนหลังได้ทุกเดือน
2. **งานช่างครบวงจร** — เลือก Job Code เริ่มงาน พักเบรก และปิดงานได้ในหน้าจอเดียว
3. **รายงานและค่าแรง** — ส่งรายงานพร้อมรูป และดูประมาณการค่าแรงจากชั่วโมงที่ยืนยันแล้ว
4. **ใบลาและ PDF** — ส่งคำขอลาเข้า HR และดาวน์โหลดใบลาเป็น PDF ได้ทันที

ขั้นติดตั้ง:
1. กดปุ่มดาวน์โหลดในหน้านี้
2. เปิดไฟล์ที่ดาวน์โหลด แล้วอนุญาตให้ติดตั้งจากแหล่งอื่นเมื่อระบบถาม
3. เปิดแอป Cirrus EMS แล้วเข้าสู่ระบบด้วยบัญชีบริษัท

FAQ:
- **ทำไมไม่มีใน Play Store?** แอปใช้ภายในองค์กร จึงแจกไฟล์ติดตั้งจากหน้านี้โดยตรง
- **ติดตั้งไม่ได้ขึ้น "ไม่ปลอดภัย"?** เป็นเพราะไฟล์ไม่ได้มาจาก Play Store กด "ตั้งค่า" แล้วเปิดอนุญาตสำหรับเบราว์เซอร์ที่ใช้โหลด
- **อัปเดตอย่างไร?** ดาวน์โหลดไฟล์ใหม่จากหน้านี้ทับของเดิม ข้อมูลบัญชีและแบบร่างในเครื่องยังอยู่
- **ลืมรหัสผ่าน?** ติดต่อผู้ดูแลระบบของบริษัท
- **ค่าแรงในแอปคือสลิปจริงไหม?** ไม่ใช่ เป็นการประมาณการจากชั่วโมงที่ยืนยันแล้วเท่านั้น

### 7.2 English (ใช้เมื่อมีตัวสลับภาษา)

- Hero: **Attendance and field work, in one app.**
- Sub: Cirrus EMS brings photo and GPS attendance, technician jobs, work reports, pay estimates and leave requests together for Cirrus Marine Group staff.
- CTA: `Download APK` · `See features`
- Cards: On-site attendance / End-to-end technician flow / Reports and pay estimate / Leave requests and PDF
- Install: Download → Allow install from this source → Open and sign in with your company account

ถ้าทำสองภาษา: ปุ่มสลับ `TH | EN` มุมขวาบน, จำค่าใน `localStorage`, เปลี่ยน `lang` ของ `<html>`, ห้ามโหลดหน้าใหม่

---

## 8. ทรัพย์สินที่ต้องเตรียม (Asset checklist)

| รายการ | ที่มา | หมายเหตุ |
|---|---|---|
| โลโก้ SVG | `attendance-app-main\lib\assets\Cirrus_app_logo.svg` | ใช้ใน header/hero |
| โลโก้แนวนอน | `attendance-app-main\lib\assets\cirrus_group_logo.png` | footer |
| ฟอนต์ Bebas Neue | `attendance-app-main\assets\fonts\BebasNeue-Regular.ttf` | + `BebasNeue-OFL.txt` |
| ฟอนต์ IBM Plex Sans Thai | `attendance-app-main\assets\fonts\IBMPlexSansThai-*.ttf` | 4 น้ำหนัก + OFL |
| ภาพหน้าจอ 3–4 ภาพ | **ต้องถ่ายใหม่** | ห้ามใช้ภาพใน `.oil-ui\screenshots\` ตรง ๆ |
| Mockup มือถือ | สร้างจาก CSS/SVG หรือใส่ภาพหน้าจอในกรอบ | ห้ามใช้ภาพ stock ที่มีโลโก้อื่น |

กฎภาพหน้าจอ:
- ภาพใน `.oil-ui\screenshots\` **มีข้อมูลพนักงานจริง** (ชื่อ, รหัสพนักงาน, งานจริง) → ห้ามนำขึ้นเว็บสาธารณะ
- ถ่ายใหม่ด้วยบัญชี demo ที่มีชื่อสมมติ เช่น `Somchai Demo` / `EMP-0000`
- ถ้าถ่ายใหม่ไม่ได้ ให้เบลอ/ปิดข้อมูลส่วนตัวทุกจุดก่อนใช้
- ตรวจภาพสุดท้ายอีกครั้งว่ามี token, อีเมลจริง, เบอร์โทร หรือชื่อเรือลูกค้าไม่หลุด

---

## 9. Acceptance criteria

- [ ] เปิดที่ความกว้าง 360px ไม่มี horizontal scroll และปุ่มดาวน์โหลดมองเห็นได้โดยไม่ต้องซูม
- [ ] ปุ่ม `ดาวน์โหลด` ทุกปุ่มชี้ไฟล์ที่มีอยู่จริง ตอบ 200
- [ ] `version.json` โหลดผ่าน fetch ได้ (ไม่ติด CORS เพราะอยู่โดเมนเดียวกัน)
- [ ] ค่า version/ขนาด/checksum บนหน้าเว็บตรงกับไฟล์จริง
- [ ] SHA-256 ที่แสดงตรงกับ `Get-FileHash` ของไฟล์นั้น
- [ ] ไม่มีข้อความอ้างเกินจริง: ไม่มีคำว่า "ฟรีตลอดชีพ", "ดีที่สุด", ตัวเลขผู้ใช้, รีวิว
- [ ] ไม่มีข้อมูลพนักงานจริงในภาพใด ๆ
- [ ] ทำงานได้เมื่อปิด JavaScript (ยังเห็นเนื้อหาและลิงก์ดาวน์โหลด arm64)
- [ ] Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95
- [ ] ฟอนต์/ไอคอนโหลดจากโดเมนตัวเอง ไม่มี request ไป CDN ภายนอก
- [ ] มี `lang` ที่ถูกต้อง, ทุกภาพมี `alt`, ทุกปุ่มเป็น `<button>` หรือ `<a>` จริง
- [ ] `prefers-reduced-motion` ปิด animation ทั้งหมด
- [ ] ข้อความระบุชัดว่าเป็นแอปภายในองค์กรและค่าแรงเป็นเพียงประมาณการ

---

## 10. Deployment

แนะนำ GitHub Pages หรือ Cloudflare Pages (static, ฟรี, HTTPS):

- Root = โฟลเดอร์นี้, entry = `index.html`
- GitHub Pages: ใส่ `.nojekyll`
- ตั้ง cache: `*.apk` → `Cache-Control: public, max-age=3600` (ไม่ควร cache นาน เพราะชื่อไฟล์คงที่), `version.json` → `no-cache`, `assets/*` → `max-age=31536000, immutable`
- ถ้าต้องจำกัดการเข้าถึง: ใส่ Cloudflare Access หรือ Basic Auth ที่ edge — ห้ามทำ "รหัสผ่านใน JS"
- ถ้าไม่ต้องการให้ search engine เจอ: `<meta name="robots" content="noindex, nofollow">` + `robots.txt`
- ห้าม commit token, รหัสผ่าน, หรือไฟล์ `.env` ลงโฟลเดอร์นี้

---

## 11. ลำดับงานที่ agent ควรทำ

1. อ่าน `README.md` นี้ + `attendance-app-main\README.md` + `DESIGN.md` เพื่อยืนยันโทนและข้อความ
2. ตรวจ `downloads\` ว่ามี APK 3 ตัวหรือยัง ถ้าไม่มี ให้ build ตามข้อ 6.3 (ต้องมี Flutter ที่ `F:\bin\flutter.bat`)
3. สร้าง `version.json` จากไฟล์จริง (ขนาด + SHA-256)
4. สร้าง `index.html` + `assets/css/site.css` ตามโครงข้อ 3 และ token ข้อ 4
5. คัดลอกโลโก้/ฟอนต์ + license
6. ขอ/ถ่ายภาพหน้าจอ demo แล้วย่อเป็น webp
7. เขียน `assets/js/download.js` อ่าน `version.json` เติมข้อความ + ปุ่มคัดลอก checksum
8. ตรวจ acceptance criteria ข้อ 9 ทุกข้อ
9. อัปเดต README นี้เฉพาะส่วนที่เปลี่ยนจริง (เช่น URL ที่ deploy, วันที่ปล่อยบิลด์)

---

## 12. คำถามที่ต้องยืนยันกับเจ้าของโปรเจกต์ก่อน/ระหว่างทำ

1. เว็บนี้ให้ **สาธารณะ** หรือ **ภายในองค์กรเท่านั้น** (มีผลกับ noindex และการใส่ Access)
2. ใช้ภาษา **ไทยอย่างเดียว** หรือ **ไทย + อังกฤษ**
3. โฮสต์ที่ไหน: GitHub Pages / Cloudflare Pages / เซิร์ฟเวอร์บริษัท
4. โดเมนที่ต้องการ เช่น `ems.cirrusmarine.site` หรือ subpath
5. มีช่องทางแจ้งปัญหาที่ต้องการให้ลิงก์ (อีเมล, LINE, ผู้ดูแล IT)
6. ต้องการให้มีหน้า `/changelog` แยกหรือแสดง release notes ในกล่องดาวน์โหลดพอ
7. ต้องรองรับ iOS ในอนาคตหรือไม่ (ถ้าใช่ ให้เผื่อโครงหน้า แต่ยังไม่ต้องมีปุ่ม)

---

## 13. เอกสารอ้างอิงใน repo แอป

- `README.md` — ภาพรวมฟีเจอร์และข้อจำกัด
- `DESIGN.md` — สี ฟอนต์ motion และข้อกำหนด UI
- `PROJECT_STRUCTURE.md` — ตำแหน่งไฟล์/asset
- `TASK_STATUS.md` — สถานะงานล่าสุดและแผน In-App Self-Update
- `AGENTS.md` — กติกาการทำงานใน repo แอป (ห้ามแตะ API/auth/สูตร)
