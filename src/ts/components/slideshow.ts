import {createElement} from "../utils/dom"

export const buildSlidingShow = (items: string[]) => {
    const track = document.getElementById("SlidingShow-track") as HTMLDivElement;

    const doubledItems = [...items, ...items];
    for (const item of doubledItems) {
        const div = createElement("div", "buildSlidingShow");
        const dot = createElement("span", "dot");
        const text = document.createTextNode(item);
        div.appendChild(dot)
        div.appendChild(text)
        track.appendChild(div)
    }
};