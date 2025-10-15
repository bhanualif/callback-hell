// callbackHell.js
// Contoh callback hell: terlalu banyak callback bersarang

function step1(callback) {
  console.log("Langkah 1 selesai");
  callback();
}

function step2(callback) {
  console.log("Langkah 2 selesai");
  callback();
}

function step3(callback) {
  console.log("Langkah 3 selesai");
  callback();
}

function done() {
  console.log("Semua langkah selesai!");
}

// ❌ Callback Hell
step1(() => {
  step2(() => {
    step3(() => {
      done();
    });
  });
});
