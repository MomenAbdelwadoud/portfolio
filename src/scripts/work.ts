/** Opens the Resume popup from any [data-open-work] button. The engine ignores input inside dialogs. */
export function setupWork() {
  const dialog = document.getElementById("work") as HTMLDialogElement | null;
  if (!dialog) return;

  document
    .querySelectorAll("[data-open-work]")
    .forEach((b) => b.addEventListener("click", () => dialog.showModal()));
  dialog
    .querySelector("[data-close-work]")
    ?.addEventListener("click", () => dialog.close());
  // A click on the backdrop lands on the dialog element itself.
  dialog.addEventListener(
    "click",
    (e) => e.target === dialog && dialog.close(),
  );
}
