const checklist = [...document.querySelectorAll(".checks input")];
const progress = document.querySelector("#progress");
const label = document.querySelector("#progress-label");
const homeProgress = document.querySelector("#home-progress");
const homeLabel = document.querySelector("#home-progress-label");

function showProgress() {
  const done = checklist.filter(box => box.checked).length;
  progress.value = done;
  homeProgress.value = done;
  homeLabel.textContent = done === checklist.length
    ? "All " + checklist.length + " topics reviewed"
    : done + " of " + checklist.length + " topics reviewed";
  label.textContent = `${done} of ${checklist.length} complete`;
}

for (const box of checklist) {
  const key = `uchut346-v1:${box.id}`;
  try {
    box.checked = localStorage.getItem(key) === "true";
  } catch {
    // The checklist still works for the open page if storage is unavailable.
  }
  box.addEventListener("change", () => {
    try {
      localStorage.setItem(key, String(box.checked));
    } catch {
      // Keep the current checkbox state for this visit.
    }
    showProgress();
  });
}
showProgress();
