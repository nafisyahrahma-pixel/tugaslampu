const lampu = document.getElementById("lampu");
const statusLampu = document.getElementById("status");

let nyala = false;

lampu.addEventListener("click", toggleLampu);

function toggleLampu() {
    nyala = !nyala;
    updateLampu();
}

function nyalakan() {
    nyala = true;
    updateLampu();
}

function matikan() {
    nyala = false;
    updateLampu();
}

function updateLampu() {
    if (nyala) {
        lampu.classList.remove("mati");
        lampu.classList.add("nyala");
        statusLampu.innerText = "Lampu Menyala";
    } else {
        lampu.classList.remove("nyala");
        lampu.classList.add("mati");
        statusLampu.innerText = "Lampu Mati";
    }
}
