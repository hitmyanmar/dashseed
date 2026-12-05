// Loaded only in the packaged GitHub Pages preview.
document.addEventListener("submit", (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || form.method === "dialog") return;
  event.preventDefault();

  let notice = form.querySelector("[data-demo-notice]");
  if (!notice) {
    notice = document.createElement("p");
    notice.className = "alert alert-info mt-4 text-sm";
    notice.setAttribute("role", "status");
    notice.setAttribute("data-demo-notice", "");
    notice.tabIndex = -1;
    form.appendChild(notice);
  }
  notice.textContent = "Demo only. This form does not send or save data.";
  notice.focus();
});
