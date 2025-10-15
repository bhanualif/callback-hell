// asyncAwaitVersion.js
// Cara paling modern: async / await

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

async function runSteps() {
  try {
    await step1();
    await step2();
    await step3();
    done();
  } catch (err) {
    console.error("Terjadi error:", err);
  }
}

// ✅ Panggil fungsi async
runSteps();
