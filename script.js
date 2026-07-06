const form = document.getElementById("recruiter-form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    // Validação HTML (email, required, etc.)
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    // Validação do telefone
    const phoneInput = document.getElementById("phone").value;
    const pureNumbers = phoneInput.replace(/\D/g, "");

    if (pureNumbers.length < 10) {
        alert("Por favor, insira um número de telefone ou WhatsApp válido com DDD.");
        return;
    }

    // Tudo válido
    form.style.display = "none";
    document.getElementById("success-message").classList.add("show");
});