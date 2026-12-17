# เที่ยวไหนดี

เว็บค้นหาสถานที่ท่องเที่ยว พิมพ์คำค้นแล้วแสดงรายการทริปที่เกี่ยวข้อง

**Tech:** React 18 + Vite + Tailwind CSS · Express

## วิธีรัน

เปิด terminal 2 อัน

```bash
# 1) Server → http://localhost:4001
cd server
npm install
npm start
```

```bash
# 2) Client → เปิด URL ที่ Vite แสดง (ปกติ http://localhost:5173)
cd client
npm install
npm run dev
```

## API

`GET /trips?keywords=<คำค้นหา>` คั่นหลายคำด้วยช่องว่าง ส่งค่าว่างจะได้ทริปทั้งหมด

## โครงสร้าง client/src

```
api/         เรียก server
hooks/       useTrips, useDebounce
components/  UI แต่ละส่วน
utils/       ฟังก์ชันจัดการข้อความ
```
