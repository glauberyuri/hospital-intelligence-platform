export function speakNotification(notification) {

    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const text = `
        Novo pedido de coleta.
        Paciente ${notification.paciente}.
        ${notification.setor}.
    `;

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "pt-BR";
    speech.rate = 0.9;
    speech.pitch = 1;
    speech.volume = 1;

    const voices = window.speechSynthesis.getVoices();

    const voice = voices.find(v =>
        v.lang.toLowerCase().startsWith("pt")
    );

    if (voice) {
        speech.voice = voice;
    }

    window.speechSynthesis.speak(speech);
}