function setGreeting() {
    const hour = new Date().getHours();
    const greetingEl = document.getElementById("greeting");

    let greeting = "";
    let color = "";

    if (hour >= 5 && hour <= 11) {
        greeting = "Selamat Pagi ☀️";
        color = "#ff7ac3";   // pink cerah
    } else if (hour >= 12 && hour <= 14) {
        greeting = "Selamat Siang 🌤️";
        color = "#ff4fa3";   // hot pink
    } else if (hour >= 15 && hour <= 17) {
        greeting = "Selamat Sore 🌅";
        color = "#ff2f92";   // sunset pink
    } else {
        greeting = "Selamat Malam 🌙";
        color = "#c63cff";   // pink–ungu night
    }

    greetingEl.innerText = greeting;
    greetingEl.style.color = color;
    greetingEl.style.fontWeight = "700";
    greetingEl.style.letterSpacing = "0.5px";
}
