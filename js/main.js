const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let w, h;
function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

const STAR_COUNT = window.innerWidth < 768 ? 150 : 300;

const stars = Array.from({ length: STAR_COUNT }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.7,
    speed: Math.random() * 0.4 + 0.1
}));

function animate() {
    ctx.clearRect(0, 0, w, h);

    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = "white";
        ctx.shadowBlur = 6;
        ctx.shadowColor = "white";
        ctx.fill();

        star.y += star.speed;

        if (star.y > h) {
            star.y = 0;
            star.x = Math.random() * w;
        }
    });

    requestAnimationFrame(animate);
}

animate();