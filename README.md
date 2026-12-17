# เที่ยวไหนดี — React Tourist Attraction Mini Project

เว็บค้นหาสถานที่ท่องเที่ยว พิมพ์คำค้นแล้วจะเห็นรายการทริปที่เกี่ยวข้อง พร้อมรูป คำอธิบายสั้น และหมวดหมู่

![Design](info/design.jpg)

## ฟีเจอร์

- เปิดเว็บมาจะแสดงทริปทั้งหมดทันที
- พิมพ์คำค้นแล้วค้นหาอัตโนมัติ (รอให้หยุดพิมพ์ 400ms ก่อนเรียก server)
- แต่ละทริปแสดงชื่อ คำอธิบายไม่เกิน 100 ตัวอักษร รูปใหญ่ 1 รูป และรูปเล็ก 3 รูป
- กดชื่อทริปหรือ "อ่านต่อ" เพื่อเปิดบทความในแท็บใหม่
- กดหมวดหมู่เพื่อเพิ่มคำนั้นลงในช่องค้นหา
- ปุ่มคัดลอกลิงก์ของทริป

## เทคโนโลยี

| ส่วน | ใช้ |
|---|---|
| Client | React 18, Vite 4, Tailwind CSS 3 |
| Server | Node.js, Express 4 (ข้อมูลอยู่ในไฟล์ `server/db.js`) |

## สิ่งที่ต้องมี

- [Node.js](https://nodejs.org/) (มี `npm` มาด้วย)

## วิธีรันโปรเจกต์

ต้องรัน **server** และ **client** พร้อมกัน โดยเปิด terminal 2 อัน

### 1. รัน Server

```bash
cd server
npm install
npm start
```

Server จะทำงานที่ `http://localhost:4001`

### 2. รัน Client

เปิด terminal อันใหม่:

```bash
cd client
npm install
npm run dev
```

แล้วเปิด URL ที่ Vite แสดงในเบราว์เซอร์ (ปกติคือ `http://localhost:5173`)

> ถ้าหน้าเว็บขึ้นว่า "ไม่สามารถเชื่อมต่อ Server ได้" ให้เช็กว่า server ใน terminal แรกยังทำงานอยู่

### เปลี่ยน URL ของ Server (ไม่บังคับ)

Client เรียก server ที่ `http://localhost:4001` เป็นค่าเริ่มต้น ถ้า server อยู่ที่อื่น ให้สร้างไฟล์ `client/.env.local`:

```
VITE_API_BASE_URL=http://localhost:4001
```

## คำสั่งอื่น ๆ ของ Client

| คำสั่ง | ทำอะไร |
|---|---|
| `npm run dev` | รันสำหรับพัฒนา (แก้โค้ดแล้วหน้าเว็บอัปเดตเอง) |
| `npm run build` | build สำหรับ production ไปที่โฟลเดอร์ `client/dist` |
| `npm run preview` | เปิดดูผลลัพธ์ที่ build แล้ว |

## API

| Method | Endpoint | คำอธิบาย |
|---|---|---|
| GET | `/trips?keywords=<คำค้นหา>` | ค้นหาทริปจากชื่อ คำอธิบาย และหมวดหมู่ |

- คั่นหลายคำด้วยช่องว่าง ระบบจะหาทริปที่ตรงกับคำใดคำหนึ่ง
- ส่ง `keywords` เป็นค่าว่างจะได้ทริปทั้งหมด
- ไม่ส่ง `keywords` เลยจะได้ error 400

ตัวอย่าง response:

```json
{
  "data": [
    {
      "eid": "1",
      "title": "คู่มือเที่ยวเกาะช้าง ...",
      "url": "https://www.wongnai.com/trips/travel-koh-chang",
      "description": "วันว่างนี้ไปเที่ยวเกาะช้างกัน ...",
      "photos": ["https://...jpg", "..."],
      "tags": ["เกาะ", "ทะเล", "จุดชมวิว"]
    }
  ]
}
```

## โครงสร้างโปรเจกต์

```
├─ server/
│  ├─ app.js                  Express server และ endpoint /trips
│  └─ db.js                   ข้อมูลทริป
├─ client/
│  ├─ index.html
│  ├─ tailwind.config.js      ฟอนต์ Kanit และสี primary
│  └─ src/
│     ├─ App.jsx              เก็บคำค้นหาและประกอบหน้าเว็บ
│     ├─ api/tripApi.js       ฟังก์ชันเรียก server
│     ├─ hooks/
│     │  ├─ useDebounce.js    หน่วงค่าก่อนนำไปใช้
│     │  └─ useTrips.js       โหลดทริปตามคำค้น (loading / error)
│     ├─ utils/text.js        ตัดข้อความ, เพิ่มคำค้น
│     └─ components/
│        ├─ SearchBar.jsx
│        ├─ TripList.jsx
│        ├─ TripCard.jsx
│        ├─ TripTags.jsx
│        ├─ TripThumbnails.jsx
│        ├─ CopyLinkButton.jsx
│        ├─ ExternalLink.jsx
│        └─ StatusMessage.jsx
└─ info/                      รูป design
```

## Git Workflow

- `main` — โค้ดที่เสร็จและพร้อมใช้งาน
- `dev` — รวมโค้ดเพื่อทดสอบก่อนเข้า `main`
- `feat/...`, `chore/...`, `docs/...` — แตกจาก `dev` สำหรับแต่ละงาน แล้วเปิด PR กลับเข้า `dev`

Commit message ใช้รูปแบบ `<type>: <details>` เช่น `feat: add search function in landing page`
