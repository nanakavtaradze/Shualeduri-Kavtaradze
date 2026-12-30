gsap.registerPlugin(ScrollTrigger);

// 1. Hero Animation
gsap.to(".hero h1", { opacity: 1, y: 0, duration: 1, ease: "power3.out" });
gsap.to(".hero p", { opacity: 1, y: 0, duration: 1, delay: 0.3, ease: "power3.out" });

// 2. Horizontal Slideshow (Pinned)
const slidesContainer = document.querySelector(".slides-container");
gsap.to(slidesContainer, {
    xPercent: -66.666, // 3 სლაიდისთვის (2-ჯერ გადაწევა)
    ease: "none",
    scrollTrigger: {
        trigger: ".slideshow-wrapper",
        pin: true,
        scrub: 1,
        end: () => "+=" + slidesContainer.offsetWidth
    }
});

// 3. Load Data from JSON & Build Timeline + Map
fetch("data.json")
    .then(res => res.json())
    .then(data => {
        // --- Timeline ---
        const timelineContainer = document.getElementById("timeline-container");
        data.timeline.forEach((item, index) => {
            const side = index % 2 === 0 ? "left" : "right";
            const el = document.createElement("div");
            el.className = `timeline-item ${side}`;
            el.innerHTML = `
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <h3>${item.date}</h3>
                    <p>${item.text}</p>
                </div>
            `;
            timelineContainer.appendChild(el);

            gsap.fromTo(el,
                { opacity: 0, x: side === "left" ? -50 : 50 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.8,
                    scrollTrigger: {
                        trigger: el,
                        start: "top 80%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });

        // Timeline Line Fill
        gsap.to(".timeline-line-fill", {
            height: "100%",
            ease: "none",
            scrollTrigger: {
                trigger: ".timeline",
                start: "top 70%",
                end: "bottom 70%",
                scrub: 0.5
            }
        });

        // --- Interactive Map ---
        const mapBoard = document.getElementById("map-board");
        const cardImg = document.getElementById("card-img");
        const cardTitle = document.getElementById("card-title");
        const cardDesc = document.getElementById("card-desc");
        const mapCard = document.getElementById("map-card");

        function updateCard(region) {
            gsap.to(mapCard, {
                opacity: 0,
                y: 10,
                duration: 0.2,
                onComplete: () => {
                    cardImg.src = region.img;
                    cardTitle.textContent = region.name;
                    cardDesc.textContent = region.desc;
                    gsap.to(mapCard, { opacity: 1, y: 0, duration: 0.4 });
                }
            });
        }

        // საწყისი რეგიონი
        if (data.regions.length > 0) {
            cardImg.src = data.regions[0].img;
            cardTitle.textContent = data.regions[0].name;
            cardDesc.textContent = data.regions[0].desc;
        }

        data.regions.forEach(region => {
            const marker = document.createElement("div");
            marker.className = "map-marker";
            marker.style.left = region.x;
            marker.style.top = region.y;
            marker.setAttribute("data-label", region.name);
            marker.addEventListener("click", () => updateCard(region));
            mapBoard.appendChild(marker);
        });
    });