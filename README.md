# Smart Classroom AI — ระบบจัดการพลังงานอัจฉริยะในห้องเรียนด้วยปัญญาประดิษฐ์

หน้าเว็บไซต์ Landing Page สไตล์โฆษณาเชิงพาณิชย์ (Modern Smart Campus) สำหรับนำเสนอโครงงาน **Smart Classroom Energy Management System** รองรับ 2 ภาษา (**TH / EN**) พร้อม **Interactive 4-Step Showcase**, **V1 Pinout / V2 Distributed Architecture Tabs** และ **Lightbox Gallery** ออกแบบให้โฮสต์ฟรีบน **GitHub Pages** และนำไปฝังแบบ **Full-Page Embed บน Google Sites** ได้ทันที

## 1. วิธีเปลี่ยนเป็นเนื้อหาและรูปถ่ายโครงงานจริง
- **แก้ข้อความทั้งหมด (ไทย/อังกฤษ)**: เปิดไฟล์ [`i18n.js`](./i18n.js) แล้วแก้ไขข้อความในส่วน `th` และ `en`
- **เปลี่ยนรูปภาพโครงงาน**: นำรูปถ่ายจริง (`.jpg`, `.png`, `.webp`) มาวางในโฟลเดอร์ `assets/` แล้วแก้ path รูปภาพใน:
  - [`index.html`](./index.html) (ภาพ Hero และภาพ Gallery)
  - [`i18n.js`](./i18n.js) (ภาพประกอบ Step 1–4 และ Gallery ใน Lightbox)

## 2. วิธีนำขึ้น GitHub Pages (ฟรี)
1. สร้าง Repository ใหม่บน GitHub (ตั้งเป็น **Public**)
2. อัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้ (`index.html`, `styles.css`, `app.js`, `i18n.js`, `assets/`) ขึ้นไปที่ Branch `main`
3. เข้าเมนู **Settings → Pages**
4. ในหัวข้อ **Build and deployment → Source** เลือก `Deploy from a branch` และเลือก Branch `main` / `/ (root)` แล้วกด **Save**
5. รอประมาณ 1–2 นาที จะได้ลิงก์เว็บไซต์ เช่น `https://<username>.github.io/<repo-name>/`

## 3. วิธีฝังลง Google Sites แบบ Full-Page Embed
1. เปิดโปรเจกต์ **Google Sites** ของคุณ
2. ที่แถบด้านขวา เลือกแท็บ **Pages (หน้าเว็บ)**
3. กดปุ่ม `+` ด้านล่าง แล้วเลือก **Full page embed (การฝังแบบเต็มหน้า)**
4. ตั้งชื่อหน้า (เช่น `หน้าแรก` หรือ `Product Showcase`) แล้วกด **Add embed**
5. เลือก **By URL** และวางลิงก์ GitHub Pages จากขั้นตอนที่ 2 ลงไป แล้วกด **Insert**
6. กด **Publish** บน Google Sites — หน้า Landing Page จะแสดงผลเต็มหน้าจอพร้อมใช้งานทั้งบนคอมพิวเตอร์และมือถือ
