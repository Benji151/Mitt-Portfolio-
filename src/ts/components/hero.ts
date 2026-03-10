

export const startTw = (target: HTMLSpanElement, twWords:string[] ) => {
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
        const word = twWords[wordIndex];
        if (!deleting) {
            target.textContent = word.slice(0, ++charIndex);
            if (charIndex === word.length) {
                deleting = true;
                setTimeout(tick, 2000);
                return;
            }
        } else {
            target.textContent = word.slice(0, --charIndex);
            if (charIndex === 0) {
                deleting = false;
                wordIndex = (wordIndex + 1) % twWords.length;
            }
        }
        setTimeout(tick, deleting ? 60 : 100);
    }
    tick();
}

    export const buildHero = (twWords: string[]) => {
        const twSpan = document.getElementById("typewriter");
        if (!twSpan) return;
        startTw(twSpan as HTMLSpanElement, twWords);
    };