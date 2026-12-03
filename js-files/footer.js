// Adds the footer (back button + contact links) right after the <script> tag that loads this file.
// Works however the page references it ("/js-files/footer.js", "../js-files/footer.js", ...).
(function () {
    // Some pages include this script twice; only add one footer.
    if (window.footerAdded) {
        return;
    }
    window.footerAdded = true;

    const footerHTML =
        `<link rel="stylesheet" type="text/css" href="/spare-html/external-links.css">
<div class="footer-content">
    <div class="external-links">
        <a href="/" class="icon-container" aria-label="Back to portfolio"><i class="icon flipX fa-solid fa-arrow-right-from-bracket"></i></a>
        <a href="https://www.youtube.com/channel/UCG5HGbcNlJeL7xONOfNwiMA" target="_blank" rel="noopener" class="icon-container" aria-label="YouTube"><i class="icon fa-brands fa-square-youtube"></i></a>
        <a href="https://github.com/MiloKesteloot" target="_blank" rel="noopener" class="icon-container" aria-label="GitHub"><i class="icon fa-brands fa-square-github"></i></a>
        <a href="https://www.linkedin.com/in/milo-kesteloot-640a4b246/" target="_blank" rel="noopener" class="icon-container" aria-label="LinkedIn"><i class="icon fa-brands fa-linkedin"></i></a>
        <a href="mailto:milo@teamten.com" class="icon-container" aria-label="Email"><i class="icon fa-solid fa-square-envelope"></i></a>
    </div>
</div>`;

    // <a href="https://www.instagram.com/milo.jar/" target="_blank" class="icon-container"><i class="icon fa-brands fa-square-instagram"></i></a>

    const thisScript = document.currentScript || document.querySelector("script[src$='js-files/footer.js']");
    if (!thisScript) {
        return;
    }

    const fontAwesomeScript = document.createElement("script");
    fontAwesomeScript.src = "https://kit.fontawesome.com/829bd5b350.js";
    fontAwesomeScript.crossOrigin = "anonymous";
    document.head.appendChild(fontAwesomeScript);

    const footer = document.createElement("footer");
    footer.innerHTML = footerHTML;
    thisScript.after(footer);
})();
