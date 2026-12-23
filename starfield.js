(() => {
    const canvas = document.querySelector(".starfield");
    if (!canvas) return;

    const context = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars = [];
    let animationFrame;

    function resizeCanvas() {
        const scale = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * scale;
        canvas.height = window.innerHeight * scale;
        canvas.style.width = window.innerWidth + "px";
        canvas.style.height = window.innerHeight + "px";
        context.setTransform(scale, 0, 0, scale, 0, 0);

        const starCount = Math.min(95, Math.max(45, Math.floor(window.innerWidth / 18)));
        stars = Array.from({ length: starCount }, () => ({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            radius: Math.random() * 1.25 + 0.25,
            speedX: (Math.random() - 0.5) * 0.207,
            speedY: (Math.random() - 0.5) * 0.207,
            opacity: Math.random() * 0.55 + 0.25
        }));
    }

    function drawStars() {
        context.clearRect(0, 0, window.innerWidth, window.innerHeight);

        for (const star of stars) {
            context.beginPath();
            context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            context.fillStyle = `rgba(245, 250, 255, ${star.opacity})`;
            context.fill();

            if (!reduceMotion) {
                star.x += star.speedX;
                star.y += star.speedY;

                if (star.x < -2) star.x = window.innerWidth + 2;
                if (star.x > window.innerWidth + 2) star.x = -2;
                if (star.y < -2) star.y = window.innerHeight + 2;
                if (star.y > window.innerHeight + 2) star.y = -2;
            }
        }

        if (!reduceMotion) {
            animationFrame = requestAnimationFrame(drawStars);
        }
    }

    resizeCanvas();
    drawStars();

    window.addEventListener("resize", () => {
        cancelAnimationFrame(animationFrame);
        resizeCanvas();
        drawStars();
    });
})();
