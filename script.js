// Task-1
let bal = prompt("Balinizi daxil edin");
if (bal < 0 || bal > 100) {
  console.log("Yanlis bal daxil edilib ");
} else if (bal >= 90) {
  console.log("Qiymet: A");
} else if (bal >= 75) {
  console.log("Qiymet: B");
} else if (bal >= 60) {
  console.log("Qiymet: C");
} else if (bal >= 40) {
  console.log("Qiymet: D");
} else {
  console.log("Qiymet: E");
}

// Task-2
let fesil = prompt("Fesil daxil edin: yaz, yay ,payiz,qış");
switch (fesil) {
  case "yaz":
    console.log("Mart, Aprel, May");
    break;
  case "yay":
    console.log("Iyun, Iyul, Avqust");
    break;
  case "payiz":
    console.log("Sentyabr, Oktyabr, Noyabr");
    break;
  case "qış":
    console.log("Dekabr, Yanvar, Fevral");
    break;
}
// Task-3
let price = 120;
price = price >= 100 ? price - (price * 20) / 100 : price;
console.log("Son qiymet: " + price);
