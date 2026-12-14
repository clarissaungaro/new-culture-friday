
document.addEventListener("DOMContentLoaded", function () {

  const banner = document.createElement("div");
  banner.id = "cookie-banner";
  banner.setAttribute("role", "region");
  banner.setAttribute("aria-label", "Privacy notice");

  banner.innerHTML = `
    <div class="cookie-text">
      <h3 id="cookie-title"></h3>
      <p id="cookie-description"></p>
    </div>

    <button id="cookie-close" type="button"></button>
  `;

  document.body.appendChild(banner);

  function updateCookieLanguage() {

    const italian = document.documentElement.lang === "it";

    document.getElementById("cookie-title").textContent =
      italian ? "Cookie e privacy" : "Cookies & Privacy";

    document.getElementById("cookie-description").textContent =
      italian
      ? "Questo prototipo utilizza la memoria locale del browser per ricordare le tue preferenze. Non utilizza cookie pubblicitari propri."
      : "This prototype uses local browser storage to remember your preferences. It does not use its own advertising cookies.";

    document.getElementById("cookie-close").textContent =
      italian ? "Ho capito" : "Got it";

    banner.setAttribute(
      "aria-label",
      italian ? "Informativa privacy" : "Privacy notice"
    );
  }

  updateCookieLanguage();

  const observer = new MutationObserver(updateCookieLanguage);

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
  });

  try {
    if (localStorage.getItem("ncf-cookie-notice") === "closed") {
      banner.hidden = true;
    }
  } catch (error) {
    // Local storage unavailable
  }

  document.getElementById("cookie-close")
    .addEventListener("click", function () {

      banner.hidden = true;

      try {
        localStorage.setItem("ncf-cookie-notice", "closed");
      } catch (error) {
        // Local storage unavailable
      }
    });
});
