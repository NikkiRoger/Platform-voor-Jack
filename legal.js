/* Informative cookie/privacy notice. Dismissal is kept only in the current page view. */
(() => {
  "use strict";
  const notice = document.createElement("aside");
  notice.className = "cookie-info-banner";
  notice.setAttribute("role", "region");
  notice.setAttribute("aria-label", "Informatie over cookies en opslag");

  const copy = document.createElement("div");
  copy.className = "cookie-info-copy";
  const title = document.createElement("strong");
  title.textContent = "Cookie- en privacy-informatie";
  const text = document.createElement("p");
  text.textContent = "Dit platform gebruikt noodzakelijke sessieopslag voor aanmelden en werking. De huidige code gebruikt geen advertentie- of analysetrackers.";
  copy.append(title, text);

  const actions = document.createElement("div");
  actions.className = "cookie-info-actions";
  const more = document.createElement("a");
  more.href = "legal.html#cookies";
  more.textContent = "Meer info";
  const close = document.createElement("button");
  close.type = "button";
  close.textContent = "Begrepen";
  close.addEventListener("click", () => notice.remove());
  actions.append(more, close);
  notice.append(copy, actions);
  document.body.append(notice);
})();
