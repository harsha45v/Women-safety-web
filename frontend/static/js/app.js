// FAKE FRONTEND ONLY
// SCREENSHOT / DEMO MODE

function qs(id) {
    return document.getElementById(id);
}

/* LOGIN PAGE */
if (qs("sendOtpBtn")) {

    qs("sendOtpBtn").onclick = () => {
        qs("statusText").textContent = "OTP Sent Successfully";
        qs("otpSection").classList.remove("hidden");
        qs("verifyOtpBtn").classList.remove("hidden");
    };

    qs("verifyOtpBtn").onclick = () => {
        qs("statusText").textContent = "OTP Verified";
        
        setTimeout(() => {
            window.location.href = "setup.html";
        }, 1000);
    };
}

/* SETUP PAGE */
if (qs("saveContinueBtn")) {

    qs("locationBtn").onclick = () => {
        qs("locationBtn").textContent = "Enabled";
    };

    qs("cameraBtn").onclick = () => {
        qs("cameraBtn").textContent = "Enabled";
    };

    qs("micBtn").onclick = () => {
        qs("micBtn").textContent = "Enabled";
    };

    qs("saveContinueBtn").onclick = () => {
        qs("setupStatus").textContent = "Setup Completed";

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);
    };
}

/* DASHBOARD PAGE */
if (qs("sosBtn")) {

    let dangerScore = 0;

    function updateUI() {
        qs("scoreText").textContent = `Score: ${dangerScore}`;

        if (dangerScore >= 70) {
            qs("dangerStatus").textContent = "EMERGENCY";
            qs("dangerStatus").className = "status-value emergency";
        }
        else if (dangerScore >= 40) {
            qs("dangerStatus").textContent = "RISK";
            qs("dangerStatus").className = "status-value risk";
        }
        else {
            qs("dangerStatus").textContent = "SAFE";
            qs("dangerStatus").className = "status-value safe";
        }
    }

    updateUI();

    qs("unsafeBtn").onclick = () => {
        dangerScore += 30;
        qs("dashStatus").textContent = "Unsafe situation reported.";
        updateUI();
    };

    qs("photoBtn").onclick = () => {
        qs("dashStatus").textContent = "Photo captured successfully.";
    };

    qs("audioBtn").onclick = () => {
        qs("dashStatus").textContent = "Audio recorded successfully.";
    };

    qs("sendAlertBtn").onclick = () => {
        qs("dashStatus").textContent = "Emergency alert sent.";
        dangerScore = 100;
        updateUI();
    };

    qs("sosBtn").onclick = () => {
        qs("dashStatus").textContent = "SOS activated. Contacts notified.";
        dangerScore = 100;
        updateUI();
    };

    qs("logoutBtn").onclick = () => {
        window.location.href = "login.html";
    };
}