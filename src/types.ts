/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
// src/types.ts

// export interface Course {
//   [x: string]: any;
//   id: number;
//   name: string;          // اسم الكورس
//   image: string;         // صورة الكورس
//   overview: string;      // نبذة مختصرة
//   fees: string;          // السعر (ممكن تخليها number لو API بيرجع أرقام)
//   duration: string;      // مدة الكورس
//   language: string;      // لغة التدريس

//   // --- optional fields (لو الـ API أو الـ Wishlist بيحتاجها) ---
//   title?: string;        // أحياناً بيبقى نفس name
//   college?: string;      // الكلية أو الجهة
//   students?: number;     // عدد الطلاب
//   description?: string;  // وصف أطول من overview
//   price?: string;        // سعر بديل لو مختلف عن fees
// }


export interface Course {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  img: string;
  college: string;
  students: number;
  price: number;
  progress: number;
  name?: string;
  overview?: string;
  // fees?: number;
    fees?: number | string;
  duration?: string;
  language?: string;
}
