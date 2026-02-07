// let lastWidth = window.innerWidth;
// let reloaded = false;

// window.addEventListener("resize", () => {
//     const currentWidth = window.innerWidth;

//     if (!reloaded && currentWidth !== lastWidth) {
//         reloaded = true;
//         document.body.style.opacity = 0;
//         window.location.reload();
//     }
// });





jQuery(function ($) {
    // check if GSAP and ScrollTrigger are loaded
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);


    // --------------------------------------------------
    // Helper functions to get CSS custom properties
    // --------------------------------------------------
    const css = (el, prop, fallback = null) => {
        const val = getComputedStyle(el).getPropertyValue(prop);
        return val && val.trim() !== "" ? val.trim() : fallback;
    };

    const num = (el, prop, fallback = 0) => {
        const val = css(el, prop);
        return val !== null ? parseFloat(val) : fallback;
    };



    /* ----------------------------------
     * Init Animations
     * ---------------------------------- */
    const runAnimations = () => {
        scrollAnimation(css, num);
        entranceAnimation(css, num);
        splitText();
        scrollSplitTextAnimation(css, num);
        initCardTilt();
    };


    /* ----------------------------------
     * DOM & Layout Ready
     * ---------------------------------- */
    const init = () => {
        document.body.style.opacity = 1;
        runAnimations();
    };

    // Wait for full layout ready
    if (document.readyState === "complete") {
        init();
    } else {
        window.addEventListener("load", init);
    }
});




// ==================================================
// SCROLL ANIMATION
// ==================================================
const scrollAnimation = (css, num) => {

    gsap.utils.toArray(".scroll-effect").forEach((el) => {

        gsap.fromTo(
            el,
            {
                y: css(el, "--yStart", "0"),
                x: css(el, "--xStart", "0"),
                opacity: num(el, "--opacityStart", 1),
                scale: num(el, "--scaleStart", 1),
                rotate: num(el, "--rotateStart", 0)
            },
            {
                y: css(el, "--yEnd", "0"),
                x: css(el, "--xEnd", "0"),
                opacity: num(el, "--opacityEnd", 1),
                scale: num(el, "--scaleEnd", 1),
                rotate: num(el, "--rotateEnd", 0),
                scrollTrigger: {
                    trigger: el,
                    start: css(el, "--start", "top bottom"),
                    end: css(el, "--end", "bottom top"),
                    scrub: num(el, "--scrub", true),
                    toggleActions: "play none none reverse",
                }
            }
        );
    });

    gsap.utils.toArray(".card-scroll-animation").forEach((card, i) => {

        // create timeline for each card
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: card,
                start: `top ${css(card, "--animationStart", "bottom")}`,
                toggleActions: "play none none reverse",
            }
        });

        // animate opacity, position, and scale
        tl.fromTo(
            card,
            {
                opacity: 0,
                top: parseFloat(css(card, "--top", "60px")),
                scale: num(card, "--scaleStart", 1)
            },
            {
                opacity: 1,
                top: 0,
                scale: num(card, "--scaleEnd", 1),
                delay: i * 0.06
            }
        );
    });
}


// ==================================================
// ENTRANCE ANIMATION
// ==================================================
const entranceAnimation = (css, num) => {
    // get all elements to animate
    const elements = gsap.utils.toArray([
        ".fade-in",
        ".header-menu #menu-main-menu > li",
        ".zoom-animation"
    ]);

    // create timeline
    const tl = gsap.timeline();

    elements.forEach((el, i) => {
        // Fade / Move
        tl.fromTo(
            el,
            {
                top: css(el, "--from-top", "undefined"),
                left: css(el, "--from-left", "undefined"),
                opacity: num(el, "--from-opacity", 0)
            },
            {
                top: css(el, "--to-top", "undefined"),
                left: css(el, "--to-left", "undefined"),
                opacity: num(el, "--to-opacity", 1),
                ease: css(el, "--ease", "power2.out"),
                duration: num(el, "--duration", 0.6)
            },
            i === 0 ? 0 : "<0.2"
        );

        // Zoom animation
        if (el.classList.contains("zoom-animation")) {
            tl.fromTo(
                el,
                {
                    scale: num(el, "--from-scale", 0.5),
                    opacity: num(el, "--from-opacity", 0)
                },
                {
                    scale: num(el, "--to-scale", 1),
                    opacity: num(el, "--to-opacity", 1),
                    ease: css(el, "--ease", "power2.out"),
                    duration: num(el, "--duration", 0.6)
                },
                "<"
            );
        }
    });
}


