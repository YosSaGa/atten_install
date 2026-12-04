# การติดตั้งและปล่อยเว็บ Cirrus EMS

คู่มือปฏิบัติสำหรับผู้ดูแลเว็บไซต์ ดูภาพรวมโครงการได้ใน `README.md`

## 1. ความต้องการของเครื่อง

- Node.js 20 ขึ้นไป (ทดสอบด้วย Node 24)
- npm 10 ขึ้นไป
- ไม่ต้องใช้ Flutter สำหรับฝั่งเว็บ

## 2. รันในเครื่อง

```powershell
npm install
npm run dev
```

Vite จะเปิดที่ `http://localhost:5173/`

## 3. ตรวจสอบก่อนปล่อย

```powershell
npm run typecheck
npm run build
npm run preview
```

ผลลัพธ์ทั้งหมดอยู่ใน `dist/` ให้เปิด `dist/` ผ่านเว็บเซิร์ฟเวอร์เท่านั้น (อย่าเปิดไฟล์ `index.html` ด้วย `file://` เพราะ `fetch` ของ `version.json` จะถูกบล็อก)

ตรวจรายการนี้ก่อนทุกครั้งที่ปล่อย:

- เปลี่ยนภาษาได้ทั้ง ไทย / English / Bahasa Melayu และไม่โหลดหน้าใหม่
- ปุ่มดาวน์โหลด disabled เมื่อ `sizeBytes` หรือ `sha256` ว่าง
- `version.json` แสดงเวอร์ชัน วันที่ และ Android ขั้นต่ำถูกต้อง
- ไม่มี horizontal scroll ที่ความกว้าง 360 px
- กด Tab แล้วเห็น focus ring ทุกปุ่ม

## 4. ปล่อยเว็บขึ้นเซิร์ฟเวอร์บริษัท

1. รัน `npm run build`
2. คัดลอกไฟล์ใน `dist/` ไปยัง document root ของเว็บเซิร์ฟเวอร์
3. ตั้งค่า cache ตามนี้

| ไฟล์ | Cache-Control |
| --- | --- |
| `index.html`, `version.json` | `no-cache` |
| `assets/*` (มี hash ในชื่อไฟล์) | `public, max-age=31536000, immutable` |
| `downloads/*.apk` | `public, max-age=3600` |

`vite.config.ts` ตั้ง `base: './'` ไว้แล้ว จึงวางเว็บไว้ที่ root หรือ subpath เช่น `https://intranet.cirrus.../ems/` ได้โดยไม่ต้องแก้โค้ด

ห้ามแก้ไฟล์ใน `dist/` โดยตรง เพราะจะถูกเขียนทับในการ build ครั้งถัดไป ให้แก้ที่ `public/` หรือ `src/` แล้ว build ใหม่

## 5. เพิ่มไฟล์ APK รุ่นใหม่

ไฟล์ APK ต้องอยู่ใน `public/downloads/` เพื่อให้ Vite คัดลอกไปที่ `dist/downloads/` อัตโนมัติ

ชื่อไฟล์ที่เว็บอ้างอิง:

```
app-arm64-v8a-release.apk     ← เครื่องหลัก แนะนำให้อัปโหลดรุ่นนี้
app-armeabi-v7a-release.apk   ← เครื่อง 32-bit รุ่นเก่า
app-x86_64-release.apk        ← emulator เท่านั้น
```

### 5.1 สร้าง APK

ใช้คำสั่งจาก repo แอป (`attendance_app-main`):

```powershell
F:\bin\flutter.bat build apk --release --split-per-abi --obfuscate --split-debug-info=build/app/outputs/symbols -t lib/main.dart
```

ไฟล์ผลลัพธ์อยู่ที่ `build\app\outputs\flutter-apk\`

### 5.2 คัดลอกไฟล์และคำนวณค่า

```powershell
$root = "C:\path\to\atten_install"
$apk  = "C:\path\to\attendance_app-main\build\app\outputs\flutter-apk"

