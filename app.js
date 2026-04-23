const originalEntries = [{"date":"2026-01-20","weight":81.3,"note":"Comienza el desafio 1"},{"date":"2026-01-31","weight":79.0,"note":"Cumplido Desafio 1"},{"date":"2026-02-01","weight":78.8,"note":""},{"date":"2026-02-03","weight":78.3,"note":""},{"date":"2026-02-05","weight":78.0,"note":""},{"date":"2026-02-06","weight":78.0,"note":""},{"date":"2026-02-07","weight":77.7,"note":""},{"date":"2026-02-08","weight":77.5,"note":""},{"date":"2026-02-09","weight":77.3,"note":""},{"date":"2026-02-10","weight":76.7,"note":"Desafio 2 Cumplido"},{"date":"2026-02-11","weight":77.1,"note":""},{"date":"2026-02-12","weight":76.9,"note":""},{"date":"2026-02-14","weight":77.3,"note":""},{"date":"2026-02-16","weight":77.2,"note":""},{"date":"2026-02-17","weight":76.8,"note":""},{"date":"2026-02-18","weight":76.9,"note":""},{"date":"2026-02-19","weight":76.9,"note":""},{"date":"2026-02-20","weight":76.6,"note":""},{"date":"2026-02-21","weight":77.1,"note":""},{"date":"2026-02-22","weight":77.1,"note":""},{"date":"2026-02-23","weight":76.7,"note":""},{"date":"2026-02-24","weight":76.6,"note":""},{"date":"2026-02-25","weight":77.0,"note":""},{"date":"2026-02-26","weight":77.1,"note":""},{"date":"2026-02-27","weight":76.7,"note":""},{"date":"2026-02-28","weight":76.1,"note":"77"},{"date":"2026-03-01","weight":76.7,"note":""},{"date":"2026-03-02","weight":76.4,"note":""},{"date":"2026-03-03","weight":76.0,"note":""},{"date":"2026-03-04","weight":76.5,"note":""},{"date":"2026-03-05","weight":75.8,"note":""},{"date":"2026-03-06","weight":76.0,"note":""},{"date":"2026-03-07","weight":76.1,"note":""},{"date":"2026-03-08","weight":75.5,"note":""},{"date":"2026-03-09","weight":75.7,"note":""},{"date":"2026-03-10","weight":75.0,"note":""},{"date":"2026-03-11","weight":75.2,"note":""},{"date":"2026-03-12","weight":75.4,"note":""},{"date":"2026-03-13","weight":76.4,"note":""},{"date":"2026-03-14","weight":76.1,"note":""},{"date":"2026-03-15","weight":75.8,"note":"base de lanzamiento para la Operacion 74."},{"date":"2026-03-16","weight":75.5,"note":""},{"date":"2026-03-17","weight":75.0,"note":""},{"date":"2026-03-18","weight":76.7,"note":"Falso positivo (retencion)"},{"date":"2026-03-19","weight":75.3,"note":""},{"date":"2026-03-20","weight":74.7,"note":""},{"date":"2026-03-21","weight":74.8,"note":""},{"date":"2026-03-22","weight":74.4,"note":""},{"date":"2026-03-23","weight":74.6,"note":""},{"date":"2026-03-24","weight":73.8,"note":"Meta cumplida 74"},{"date":"2026-03-25","weight":76.5,"note":"anomalia x cumple"},{"date":"2026-03-26","weight":76.3,"note":""},{"date":"2026-03-27","weight":76.2,"note":""},{"date":"2026-03-28","weight":75.5,"note":""},{"date":"2026-03-29","weight":75.9,"note":""},{"date":"2026-03-30","weight":75.4,"note":""},{"date":"2026-03-31","weight":74.9,"note":"75.43636364"},{"date":"2026-04-01","weight":75.4,"note":""},{"date":"2026-04-02","weight":74.5,"note":""},{"date":"2026-04-03","weight":74.4,"note":""},{"date":"2026-04-04","weight":74.4,"note":""},{"date":"2026-04-05","weight":74.9,"note":""},{"date":"2026-04-06","weight":74.8,"note":""},{"date":"2026-04-07","weight":74.2,"note":""},{"date":"2026-04-08","weight":74.8,"note":""},{"date":"2026-04-09","weight":75.0,"note":""},{"date":"2026-04-10","weight":75.0,"note":""},{"date":"2026-04-11","weight":75.3,"note":"74.65714286"},{"date":"2026-04-12","weight":74.8,"note":"75.26"},{"date":"2026-04-13","weight":74.0,"note":"75.02093023"},{"date":"2026-04-14","weight":74.4,"note":""},{"date":"2026-04-15","weight":73.9,"note":""},{"date":"2026-04-16","weight":74.3,"note":"75.14615385"},{"date":"2026-04-17","weight":74.1,"note":""},{"date":"2026-04-18","weight":74.9,"note":""},{"date":"2026-04-19","weight":73.1,"note":""},{"date":"2026-04-20","weight":73.1,"note":"74.465"},{"date":"2026-04-21","weight":73.2,"note":""},{"date":"2026-04-22","weight":73.3,"note":""},{"date":"2026-04-23","weight":72.8,"note":"74.28695652"},{"date":"2026-04-24","weight":null,"note":""},{"date":"2026-04-25","weight":null,"note":""},{"date":"2026-04-26","weight":null,"note":""},{"date":"2026-04-27","weight":null,"note":""},{"date":"2026-04-28","weight":null,"note":""},{"date":"2026-04-29","weight":null,"note":""},{"date":"2026-04-30","weight":null,"note":""},{"date":"2026-05-01","weight":null,"note":""}];

