/* 
------- HTTP vs HTTPS

------- TLS
Privacy:
 It encrypts the data so nobody in between can read it.
Integrity: 
If anyone changes even one bit along the way, the change gets caught.
Identity: 
The site's certificate proves it really is the site it claims to be.

-------- The TCP three-way handshake

Before any data moves, the two sides confirm they can hear each other, a bit like "Can you hear me?" at the start of a phone call:

1. SYN: Your device says, 
"I want to connect. My starting number is X."
2. SYN-ACK: The server says, 
"Got it (X+1). My starting number is Y."
3. ACK: Your device says, 
"Got yours (Y+1)." The connection is now open.

-------- comparing TLS and VPN
--------- hashing
 */

//MITASK
//TASK D
 /* Shunday function tuzing, u 2ta string parametr ega bolsin, 
hamda agar har ikkala string bir hil harflardan iborat bolsa 
true aks holda false qaytarsin
MASALAN checkContent("mitgroup", "gmtiprou") return qiladi false;
 */
//Masala yechimi:  

function checkContent(str1, str2) {
  if (str1.length !== str2.length) return false;

  const sorted1 = str1.split("").sort().join("");
  const sorted2 = str2.split("").sort().join("");

  return sorted1 === sorted2;
}

console.log(checkContent("mitgroup", "gmtiprou")); // true
console.log(checkContent("hello", "world"));       // false



//TASK C
//Masala izohi:


/* Shunday class tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin, hamda classning 3ta methodi bolsin, biri qoldiq, biri sotish va biri qabul. Har bir method ishga tushgan vaqt ham log qilinsin.
MASALAN: const shop = new Shop(4, 5, 2); shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud! shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud! 
*/

 
/* //Masala yechimi:
const moment = require('moment');
//console.log(moment().format( 'HH:mm:ss'));
const time = moment().format('HH:mm:ss');

class Shop {
  //state
  bread;
  orangeJuice;
  meat;
  //constructor
  constructor(bread, orangeJuice, meat) {
    this.bread = bread;
    this.orangeJuice = orangeJuice;
    this.meat = meat;
  }

  //methods
  reportRemainings() {

  console.log(`At ${time}, we have ${this.bread} breads, ${this.orangeJuice} bottles of Orange Juice and ${this.meat} kg of meat available for sale!`);
   console.log(result);
   return result;
  }
  recieveProduct(product, amount) {
    if(['bread','meat'].includes(product)) {
      this[product] += amount;
      console.log(`At ${time}, We received ${amount} ${product}, and now we have ${this[product]} ${product}`);
      this.reportRemainings();
    } else if(['Orange Juice'].includes(product)) {
      this.orangeJuice += amount;
      console.log(`At ${time}, We received ${amount} bottles of ${product}, and now we have ${this.orangeJuice} bottles of ${product}`);
      this.reportRemainings();
    } else {
      console.log(`We can not receive ${product},since we do not have the refrigerator that is designed to keep it!`);
      
    }
    return;
  }
  sellProduct(product, amount){
    if(['bread','meat'].includes(product)) {

      this[product] -= amount;
      console.log(` At ${time}, We sold ${amount} ${product}, and we have ${this[product]} ${product} left at shop.`);
      this.reportRemainings();
    } else if(['Orange Juice'].includes(product)) {

      this.orangeJuice -= amount;

      console.log(`At ${time}, We sold ${amount} bottles of ${product},//and now we have ${this.orangeJuice} bottles of ${product} left at shop.`); 
      this.reportRemainings();

    } else {

      console.log(`We can not sell you ${product},since we do not have it!`);
    }
    return;
  }
};
const shop1 = new Shop (30, 50, 17);
const shop2 = new Shop (150, 200, 80);

//shop1.reportRemainings();
//shop2.reportRemainings();
shop1.recieveProduct('Orange Juice', 20);
//shop1.sellProduct('Orange Juice', 20);
//shop2.recieveProduct('bread', 30);
//shop2.sellProduct('bread', 30);
 */



