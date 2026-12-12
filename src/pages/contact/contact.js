const contact = document.getElementById("contact");

contact.innerHTML = `
    <section class="contact-hero" aria-labelledby="contact-title">
        <div class="contact-heading">
            <p class="contact-eyebrow">We would love to hear from you</p>
            <h1 id="contact-title">Let's make your next visit <span>special.</span></h1>
            <p class="contact-intro">
                Have a question, planning a get-together, or just want to say hello?
                Send us a note and our team will be happy to help.
            </p>
        </div>
    </section>

    <section class="contact-content" aria-label="Contact details and message form">
        <div class="contact-details">
            <div class="contact-details-heading">
                <p class="contact-eyebrow">Get in touch</p>
                <h2>We're here for you.</h2>
            </div>

            <a class="contact-detail" href="tel:+15551234567">
                <span class="contact-detail-icon" aria-hidden="true">
                    <i class="fa-solid fa-phone"></i>
                </span>
                <span>
                    <span class="contact-detail-label">Call us</span>
                    <span class="contact-detail-value">+1 (555) 123-4567</span>
                </span>
                <i class="fa-solid fa-arrow-up-right-from-square contact-detail-arrow" aria-hidden="true"></i>
            </a>

            <a class="contact-detail" href="mailto:hello@yourrestaurant.com">
                <span class="contact-detail-icon" aria-hidden="true">
                    <i class="fa-solid fa-envelope"></i>
                </span>
                <span>
                    <span class="contact-detail-label">Email us</span>
                    <span class="contact-detail-value">hello@yourrestaurant.com</span>
                </span>
                <i class="fa-solid fa-arrow-up-right-from-square contact-detail-arrow" aria-hidden="true"></i>
            </a>

            <a class="contact-detail" href="https://maps.google.com/?q=123+Flavor+Street+Your+City" target="_blank" rel="noopener noreferrer">
                <span class="contact-detail-icon" aria-hidden="true">
                    <i class="fa-solid fa-location-dot"></i>
                </span>
                <span>
                    <span class="contact-detail-label">Find us</span>
                    <span class="contact-detail-value">123 Flavor Street<br />Your City, Your Country</span>
                </span>
                <i class="fa-solid fa-arrow-up-right-from-square contact-detail-arrow" aria-hidden="true"></i>
            </a>

            <div class="contact-hours">
                <span class="contact-detail-icon" aria-hidden="true">
                    <i class="fa-regular fa-clock"></i>
                </span>
                <div>
                    <p class="contact-detail-label">Opening hours</p>
                    <p class="contact-hours-row"><span>Monday – Friday</span><span>11 AM – 10 PM</span></p>
                    <p class="contact-hours-row"><span>Saturday – Sunday</span><span>12 PM – 11 PM</span></p>
                </div>
            </div>
        </div>

        <div class="contact-form-panel">
            <p class="contact-eyebrow">Drop us a line</p>
            <h2>Send a message</h2>
            <p class="contact-form-intro">Fill in the details below and your email app will open with your message ready to send.</p>

            <form class="contact-form" action="mailto:hello@yourrestaurant.com" method="post" enctype="text/plain">
                <div class="contact-form-row">
                    <label>
                        Your name
                        <input type="text" name="Name" autocomplete="name" placeholder="e.g. Alex Morgan" required />
                    </label>
                    <label>
                        Email address
                        <input type="email" name="Email" autocomplete="email" placeholder="you@example.com" required />
                    </label>
                </div>
                <label>
                    Subject
                    <input type="text" name="Subject" placeholder="How can we help?" required />
                </label>
                <label>
                    Your message
                    <textarea name="Message" rows="5" placeholder="Tell us a little more..." required></textarea>
                </label>
                <button class="contact-submit" type="submit">
                    Prepare your message
                    <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </button>
            </form>
        </div>
    </section>
`;