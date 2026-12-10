const CORRECT_CODE = "4121";
let wrongAttempts = 0;

function showClue(text) {
    const infoBox = document.getElementById("object-info");
    infoBox.textContent = text;
}

function checkCode() {
    const userInput = document.getElementById("code-input").value.trim();
    const resultMessage = document.getElementById("result-message");
    const extraHint = document.getElementById("extra-hint");

    if (userInput === CORRECT_CODE) {
        resultMessage.textContent = "🎉 двері відчинилися! ви успішно вибралися з кімнати!";
        resultMessage.className = "success";

        extraHint.classList.add("hidden");
        document.getElementById("code-input").disabled = true;
        document.getElementById("submit-btn").disabled = true;
    } else {
        wrongAttempts++;
        resultMessage.textContent = ❌ невірний код! спроба №${wrongAttempts}.;
        resultMessage.className = "error";

        if (wrongAttempts >= 3) {
            extraHint.classList.remove("hidden");
        }
    }
}
