export function playBeep() {

    const ctx = new AudioContext();

    for (let i = 0; i < 3; i++) {

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.value = 900;

        osc.connect(gain);
        gain.connect(ctx.destination);

        const start = ctx.currentTime + (i * 0.45);

        gain.gain.setValueAtTime(0.4, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.25);

        osc.start(start);
        osc.stop(start + 0.25);
    }
}