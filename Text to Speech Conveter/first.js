let speech = new SpeechSynthesisUtterance();
let voices = [];  // array 
let voiceSelect = document.querySelector("select");
let i = 0;

window.speechSynthesis.onvoiceschanged = () => {
    voices = window.speechSynthesis.getVoices();
    //console.log(voices);
    voices.forEach((evt) => {
        const option = document.createElement("option");
        option.textContent = voices[i].name;
        option.value = i;
        voiceSelect.appendChild(option);
        i++;
    });
}
voiceSelect.addEventListener("change", () => {
    speech.voice = voices[voiceSelect.value];
})

document.querySelector("button").addEventListener("click", () => {
    speech.text = document.querySelector("textarea").value;
    window.speechSynthesis.speak(speech);
})