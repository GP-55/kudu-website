// Real first weeks of plans in the app. People choose their own days.
const WEEKS = {
  strength: { name: "Push, Pull, Legs", weeks: 8, days: [["Mon", "Push Day", 45], ["Wed", "Pull Day", 45], ["Fri", "Legs Day", 45]] },
  hyrox: { name: "HYROX Race Prep", weeks: 8, days: [["Mon", "HYROX Brick", 45], ["Wed", "Strength, Full Body", 60], ["Fri", "5k Time Trial", 40], ["Sun", "Long Easy Run", 50]] },
  swim: { name: "Swim 1 km Non-Stop", weeks: 10, days: [["Tue", "Technique Day", 45], ["Thu", "Endurance Day", 40], ["Sat", "Intervals Day", 40]] },
  polo: { name: "Water Polo Pre-Season", weeks: 7, days: [["Mon", "Lower Power & Boost", 52], ["Tue", "Engine Day", 55], ["Thu", "Upper Push-Pull & Rotation", 52], ["Fri", "Counterattack Speed Day", 55], ["Sat", "Legs Day", 45]] },
  home: { name: "Home Dumbbell", weeks: 8, days: [["Mon", "Squat & Push Day", 38], ["Wed", "Hinge & Pull Day", 38], ["Fri", "Lunge & Press Day", 38]] },
};

const stage = document.querySelector(".kudu");
let kudu = null;

const list = document.querySelector(".week ol");
const span = (text) => Object.assign(document.createElement("span"), { textContent: text });
function show(goal) {
  const week = WEEKS[goal];
  document.querySelector(".week-name").textContent = `${week.name}, ${week.weeks} weeks`;
  list.replaceChildren(...week.days.map(([day, name, mins]) => {
    const row = document.createElement("li");
    row.append(span(day), span(name), span(`${mins} min`));
    return row;
  }));
}
document.querySelector(".goals").addEventListener("change", (event) => {
  show(event.target.value);
  kudu?.kuduReact("happy");
});
show(document.querySelector(".goals input:checked").value);

// The live character is 4 MB, so it loads after everything else, over a still
// of its own first frame. Without it the still simply stays.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!calm && !navigator.connection?.saveData) {
  addEventListener("load", () => {
    const frame = document.createElement("iframe");
    frame.src = "assets/kudu-live.html";
    frame.title = "Kudu, the app's coach";
    frame.tabIndex = -1;
    addEventListener("message", (event) => {
      if (event.source !== frame.contentWindow) return;
      let type;
      try { type = JSON.parse(event.data).type; } catch { return; }
      if (type === "ready") {
        setTimeout(() => {
          kudu = frame.contentWindow;
          stage.classList.add("live");
          kudu.kuduGo();
        }, 150);
      } else if (type === "error") frame.remove();
    });
    stage.append(frame);
    new IntersectionObserver(([entry]) => kudu?.kuduPause(!entry.isIntersecting)).observe(stage);
  });
}