const storeKey = "fit-power-tracker-v1";
const goalKey = "fit-power-goal-v1";
const themeKey = "fit-power-theme-v1";
let entries = loadEntries();
let chartRange = "all";

const el = (id) => document.getElementById(id);
const fmtKg = (value) => Number.isFinite(value) ? `${value.toFixed(1)} kg` : "--";
const parseLocalDate = (date) => new Date(`${date}T12:00:00`);
const formatDate = (date) => parseLocalDate(date).toLocaleDateString("es-CL", { day: "2-digit", month: "short", year: "numeric" });
const actualEntries = () => entries.filter((entry) => Number.isFinite(entry.weight)).sort((a, b) => a.date.localeCompare(b.date));

function loadEntries() {
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey));
    if (Array.isArray(saved)) return saved;
  } catch {}
  return cloneOriginalEntries();
}

function cloneOriginalEntries() {
  return originalEntries.map((entry) => ({ ...entry }));
}

function saveEntries() {
  localStorage.setItem(storeKey, JSON.stringify(entries));
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(themeKey, theme);
}

function movingAverage(values, index, windowSize = 7) {
  const slice = values.slice(Math.max(0, index - windowSize + 1), index + 1).map((entry) => entry.weight);
  return slice.reduce((sum, value) => sum + value, 0) / slice.length;
}

function calculateStats() {
  const real = actualEntries();
  if (!real.length) return null;
  const first = real[0];
  const latest = real[real.length - 1];
  const lowest = real.reduce((best, entry) => entry.weight < best.weight ? entry : best, real[0]);
  const avgNow = movingAverage(real, real.length - 1);
  const avgPrev = real.length > 7 ? movingAverage(real, real.length - 8) : real[0].weight;
  return { first, latest, lowest, totalLoss: first.weight - latest.weight, avgNow, avgPrev };
}

function renderStats() {
  const stats = calculateStats();
  if (!stats) return;
  el("currentWeight").textContent = fmtKg(stats.latest.weight);
  el("currentDate").textContent = formatDate(stats.latest.date);
  el("totalLoss").textContent = fmtKg(stats.totalLoss);
  el("movingAverage").textContent = fmtKg(stats.avgNow);
  const avgDelta = stats.avgNow - stats.avgPrev;
  el("averageDelta").textContent = `${avgDelta <= 0 ? "Bajando" : "Subiendo"} ${Math.abs(avgDelta).toFixed(1)} kg vs semana previa`;
  el("lowestWeight").textContent = fmtKg(stats.lowest.weight);
  el("lowestDate").textContent = formatDate(stats.lowest.date);
}

