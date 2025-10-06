let son = document.querySelector("h1");
let soz = document.querySelector("h2")

function plus() {
    son.textContent++;
    if (son.textContent > 33 && son.textContent < 66) {
        soz.textContent = "Alhamdulillah"
    } else if (son.textContent > 66 && son.textContent < 99) {
        soz.textContent = "Allahu Akbar"
    } else if (son.textContent > 99) {
        son.textContent = 0;
        soz.textContent = "Subhanallah"
    }
}


function reset() {
    son.textContent = 0;
    soz.textContent = "Subhanallah"
}

let btns = document.querySelectorAll("button");

function DarkMode() {
    document.body.style.backgroundColor = "#111827";
    document.body.style.color = "black";

    btns.forEach(btns => {
        btns.style.backgroundColor = "white";
        btns.style.color = "black";
    })
}


function LightMode() {
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";

    btns.forEach(btns => {
        btns.style.backgroundColor = "#111827";
        btns.style.color = "white"
    })
}