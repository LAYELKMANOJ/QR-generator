const textInput = document.getElementById("textInput");
const qrCode = document.getElementById("qrcode");
const downloadBtn = document.getElementById("downloadBtn");
const themeBtn = document.getElementById("themeBtn");

// Generate QR Code
function generateQR() {
    const text = textInput.value.trim();

    if (text === "") {
        alert("Please enter some text or a URL!");
        return;
    }

    // Clear previous QR code
    qrCode.innerHTML = "";

    // Create QR Code
    new QRCode(qrCode, {
        text: text,
        width: 200,
        height: 200,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

    // Show download button
    downloadBtn.style.display = "block";
}

// Download QR Code
function downloadQR() {
    const canvas = qrCode.querySelector("canvas");

    if (!canvas) {
        alert("Please generate a QR code first!");
        return;
    }

    const link = document.createElement("a");
    link.download = "qr-code.png";
    link.href = canvas.toDataURL("image/png");

    link.click();
}

// Clear QR Code
function clearQR() {
    textInput.value = "";
    qrCode.innerHTML = "";
    downloadBtn.style.display = "none";
}

// Dark / Light Mode
function toggleTheme() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️ Light Mode";
    } else {
        themeBtn.textContent = "🌙 Dark Mode";
    }
}
