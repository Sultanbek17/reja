console.log("================================= Train.js is running ====================================\n");
// // [3] - TASK C
console.log("[3] - MITASK C >>>\n");

// Masalani izohi:
// Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin, hamda classning 3ta methodi bolsin,
// biri qoldiq, biri sotish va biri qabul. Har bir method ishga tushgan vaqt ham log qilinsin.
// MASALAN: 
// 1 => const shop = new Shop(4, 5, 2); shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud! 
// 2 => shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!

// ====== Masalani yechimi ========
const moment = require("moment");


class Shop{

  constructor(non, lagmon, cola){
    this.non = non;
    this.lagmon = lagmon;
    this.cola = cola;
  }

  time(){
    return moment().format("HH:mm"); // har chaqirilganda yangi vaqtni olish
  }

  qoldiq(){
    console.log(`Hozir ${this.time()}da ${this.non}ta non, ${this.lagmon}ta lagmon va ${this.cola}ta cola mavjud`);
  }

  sotish(a, b){
    // 1. togri mahsulot nomini ekanligi aniqlash
    if(a === "non" || a === "lagmon" || a === "cola"){
      // 2. agar non sotilinishi soralsa
      if(a === "non"){
        // 2.1 sotish uchun birinchi kiritilgan son mavjud miqdordan kam ekanligini tekshirish
        if(b <= this[a]){
          this[a] -= b;
          console.log(`\n${this.time()}da ${b}ta ${a} sotildi\n`);
        }else{
          console.log(`\nBizda buncha miqdorda(${b}ta) ${a} yo'q, faqat ${this[a]}ta bor\n`);
        }
      }

      // 3. agar lagmon sotilinishi soralsa
      if(a === "lagmon"){
        // 3.1 sotish uchun birinchi kiritilgan son mavjud miqdordan kam ekanligini tekshirish
        if(b <= this[a]){
          this[a] -= b;
          console.log(`\n${this.time()}da ${b}ta ${a} sotildi\n`);
        }else{
          console.log(`\nBizda buncha miqdorda(${b}ta) ${a} yo'q, faqat ${this[a]}ta bor\n`);
        }
      }

      // 2. agar cola sotilinishi soralsa
      if(a === "cola"){
        // 2.1 sotish uchun birinchi kiritilgan son mavjud miqdordan kam ekanligini tekshirish
        if(b <= this[a]){
          this[a] -= b;
          console.log(`\n${this.time()}da ${b}ta ${a} sotildi\n`);
        }else{
          console.log(`\nBizda buncha miqdorda(${b}ta) ${a} yo'q, faqat ${this[a]}ta bor\n`);
        }
      }
    } else{
      console.log("\nIltimos birinchi togri mahsulat nomini kiriting!\n");
    }
  }

  qabul(a, b){
    // 1. to'g'ri mahsulot nomi ekanligini aniqlash
    if(a === "non" || a === "lagmon" || a === "cola"){
      // 2. agar non qabul qilinishi so'ralsa
      if(a === "non"){
        this[a] += b;
        console.log(`\n${this.time()}da ${b}ta ${a} qabul qilindi\n`);
      }

      // 3. agar lagmon qabul qilinishi so'ralsa
      if(a === "lagmon"){
        this[a] += b;
        console.log(`\n${this.time()}da ${b}ta ${a} qabul qilindi\n`);
      }

      // 4. agar cola qabul qilinishi so'ralsa
      if(a === "cola"){
        this[a] += b;
        console.log(`\n${this.time()}da ${b}ta ${a} qabul qilindi\n`);
      }
    } else{
      console.log("\nIltimos birinchi to'g'ri mahsulot nomini kiriting!\n");
    }
  }

}
//                 non, lagmon, cola
const shop = new Shop(4, 5, 2);
shop.qoldiq();
shop.sotish('non', 3);
shop.qoldiq();
shop.qabul('cola', 4);
shop.qoldiq();

console.log("\n=== Xato caselar ===\n");
shop.sotish('lagmon', 30);
shop.sotish('pepi', 30);
shop.qoldiq();
shop.qabul('olma', 4);







// // [2] - TASK B
// console.log("[2] - TASK B >>>\n");
// // Masalani izohi:
// // Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda
// // qatnashgan raqamlarni sonini bizga return qilsin.
// // MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

// // ======= masalani yechimi ========
// function countDigits(text) {
//   console.log(`Berilgan string: ${text}`);

//   let digitCount = 0;
//   // qaysi raqamlar qatnashganini korsatubchi array
//   const digits = [];

