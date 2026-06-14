const form = document.getElementById("myForm");
const userInput = document.getElementById("user-input");
const outputSection = document.getElementById("output-section");

outputSection.addEventListener("click", function (e) {
  const btn = e.target.closest(".speaker-btn");
  if (btn) {
    const textToSpeak = btn.getAttribute("data-text");
    const language = btn.getAttribute("data-lang");

    window.playAudio(textToSpeak, language);
  }
});

function start() {
  form.addEventListener("submit", handleSubmit);
}

window.playAudio = function (text, lang) {
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);

  if (lang === "french") {
    utterance.lang = "fr-FR";
  } else if (lang === "spanish") {
    utterance.lang = "es-ES";
  } else if (lang === "japan") {
    utterance.lang = "ja-JP";
  } else {
    utterance.lang = "en-US";
  }

  window.speechSynthesis.speak(utterance);
};

async function handleSubmit(e) {
  e.preventDefault();
  const userPrompt = userInput.value.trim();
  const radioInput = document.querySelector('input[name="language"]:checked');

  if (!userPrompt || !radioInput) {
    outputSection.innerHTML += `
     <div class="system-message chatbox">
        <p>
           Isi prompt dan Pilih bahasa terlebih dahulu!
        </p>
    </div>
    `;
    return;
  }

  const langChoice = radioInput.value;
  const safeUserPrompt = DOMPurify.sanitize(userPrompt);
  outputSection.innerHTML += `
   <div class="user-message chatbox">
        <p>
           ${safeUserPrompt}
        </p>
    </div>
  `;
  try {
    const response = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: userPrompt,
        choices: langChoice,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message);
    }

    const translatedText = data.translatedText;
    const safeTranslatedText = DOMPurify.sanitize(translatedText);
    const safeText = translatedText.replace(/"/g, "&quot;");
    outputSection.innerHTML += `
   <div class="system-message chatbox">
        <p>
          ${safeTranslatedText}
        </p> 
         <button class="speaker-btn" data-text="${safeText}" data-lang="${langChoice}">
          🔊
        </button>
    </div>`;
    userInput.value = "";
  } catch (err) {
    console.error(err);
    outputSection.innerHTML += `
   <div class="system-message chatbox">
        <p>
          Sorry, I can't access what I need right now. Please try again in a bit
        </p>
    </div>
  `;
  }
}

start();
