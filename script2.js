document.addEventListener("DOMContentLoaded", () => {

    // Hearts animation
    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "❤";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (4 + Math.random() * 3) + "s";
        document.getElementById("hearts-container").appendChild(heart);

        setTimeout(() => heart.remove(), 7000);
    }, 500);

    // Constellation drawing
    const canvas = document.getElementById("constellation");
    const ctx = canvas.getContext("2d");

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const stars = [
        {x:50, y:200}, {x:120, y:150}, {x:200, y:180},
        {x:260, y:120}, {x:300, y:180}, {x:360, y:140}
    ];

    ctx.strokeStyle = "#ff4fa3";
    ctx.lineWidth = 3;

    ctx.beginPath();
    for(let i=0; i<stars.length; i++){
        const s = stars[i];
        ctx.lineTo(s.x, s.y);
        ctx.arc(s.x, s.y, 4, 0, Math.PI*2);
    }
    ctx.stroke();
});
