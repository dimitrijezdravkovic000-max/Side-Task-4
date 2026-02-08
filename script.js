// === KONSTANTE ===
const TRANSPORT_CO2 = {
  car: 0.21,
  bus: 0.08,
  train: 0.04,
  plane: 0.25,
  bike: 0
};

const ENERGY_CO2 = 0.45;
const HEATING_EXTRA = 50;

const FOOD_CO2 = {
  meat: 250,
  mixed: 180,
  vegetarian: 120,
  vegan: 80
};

let chart;

// Scroll
document.getElementById("scrollBtn").onclick = () =>
  document.getElementById("calculator")
    .scrollIntoView({ behavior: "smooth" });

// Calculate
document.getElementById("calculateBtn").onclick = calculate;

function calculate() {
  const km = +kmInput();
  const energy = +energyInput();

  if (!validate(km, energy)) return;

  const transport = km * TRANSPORT_CO2[transportType()];
  const energyCO2 = energy * ENERGY_CO2 + (heatingChecked() ? HEATING_EXTRA : 0);
  const food = FOOD_CO2[dietType()];

  const total = transport + energyCO2 + food;

  showResults(transport, energyCO2, food, total);
  showChart(transport, energyCO2, food);
  showTips(transport, energyCO2, food);
}

// Helpers
function kmInput() { return document.getElementById("km").value; }
function energyInput() { return document.getElementById("energy").value; }
function transportType() { return document.getElementById("transportType").value; }
function dietType() { return document.getElementById("diet").value; }
function heatingChecked() { return document.getElementById("heating").checked; }

function validate(km, energy) {
  let ok = true;

  if (km < 0 || km === "") {
    document.getElementById("kmError").textContent = "Neispravna vrednost";
    ok = false;
  } else document.getElementById("kmError").textContent = "";

  if (energy < 0 || energy === "") {
    document.getElementById("energyError").textContent = "Neispravna vrednost";
    ok = false;
  } else document.getElementById("energyError").textContent = "";

  return ok;
}

// UI
function showResults(t, e, f, total) {
  document.getElementById("results").classList.remove("hidden");
  document.getElementById("tips").classList.remove("hidden");

  rTransport.textContent = t.toFixed(1);
  rEnergy.textContent = e.toFixed(1);
  rFood.textContent = f.toFixed(1);
  rTotal.textContent = total.toFixed(1);

  const interp = document.getElementById("interpretation");
  interp.textContent =
    total < 300 ? "Nizak ekološki otisak 🌱" :
    total < 600 ? "Srednji ekološki otisak ⚠️" :
                  "Visok ekološki otisak 🚨";
}

function showChart(t, e, f) {
  const ctx = document.getElementById("chart");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Transport", "Energija", "Ishrana"],
      datasets: [{
        data: [t, e, f],
        backgroundColor: ["#4cd964", "#5ac8fa", "#ffcc00"]
      }]
    }
  });
}

function showTips(t, e, f) {
  const list = document.getElementById("tipsList");
  list.innerHTML = "";

  let max = Math.max(t, e, f);

  let tips =
    max === t ? [
      "Koristite javni prevoz",
      "Razmislite o biciklu",
      "Smanjite vožnju automobilom"
    ] :
    max === e ? [
      "Koristite LED rasvetu",
      "Isključujte uređaje",
      "Bolja izolacija doma"
    ] : [
      "Smanjite unos mesa",
      "Birajte lokalnu hranu",
      "Više biljnih obroka"
    ];

  tips.forEach(tip => {
    const li = document.createElement("li");
    li.textContent = tip;
    list.appendChild(li);
  });
}
