const message = `Graduation is almost here...
And summer is coming ☀️
So I was thinking...
Maybe we could celebrate it together.
How about a summer date one week after graduation?`;

let i = 0;
const title = document.getElementById("title");

function typeWriter() {
    if (i < message.length) {
        title.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 40);
    } else {
        document.getElementById("buttons").classList.remove("hidden");
    }
}

typeWriter();

const result = document.getElementById("result");

document.getElementById("yes").onclick = () => {
    result.innerHTML = "🎉 Summer Date Confirmed! Mission success. I'll plan something special.";
    celebrate();
};

document.getElementById("maybe").onclick = () => {
    result.innerHTML = "Negotiations ongoing 🤝 I'm willing to negotiate with ice cream.";
};

const noBtn = document.getElementById("no");

noBtn.addEventListener("mouseover", () => {
    let x = Math.random() * (window.innerWidth - 100);
    let y = Math.random() * (window.innerHeight - 50);
    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

function celebrate() {
    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "💖";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = window.innerHeight + "px"; // start from bottom
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 4000);
    }, 300);
}