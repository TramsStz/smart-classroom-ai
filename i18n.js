/**
 * Bilingual content dictionary (Thai / English)
 * Smart Classroom Energy Management System
 */
window.SITE_CONTENT = {
  th: {
    pageTitle: "Smart Classroom AI — ระบบจัดการพลังงานอัจฉริยะในห้องเรียนด้วยปัญญาประดิษฐ์",
    text: {
      "nav.skip": "ข้ามไปยังเนื้อหาหลัก",
      "brand.name": "Smart Classroom AI",
      "brand.sub": "Edge AI Energy Control",
      "nav.why": "ทำไมต้อง Edge AI",
      "nav.workflow": "ขั้นตอนการทำงาน",
      "nav.gallery": "ภาพระบบ & ฮาร์ดแวร์",
      "nav.specs": "สเปก V1 & แผน V2",
      "nav.cta": "ติดต่อ / นัดสาธิต",

      "hero.badge": "Edge AI · Smart IR · LINE Alerts",
      "hero.title": "หยุดปัญหาเปิดแอร์ทิ้งไว้ในห้องเรียน ด้วยกล้อง AI ตรวจจับบุคคลอัจฉริยะ",
      "hero.subtitle":
        "ระบบจัดการพลังงานอัจฉริยะในห้องเรียนด้วย DFRobot HuskyLens (Edge AI Vision) แม่นยำกว่าเซนเซอร์ PIR ทั่วไปที่ไม่ตัดไฟผิดพลาดเมื่อนักเรียนนั่งนิ่ง พร้อมหน้าจอ OLED 9 เมนู เสียงเตือนล่วงหน้า 60 วินาที และแจ้งเตือนผ่าน LINE ทันที",
      "hero.ctaPrimary": "นัดสาธิตและดูต้นแบบ V1",
      "hero.ctaSecondary": "ดูขั้นตอนการทำงาน",
      "hero.note": "PDPA Safe 100%: ประมวลผลภาพบนชิป HuskyLens และลบทิ้งทันที ไม่มีการบันทึกภาพหรือส่งวิดีโอขึ้นคลาวด์",
      "hero.statLabel": "ภาพถ่ายจากต้นแบบ V1 จริง",
      "hero.statUnit": "เป้าหมาย False Negative",

      "metrics.m1Title": "เป้าหมาย False Negative",
      "metrics.m1Desc": "กล้อง Edge AI ตรวจจับระยะ 2–8 ม. ไม่ตัดแอร์ขณะนักเรียนนั่งนิ่ง",
      "metrics.m2Title": "เสียงเตือนก่อนตัดแอร์",
      "metrics.m2Desc": "Active Buzzer เตือนทุก 2 วิ และ 1 วิ พร้อมปุ่มกด Override +30M",
      "metrics.m3Title": "หน้าจอ OLED โต้ตอบได้",
      "metrics.m3Desc": "ตั้งค่าเวลา อุณหภูมิ และเรียนรู้รหัสรีโมทสากลลง NVS Flash",
      "metrics.m4Title": "ไร้สาย 2 โหนด + Closed-Loop",
      "metrics.m4Desc": "ESP-NOW (<10ms) พร้อมเซนเซอร์ลมและอุณหภูมิยืนยันปิดแอร์",

      "problem.kicker": "จุดเปลี่ยนจากระบบเดิมสู่ Smart Classroom",
      "problem.title": "แก้ทั้งปัญหา PIR ตัดพลาด และข้อจำกัดการเดินสายไฟในโรงเรียนจริง",
      "problem.beforeTag": "ข้อจำกัดของวิธีเดิม & PIR ทั่วไป",
      "problem.beforeTitle": "ตัดไฟขณะนั่งเรียนนิ่ง หรือเปิดแอร์ทิ้งไว้ไม่มีคนรู้",
      "problem.before1": "เซนเซอร์ PIR ตรวจจับเฉพาะการเคลื่อนไหว มักตัดไฟเมื่อนักเรียนนั่งฟังบรรยายหรือทำข้อสอบนิ่งๆ",
      "problem.before2": "เปิดแอร์ทิ้งไว้หลังเลิกคาบโดยที่ผู้ดูแลอาคารไม่มีข้อมูลแจ้งเตือนแบบเรียลไทม์",
      "problem.before3": "โรงเรียนไม่สามารถเจาะเดินสายไฟ 220V จากตู้เบรกเกอร์ได้ง่าย และสัญญาณรีโมทอาจถูกบัง",
      "problem.afterTag": "ทางออกของ Smart Classroom AI",
      "problem.afterTitle": "ตรวจจับใบหน้า/ร่างกายด้วย Edge AI + ยืนยันปิดแอร์ไร้สาย",
      "problem.after1": "กล้อง DFRobot HuskyLens ตรวจจับคนได้แม้นั่งนิ่ง พร้อมระบบเรียนรู้รหัสรีโมทแอร์ทุกรุ่น (NVS Flash)",
      "problem.after2": "Buzzer เตือน 60 วินาทีสุดท้าย + หน้าจอ OLED กด Override +30M และแจ้งเตือนผ่าน LINE OA",
      "problem.after3": "แผน V2 แยกโหนดไร้สาย ESP-NOW (<10ms) จ่อยิง IR ที่ปากแอร์ 100% พร้อมเซนเซอร์ยืนยันปิดสนิท",

      "workflow.kicker": "ขั้นตอนการทำงานของระบบ (Interactive Showcase)",
      "workflow.title": "คลิกดูการทำงานทีละขั้น ตั้งแต่กล้อง AI ตรวจจับจนถึงแจ้งเตือน LINE",
      "workflow.subtitle": "เลือกแต่ละขั้นตอนด้านซ้ายเพื่อดูการทำงานของฮาร์ดแวร์และซอฟต์แวร์จริง",
      "workflow.s1Title": "1. ตรวจจับด้วยกล้อง Edge AI & วัดแสง",
      "workflow.s1Short": "HuskyLens (UART2) + BH1750 (I2C) ไม่เก็บภาพ",
      "workflow.s2Title": "2. นับถอยหลัง & เตือนภัยล่วงหน้า 60 วิ",
      "workflow.s2Short": "Non-blocking millis() + Buzzer + Override +30M",
      "workflow.s3Title": "3. ยิง IR ปิดแอร์ & ยืนยันแบบวงปิด (V2)",
      "workflow.s3Short": "2N2222 940nm + NVS Raw IR + ESP-NOW ACK",
      "workflow.s4Title": "4. แจ้งเตือน LINE OA & วัดผลคุ้มทุน ROI",
      "workflow.s4Short": "LINE Messaging API + เปรียบเทียบ kWh รายสัปดาห์",

      "gallery.kicker": "ภาพจริงจากต้นแบบ V1",
      "gallery.title": "ชมการทำงานจริงของตัวเครื่อง หน้าจอ OLED วงจรภายใน และ LINE",
      "gallery.subtitle": "คลิกที่แต่ละภาพเพื่อขยายดูรายละเอียดการทำงานจริงของอุปกรณ์แต่ละส่วน",
      "gallery.g1Tag": "ตัวเครื่อง & จ่ายไฟ",
      "gallery.g1Title": "กล่อง 3D-Printed ต้นแบบ V1 และขั้วจ่ายไฟ DC",
      "gallery.g2Tag": "บูตระบบ & Wi-Fi",
      "gallery.g2Title": "หน้าจอ OLED เริ่มระบบและเชื่อมต่อ Wi-Fi",
      "gallery.g3Tag": "หน้าจอเมนู OLED",
      "gallery.g3Title": "เมนูควบคุม & โหมดเรียนรู้รหัสรีโมทแอร์",
      "gallery.g4Tag": "เรียนรู้รีโมท IR",
      "gallery.g4Title": "โมดูล HX1838 รับคลื่นสัญญาณจากรีโมทแอร์จริง",
      "gallery.g5Tag": "วงจรภายในกล่อง",
      "gallery.g5Title": "บอร์ด ESP32 ไฟสถานะ และการต่อสายเข้าปุ่มควบคุม",
      "gallery.g6Tag": "แจ้งเตือน LINE",
      "gallery.g6Title": "ข้อความแจ้งเตือนสถานะและเปิด-ปิดแอร์ผ่าน LINE",

      "specs.kicker": "สถาปัตยกรรมทางวิศวกรรมและแผนพัฒนา",
      "specs.title": "เจาะลึกฮาร์ดแวร์ระยะที่ 1 (V1) สู่ระบบไร้สาย 2 โหนด (V2)",
      "specs.subtitle": "เลือกดูรายละเอียด Pinout, เมนู OLED, การแก้ปัญหาทางวิศวกรรม และแผนยกระดับสู่การแข่งขันระดับประเทศ",
      "specs.tabPinout": "V1 Pinout",
      "specs.tabFirmware": "OLED 9 เมนู",
      "specs.tabV2": "แผน V2 2-Node",
      "specs.tabFixes": "วิศวกรรมที่แก้",

      "roadmap.kicker": "แผนพัฒนาและตัวชี้วัดความสำเร็จ (KPIs)",
      "roadmap.title": "จากต้นแบบใช้งานจริง สู่ระบบระดับประเทศ",
      "roadmap.v1Badge": "ระยะที่ 1: พัฒนาสำเร็จแล้ว",
      "roadmap.v1Title": "V1 Integrated Single-Node Prototype",
      "roadmap.v1Desc": "ESP32 + HuskyLens + ระบบจ่ายไฟ Star Topology (5V 2–3A + 1000µF) + จอ OLED 9 เมนู + บันทึกรีโมทใน NVS Flash + แจ้งเตือน LINE Messaging API",
      "roadmap.v2Badge": "ระยะที่ 2: แผนยกระดับ",
      "roadmap.v2Title": "V2 Distributed 2-Node Wireless Architecture",
      "roadmap.v2Desc": "แยกโหนดผนัง (Wall Hub) และโหนดปากแอร์ (ESP32-C3) สื่อสารผ่าน ESP-NOW (<10ms) พร้อมยืนยันปิดแอร์แบบวงปิด (Reed/Limit Switch + DS18B20) และ Deep Sleep นอกเวลาเรียน",
      "roadmap.valTitle": "ตัวชี้วัดการทดสอบจริง (Validation Metrics)",
      "roadmap.val1": "ความแม่นยำระยะ 2–8 ม. อัตราตัดไฟผิดพลาด (False Negative) < 2%",
      "roadmap.val2": "ระบบ Closed-Loop ตรวจจับสิ่งกีดขวาง ยิงซ้ำ และแจ้ง LINE สำเร็จ 100%",
      "roadmap.val3": "เปรียบเทียบหน่วยไฟ kWh รายสัปดาห์เพื่อคำนวณจุดคุ้มทุน (ROI)",

      "team.kicker": "ผู้พัฒนาโครงงาน",
      "team.title": "ขอบเขตความรับผิดชอบและบทบาทในโครงงาน",
      "team.intro": "พัฒนาและทดสอบระบบต้นแบบ V1 ร่วมกับการออกแบบสถาปัตยกรรมไร้สาย V2 เพื่อเตรียมความพร้อมสู่การใช้งานจริงในสถานศึกษาและการประกวดโครงงาน",
      "team.m1Name": "ฝ่ายฮาร์ดแวร์และวงจรไฟฟ้า",
      "team.m1Role": "ESP32, Star Power 5V & IR 940nm",
      "team.m2Name": "ฝ่าย Edge AI และเฟิร์มแวร์",
      "team.m2Role": "HuskyLens, Non-blocking UI & LINE API",
      "team.advisorName": "ที่ปรึกษาและการทดสอบภาคสนาม",
      "team.advisorRole": "Classroom Benchmark & ROI Validation",

      "cta.kicker": "พร้อมทดลองติดตั้งหรือชมการสาธิตระบบจริง?",
      "cta.title": "เปลี่ยนห้องเรียนธรรมดาให้ประหยัดไฟอย่างแม่นยำและตรวจสอบได้",
      "cta.subtitle": "นัดหมายทีมงานเพื่อชมการสาธิตต้นแบบ V1 ศึกษาสถาปัตยกรรม V2 หรือทดสอบติดตั้งในห้องเรียนนำร่อง",
      "cta.btnPrimary": "ติดต่อทีมงาน / นัดสาธิต",
      "cta.btnSecondary": "ทบทวนขั้นตอนทำงาน",

      "footer.copy": "© 2026 Smart Classroom Energy Management System. โครงงานระบบจัดการพลังงานอัจฉริยะในห้องเรียน",
      "footer.top": "กลับขึ้นด้านบน",

      "modal.kicker": "นัดหมายสาธิตระบบ & สอบถามข้อมูล",
      "modal.title": "ขอรับการสาธิต Smart Classroom AI",
      "modal.desc": "กรอกข้อมูลเบื้องต้นเพื่อนัดหมายสาธิตต้นแบบ V1 หรือติดต่อทีมโครงงานได้ทางอีเมลด้านล่าง",
      "modal.nameLabel": "ชื่อผู้ติดต่อ / สถานศึกษา",
      "modal.contactLabel": "อีเมลสำหรับติดต่อกลับ",
      "modal.noteLabel": "จำนวนห้องเรียน / ข้อความเพิ่มเติม (ไม่บังคับ)",
      "modal.submitBtn": "ส่งคำขอนัดสาธิต",
      "modal.orDirect": "หรือติดต่อทางอีเมลโดยตรง",
      "modal.emailLabel": "อีเมลติดต่อโครงงาน",
      "modal.copyBtn": "คัดลอก"
    },
    attrs: {
      "brand.ariaHome": "หน้าแรก Smart Classroom AI",
      "hero.imgAlt": "ภาพจริงจากต้นแบบ Smart Classroom AI แสดงหน้าจอ OLED ขณะตรวจจับบุคคลและควบคุมแอร์",
      "gallery.g1Alt": "กล่องตัวเครื่องพิมพ์ 3 มิติ V1 พร้อมขั้วจ่ายไฟ DC และชุดควบคุม ESP32 ภายใน",
      "gallery.g2Alt": "หน้าจอ OLED แสดงสถานะ Booting System และ Connecting Wi-Fi หลังเสียบไฟ",
      "gallery.g3Alt": "หน้าจอ OLED แสดงเมนูโต้ตอบ Turn OFF AC, Learn Remote IR และ Set Off-Timeout",
      "gallery.g4Alt": "โมดูลรับสัญญาณอินฟราเรด HX1838 ติดไฟสีแดงขณะดักจับรหัสรีโมทแอร์",
      "gallery.g5Alt": "ภาพภายในกล่องควบคุมแสดงบอร์ด ESP32 การเดินสายไฟ และปุ่มกด 2 ปุ่มข้างกล่อง",
      "gallery.g6Alt": "หน้าต่าง LINE แสดงข้อความแจ้งเตือนเปิด-ปิดแอร์และสถานะพร้อมทำงานจากระบบ",
      "modal.namePlaceholder": "เช่น อาจารย์สมชาย · โรงเรียนสาธิต",
      "modal.contactPlaceholder": "name@school.ac.th",
      "modal.notePlaceholder": "ระบุจำนวนห้องหรือรายละเอียดที่สนใจทดสอบ"
    },
    copiedBtn: "คัดลอกแล้ว ✓",
    copyFailedBtn: "คัดลอกไม่สำเร็จ",
    formMissingName: "กรุณากรอกชื่อผู้ติดต่อหรือชื่อสถานศึกษา",
    formMissingContact: "กรุณากรอกอีเมลสำหรับติดต่อกลับ",
    formSuccess: "บันทึกคำขอนัดสาธิตเรียบร้อย! ทีมงานจะติดต่อกลับทางอีเมลที่คุณระบุ",
    steps: [
      {
        badge: "STEP 01 / 04",
        image: "assets/placeholders/step-1-detect.svg",
        alt: "ขั้นตอนที่ 1: ตรวจจับด้วยกล้อง Edge AI DFRobot HuskyLens และเซนเซอร์แสง BH1750",
        title: "ตรวจจับด้วยกล้อง Edge AI (DFRobot HuskyLens) & วัดแสง",
        description:
          "กล้อง AI สื่อสารผ่าน UART2 (9600 bps) เพื่อตรวจจับใบหน้าและร่างกายมนุษย์ระยะ 2–8 เมตร ร่วมกับเซนเซอร์แสง BH1750 (I2C) โดยประมวลผลภาพบนชิปและลบทิ้งทันที (PDPA Safe) ในแผน V2 ยังเพิ่มฐานหมุนเซอร์โว MG90S แบบ Step-and-Dwell (45° → 90° → 135°) หยุดนิ่งจุดละ 1.5–2 วินาทีเพื่อเก็บมุมอับห้องเรียน",
        highlight: "ผลลัพธ์: ไม่ตัดไฟผิดพลาดเมื่อนักเรียนนั่งนิ่ง เป้าหมาย False Negative < 2%"
      },
      {
        badge: "STEP 02 / 04",
        image: "assets/photos/v1-oled-menu.jpg",
        alt: "ภาพจริงหน้าจอ OLED แสดงเมนู Turn OFF AC, Learn Remote IR และ Set Off-Timeout",
        title: "ประมวลผล Non-blocking & เสียงเตือนล่วงหน้า 60 วินาที",
        description:
          "บอร์ด ESP32 บริหารเวลาด้วย millis() ทำให้ตรวจจับคน กดปุ่ม NAV/SEL และอัปเดตหน้าจอ OLED พร้อมกันโดยไม่ค้าง เมื่อห้องว่างเกินเวลาที่ตั้ง (5, 10, 15, 20, 30 นาที) Active Buzzer จะเตือนทุก 2 วินาทีในช่วง 60 วินาทีสุดท้าย และถี่เป็นทุก 1 วินาทีใน 10 วินาทีสุดท้ายก่อนตัดแอร์",
        highlight: "ผลลัพธ์: ผู้ใช้งานกดปุ่ม Override +30M หรือโต้ตอบผ่านเมนู OLED ได้ทันที"
      },
      {
        badge: "STEP 03 / 04",
        image: "assets/photos/v1-ir-learning.jpg",
        alt: "ภาพจริงโมดูล HX1838 ติดไฟสีแดงขณะเรียนรู้สัญญาณรีโมทแอร์เพื่อใช้ยิงปิดแอร์",
        title: "ยิงสัญญาณ IR ปิดแอร์อัตโนมัติ & ยืนยันผลวงปิด (Closed-Loop)",
        description:
          "ขับทรานซิสเตอร์ 2N2222 (ผ่าน R 330Ω) ยิงหลอด IR 940nm ด้วยรหัส Raw Timing จากโหมด Learn Remote IR ที่บันทึกถาวรใน NVS Flash และในสถาปัตยกรรม V2 ตัวแม่จะส่งคำสั่งผ่าน ESP-NOW (<10ms) ไปยังโหนดปากแอร์ (ESP32-C3) เพื่อจ่อยิง IR 100% พร้อมตรวจจับลม (Reed/Limit Switch) และอุณหภูมิ (DS18B20) หากไม่ปิดใน 15 วิ จะยิงซ้ำ 3 ครั้ง",
        highlight: "ผลลัพธ์: ปิดแอร์ได้ทุกรุ่นโดยไม่ต้องเจาะตู้เบรกเกอร์ 220V และตรวจสอบย้อนกลับได้จริง"
      },
      {
        badge: "STEP 04 / 04",
        image: "assets/photos/v1-line-alerts.jpg",
        alt: "ภาพจริงหน้าต่าง LINE แจ้งเตือนสถานะระบบพร้อมทำงานและการเปิด-ปิดแอร์",
        title: "แจ้งเตือนเรียลไทม์ผ่าน LINE OA & วิเคราะห์ความคุ้มค่า (ROI)",
        description:
          "ส่ง Push Message ผ่าน LINE Official Account (Messaging API) ทุกครั้งที่ตัดแอร์อัตโนมัติ กดต่อเวลา ตั้งค่าระบบใหม่ หรือเมื่อระบบ V2 แจ้งเตือนแบตเตอรี่ต่ำกว่า 20% / ขาดการติดต่อ พร้อมเปรียบเทียบหน่วยไฟฟ้า (kWh) เพื่อคำนวณค่าไฟที่ประหยัดได้และระยะเวลาคืนทุน",
        highlight: "ผลลัพธ์: ผู้ดูแลอาคารติดตามสถานะห้องเรียนทุกห้องจากสมาร์ตโฟนได้ทันที"
      }
    ],
    gallery: [
      {
        image: "assets/photos/v1-enclosure-power.jpg",
        title: "กล่อง 3D-Printed ต้นแบบ V1 และขั้วจ่ายไฟ DC"
      },
      {
        image: "assets/photos/v1-oled-boot.jpg",
        title: "หน้าจอ OLED เริ่มระบบและเชื่อมต่อ Wi-Fi"
      },
      {
        image: "assets/photos/v1-oled-menu.jpg",
        title: "เมนูควบคุม & โหมดเรียนรู้รหัสรีโมทแอร์"
      },
      {
        image: "assets/photos/v1-ir-learning.jpg",
        title: "โมดูล HX1838 รับคลื่นสัญญาณจากรีโมทแอร์จริง"
      },
      {
        image: "assets/photos/v1-esp32-internal.jpg",
        title: "บอร์ด ESP32 ไฟสถานะ และการต่อสายเข้าปุ่มควบคุม"
      },
      {
        image: "assets/photos/v1-line-alerts.jpg",
        title: "ข้อความแจ้งเตือนสถานะและเปิด-ปิดแอร์ผ่าน LINE"
      }
    ],
    archPanels: {
      pinout: {
        title: "ระยะที่ 1: ระบบจ่ายไฟ Star Topology & พินเชื่อมต่อ ESP32 (38-Pin)",
        lead: "แยกสายไฟ 5V จากอะแดปเตอร์ DC 5V 2A–3A (ขั้วขันสกรู) เป็น 2 เส้นทางอิสระเข้า ESP32 และ HuskyLens พร้อมตัวเก็บประจุ 1000µF ซับกระแสกระชาก (Inrush Current)",
        rows: [
          ["HuskyLens AI Vision", "GPIO 16 (RX2), GPIO 17 (TX2) — UART2 (9600 bps) ตรวจจับใบหน้า/ร่างกาย"],
          ["OLED 0.96\" & BH1750", "GPIO 21 (SDA), GPIO 22 (SCL) — บัส I2C (OLED 0x3C, Lux 0x23)"],
          ["วงจรส่งสัญญาณ IR", "GPIO 4 — ขับทรานซิสเตอร์ 2N2222 ผ่าน R 330Ω ยิงหลอด IR LED 940nm"],
          ["โมดูลรับ IR (HX1838)", "GPIO 15 — ดักจับคลื่น Raw Timing จากรีโมทแอร์จริงในโหมดเรียนรู้รีโมท"],
          ["Active Buzzer & ปุ่ม UI", "GPIO 18 (Buzzer เตือน 60 วิ) | GPIO 19 (NAV), GPIO 23 (SEL) Active-LOW"]
        ]
      },
      firmware: {
        title: "ระยะที่ 1: ซอฟต์แวร์ Non-blocking & หน้าจอ OLED 9 เมนู",
        lead: "บริหารเวลาด้วย millis() ทั้งระบบ ไม่ค้างขณะทำงาน พร้อมเก็บค่ารีโมทลง NVS Flash (Preferences) ไม่หายแม้ถอดปลั๊ก และส่งแจ้งเตือนผ่าน LINE Messaging API",
        rows: [
          ["1–2. Turn ON / OFF AC", "สั่งยิงสัญญาณ IR เปิดหรือปิดเครื่องปรับอากาศทันทีจากหน้าเครื่อง"],
          ["3. Learn Remote IR", "ดักจับสัญญาณดิบ (Raw Timing) ปุ่ม [OFF]/[ON] จากรีโมทจริงบันทึกลง NVS Flash"],
          ["4. Set Off-Timeout", "ตั้งเวลารอตัดแอร์เมื่อห้องว่างได้ 5 ระดับ: 5, 10, 15, 20 และ 30 นาที"],
          ["5–6. Temp & Fan Speed", "ตั้งอุณหภูมิเป้าหมาย (20°C–30°C) และความเร็วพัดลม (Auto / Low / Mid / High)"],
          ["7–9. Override & Status", "ปุ่มลัด Override +30M, หน้า System Sensor (Lux/IR/IP) และแจ้งเตือน LINE OA"]
        ]
      },
      v2: {
        title: "ระยะที่ 2: สถาปัตยกรรมไร้สาย 2 โหนด (V2 Distributed Architecture)",
        lead: "แก้ข้อจำกัดเรื่องการเดินสายไฟ 220V และระยะยิง IR ที่อาจถูกบัง โดยแยกเป็น 2 โหนดสื่อสารผ่าน ESP-NOW (<10ms) พร้อมระบบยืนยันผลวงปิดและประหยัดแบตเตอรี่",
        rows: [
          ["Node 1: Main Wall Hub", "ESP32 + HuskyLens + Servo 180° (MG90S หมุน 45°→90°→135°) + OLED + LINE Wi-Fi"],
          ["Node 2: AC Mouth Node", "ESP32-C3 SuperMini + IR 2N2222 ติดขอบช่องลมแอร์ + แบตเตอรี่ (สูงสุด 1 เดือน)"],
          ["Closed-Loop Dual Sensor", "Reed/Limit Switch จับลมหยุดเป่าใน 1 วิ + DS18B20 ยืนยันอุณหภูมิช่องลมสูงขึ้น"],
          ["Heartbeat & Auto-Retry", "ส่ง Heartbeat + ระดับแบตทุก 1 นาที (เตือน <20%) ยิงซ้ำ 3 ครั้งหากไม่ได้ ACK ใน 15 วิ"],
          ["Power & PDPA Compliance", "NTP Scheduled Deep Sleep นอกเวลาเรียน (18:00–07:00, ส.-อา.) + ลบภาพบนชิปทันที"]
        ]
      },
      fixes: {
        title: "ปัญหาทางวิศวกรรมที่แก้ไขสำเร็จจริงในระยะที่ 1",
        lead: "บันทึกการแก้ปัญหาเชิงลึกทั้งระดับซอร์สโค้ดไลบรารี ฮาร์ดแวร์ โปรโตคอล และ API เพื่อให้ระบบต้นแบบทำงานต่อเนื่องเสถียร 100%",
        rows: [
          ["แก้ไลบรารี HuskyLens", "แก้ HuskyLensProtocolCore.c บรรทัด 135 จาก return &send_buffer; เป็น return send_buffer;"],
          ["แก้ UART2 เชื่อมต่อค้าง", "ต่อ Common GND ครบทุกจุด ร่วมกับ Star Power และตั้งกล้องเป็น UART 9600 bps"],
          ["แก้ Timer Crash ระบบ IR", "เรียก irrecv.enableIRIn() เพียงครั้งเดียวใน setup() ป้องกัน Timer ISR ชนกัน"],
          ["แก้จอ OLED ไม่ติดตอนบูต", "เพิ่ม delay(300) หลัง Wire.begin() ให้วงจร Charge Pump ของจอทำงานสมบูรณ์"],
          ["LINE Messaging API ใหม่", "สร้าง LINE OA และตั้งค่า Channel Access Token ส่ง Push Message แจ้งเตือนเรียลไทม์"]
        ]
      }
    }
  },

  en: {
    pageTitle: "Smart Classroom AI — Edge AI Energy Management System",
    text: {
      "nav.skip": "Skip to main content",
      "brand.name": "Smart Classroom AI",
      "brand.sub": "Edge AI Energy Control",
      "nav.why": "Why Edge AI",
      "nav.workflow": "How It Works",
      "nav.gallery": "System Visuals",
      "nav.specs": "V1 Specs & V2 Plan",
      "nav.cta": "Contact / Book Demo",

      "hero.badge": "Edge AI · Smart IR · LINE Alerts",
      "hero.title": "Stop Wasted Classroom Air-Conditioning with Edge AI Vision",
      "hero.subtitle":
        "Powered by DFRobot HuskyLens Edge AI Vision to eliminate false shutoffs caused by standard PIR sensors when students sit still—featuring a 9-menu OLED UI, 60-second buzzer pre-warning, universal IR remote learning, and real-time LINE alerts.",
      "hero.ctaPrimary": "Book a V1 Prototype Demo",
      "hero.ctaSecondary": "Explore How It Works",
      "hero.note": "100% PDPA Compliant: Images are processed locally on the HuskyLens AI chip and discarded immediately—no cloud video storage.",
      "hero.statLabel": "Real V1 Prototype Capture",
      "hero.statUnit": "False-Negative Target",

      "metrics.m1Title": "False-Negative Target",
      "metrics.m1Desc": "Edge AI Vision detects people at 2–8m even when students sit still",
      "metrics.m2Title": "Pre-Shutoff Buzzer",
      "metrics.m2Desc": "60s audible countdown (2s then 1s) with one-tap Override +30M",
      "metrics.m3Title": "Interactive OLED UI",
      "metrics.m3Desc": "9 menus with NVS Flash universal AC remote learning",
      "metrics.m4Title": "2-Node Closed-Loop",
      "metrics.m4Desc": "ESP-NOW (<10ms) + airflow and DS18B20 shutoff confirmation",

      "problem.kicker": "From Legacy Sensors to True Smart Classrooms",
      "problem.title": "Solving Both PIR False Shutoffs and Real School Installation Limits",
      "problem.beforeTag": "Legacy & Standard PIR Challenges",
      "problem.beforeTitle": "Shutting off AC during quiet lectures—or missing empty rooms",
      "problem.before1": "Standard PIR sensors only detect motion and cut AC when students sit still during exams or lectures",
      "problem.before2": "Empty classrooms leave AC running after class with zero real-time alerts to facility staff",
      "problem.before3": "Schools cannot easily tap 220V breaker lines, and wall-mounted IR signals can be blocked",
      "problem.afterTag": "Our Smart Classroom AI Solution",
      "problem.afterTitle": "Edge AI Face/Body Detection + Universal IR + Wireless V2 ACK",
      "problem.after1": "HuskyLens Edge AI recognizes human presence without motion + NVS Flash learns any AC remote",
      "problem.after2": "60-second audible warning + OLED Override +30M + real-time LINE OA status notifications",
      "problem.after3": "V2 splits into 2 ESP-NOW nodes (<10ms) firing IR directly at the AC louver with dual-sensor ACK",

      "workflow.kicker": "Interactive System Workflow",
      "workflow.title": "Follow Every Step from Edge AI Detection to LINE Notifications",
      "workflow.subtitle": "Click any stage on the left to inspect the hardware and firmware flow",
      "workflow.s1Title": "1. Edge AI Vision & Lux Sensing",
      "workflow.s1Short": "HuskyLens (UART2) + BH1750 (I2C), zero video saved",
      "workflow.s2Title": "2. Non-Blocking Timer & 60s Warning",
      "workflow.s2Short": "millis() loop + Buzzer + Override +30M",
      "workflow.s3Title": "3. IR AC Shutoff & Closed-Loop V2",
      "workflow.s3Short": "2N2222 940nm + NVS Raw IR + ESP-NOW ACK",
      "workflow.s4Title": "4. LINE OA Alerts & kWh ROI Tracking",
      "workflow.s4Short": "LINE Messaging API + Weekly kWh comparison",

      "gallery.kicker": "Real V1 Prototype Photos",
      "gallery.title": "Hardware Enclosure, OLED Screens, Internal Wiring & LINE Alerts",
      "gallery.subtitle": "Click any photo captured from the live V1 prototype to zoom in",
      "gallery.g1Tag": "Enclosure & DC Power",
      "gallery.g1Title": "3D-Printed V1 Enclosure & DC Power Jack",
      "gallery.g2Tag": "Boot & Wi-Fi",
      "gallery.g2Title": "OLED Booting System & Connecting Wi-Fi",
      "gallery.g3Tag": "Interactive OLED Menu",
      "gallery.g3Title": "OLED Menu & Learn Remote IR Mode",
      "gallery.g4Tag": "IR Learning",
      "gallery.g4Title": "HX1838 IR Receiver Capturing AC Remote Signal",
      "gallery.g5Tag": "Internal Wiring",
      "gallery.g5Title": "ESP32 DevKit & Side Control Buttons Inside Box",
      "gallery.g6Tag": "LINE Notifications",
      "gallery.g6Title": "Real-Time AC Status & Learning Logs in LINE",

      "specs.kicker": "Engineering Architecture & Roadmap",
      "specs.title": "Inside Phase 1 (V1 Prototype) & Phase 2 (V2 Competition Upgrade)",
      "specs.subtitle": "Switch tabs to inspect ESP32 pinouts, 9-menu firmware, V2 dual-node specs, and engineering fixes",
      "specs.tabPinout": "V1 Pinout",
      "specs.tabFirmware": "9-Menu OLED",
      "specs.tabV2": "V2 2-Node",
      "specs.tabFixes": "Solved Fixes",

      "roadmap.kicker": "Development Roadmap & Validation KPIs",
      "roadmap.title": "From Working Prototype to National-Scale Deployment",
      "roadmap.v1Badge": "Phase 1: Completed",
      "roadmap.v1Title": "V1 Integrated Single-Node Prototype",
      "roadmap.v1Desc": "ESP32 + HuskyLens + Star Topology Power (5V 2–3A + 1000µF) + 9-Menu OLED + NVS Flash IR learning + LINE Messaging API",
      "roadmap.v2Badge": "Phase 2: Upgrade Plan",
      "roadmap.v2Title": "V2 Distributed 2-Node Wireless Architecture",
      "roadmap.v2Desc": "Wall Hub + AC Mouth Node (ESP32-C3) over ESP-NOW (<10ms) with Closed-Loop verification (Reed/Limit + DS18B20) & Scheduled Deep Sleep",
      "roadmap.valTitle": "Validation Metrics",
      "roadmap.val1": "Detection accuracy at 2–8m with < 2% False Negative shutoff rate",
      "roadmap.val2": "100% Closed-Loop obstruction detection, 3x auto-retry & LINE alert success",
      "roadmap.val3": "Weekly kWh & AC runtime comparison to verify electricity savings & ROI",

      "team.kicker": "Project Scope & Roles",
      "team.title": "Engineering Teams & Field Validation",
      "team.intro": "Built and verified as a working V1 classroom prototype alongside the V2 distributed architecture designed for institutional deployment.",
      "team.m1Name": "Hardware & Power Engineering",
      "team.m1Role": "ESP32, Star Power 5V & IR 940nm",
      "team.m2Name": "Edge AI & Embedded Firmware",
      "team.m2Role": "HuskyLens, Non-blocking UI & LINE API",
      "team.advisorName": "Advisory & Field Benchmarking",
      "team.advisorRole": "Classroom Benchmark & ROI Validation",

      "cta.kicker": "Ready to Pilot Smart Classroom AI?",
      "cta.title": "Upgrade Classrooms with Verifiable, Automated AC Energy Savings",
      "cta.subtitle": "Book a live demonstration of our V1 prototype, review the V2 architecture, or plan a pilot classroom benchmark.",
      "cta.btnPrimary": "Contact Team / Book Demo",
      "cta.btnSecondary": "Review Workflow",

      "footer.copy": "© 2026 Smart Classroom Energy Management System.",
      "footer.top": "Back to top",

      "modal.kicker": "Schedule a Demo & Pilot Inquiry",
      "modal.title": "Request a Smart Classroom AI Demo",
      "modal.desc": "Leave your contact details to arrange a V1 prototype demonstration, or reach out via email below.",
      "modal.nameLabel": "Name / Institution",
      "modal.contactLabel": "Reply Email",
      "modal.noteLabel": "Classroom count / Notes (optional)",
      "modal.submitBtn": "Submit Demo Request",
      "modal.orDirect": "Or email us directly",
      "modal.emailLabel": "Project Email",
      "modal.copyBtn": "Copy"
    },
    attrs: {
      "brand.ariaHome": "Smart Classroom AI Home",
      "hero.imgAlt": "Real V1 prototype photo showing Smart Classroom IoT OLED screen with Human Detected and AC status",
      "gallery.g1Alt": "3D-printed white V1 prototype enclosure with DC power jack and ESP32 inside",
      "gallery.g2Alt": "OLED display showing Booting System and Connecting Wi-Fi on startup",
      "gallery.g3Alt": "OLED display showing Turn OFF AC, Learn Remote IR, and Set Off-Timeout menu",
      "gallery.g4Alt": "HX1838 IR receiver glowing red LED while capturing AC remote signal",
      "gallery.g5Alt": "Top-down view inside enclosure showing ESP32 DevKit wiring and two side buttons",
      "gallery.g6Alt": "LINE chat window showing real-time AC control and IR learning notifications",
      "modal.namePlaceholder": "e.g., Somchai · Demonstration School",
      "modal.contactPlaceholder": "name@school.ac.th",
      "modal.notePlaceholder": "Number of classrooms or pilot goals"
    },
    copiedBtn: "Copied ✓",
    copyFailedBtn: "Copy failed",
    formMissingName: "Please enter your name or institution.",
    formMissingContact: "Please enter a reply email address.",
    formSuccess: "Demo request recorded! Our project team will follow up via your email.",
    steps: [
      {
        badge: "STEP 01 / 04",
        image: "assets/placeholders/step-1-detect.svg",
        alt: "Step 1: Edge AI detection with DFRobot HuskyLens and BH1750",
        title: "Detect Presence with Edge AI Vision (HuskyLens) & Lux Sensor",
        description:
          "DFRobot HuskyLens communicates over UART2 (9600 bps) to detect human faces and bodies at 2–8m alongside the BH1750 light sensor (I2C). All vision processing runs locally on-chip and is discarded immediately (PDPA compliant). V2 adds MG90S Step-and-Dwell panning (45° → 90° → 135°, pausing 1.5–2s) to eliminate blind spots without motion blur.",
        highlight: "Result: No false shutoffs during quiet study — target False Negative rate < 2%"
      },
      {
        badge: "STEP 02 / 04",
        image: "assets/photos/v1-oled-menu.jpg",
        alt: "Real OLED screen photo showing Turn OFF AC, Learn Remote IR, and Set Off-Timeout menu",
        title: "Non-Blocking Timing & 60-Second Pre-Shutoff Warning",
        description:
          "ESP32 runs a fully non-blocking millis() loop so AI detection, NAV/SEL buttons, and OLED rendering never freeze. Once a room stays empty past the configured timeout (5, 10, 15, 20, or 30 min), the Active Buzzer sounds every 2s during the final 60s and every 1s in the final 10s before firing IR.",
        highlight: "Result: Instructors can press Override +30M or adjust settings anytime"
      },
      {
        badge: "STEP 03 / 04",
        image: "assets/photos/v1-ir-learning.jpg",
        alt: "Real HX1838 IR receiver module glowing red while capturing AC remote signal",
        title: "Fire 940nm IR Shutoff & Closed-Loop Verification (V2)",
        description:
          "Drives a 2N2222 transistor (via 330Ω resistor) and 940nm IR LED using Raw Timing codes stored permanently in NVS Flash via Learn Remote IR. In V2, commands travel via ESP-NOW (<10ms) to an ESP32-C3 AC Mouth Node mounted right on the louver, confirming shutoff via a Reed/Limit airflow switch (1s) + DS18B20 temp sensor with 3x auto-retry.",
        highlight: "Result: Works with any AC without tapping 220V breakers—100% verified shutoff"
      },
      {
        badge: "STEP 04 / 04",
        image: "assets/photos/v1-line-alerts.jpg",
        alt: "Real LINE chat notifications showing system ready and AC control logs",
        title: "Real-Time LINE OA Alerts & Weekly kWh ROI Validation",
        description:
          "Sends Push Messages through LINE Official Account (Messaging API) on every auto shutoff, +30M override, setting change, or V2 low-battery (<20%) / heartbeat alert. Weekly kWh and AC runtime comparisons quantify real electricity cost savings and payback period.",
        highlight: "Result: Facility managers monitor classroom energy status straight from LINE"
      }
    ],
    gallery: [
      {
        image: "assets/photos/v1-enclosure-power.jpg",
        title: "3D-Printed V1 Enclosure & DC Power Jack"
      },
      {
        image: "assets/photos/v1-oled-boot.jpg",
        title: "OLED Booting System & Connecting Wi-Fi"
      },
      {
        image: "assets/photos/v1-oled-menu.jpg",
        title: "OLED Menu & Learn Remote IR Mode"
      },
      {
        image: "assets/photos/v1-ir-learning.jpg",
        title: "HX1838 IR Receiver Capturing AC Remote Signal"
      },
      {
        image: "assets/photos/v1-esp32-internal.jpg",
        title: "ESP32 DevKit & Side Control Buttons Inside Box"
      },
      {
        image: "assets/photos/v1-line-alerts.jpg",
        title: "Real-Time AC Status & Learning Logs in LINE"
      }
    ],
    archPanels: {
      pinout: {
        title: "Phase 1: Star Topology Power & ESP32 (38-Pin) Pinout",
        lead: "Powered by a 5V 2A–3A screw-terminal DC jack split into two independent rails for ESP32 and HuskyLens, bridged with a 1000µF capacitor to absorb inrush current.",
        rows: [
          ["HuskyLens AI Vision", "GPIO 16 (RX2), GPIO 17 (TX2) — UART2 (9600 bps) face & body detection"],
          ["OLED 0.96\" & BH1750", "GPIO 21 (SDA), GPIO 22 (SCL) — Shared I2C bus (OLED 0x3C, Lux 0x23)"],
          ["IR Transmitter Circuit", "GPIO 4 — Drives 2N2222 transistor (330Ω) & 940nm IR LED"],
          ["IR Receiver (HX1838)", "GPIO 15 — Captures raw AC remote timing in Learn Remote IR mode"],
          ["Buzzer & UI Buttons", "GPIO 18 (60s Warning Buzzer) | GPIO 19 (NAV), GPIO 23 (SEL) Active-LOW"]
        ]
      },
      firmware: {
        title: "Phase 1: Non-Blocking Firmware & 9-Menu OLED UI",
        lead: "Built on millis() scheduling so sensors, buttons, and display remain responsive simultaneously, with permanent NVS Flash remote storage and LINE Messaging API.",
        rows: [
          ["1–2. Turn ON / OFF AC", "Instant manual IR command to power AC on or off from the wall unit"],
          ["3. Learn Remote IR", "Captures raw [OFF] and [ON] timing from any real AC remote into NVS Flash"],
          ["4. Set Off-Timeout", "5 selectable vacancy timeout presets: 5, 10, 15, 20, or 30 minutes"],
          ["5–6. Temp & Fan Speed", "Target AC temperature (20°C–30°C) & fan speed (Auto, Low, Mid, High)"],
          ["7–9. Override & Status", "Quick Override +30M, System Sensor (Lux/IR/IP) view & LINE OA Push alerts"]
        ]
      },
      v2: {
        title: "Phase 2: V2 Distributed 2-Node Wireless Architecture",
        lead: "Overcomes 220V breaker wiring barriers and IR line-of-sight obstructions via ESP-NOW (<10ms), closed-loop louver sensing, and scheduled deep sleep.",
        rows: [
          ["Node 1: Main Wall Hub", "ESP32 + HuskyLens + MG90S Panning (45°→90°→135°) + OLED + LINE Wi-Fi"],
          ["Node 2: AC Mouth Node", "ESP32-C3 SuperMini + 2N2222 IR + compact battery (up to 1-month runtime)"],
          ["Closed-Loop Dual Sensor", "Reed/Limit switch detects airflow stop in 1s + DS18B20 confirms temp rise"],
          ["Heartbeat & Auto-Retry", "1-min Heartbeat + battery divider (<20% alert); 3x retry if no ACK in 15s"],
          ["Power & PDPA Safety", "NTP Scheduled Deep Sleep off-hours (18:00–07:00, weekends) + zero saved video"]
        ]
      },
      fixes: {
        title: "Solved Engineering Challenges (Phase 1)",
        lead: "Real library-level, hardware, timer, and API fixes verified during V1 integration so the prototype runs reliably in continuous classroom use.",
        rows: [
          ["HuskyLens Library Fix", "Patched HuskyLensProtocolCore.c line 135: return &send_buffer; -> return send_buffer;"],
          ["UART2 Freeze Fix", "Unified Common GND across all rails + Star Topology power + UART 9600 bps"],
          ["IR Timer ISR Crash Fix", "Called irrecv.enableIRIn() strictly once inside setup() to stop timer conflicts"],
          ["OLED Cold-Boot Fix", "Added delay(300) after Wire.begin() so the OLED charge pump initializes cleanly"],
          ["New LINE Messaging API", "Migrated to LINE OA Messaging API with Channel Access Token push alerts"]
        ]
      }
    }
  }
};
