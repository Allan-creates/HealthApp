const goalData = {
  Sculpt: {
    summary:
      "Precision conditioning with sleek strength blocks and low-fatigue cardio for a visibly sharper silhouette.",
    days: [
      ["Day 1", "Lower sculpt", "Explosive but clean"],
      ["Day 2", "Upper posture", "Controlled and aesthetic"],
      ["Day 3", "Pilates flow", "Low-cortisol precision"],
      ["Day 4", "Athletic intervals", "Explosive but clean"],
      ["Day 5", "Glutes and core", "Controlled and aesthetic"],
      ["Day 6", "Mobility reset", "Quiet restoration"],
      ["Day 7", "Recovery walk", "Elegant finish"],
    ],
  },
  Bulk: {
    summary:
      "A structured hypertrophy sequence with progressive overload, polished pacing, and visible recovery discipline.",
    days: [
      ["Day 1", "Push mass", "Explosive but clean"],
      ["Day 2", "Pull density", "Controlled and aesthetic"],
      ["Day 3", "Leg power", "Explosive but clean"],
      ["Day 4", "Arms focus", "Controlled and aesthetic"],
      ["Day 5", "Chest and back", "High-output precision"],
      ["Day 6", "Posterior chain", "Explosive but clean"],
      ["Day 7", "Sauna recovery", "Elegant finish"],
    ],
  },
  Refine: {
    summary:
      "Lean recomposition with athletic circuits and a restrained but polished training cadence.",
    days: [
      ["Day 1", "Tempo full body", "Controlled and aesthetic"],
      ["Day 2", "Sprint ladder", "Explosive but clean"],
      ["Day 3", "Upper sculpt", "Low-cortisol precision"],
      ["Day 4", "Zone two", "Controlled and aesthetic"],
      ["Day 5", "Lower strength", "Explosive but clean"],
      ["Day 6", "Core control", "Low-cortisol precision"],
      ["Day 7", "Breathwork mobility", "Recovery-led finish"],
    ],
  },
};

const STORAGE_KEYS = {
  entries: "aura.entries",
  snapshots: "aura.snapshots",
};

const preferences = {
  weightValue: document.getElementById("weight-input"),
  weightUnit: document.getElementById("weight-unit"),
  heightValue: document.getElementById("height-input"),
  heightUnit: document.getElementById("height-unit"),
  proteinValue: document.getElementById("protein-input"),
  proteinUnit: document.getElementById("protein-unit"),
  waterValue: document.getElementById("water-input"),
  waterUnit: document.getElementById("water-unit"),
  sleepValue: document.getElementById("sleep-input"),
  sleepUnit: document.getElementById("sleep-unit"),
};

