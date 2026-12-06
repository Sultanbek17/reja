console.log("================================= Train.js is running ====================================");
// [2] - TASK B
console.log("[2] - TASK B >>>\n");
// Masalani izohi:
// Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda
// qatnashgan raqamlarni sonini bizga return qilsin.
// MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

// ======= masalani yechimi ========
function countDigits(text) {
  console.log(`Berilgan string: ${text}`);

  let digitCount = 0;
  // qaysi raqamlar qatnashganini korsatubchi array
  const digits = [];

  for (let i = 0; i < text.length; i++) {
    // [0-9] — regex: belgi 0 dan 9 gacha bo'lgan raqam ekanligini tekshiradi
    if (text[i].match(/[0-9]/)) {
      digitCount++;
      digits.push(text[i]);
    }
  }
  console.log(`Stringda shu raqamlar bor: ${digits.join(", ")}`);

  return digitCount;
}

// Functionni chaqirib, qaytgan natijani konsolga chiqaramiz
const result = countDigits("ad2a54y79wet0sfgb9");
console.log("countDigits:", result); // 7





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

