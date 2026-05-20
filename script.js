const textInput = document.getElementById("textInput");
const total = document.getElementById("total");
const remaining = document.getElementById("remaining");
const typingSound = document.getElementById("typingSound");

const maxLength = 500;

remaining.textContent = maxLength;

textInput.addEventListener("input", () => {
    const textLength = textInput.value.length;

    total.textContent = textLength;
    remaining.textContent = maxLength - textLength;


    typingSound.currentTime = 0;
    typingSound.play();

    if (textLength > maxLength) {
        textInput.value = textInput.value.substring(0, maxLength);
    }
});