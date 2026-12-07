//MITASK
//Masala izohi
//TASK B:

//Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
//MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

//Masala yechimi:
function countDigits(string) {
  let count = 0;
  for (let i = 0; i < string.length; i++) {
    if (string[i] >= "0" && string[i] <= "9") {
      count++;
    } /* else {
        console.log("The text you entered does not contain any digits."); //bolmas ekan
    } */
  }
  return count;
}

console.log(countDigits("ad2a54y79wet0sfgb9"));
console.log(countDigits("adyfurdcaywetsfg"));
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
