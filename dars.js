// function kopayish(str) {
//   return str.repeat(3);
// }
// console.log(kopayish("<div>Salom</div>"));
// =============================
// function qoshilsin(son) {
//   let yigindi = 0;
//   for (let i = 1; i <= son; i++) yigindi += i;
//   return yigindi;
// }
// console.log(qoshilsin(9));
// ========================================
// function tekshir(son, object) {
//   return son >= object.min && son <= object.max;
// }

// console.log(tekshir(4, { min: 0, max: 5 }));
// ========================================
// function kvga(son) {
//   if ((son * son) % 10 === son) {
//     return true;
//   } else {
//     return false;
//   }
// }

// console.log(kvga(5));
// ============================================
// function massive(arr) {
//   let yangi = [];
//   for (let i = 0; i < arr.length; i++) {
//     yangi.push(arr[i] + i);
//   }
//   return yangi;
// }
// console.log(massive([10, 20, 30]));
// /========================================
// function shakar(arr) {
//   let massive = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] !== "cola" && arr[i] !== "fanta") massive.push(arr[i]);
//   }
//   return massive;
// }
// console.log(shakar(["cola", "fanta", "water"]));
// ===================================================fu
// function sonQaytar(son) {
//   return String(son).length;
// }
// console.log(sonQaytar(23456789));
// ===================================================
// function joyalmash(son) {
//   return String(son).split("").reverse().join("");
// }
// console.log(joyalmash(567));
// ===================================================
function randomson(son1, son2) {
  return Math.floor(Math.random() * (son2 - son1) + son1);
}
console.log(randomson(2, 6));