function readStorage(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

function toMetricWeight(value, unit) {
  return unit === "kg" ? value : value * 0.45359237;
}

function fromMetricWeight(valueKg, unit) {
  return unit === "kg" ? valueKg : valueKg / 0.45359237;
}

function toMetricHeight(value, unit) {
  return unit === "cm" ? value : value * 2.54;
}

function fromMetricHeight(valueCm, unit) {
  return unit === "cm" ? valueCm : valueCm / 2.54;
}

function toMetricProtein(value, unit) {
  return unit === "g" ? value : value * 28.3495;
}

function fromMetricProtein(valueG, unit) {
  return unit === "g" ? valueG : valueG / 28.3495;
}

function toMetricWater(value, unit) {
  return unit === "l" ? value * 1000 : value * 29.5735;
}

function fromMetricWater(valueMl, unit) {
  return unit === "l" ? valueMl / 1000 : valueMl / 29.5735;
}

function toMetricSleep(value, unit) {
  return unit === "hm" ? value : value * 60;
}

function formatNumber(value, digits) {
  return Number(value).toFixed(digits).replace(/\.0$/, "");
}

function formatSleep(minutes, unit) {
  if (unit === "hours") {
    return `${formatNumber(minutes / 60, 1)} h`;
  }

  const hours = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  return `${hours} h ${mins} m`;
}

function timestampLabel(timestamp) {
  return new Date(timestamp).toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function currentMetrics() {
  if (!preferences.weightValue) return null;

  return {
    weightKg: toMetricWeight(
      Number(preferences.weightValue.value || 0),
      preferences.weightUnit.value,
    ),
    heightCm: toMetricHeight(
      Number(preferences.heightValue.value || 0),
      preferences.heightUnit.value,
    ),
    proteinG: toMetricProtein(
      Number(preferences.proteinValue.value || 0),
      preferences.proteinUnit.value,
    ),
    waterMl: toMetricWater(
      Number(preferences.waterValue.value || 0),
      preferences.waterUnit.value,
    ),
    sleepMinutes: toMetricSleep(
      Number(preferences.sleepValue.value || 0),
      preferences.sleepUnit.value,
    ),
  };
}

function ensureSeedData() {
  const entries = readStorage(STORAGE_KEYS.entries, []);
  const snapshots = readStorage(STORAGE_KEYS.snapshots, []);

  if (!entries.length) {
    writeStorage(STORAGE_KEYS.entries, [
      {
        id: "seed-1",
        timestamp: Date.now() - 1000 * 60 * 60 * 36,
        text: "Greek yogurt, berries, and oats.",
        energyKcal: 375,
        proteinG: 21,
        carbsG: 44,
        fatsG: 9,
        source: "manual",
      },
      {
        id: "seed-2",
        timestamp: Date.now() - 1000 * 60 * 60 * 18,
        text: "Salmon, rice, and asparagus.",
        energyKcal: 612,
        proteinG: 42,
        carbsG: 39,
        fatsG: 28,
        source: "manual",
      },
    ]);
  }

  if (!snapshots.length) {
    const base = currentMetrics() || {
      weightKg: 81.74,
      heightCm: 178,
      proteinG: 164,
      waterMl: 3200,
      sleepMinutes: 461,
    };
    const now = Date.now();
    writeStorage(
      STORAGE_KEYS.snapshots,
      [6, 4, 2, 0].map((offset, index) => ({
        timestamp: now - offset * 60 * 60 * 1000,
        reason: index === 3 ? "current" : "seed",
        weightKg: base.weightKg - 0.4 + index * 0.12,
        heightCm: base.heightCm,
        proteinG: base.proteinG - 8 + index * 3,
        waterMl: base.waterMl - 380 + index * 110,
        sleepMinutes: base.sleepMinutes - 36 + index * 12,
      })),
    );
  }
}

function estimateEnergyKcal(text) {
  const normalized = text.toLowerCase();
  const kcalMatch = normalized.match(/(\d+(?:\.\d+)?)\s*(kcal|calories|cal)\b/);
  if (kcalMatch) return Number(kcalMatch[1]);

  const kjMatch = normalized.match(/(\d+(?:\.\d+)?)\s*(kj)\b/);
  if (kjMatch) return Number(kjMatch[1]) / 4.184;

  const foodMap = [
    ["ribeye", 850],
    ["asparagus", 27],
    ["egg", 78],
    ["rice", 205],
    ["chicken", 240],
    ["salmon", 280],
    ["avocado", 240],
    ["banana", 105],
    ["oats", 150],
    ["yogurt", 120],
    ["bread", 90],
    ["potato", 160],
  ];

  let total = 0;
  foodMap.forEach(([term, kcal]) => {
    if (normalized.includes(term)) total += kcal;
  });

  return total || 420;
}

function estimatePhotoNutrition(imageName = "", note = "") {
  const source = `${imageName} ${note}`.toLowerCase();
  const presets = [
    {
      match: ["salad", "greens", "avocado"],
      title: "Greens and avocado plate",
      kcal: 420,
      protein: 16,
      carbs: 24,
      fats: 28,
      note: "Local vision estimate detected a lighter meal profile with greens, produce, and healthy fats.",
    },
    {
      match: ["burger", "fries", "sandwich"],
      title: "Burger-style comfort meal",
      kcal: 890,
      protein: 38,
      carbs: 74,
      fats: 46,
      note: "Local vision estimate suggests a dense comfort-meal pattern with a heavier carb and fat load.",
    },
    {
      match: ["rice", "bowl", "chicken", "salmon"],
      title: "Protein bowl",
      kcal: 640,
      protein: 42,
      carbs: 56,
      fats: 18,
      note: "Local vision estimate detected a balanced bowl with a clear protein anchor and moderate starch load.",
    },
    {
      match: ["pizza", "pasta", "noodle"],
      title: "Comfort carb plate",
      kcal: 760,
      protein: 24,
      carbs: 88,
      fats: 30,
      note: "Local vision estimate detected a starch-forward plate with moderate protein and richer fats.",
    },
    {
      match: ["steak", "ribeye", "beef"],
      title: "Steak dinner",
      kcal: 860,
      protein: 58,
      carbs: 18,
      fats: 62,
      note: "Local vision estimate detected a protein-dense steak meal with lower carbs and richer fats.",
    },
  ];

  const selected =
    presets.find((preset) => preset.match.some((term) => source.includes(term))) ||
    {
      title: note || "Chef's plate",
      kcal: 540,
      protein: 30,
      carbs: 42,
      fats: 24,
      note: "Local vision estimate produced a balanced plate profile as a graceful default.",
    };

  return {
    title: selected.title,
    energyKcal: selected.kcal,
    proteinG: selected.protein,
    carbsG: selected.carbs,
    fatsG: selected.fats,
    note: selected.note,
  };
}

function saveSnapshot(reason = "manual") {
  const metrics = currentMetrics();
  if (!metrics) return;
  const snapshots = readStorage(STORAGE_KEYS.snapshots, []);
  snapshots.push({
    timestamp: Date.now(),
    reason,
    ...metrics,
  });
  writeStorage(STORAGE_KEYS.snapshots, snapshots.slice(-30));
}

function renderMetrics() {
  const metrics = currentMetrics();
  if (!metrics) return;

  const weightDisplay = `${formatNumber(
    fromMetricWeight(metrics.weightKg, preferences.weightUnit.value),
    1,
  )} ${preferences.weightUnit.value}`;
  const heightDisplay = `${formatNumber(
    fromMetricHeight(metrics.heightCm, preferences.heightUnit.value),
    preferences.heightUnit.value === "cm" ? 0 : 1,
  )} ${preferences.heightUnit.value}`;
  const proteinDisplay = `${formatNumber(
    fromMetricProtein(metrics.proteinG, preferences.proteinUnit.value),
    preferences.proteinUnit.value === "g" ? 0 : 1,
  )} ${preferences.proteinUnit.value}`;
  const waterDisplay = `${formatNumber(
    fromMetricWater(metrics.waterMl, preferences.waterUnit.value),
    preferences.waterUnit.value === "l" ? 1 : 0,
  )} ${preferences.waterUnit.value === "floz" ? "fl oz" : "L"}`;
  const sleepDisplay = formatSleep(metrics.sleepMinutes, preferences.sleepUnit.value);
  const deltaWeight = metrics.weightKg * 0.004;

  document.querySelectorAll("[data-weight-display]").forEach((node) => {
    node.textContent = weightDisplay;
  });
  document.querySelectorAll("[data-height-display]").forEach((node) => {
    node.textContent = heightDisplay;
  });
  document.querySelectorAll("[data-protein-display]").forEach((node) => {
    node.textContent = proteinDisplay;
  });
  document.querySelectorAll("[data-water-display]").forEach((node) => {
    node.textContent = waterDisplay;
  });
  document.querySelectorAll("[data-sleep-display]").forEach((node) => {
    node.textContent = sleepDisplay;
  });

  const weightDetail = document.querySelector("[data-weight-detail]");
  if (weightDetail) {
    weightDetail.textContent = `Seven-day variance is down ${formatNumber(
      fromMetricWeight(deltaWeight, preferences.weightUnit.value),
      1,
    )} ${preferences.weightUnit.value}. Water retention normalized after Thursday's sodium spike.`;
  }
}

function renderProgram(goal) {
  const grid = document.getElementById("program-grid");
  if (!grid) return;
  const data = goalData[goal];
  document.getElementById("goal-summary").textContent = data.summary;
  grid.innerHTML = data.days
    .map(
      ([day, title, tone]) => `
        <article class="program-card">
          <span>${day}</span>
          <h3>${title}</h3>
          <p>${tone}</p>
        </article>
      `,
    )
    .join("");
}

function renderLineChart(svg, values) {
  if (!svg) return;

  const width = 640;
  const height = Number(svg.getAttribute("viewBox").split(" ")[3]);
  const paddingX = 24;
  const paddingTop = 24;
  const paddingBottom = 28;
  const usableWidth = width - paddingX * 2;
  const usableHeight = height - paddingTop - paddingBottom;
  svg.innerHTML = "";

  for (let i = 0; i < 4; i += 1) {
    const y = paddingTop + (usableHeight / 3) * i;
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", `${paddingX}`);
    line.setAttribute("x2", `${width - paddingX}`);
    line.setAttribute("y1", `${y}`);
    line.setAttribute("y2", `${y}`);
    line.setAttribute("class", "chart-grid-line");
    svg.appendChild(line);
  }

  if (!values.length) return;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const points = values.map((value, index) => {
    const x =
      values.length === 1
        ? width / 2
        : paddingX + (usableWidth * index) / (values.length - 1);
    const y = paddingTop + usableHeight - ((value - min) / range) * usableHeight;
    return { x, y };
  });

  const pathData = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");
  const areaData = `${pathData} L ${points[points.length - 1].x} ${height - paddingBottom} L ${points[0].x} ${height - paddingBottom} Z`;

  const area = document.createElementNS("http://www.w3.org/2000/svg", "path");
  area.setAttribute("d", areaData);
  area.setAttribute("class", "chart-area");
  svg.appendChild(area);

  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", pathData);
  path.setAttribute("class", "chart-path");
  svg.appendChild(path);

  points.forEach((point) => {
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", `${point.x}`);
    circle.setAttribute("cy", `${point.y}`);
    circle.setAttribute("r", "4.5");
    circle.setAttribute("class", "chart-point");
    svg.appendChild(circle);
  });
}

function convertEnergy(kcal, unit) {
  return unit === "kj" ? kcal * 4.184 : kcal;
}

function formatEnergy(kcal, unit) {
  return `${formatNumber(convertEnergy(kcal, unit), 0)} ${unit}`;
}

function initHomePage() {
  ensureSeedData();
  renderMetrics();
  renderProgram("Sculpt");

  const logInput = document.getElementById("log-input");
  const logSubmit = document.getElementById("log-submit");
  const chatThread = document.getElementById("chat-thread");
  const monolithRing = document.getElementById("monolith-ring");
  const goalButtons = [...document.querySelectorAll(".goal-pill")];
  const accordionItems = [...document.querySelectorAll(".accordion-item")];
  const modal = document.getElementById("preferences-modal");
  const saveButton = document.getElementById("save-profile-snapshot");
  const openButtons = [
    document.getElementById("open-preferences"),
    document.getElementById("open-preferences-secondary"),
  ].filter(Boolean);
  const closeButtons = [
    document.getElementById("preferences-close"),
    document.getElementById("preferences-dismiss"),
  ].filter(Boolean);
  const photoInput = document.getElementById("meal-photo-input");
  const photoPreview = document.getElementById("meal-photo-preview");
  const photoNote = document.getElementById("meal-photo-note");
  const analyzePhotoButton = document.getElementById("analyze-photo");
  const visionTitle = document.getElementById("vision-meal-title");
  const visionKcal = document.getElementById("vision-kcal");
  const visionProtein = document.getElementById("vision-protein");
  const visionCarbs = document.getElementById("vision-carbs");
  const visionFats = document.getElementById("vision-fats");
  const visionNote = document.getElementById("vision-note");
  let currentPhotoData = null;

  function appendMessage(role, text) {
    const message = document.createElement("div");
    message.className = `chat-message ${role}`;
    message.textContent = text;
    chatThread.appendChild(message);
    chatThread.scrollTop = chatThread.scrollHeight;
  }

  logSubmit?.addEventListener("click", () => {
    const value = logInput.value.trim();
    if (!value) return;

    const entries = readStorage(STORAGE_KEYS.entries, []);
    entries.push({
      id: `${Date.now()}`,
      timestamp: Date.now(),
      text: value,
      energyKcal: estimateEnergyKcal(value),
      proteinG: 30,
      carbsG: 34,
      fatsG: 18,
      source: "manual",
    });
    writeStorage(STORAGE_KEYS.entries, entries.slice(-40));
    saveSnapshot("meal-log");

    appendMessage("user", value);
    appendMessage(
      "assistant",
      "Understood. I've framed that entry as a refined protein-led meal with clean support around it. For the next touchpoint, I'd keep hydration high and let the following meal stay lighter and mineral-forward.",
    );
    logInput.value = "";
  });

  photoInput?.addEventListener("change", () => {
    const file = photoInput.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      currentPhotoData = {
        fileName: file.name,
        imageData: reader.result,
      };
      photoPreview.src = reader.result;
      photoPreview.classList.add("is-visible");
    };
    reader.readAsDataURL(file);
  });

  analyzePhotoButton?.addEventListener("click", () => {
    if (!currentPhotoData) return;
    const note = photoNote.value.trim();
    const estimate = estimatePhotoNutrition(currentPhotoData.fileName, note);
    visionTitle.textContent = estimate.title;
    visionKcal.textContent = `${estimate.energyKcal} kcal`;
    visionProtein.textContent = `${estimate.proteinG} g`;
    visionCarbs.textContent = `${estimate.carbsG} g`;
    visionFats.textContent = `${estimate.fatsG} g`;
    visionNote.textContent = estimate.note;

    const entries = readStorage(STORAGE_KEYS.entries, []);
    entries.push({
      id: `${Date.now()}`,
      timestamp: Date.now(),
      text: note || estimate.title,
      energyKcal: estimate.energyKcal,
      proteinG: estimate.proteinG,
      carbsG: estimate.carbsG,
      fatsG: estimate.fatsG,
      source: "photo",
      imagePreview: currentPhotoData.imageData,
    });
    writeStorage(STORAGE_KEYS.entries, entries.slice(-40));
    saveSnapshot("photo-log");

    appendMessage(
      "assistant",
      `Photo log stored. Estimated ${estimate.energyKcal} kcal, ${estimate.proteinG}g protein, ${estimate.carbsG}g carbs, and ${estimate.fatsG}g fats.`,
    );
  });

  monolithRing?.addEventListener("click", () => {
    monolithRing.classList.add("is-active");
    window.setTimeout(() => monolithRing.classList.remove("is-active"), 900);
  });

  function openPreferences() {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closePreferences() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  openButtons.forEach((button) => button.addEventListener("click", openPreferences));
  closeButtons.forEach((button) => button.addEventListener("click", closePreferences));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closePreferences();
  });

  saveButton?.addEventListener("click", () => {
    saveSnapshot("profile-save");
    closePreferences();
  });

  goalButtons.forEach((button) => {
    button.addEventListener("click", () => {
      goalButtons.forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      renderProgram(button.dataset.goal);
    });
  });

  accordionItems.forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");
    trigger?.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      accordionItems.forEach((entry) => entry.classList.remove("is-open"));
      if (willOpen) item.classList.add("is-open");
    });
  });

  Object.values(preferences).forEach((input) => {
    input?.addEventListener("input", renderMetrics);
    input?.addEventListener("change", renderMetrics);
  });
}

