const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

let noClickCount = 0;

noBtn.addEventListener("click", () => {
    noClickCount++;

    // ---- SHRINK NO BUTTON ----
    let noScale = 1 - (noClickCount * 0.15);

    // Minimum size so it never disappears completely
    if (noScale < 0.15) {
        noScale = 0.15;
    }

    noBtn.style.transform = `scale(${noScale})`;

    // ---- FORCE TO BOTTOM RIGHT CORNER ----
    noBtn.style.position = "fixed";
    noBtn.style.bottom = "10px";
    noBtn.style.right = "10px";

    // ---- GROW YES BUTTON ----
    let yesScale = 1 + (noClickCount * 0.25);
    yesBtn.style.transform = `scale(${yesScale})`;

    // ---- CHANGE TEXT PROGRESSIVELY ----
    if (noClickCount === 1) {
        noBtn.innerText = "Are you sure? 😒";
    } 
    else if (noClickCount === 2) {
        noBtn.innerText = "Are you sure sure? 😑";
    } 
    else {
        noBtn.innerText = "Bhabha please (ekhala)";
    }
});

// ---- WHEN YES IS CLICKED ----
yesBtn.addEventListener("click", () => {
    document.body.innerHTML = `
        <div style="
            height:100vh;
            display:flex;
            justify-content:center;
            align-items:center;
            flex-direction:column;
            background: linear-gradient(135deg, #ff512f, #dd2476);
            color:white;
            text-align:center;
            font-family: Arial, sans-serif;
        ">
            <h1 style="font-size:3rem;">You just made me the happiest man alive 💖</h1>
            <p style="font-size:1.3rem;">I’d choose you in every lifetime.</p>
            <h2>Happy Valentine’s Day Sthandwa Sam❤️</h2>
            <p style="margin-top:20px;">— Siphelele</p>
        </div>
    `;
});