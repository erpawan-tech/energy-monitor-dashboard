// 3-Phase Energy Monitor dashboard
// The live MQTT connector is intentionally isolated here.
// Current firmware publishes to: Device999/pumpDevice999
//
// For local UI testing, open this page normally; sample data below is used.
// Later, replace the sample timer with an MQTT-over-WebSocket client using
// the broker's WebSocket endpoint and subscribe to the same topic.

const $ = id => document.getElementById(id);

function num(v, digits=2) {
  const n = Number(v);
  return Number.isFinite(n) ? n.toFixed(digits) : "0.00";
}

function updateDashboard(d) {
  $("deviceId").textContent = d.deviceID || "pumpDevice999";

  ["R","Y","B"].forEach(ph => {
    $("v"+ph).textContent = num(d["v"+ph]);
    $("i"+ph).textContent = num(d["i"+ph]);
  });

  // Firmware payload currently provides total real/apparent power.
  // Per-phase display uses V*I until real per-phase power is added to firmware.
  ["R","Y","B"].forEach(ph => {
    const p = Number(d["v"+ph]) * Number(d["i"+ph]);
    $("p"+ph).textContent = `${num(p)} W`;
  });

  ["R","Y","B"].forEach(ph => {
    const pf = Number(d["pf"+ph]);
    $("pf"+ph).textContent =
      Number.isFinite(pf) && d.realPowerValidated ? pf.toFixed(2) : "N/A";
  });

  $("totalPower").textContent = num(
    d.totalRealPower ?? d.totalApparentPower ?? 0
  );
  $("energy").textContent = num(d.energyWh);
  $("signal").textContent = Number.isFinite(Number(d.sigDbm)) ? d.sigDbm : "--";

  const running = String(d.pumpState || "").toUpperCase() === "RUN";
  $("pumpState").textContent = running ? "RUNNING" : "STOPPED";
  $("pumpState").parentElement.classList.toggle("running", running);

  $("battery").textContent = d.batteryEnabled ? "ENABLED" : "DISABLED";
  $("gsm").textContent = Number.isFinite(Number(d.sigDbm)) ? "ONLINE" : "UNKNOWN";
  $("mqtt").textContent = "CONNECTED";
  $("lastUpdate").textContent = new Date().toLocaleTimeString();

  const alert = String(d.alert || "").trim();
  $("alertPanel").classList.toggle("hidden", !alert || alert.toLowerCase() === "none");
  $("alertText").textContent = alert || "No alert";

  $("deviceDot").className = "dot online";
  $("deviceStatus").textContent = "ONLINE";
}

// Sample data for UI development before SIM/MQTT is available.
const sample = {
  deviceID: "pumpDevice999",
  vR: 230.2, vY: 229.8, vB: 231.1,
  iR: 4.10, iY: 3.90, iB: 4.00,
  pfR: 0, pfY: 0, pfB: 0,
  realPowerValidated: false,
  totalRealPower: 0,
  totalApparentPower: 2740,
  energyWh: 0,
  pumpState: "RUN",
  batteryEnabled: false,
  sigDbm: -67,
  alert: ""
};

updateDashboard(sample);

// Simulate changing measurements so the UI can be tested without hardware.
setInterval(() => {
  const d = {...sample,
    vR: 229 + Math.random()*3,
    vY: 228 + Math.random()*3,
    vB: 230 + Math.random()*3,
    iR: 3.8 + Math.random()*.5,
    iY: 3.6 + Math.random()*.5,
    iB: 3.7 + Math.random()*.5,
    sigDbm: -72 + Math.round(Math.random()*8)
  };
  updateDashboard(d);
}, 3000);