//Masala izohi
//TASK B:

//Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
//MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

//Masala yechimi:
/* function countDigits(string) {
  let count = 0;
  for (let i = 0; i < string.length; i++) {
    if (string[i] >= "0" && string[i] <= "9") {
      count++;
    }
    
  }
  return count;
}

console.log(countDigits("ad2a54y79wet0sfgb9"));
console.log(countDigits("adyfurdcaywetsfg")); */
//MASALANI IZOHI
//A - Task
//Shunday 2 parametrli function tuzing, hamda birinchi parametrdagi letterni ikkinchi parametrdagi sozdan qatnashga sonini return qilishi kerak boladi.
//MASALAN countLetter("e", "engineer") 3ni return qiladi.

//Masalani yechimi
/* function countLetter(letter, word) {
  let count = 0;
  let i = 0;

  while (i < word.length) {
    if (word[i] === letter) {
      count++;
    }
    i++;
  }

  return count;
}

console.log(countLetter("e", "engineer"));
console.log(countLetter("a", "engineer"));
console.log(countLetter("n", "engineer"));  */
/* 
function countLetter(letter, word) {
  let count = 0;

  for (let i = 0; i < word.length; i++) {
    if (word[i] === letter) {
      count++;
    }
  }

  return count;
}

console.log(countLetter("e", "engineer")); // 3
console.log(countLetter("a", "engineer")); // 0

 */

//Uyga vazifa
/* 
console.log("Jack Ma's recomendations!");
const list = [
  "Be a good student and learn from your teachers.",
  "Choose an employer who is trustworthy, and make as many mistakes as possible.",
  "Start working on your own business, and don't be afraid of failure.",
  "Do what you are great at, and don't be afraid to take risks.",
  "Invest in young people, and help them to grow.",
  "Now rest and enjoy your life, and don't forget to have fun.",
];
 */
/*  function giveAdvice(a, callback) {
    if(typeof a !== "number") callback("Please provide a number!", null);
    else if(a <= 20) callback(null, list[0]);
    else if(a > 20 && a <= 30) callback(null, list[1]);
    else if(a > 30 && a <= 40) callback(null, list[2]);
    else if(a > 40 && a <= 50) callback(null, list[3]);
    else if(a > 50 && a <= 60) callback(null, list[4]);
    else{
        //setTimeout(function() {
        //    callback(null, list[5]);
        //}, 2000);
        setInterval(function() {
            callback(null, list[5]);
        }, 2000);
    }
}
//callback method 
console.log("passed here ---0");
giveAdvice(65, (err, advice) => {
  if (err) console.log("Error:", err);
  else {
    console.log("Advice:", advice);
  }
});
console.log("passed here ---1");
 */

/* async function giveAdvice(a) {
  if (typeof a !== "number") throw new Error("Please provide a number!", null);
  else if (a <= 20) return list[0];
  else if (a > 20 && a <= 30) return list[1];
  else if (a > 30 && a <= 40) return list[2];
  else if (a > 40 && a <= 50) return list[3];
  else if (a > 50 && a <= 60) return list[4];
  else {
    // return list[5];
    return new Promise((resolve, reject) => {
        // setTimeout(() => {
        //     resolve (list[5]);
        //}, 2000); 
        //setInterval(() => {
        //     resolve (list[5]);
        //}, 1000);
  });

    //setTimeout(function () {
    //    return list[5];
    //}, 2000);
  }
}
*/

//Then and catch method
/* console.log("passed here --- 0");
giveAdvice(25)
.then(data => {
    console.log("Advice:", data);
}).catch(err => {
    console.error("Error:", err);
});
console.log("passed here --- 1"); 
 */

//Async and await method
/* async function run() {
    let answer = await giveAdvice(70);
    console.log("Advice:", answer);
    answer = await giveAdvice(35);
    console.log("Advice:", answer);
    answer = await giveAdvice(45);
   console.log("Advice:", answer);
}
run(); */
