console.log("================================= Train.js is running ====================================");
// [1] - MITASK
console.log("[1] - MITASK >>>\n");
// Masalani izohi:
// Shunday 2 parametrli function tuzing, hamda birinchi parametrdagi letterni ikkinchi parametrdagi sozdan qatnashga sonini return qilishi kerak boladi.
// MASALAN countLetter("e", "engineer") 3ni return qiladi.

// ======= masalani yechimi ========
let count = 0;

function countLetter(letter, sentence){
  console.log(`${letter}, ${sentence}`);

  if(sentence.includes(letter)){
    console.log(`Does [${sentence}] include [${letter}] ? => true`);
  }else{
    console.log(`Does [${sentence}] include [${letter}] ? => false`);
  }

  for(let i = 0; i < sentence.length; i++){
      if(sentence[i].match(letter)){
        count++;
      }
  }
  return count;
}

countLetter("e", "engineer");
console.log("countLetter: ", count);

console.log("\n============= 2nd Case - Asking input from User ==============\n");

/// ****** 2nd Case - asking input from User  *********

// First wrote codes in CodePen
// let harif, soz;

// function counterL(){
//   harif = prompt("Iltimos bitta harifni yozing: ");

//   soz = prompt("Iltimos endi shu harif qatnashgan sozni yozing: ");

//   for(let i = 0; i < soz.length; i++){
//       if(soz[i].match(harif)){
//         count++;
//       }
//   }
//   console.log(`[${soz}] sozida qatnashgan [${harif}] hariflar soni: ${count}ta`);
// }

// counterL();     ===> this doesnt work cuz: "ReferenceError: prompt is not defined"
//                   in NodeJs we should use "readline" core module to ask input from the User



const readline = require("readline");   // importing core module
const rl = readline.createInterface({   // instance of readline
    input: process.stdin,               // creating input object
    output: process.stdout              // creating output object
})

// Firstly practising readline module
// // with question() method we ask the input from user
// rl.question("what is your first name? ", function(firstname){  // we need callback function to return the input and parameter
//     console.log("Your first name is ", firstname);             // returning the input
//     rl.close();             // with close() method we should disconnect the terminal after returning the output
//                             // otherwise, it will allow user to input continously.
// })

// rl.question("what is your first name? ", function(firstname){  
//     rl.question("what is your second name? ", function(secondname){
//         console.log(`Welcome ${firstname} ${secondname}`);             
//         rl.close();            
//     })
// })
//    Practising END

rl.question("Iltimos bitta harf kiriting >> ", function(harif){
    let count = 0;
    rl.question("Endi shu harf qatnashgan bitta so'z kiriting >> ", function(soz){
        for(let i = 0; i < soz.length; i++){
            if(soz[i].match(harif)){
                count++;
            }
        }
        console.log(`[${soz}] so'zida qatnashgan [${harif}] hariflar soni: ${count}ta\n`);
        rl.close();            
    })
})