Copy-Item "$apk\app-arm64-v8a-release.apk"   "$root\public\downloads\" -Force
Copy-Item "$apk\app-armeabi-v7a-release.apk" "$root\public\downloads\" -Force
Copy-Item "$apk\app-x86_64-release.apk"     "$root\public\downloads\" -Force

Get-ChildItem "$root\public\downloads\*.apk" | ForEach-Object {
  $hash = (Get-FileHash $_.FullName -Algorithm SHA256).Hash.ToLower()
  "{0}`n  sizeBytes = {1}`n  sha256    = {2}" -f $_.Name, $_.Length, $hash
}
```

`sizeBytes` ต้องเป็นขนาดจริงเป็นไบต์ (ค่า `Length`) ไม่ใช่ปัดเป็น MB

### 5.3 อัปเดต `public/downloads/version.json`

แก้ทีละรายการ:

- `version` เช่น `"1.1.0"`
- `versionCode` ระบุรหัสจาก APK หลัก arm64-v8a; Flutter split APK กำหนดรหัสของแต่ละ ABI ต่างกัน ให้ตรวจจากไฟล์จริงและเพิ่มรหัสสำหรับรุ่นใหม่ก่อนเผยแพร่
- `releaseDate` รูปแบบ `YYYY-MM-DD`
- `releaseNotes` รายการสั้น ๆ ภาษาที่ใช้บนหน้าเว็บ
- `sizeBytes` และ `sha256` ของแต่ละ ABI จากข้อ 5.2
- `minAndroid` ต้องตรงกับ `minSdkVersion` จริงของแอป (ปัจจุบัน Android 7.0 = API 24)

ตัวอย่างรายการ:

```json
{
  "abi": "arm64-v8a",
  "label": "มือถือรุ่นใหม่ (แนะนำ)",
  "file": "downloads/app-arm64-v8a-release.apk",
  "sizeBytes": 24117248,
  "sha256": "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"
}
```

ปุ่มดาวน์โหลดจะเปิดใช้เมื่อ `sizeBytes > 0` และ `sha256` ไม่ว่างเท่านั้น ถ้ายังไม่กรอก เว็บจะแสดงสถานะ "ยังไม่มีไฟล์ APK เผยแพร่" และปุ่มจะถูก disable

### 5.4 ปล่อย

```powershell
npm run build
```

แล้วคัดลอก `dist/` ขึ้นเซิร์ฟเวอร์ตามข้อ 4 ตรวจว่า `dist/downloads/` มีไฟล์ `.apk` และ `version.json` ครบ

## 6. ไฟล์สำคัญ

| ไฟล์ | หน้าที่ |
| --- | --- |
| `src/i18n.tsx` | ข้อความ 3 ภาษา |
| `src/version.tsx` | โหลดและอ่าน `version.json` |
| `src/components/Download.tsx` | กล่องดาวน์โหลดและสถานะไฟล์ |
| `public/downloads/version.json` | แหล่งความจริงของเวอร์ชันและไฟล์ |
| `public/robots.txt` | `noindex, nofollow` |
| `index.html` | meta, noindex, no-JS fallback |

## 7. ข้อควรระวัง

- เว็บนี้เป็น SPA ต้องมี rewrite ทุก path ไปที่ `index.html` ถ้าเซิร์ฟเวอร์ไม่ได้ให้บริการเฉพาะหน้าแรก (ปัจจุบันมีหน้าเดียวและใช้ anchor ภายในหน้า จึงไม่จำเป็นถ้าเข้าที่ `/` หรือ `/ems/` โดยตรง)
- อย่าใส่ภาพหน้าจอจริงที่มีข้อมูลพนักงานลงในโฟลเดอร์ `public/`
- ค่าแรงในแอปเป็นเพียงประมาณการ ใบลาแสดงยอดคงเหลือไม่ได้ และแอปไม่ทำงานออฟไลน์เต็มรูปแบบ ต้องคงข้อความเหล่านี้ไว้ในหน้าเว็บ