function renderGoal() {
  const stats = calculateStats();
  if (!stats) return;
  const goal = Number.parseFloat(el("goalInput").value);
  if (!Number.isFinite(goal)) return;
  localStorage.setItem(goalKey, String(goal));
  const totalNeeded = Math.max(0.1, stats.first.weight - goal);
  const achieved = Math.max(0, stats.first.weight - stats.latest.weight);
  const pct = Math.max(0, Math.min(100, (achieved / totalNeeded) * 100));
  const distance = stats.latest.weight - goal;
  el("goalBar").style.width = `${pct}%`;
  el("goalDistance").textContent = distance <= 0 ? "Meta lograda" : `${distance.toFixed(1)} kg faltan`;
  el("goalText").textContent = distance <= 0
    ? `Vas ${(Math.abs(distance)).toFixed(1)} kg bajo la meta de ${goal.toFixed(1)} kg.`
    : `Has completado ${pct.toFixed(0)}% del camino hacia ${goal.toFixed(1)} kg.`;
}

function drawChart() {
  const canvas = el("weightChart");
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.max(600, Math.floor(rect.width * dpr));
  canvas.height = Math.max(320, Math.floor(rect.height * dpr));
  ctx.scale(dpr, dpr);
  const width = canvas.width / dpr;
  const height = canvas.height / dpr;
  ctx.clearRect(0, 0, width, height);

  let data = actualEntries();
  if (chartRange !== "all") data = data.slice(-Number(chartRange));
  if (!data.length) return;

  const weights = data.map((entry) => entry.weight);
  const avg = data.map((_, index) => movingAverage(data, index));
  const min = Math.min(...weights, ...avg) - 0.6;
  const max = Math.max(...weights, ...avg) + 0.6;
  const pad = { top: 22, right: 22, bottom: 46, left: 54 };
  const x = (index) => pad.left + (index / Math.max(1, data.length - 1)) * (width - pad.left - pad.right);
  const y = (value) => pad.top + ((max - value) / (max - min)) * (height - pad.top - pad.bottom);

  ctx.strokeStyle = getCss("--line");
  ctx.lineWidth = 1;
  ctx.fillStyle = getCss("--muted");
  ctx.font = "12px Inter, system-ui, sans-serif";
  for (let i = 0; i <= 4; i++) {
    const value = min + ((max - min) / 4) * i;
    const yy = y(value);
    ctx.beginPath();
    ctx.moveTo(pad.left, yy);
    ctx.lineTo(width - pad.right, yy);
    ctx.stroke();
    ctx.fillText(`${value.toFixed(1)} kg`, 8, yy + 4);
  }

  drawLine(ctx, data.map((entry, index) => [x(index), y(entry.weight)]), getCss("--green"), 3);
  drawLine(ctx, avg.map((value, index) => [x(index), y(value)]), getCss("--teal"), 2, [7, 7]);

  data.forEach((entry, index) => {
    ctx.beginPath();
    ctx.fillStyle = entry.note ? getCss("--coral") : getCss("--green");
    ctx.arc(x(index), y(entry.weight), entry.note ? 4.5 : 3, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = getCss("--muted");
  const first = data[0];
  const last = data[data.length - 1];
  ctx.fillText(formatShortDate(first.date), pad.left, height - 16);
  ctx.textAlign = "right";
  ctx.fillText(formatShortDate(last.date), width - pad.right, height - 16);
  ctx.textAlign = "left";

  el("chartCaption").textContent = `${data.length} registros visibles. Linea continua: peso. Linea punteada: promedio movil.`;
}

function drawLine(ctx, points, color, width, dash = []) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.setLineDash(dash);
  ctx.beginPath();
  points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.stroke();
  ctx.restore();
}

function getCss(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function formatShortDate(date) {
  return parseLocalDate(date).toLocaleDateString("es-CL", { day: "2-digit", month: "short" });
}

function renderMilestones() {
  const milestones = entries
    .filter((entry) => entry.note && entry.note.trim())
    .sort((a, b) => b.date.localeCompare(a.date));
  el("milestones").innerHTML = milestones.map((entry) => `
    <article class="milestone">
      <time>${formatShortDate(entry.date)}</time>
      <div>
        <strong>${entry.note}</strong>
        <span>${fmtKg(entry.weight)}</span>
      </div>
    </article>
  `).join("");
}

function renderTable() {
  const query = el("searchInput").value.trim().toLowerCase();
  const rows = actualEntries().slice().reverse().filter((entry) => {
    return !query || `${entry.date} ${entry.weight} ${entry.note}`.toLowerCase().includes(query);
  });
  const chronological = actualEntries();
  const previousByDate = new Map();
  chronological.forEach((entry, index) => previousByDate.set(entry.date, chronological[index - 1]));

  el("recordsBody").innerHTML = rows.map((entry) => {
    const prev = previousByDate.get(entry.date);
    const delta = prev ? entry.weight - prev.weight : 0;
    const deltaClass = delta < 0 ? "delta-down" : delta > 0 ? "delta-up" : "delta-flat";
    const deltaText = prev ? `${delta > 0 ? "+" : ""}${delta.toFixed(1)} kg` : "--";
    return `
      <tr>
        <td>${formatDate(entry.date)}</td>
        <td><strong>${fmtKg(entry.weight)}</strong></td>
        <td class="${deltaClass}">${deltaText}</td>
        <td>${entry.note || ""}</td>
        <td>
          <div class="row-actions">
            <button class="small-icon" type="button" title="Editar" aria-label="Editar" data-edit="${entry.date}">✎</button>
            <button class="small-icon" type="button" title="Eliminar" aria-label="Eliminar" data-delete="${entry.date}">×</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

function upsertEntry(date, weight, note) {
  const clean = { date, weight, note: note.trim() };
  const index = entries.findIndex((entry) => entry.date === date);
  if (index >= 0) entries[index] = clean;
  else entries.push(clean);
  entries.sort((a, b) => a.date.localeCompare(b.date));
  saveEntries();
  renderAll();
}

function deleteEntry(date) {
  entries = entries.filter((entry) => entry.date !== date);
  saveEntries();
  renderAll();
}

function exportCsv() {
  const rows = [["Fecha", "Peso kg", "Nota"], ...entries.map((entry) => [entry.date, entry.weight ?? "", entry.note ?? ""])];
  const csv = rows.map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "fit-power-tracking.csv";
  link.click();
  URL.revokeObjectURL(link.href);
}

function renderAll() {
  renderStats();
  renderGoal();
  renderMilestones();
  renderTable();
  requestAnimationFrame(drawChart);
}

function bindEvents() {
  el("entryForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const date = el("dateInput").value;
    const weight = Number.parseFloat(el("weightInput").value);
    const note = el("noteInput").value;
    if (!date || !Number.isFinite(weight)) return;
    upsertEntry(date, weight, note);
    el("entryForm").reset();
    el("dateInput").value = new Date().toISOString().slice(0, 10);
  });

  el("goalInput").addEventListener("input", renderGoal);
  el("searchInput").addEventListener("input", renderTable);
  el("exportCsv").addEventListener("click", exportCsv);
  el("resetData").addEventListener("click", () => {
    if (!confirm("Restaurar los datos originales importados desde Excel?")) return;
    entries = cloneOriginalEntries();
    saveEntries();
    renderAll();
  });

  document.querySelector(".segmented").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-range]");
    if (!button) return;
    chartRange = button.dataset.range;
    document.querySelectorAll(".segmented button").forEach((item) => item.classList.toggle("active", item === button));
    drawChart();
  });

  el("recordsBody").addEventListener("click", (event) => {
    const editDate = event.target.dataset.edit;
    const deleteDate = event.target.dataset.delete;
    if (editDate) {
      const entry = entries.find((item) => item.date === editDate);
      if (!entry) return;
      el("dateInput").value = entry.date;
      el("weightInput").value = entry.weight;
      el("noteInput").value = entry.note;
      el("weightInput").focus();
    }
    if (deleteDate && confirm("Eliminar este registro?")) deleteEntry(deleteDate);
  });

  el("themeToggle").addEventListener("click", () => {
    const current = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(current);
    requestAnimationFrame(drawChart);
  });

  window.addEventListener("resize", drawChart);
}

function init() {
  setTheme(localStorage.getItem(themeKey) || "light");
  const stats = calculateStats();
  el("dateInput").value = new Date().toISOString().slice(0, 10);
  el("goalInput").value = localStorage.getItem(goalKey) || (stats ? Math.floor(stats.latest.weight - 1).toFixed(1) : "72.0");
  bindEvents();
  renderAll();
}

init();
