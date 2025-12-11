let textArea = document.getElementById("message");
let charCount = document.getElementById("charCount");
let warningMsg = document.getElementById("warningMsg");

let maxChars = 200;

textArea.addEventListener("input", () => {
  let currentLength = textArea.value.length;

  if (currentLength > maxChars) {
    textArea.value = textArea.value.substring(0, maxChars);

    currentLength = maxChars;

    warningMsg.style.display = "block";
    warningMsg.textContent = "You have reached maximum limit";
  } else {
    warningMsg.style.display = "none";
  }

  charCount.textContent = `${currentLength}/${maxChars}`
});
