(() => {
const footer = document.getElementById("footer");
const isNestedPage = window.location.pathname.includes("/src/pages/");
const homeHref = isNestedPage
    ? "../../../index.html"
    : "index.html";
const menuHref = isNestedPage
    ? "../menu/menu.html"
    : "src/pages/menu/menu.html";
const contactHref = isNestedPage
    ? "../contact/contact.html"
    : "src/pages/contact/contact.html";

footer.innerHTML = `
    <div class="footer-main">
        <section class="footer-brand" aria-label="Restaurant information">
            <a class="footer-logo" href="${homeHref}">Restaurant</a>
            <p>Good food, warm moments, and flavors worth coming back for.</p>
        </section>

        <section class="footer-column" aria-labelledby="footer-location-title">
            <h2 id="footer-location-title">Visit us</h2>
            <address>
                123 Flavor Street<br />
                Your City, Your Country
            </address>
            <a class="footer-text-link" href="https://maps.google.com/?q=123+Flavor+Street+Your+City" target="_blank" rel="noopener noreferrer">
                Get directions <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
            </a>
        </section>

        <section class="footer-column" aria-labelledby="footer-hours-title">
            <h2 id="footer-hours-title">Opening hours</h2>
            <ul class="footer-hours">
                <li><span>Monday – Friday</span><span>11:00 AM – 10:00 PM</span></li>
                <li><span>Saturday – Sunday</span><span>12:00 PM – 11:00 PM</span></li>
            </ul>
        </section>

        <nav class="footer-column" aria-label="Footer navigation">
            <h2>Explore</h2>
            <ul class="footer-links">
                <li><a href="${homeHref}">Home</a></li>
                <li><a href="${menuHref}">Menu</a></li>
                <li><a href="${contactHref}">Contact</a></li>
            </ul>
        </nav>

        <section class="footer-column" id="footer-contact" aria-labelledby="footer-contact-title">
            <h2 id="footer-contact-title">Get in touch</h2>
            <a class="footer-text-link" href="tel:+15551234567">
                <i class="fa-solid fa-phone" aria-hidden="true"></i> +1 (555) 123-4567
            </a>
            <a class="footer-text-link" href="mailto:hello@yourrestaurant.com">
                <i class="fa-solid fa-envelope" aria-hidden="true"></i> hello@yourrestaurant.com
            </a>
            <div class="footer-socials" aria-label="Social media">
                <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <i class="fa-brands fa-instagram" aria-hidden="true"></i>
                </a>
                <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    <i class="fa-brands fa-facebook-f" aria-hidden="true"></i>
                </a>
                <a href="https://www.tiktok.com/" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                    <i class="fa-brands fa-tiktok" aria-hidden="true"></i>
                </a>
            </div>
        </section>
    </div>

    <div class="footer-bottom">
        <p>&copy; ${new Date().getFullYear()} Restaurant. All rights reserved.</p>
        <a href="${homeHref}">Back to home <i class="fa-solid fa-arrow-up" aria-hidden="true"></i></a>
    </div>
`;
})();