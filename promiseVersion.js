// promiseVersion.js
// Menghindari callback hell pakai Promise

function step1() {
  return new Promise((resolve) => {
    console.log("Langkah 1 selesai");
    resolve();
  });
}

function step2() {
  return new Promise((resolve) => {
    console.log("Langkah 2 selesai");
    resolve();
  });
}

function step3() {
  return new Promise((resolve) => {
    console.log("Langkah 3 selesai");
    resolve();
  });
}

function done() {
  console.log("Semua langkah selesai!");
}

// ✅ Lebih rapi pakai .then()
step1()
  .then(step2)
  .then(step3)
  .then(done)
  .catch((err) => console.error("Terjadi error:", err));
