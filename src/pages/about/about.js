const about = document.getElementById("about");

about.innerHTML = `
    <section class="about-hero" aria-labelledby="about-title">
        <div class="about-hero-copy">
            <p class="about-eyebrow">A little about us</p>
            <h1 id="about-title">Good food brings us <span>together.</span></h1>
            <p class="about-intro">
                We believe the best moments happen around the table. That is why
                we make honest, comforting food with fresh ingredients and plenty
                of care.
            </p>
            <a class="about-button" href="../../../index.html#categories">
                Explore our menu
                <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </a>
        </div>
        <figure class="about-hero-image">
            <img src="../../assets/burger.jpg" alt="A freshly prepared restaurant burger" />
            <figcaption>Made fresh. Served with care.</figcaption>
        </figure>
    </section>

    <section class="about-story" aria-labelledby="about-story-title">
        <div class="about-story-heading">
            <p class="about-eyebrow">Our story</p>
            <h2 id="about-story-title">A neighborhood table, with a place for everyone.</h2>
        </div>
        <div class="about-story-copy">
            <p>
                What started with a love of good cooking grew into a place where
                friends meet, families linger, and a simple meal can become a
                favorite memory.
            </p>
            <p>
                We keep things thoughtful and welcoming: quality ingredients,
                familiar flavors, and warm service from the first hello to the
                last bite. Come as you are; we will save you a seat.
            </p>
        </div>
    </section>

    <section class="about-values" aria-labelledby="about-values-title">
        <div class="about-values-heading">
            <p class="about-eyebrow">What matters to us</p>
            <h2 id="about-values-title">The good stuff, every day.</h2>
        </div>
        <div class="about-values-grid">
            <article class="about-value">
                <span class="about-value-number">01</span>
                <h3>Fresh by nature</h3>
                <p>We choose quality ingredients and prepare every dish with care.</p>
            </article>
            <article class="about-value">
                <span class="about-value-number">02</span>
                <h3>Made to share</h3>
                <p>Our table is a place for good food, easy conversation, and everyone.</p>
            </article>
            <article class="about-value">
                <span class="about-value-number">03</span>
                <h3>Always welcoming</h3>
                <p>Whether it is your first visit or your favorite routine, you belong here.</p>
            </article>
        </div>
    </section>
`;