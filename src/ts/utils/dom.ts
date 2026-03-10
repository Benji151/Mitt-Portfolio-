// Utility functions for DOM manipulation
// General helper functions to create elements, set attributes, and append children


export const createElement = < T extends HTMLElement>(
    tag: string, className?: string, text?: string): T => {
    const element = document.createElement(tag) as T;
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
};

export const setAttributes = (element: HTMLElement, attrs: Record<string, string>) => {
    for (const [key, value] of Object.entries(attrs)) {
        element.setAttribute(key, value);
    }
};

export const appendChildren = (parent: HTMLElement, children: HTMLElement[]) => {
    for (const child of children){
        parent.appendChild(child);
    }
    
};