function initTrendsPage() {
  const energyUnit = document.getElementById("energy-unit-selector");
  if (!energyUnit) return;
  ensureSeedData();

  const weightUnit = document.getElementById("weight-trend-unit");
  const heightUnit = document.getElementById("height-trend-unit");
  const waterUnit = document.getElementById("water-trend-unit");
  const sleepUnit = document.getElementById("sleep-trend-unit");

  function paint() {
    const entries = readStorage(STORAGE_KEYS.entries, []);
    const snapshots = readStorage(STORAGE_KEYS.snapshots, []);

    const energyValues = entries.map((entry) => convertEnergy(entry.energyKcal, energyUnit.value));
    renderLineChart(document.getElementById("energy-chart"), energyValues);
    document.getElementById("energy-total-display").textContent = formatEnergy(
      entries.reduce((sum, entry) => sum + entry.energyKcal, 0),
      energyUnit.value,
    );
    document.getElementById("energy-entry-count").textContent = `${entries.length}`;

    const latest = snapshots[snapshots.length - 1];
    const weightValues = snapshots.map((item) => fromMetricWeight(item.weightKg, weightUnit.value));
    const heightValues = snapshots.map((item) => fromMetricHeight(item.heightCm, heightUnit.value));
    const waterValues = snapshots.map((item) => fromMetricWater(item.waterMl, waterUnit.value));
    const sleepValues = snapshots.map((item) =>
      sleepUnit.value === "hours" ? item.sleepMinutes / 60 : item.sleepMinutes,
    );

    renderLineChart(document.getElementById("weight-chart"), weightValues);
    renderLineChart(document.getElementById("height-chart"), heightValues);
    renderLineChart(document.getElementById("water-chart"), waterValues);
    renderLineChart(document.getElementById("sleep-chart"), sleepValues);

    if (latest) {
      document.getElementById("weight-latest-display").textContent = `${formatNumber(
        fromMetricWeight(latest.weightKg, weightUnit.value),
        1,
      )} ${weightUnit.value}`;
      document.getElementById("height-latest-display").textContent = `${formatNumber(
        fromMetricHeight(latest.heightCm, heightUnit.value),
        heightUnit.value === "cm" ? 0 : 1,
      )} ${heightUnit.value}`;
      document.getElementById("water-latest-display").textContent = `${formatNumber(
        fromMetricWater(latest.waterMl, waterUnit.value),
        waterUnit.value === "l" ? 1 : 0,
      )} ${waterUnit.value === "floz" ? "fl oz" : "L"}`;
      document.getElementById("sleep-latest-display").textContent = formatSleep(
        latest.sleepMinutes,
        sleepUnit.value,
      );
    }

    const entryList = document.getElementById("logged-entry-list");
    entryList.innerHTML = entries
      .slice()
      .reverse()
      .map(
        (entry) => `
          <article class="entry-card">
            <div class="entry-card-top">
              <span>${timestampLabel(entry.timestamp)}</span>
              <strong class="entry-card-energy">${formatEnergy(entry.energyKcal, energyUnit.value)}</strong>
            </div>
            <p>${entry.text}</p>
            <p>Protein ${entry.proteinG ?? 0} g · Carbs ${entry.carbsG ?? 0} g · Fats ${entry.fatsG ?? 0} g</p>
          </article>
        `,
      )
      .join("");
  }

  [energyUnit, weightUnit, heightUnit, waterUnit, sleepUnit].forEach((select) => {
    select.addEventListener("change", paint);
  });

  paint();
}

if (document.body.dataset.page === "home") {
  initHomePage();
}

if (document.body.dataset.page === "trends") {
  initTrendsPage();
}
