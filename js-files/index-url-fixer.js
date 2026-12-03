// On the live site, pages are served without ".html", so point the links straight
// at the clean URLs instead of making every click go through a redirect.
document.addEventListener('DOMContentLoaded', function() {
    const href = window.location.href;
    if (href.includes('milofanclub') || href.includes('github') || href.includes('milo.games')) {
        // Update each link in place. (Rewriting innerHTML would rebuild the cards
        // and throw away their hover listeners.)
        const links = document.querySelectorAll('#center-column a[href$=".html"]');
        for (const link of links) {
            const target = link.getAttribute('href');
            if (!/^https?:/.test(target)) {
                link.setAttribute('href', target.slice(0, -'.html'.length));
            }
        }

        if (href.includes('/index.html')) {
            window.location.href = href.replace('/index.html', '');
        }
    }
});