// ==================================================
// SPLIT TEXT FUNCTION
// ==================================================
const splitText = () => {

    document.querySelectorAll(".split-text").forEach(wrap => {

        const textEl = wrap.querySelector("h2");
        if (!textEl) return;

        // If already split OR has span inside, don't split again
        if (
            textEl.classList.contains("is-split") ||
            textEl.querySelector("span")
        ) {
            textEl.classList.add("is-split");
            return;
        }

        textEl.classList.add("is-split");

        const text = textEl.textContent.trim();
        textEl.innerHTML = "";

        text.split("").forEach(char => {
            const span = document.createElement("span");
            span.className = "letter";
            span.innerHTML = char === " " ? "&nbsp;" : char;
            textEl.appendChild(span);
        });

    });
};


// ==================================================
// SPLIT TEXT SCROLL ANIMATION FUNCTION
// ==================================================
const scrollSplitTextAnimation = (css, num) => {

    document.querySelectorAll(".split-text").forEach(wrap => {

        // get text element
        const textEl = wrap.querySelector("h2");
        if (!textEl) return;

        let letters = [];
        const spans = textEl.querySelectorAll("span");

        spans.forEach(span => {
            span.classList.add("letter");
            letters.push(span);
        });

        gsap.from(letters, {
            opacity: 0,
            y: css(wrap, "--y", 40),
            duration: num(wrap, "--duration", 0.6),
            stagger: num(wrap, "--stagger", 0.05),
            ease: css(wrap, "--ease", "power2.out"),
            scrollTrigger: {
                trigger: textEl,
                start: `top ${css(wrap, "--animationStart", "bottom")}`,
                toggleActions: "play none none reverse",
            }
        });
    });
};



// ==================================================
// CARD TILT EFFECT FUNCTION
// ==================================================
const initCardTilt = () => {

    const cards = document.querySelectorAll(
        ".tilt-animation, .swiper-slide"
    );

    cards.forEach(card => {

        if (card.classList.contains("tilt-initialized")) return;
        card.classList.add("tilt-initialized");

        const styles = getComputedStyle(card);
        const maxTilt = parseFloat(styles.getPropertyValue('--max-tilt')) || 20;
        const scaleOnHover = parseFloat(styles.getPropertyValue('--scale')) || 1.05;

        let currentX = 0, currentY = 0;
        let targetX = 0, targetY = 0;
        let rafId = null;

        const animate = () => {
            currentX += (targetX - currentX) * 0.1;
            currentY += (targetY - currentY) * 0.1;

            card.style.transform = `
                perspective(800px)
                rotateX(${currentX}deg)
                rotateY(${currentY}deg)
                scale(${scaleOnHover})
            `;

            rafId = requestAnimationFrame(animate);
        };

        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - (rect.left + rect.width / 2);
            const y = e.clientY - (rect.top + rect.height / 2);

            targetX = (y / rect.height) * maxTilt * -2;
            targetY = (x / rect.width) * maxTilt * 2;

            if (!rafId) animate();
        });

        card.addEventListener("mouseleave", () => {
            cancelAnimationFrame(rafId);
            rafId = null;

            card.style.transition = "transform 0.5s ease";
            card.style.transform = `
                perspective(800px)
                rotateX(0deg)
                rotateY(0deg)
                scale(1)
            `;

            setTimeout(() => {
                card.style.transition = "";
            }, 500);
        });
    });
};