//   for (let i = 0; i < text.length; i++) {
//     // [0-9] — regex: belgi 0 dan 9 gacha bo'lgan raqam ekanligini tekshiradi
//     if (text[i].match(/[0-9]/)) {
//       digitCount++;
//       digits.push(text[i]);
//     }
//   }
//   console.log(`Stringda shu raqamlar bor: ${digits.join(", ")}`);

//   return digitCount;
// }

// // Functionni chaqirib, qaytgan natijani konsolga chiqaramiz
// const result = countDigits("ad2a54y79wet0sfgb9");
// console.log("countDigits:", result); // 7





// TASK A: [1] - MITASK
// console.log("[1] - MITASK >>>\n");
// // Masalani izohi:
// // Shunday 2 parametrli function tuzing, hamda birinchi parametrdagi letterni ikkinchi parametrdagi sozdan qatnashga sonini return qilishi kerak boladi.
// // MASALAN countLetter("e", "engineer") 3ni return qiladi.

// // ======= masalani yechimi ========

// function countLetter(letter, sentence){
//   let count = 0;

//   console.log(`${letter}, ${sentence}`);

//   if(sentence.includes(letter)){
//     console.log(`Does [${sentence}] include [${letter}] ? => true`);
//   }else{
//     console.log(`Does [${sentence}] include [${letter}] ? => false`);
//   }

//   for(let i = 0; i < sentence.length; i++){
//       if(sentence[i].match(letter)){
//         count++;
//       }
//   }
//   return count;
// }

// countLetter("e", "engineer");
// console.log("countLetter: ", count);

// console.log("\n*** Self-study qilib NodeJS ta readline module orqali taskni bajarib ko'rdim.\n Iltimos, npm run train_readline qilib tekshirib ko'ring. Rahmat! ***\n");



// console.log("\n\n****************** [21], [22] Darslik kodlari *******************\n");
// console.log("Jack Ma maslahatlari");
// const list = [
//   "Yahshi talaba boling",                          // 0-20
//   "Togri boshliq tanlang va koproq hato qiling",   // 20-30
//   "Uzingizga ishlashingizni boshlang",             // 30-40
//   "Siz kuchli bolgan narsalarni qiling",           // 40-50
//   "Yoshlarga investitsiya qiling",                 // 50-60
//   "Endi dam oling, foydasi yoq endi",              // 60
// ];


// //// CALLBACK functions /////
// function maslahatBering(a, callback) {    // error       // output data
//     if (typeof a !== "number") callback("Insert a number", null);
//     else if (a <= 20) callback(null, list[0]);
//     else if (a < 20 && a <= 30) callback(null, list[1]);
//     else if (a < 30 && a <= 40) callback(null, list[2]);
//     else if (a < 40 && a <= 50) callback(null, list[3]);
//     else if (a < 50 && a <= 60) callback(null, list[4]);
//     else {
//       setTimeout(function () {
//         callback(null, list[5]);
//       }, 5000);
//     }
//   }
  
//   console.log("passed here 0");
//   maslahatBering(20, (err, data) => {
//     if (err) console.log("ERROR:", err);
//     else {
//       console.log("passed here 2");
//       console.log(data);
//     }
//   });
//   console.log("passed here 1");


  // ASYNC function
// async function maslahatBering(a) {
//     if (typeof a !== "number") throw new Error("insert a number");
//     else if (a <= 20) return list[0];
//     else if (a > 20 && a <= 30) return list[1];
//     else if (a > 30 && a <= 40) return list[2];
//     else if (a > 40 && a <= 50) return list[3];
//     else if (a > 50 && a <= 60) return list[4];
//     else {
//       return new Promise((resolve, reject) => {
//         setTimeout(() => {
//           resolve(list[5]);
//         }, 5000);
//       });
  
//       //     setTimeout(function () {
//       //       return list[5];
//       //     }, 5000);
//     }
//   }
    
    // call via then/catch
    // console.log("passed here 0");
    // maslahatBering(65)
    //   .then((data) => {
    //     console.log("javob:", data);
    //   })
    //   .catch((err) => {
    //     console.log("ERROR:", err);
    //   });
    // console.log("passed here 1");
    
    // call via asyn/await
    // async function run() {
    //   let javob = await maslahatBering(25);
    //   console.log(javob);
    //   javob = await maslahatBering(70);
    //   console.log(javob);
    //   javob = await maslahatBering(41);
    //   console.log(javob);
    // }
    // run();

