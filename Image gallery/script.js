

        const cards =
            [...document.querySelectorAll(".gallery-card")];

        const filters =
            document.querySelectorAll(".filter");

        const lightbox =
            document.getElementById("lightbox");

        const lightboxImage =
            document.getElementById("lightboxImage");

        const lightboxTitle =
            document.getElementById("lightboxTitle");

        const lightboxCounter =
            document.getElementById("lightboxCounter");

        const close =
            document.getElementById("close");

        const next =
            document.getElementById("next");

        const prev =
            document.getElementById("prev");

        const themeBtn =
            document.getElementById("themeBtn");


        let currentIndex = 0;

        let visibleCards = [...cards];


        /* =========================
           OPEN LIGHTBOX
        ========================= */

        cards.forEach(card => {

            card.addEventListener("click", () => {

                currentIndex =
                    visibleCards.indexOf(card);

                showImage();

                lightbox.classList.add("active");

                document.body.style.overflow = "hidden";

            });

        });


        /* =========================
           SHOW IMAGE
        ========================= */

        function showImage() {

            const card =
                visibleCards[currentIndex];

            if (!card) return;

            const image =
                card.querySelector("img");

            lightboxImage.src = image.src;

            lightboxImage.alt = image.alt;

            lightboxTitle.textContent =
                card.dataset.title;

            lightboxCounter.textContent =
                `${String(currentIndex + 1).padStart(2,"0")} / ${String(visibleCards.length).padStart(2,"0")}`;

        }


        /* =========================
           NEXT
        ========================= */

        function nextImage() {

            currentIndex++;

            if (currentIndex >= visibleCards.length) {
                currentIndex = 0;
            }

            showImage();

        }


        /* =========================
           PREVIOUS
        ========================= */

        function previousImage() {

            currentIndex--;

            if (currentIndex < 0) {
                currentIndex =
                    visibleCards.length - 1;
            }

            showImage();

        }


        next.addEventListener(
            "click",
            nextImage
        );

        prev.addEventListener(
            "click",
            previousImage
        );


        /* =========================
           CLOSE
        ========================= */

        function closeLightbox() {

            lightbox.classList.remove("active");

            document.body.style.overflow = "";

        }

        close.addEventListener(
            "click",
            closeLightbox
        );


        lightbox.addEventListener(
            "click",
            event => {

                if (
                    event.target === lightbox
                ) {
                    closeLightbox();
                }

            }
        );


        /* =========================
           KEYBOARD
        ========================= */

        document.addEventListener(
            "keydown",
            event => {

                if (
                    !lightbox.classList.contains("active")
                ) {
                    return;
                }

                if (event.key === "ArrowRight") {
                    nextImage();
                }

                if (event.key === "ArrowLeft") {
                    previousImage();
                }

                if (event.key === "Escape") {
                    closeLightbox();
                }

            }
        );


        /* =========================
           FILTERS
        ========================= */

        filters.forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    filters.forEach(btn =>
                        btn.classList.remove("active")
                    );

                    button.classList.add("active");

                    const category =
                        button.dataset.filter;

                    visibleCards =
                        cards.filter(card => {

                            if (
                                category === "all"
                            ) {
                                return true;
                            }

                            return (
                                card.dataset.category ===
                                category
                            );

                        });


                    cards.forEach(card => {

                        if (
                            category === "all" ||
                            card.dataset.category === category
                        ) {

                            card.style.display =
                                "inline-block";

                            card.style.animation =
                                "none";

                            card.offsetHeight;

                            card.style.animation =
                                "appear .6s ease both";

                        } else {

                            card.style.display =
                                "none";

                        }

                    });

                }
            );

        });


        /* =========================
           DARK / LIGHT MODE
        ========================= */

        themeBtn.addEventListener(
            "click",
            () => {

                document.body.classList.toggle("light");

                themeBtn.textContent =
                    document.body.classList.contains("light")
                    ? "☾"
                    : "☼";

            }
        );


        /* =========================
           SWIPE SUPPORT
        ========================= */

        let touchStartX = 0;

        lightbox.addEventListener(
            "touchstart",
            event => {

                touchStartX =
                    event.changedTouches[0].screenX;

            }
        );


        lightbox.addEventListener(
            "touchend",
            event => {

                const touchEndX =
                    event.changedTouches[0].screenX;

                const difference =
                    touchStartX - touchEndX;

                if (Math.abs(difference) < 50) {
                    return;
                }

                if (difference > 0) {
                    nextImage();
                } else {
                    previousImage();
                }

            }
        );
