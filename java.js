// ================================
// Utility
// ================================

function randomBernoulli(p = 0.5) {
  return Math.random() < p ? 1 : 0;
}

function gaussianRandom() {
  let u = 0, v = 0;

  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();

  return Math.sqrt(-2.0 * Math.log(u)) *
         Math.cos(2.0 * Math.PI * v);
}

// ================================
// CHART VARIABLES
// ================================

let llnChart = null;
let cltChart = null;
let bmChart = null;

// ================================
// 1. LLN
// ================================

function simulateLLN() {

  const trials = parseInt(
    document.getElementById("llnTrials").value
  );

  let cumulative = 0;

  const labels = [];
  const means = [];

  for (let i = 1; i <= trials; i++) {

    cumulative += randomBernoulli(0.5);

    labels.push(i);

    means.push(cumulative / i);
  }

  const ctx = document
    .getElementById("llnChart")
    .getContext("2d");

  if (llnChart) {
    llnChart.destroy();
  }

  llnChart = new Chart(ctx, {

    type: "line",

    data: {
      labels: labels,

      datasets: [
        {
          label: "Media campionaria",
          data: means,
          borderWidth: 2,
          fill: false
        },
        {
          label: "Valore teorico 0.5",
          data: Array(trials).fill(0.5),
          borderDash: [5, 5],
          borderWidth: 2,
          fill: false
        }
      ]
    },

    options: {
      responsive: true,

      plugins: {
        title: {
          display: true,
          text: "Legge dei Grandi Numeri"
        }
      },

      scales: {
        y: {
          min: 0,
          max: 1
        }
      }
    }
  });
}

// ================================
// 2. CLT
// ================================

function simulateCLT() {

  const samples = parseInt(
    document.getElementById("cltSamples").value
  );

  const n = parseInt(
    document.getElementById("cltN").value
  );

  const normalizedMeans = [];

  for (let i = 0; i < samples; i++) {

    let sum = 0;

    for (let j = 0; j < n; j++) {

      sum += randomBernoulli(0.5);
    }

    const mean = sum / n;

    // normalizzazione CLT
    const z =
      (mean - 0.5) /
      Math.sqrt(0.25 / n);

    normalizedMeans.push(z);
  }

  const bins = {};
  const step = 0.4;

  normalizedMeans.forEach(v => {

    const key =
      (Math.round(v / step) * step)
      .toFixed(1);

    bins[key] = (bins[key] || 0) + 1;
  });

  const labels = Object.keys(bins)
    .sort((a, b) => parseFloat(a) - parseFloat(b));

  const values = labels.map(k => bins[k]);

  const ctx = document
    .getElementById("cltChart")
    .getContext("2d");

  if (cltChart) {
    cltChart.destroy();
  }

  cltChart = new Chart(ctx, {

    type: "bar",

    data: {
      labels: labels,

      datasets: [
        {
          label: "Distribuzione normalizzata",
          data: values,
          borderWidth: 1
        }
      ]
    },

    options: {
      responsive: true,

      plugins: {
        title: {
          display: true,
          text: "Teorema Centrale del Limite"
        }
      }
    }
  });
}

// ================================
// 3. Invariance Principle
// ================================

function simulateBM() {

  const steps = parseInt(
    document.getElementById("bmSteps").value
  );

  let position = 0;

  const labels = [];
  const values = [];

  for (let i = 1; i <= steps; i++) {

    // random walk
    position += Math.random() < 0.5 ? -1 : 1;

    // riscalamento
    const scaled =
      position / Math.sqrt(steps);

    labels.push(i);

    values.push(scaled);
  }

  const ctx = document
    .getElementById("bmChart")
    .getContext("2d");

  if (bmChart) {
    bmChart.destroy();
  }

  bmChart = new Chart(ctx, {

    type: "line",

    data: {
      labels: labels,

      datasets: [
        {
          label: "Random Walk riscalata",
          data: values,
          borderWidth: 2,
          fill: false
        }
      ]
    },

    options: {
      responsive: true,

      plugins: {
        title: {
          display: true,
          text: "Invariance Principle e Moto Browniano"
        }
      }
    }
  });
}