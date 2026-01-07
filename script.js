// Check if User is Authenticated
function checkAuth() {
    if (!localStorage.getItem("loggedIn")) {
        window.location.href = "email.html"; // Redirect if not logged in
    }

    document.getElementById('mailForm').addEventListener('submit', function(event) {
        event.preventDefault();
    
        const subject = document.getElementById('emailSubject').value;
        const body = document.getElementById('emailBody').value;
    
        // Simple spam detection logic (for demonstration purposes)
        const spamKeywords = ['win', 'free', 'click here', 'subscribe', 'buy now'];
        const isSpam = spamKeywords.some(keyword => subject.toLowerCase().includes(keyword) || body.toLowerCase().includes(keyword));
    
        const resultDiv = document.getElementById('result');
    
        if (isSpam) {
            resultDiv.innerHTML = '<h2 style="color: red;"> ⚠️ This email is considered SPAM!</h2>';
        } else {
            const currentDateTime = new Date();
            const formattedDate = currentDateTime.toLocaleString();
    
            resultDiv.innerHTML = `
                <h2 style="color: green;"> ✅ This email is NOT spam!</h2>
                <p><strong>Time:</strong> ${formattedDate}</p>
                <p><strong>Subject:</strong> ${subject}</p>
            `;
        }
    });
}
document.getElementById("mailForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const emailSubject = document.getElementById("emailSubject").value;
    const emailBody = document.getElementById("emailBody").value;

    const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ subject: emailSubject, body: emailBody })
    });

    const result = await response.json();
    document.getElementById("result").innerText = "Prediction: " + result.prediction;
});
