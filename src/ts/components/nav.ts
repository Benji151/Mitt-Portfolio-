import type { NavLink } from "../types/interface";
import  {createElement,setAttributes,appendChildren} from "../utils/dom";

export const renderNav = (links:  NavLink []): void => {
    const navUl = document.getElementById("nav-links") as HTMLUListElement;
    links.forEach(link => {
        navUl.appendChild(createNavLink(link));
    });
};

const createNavLink = ({ label, href, isPrimary }: NavLink): HTMLLIElement => {
    const navLi = createElement<HTMLLIElement>("li");
    const navA = createElement<HTMLAnchorElement>("a", isPrimary ? "nav-cta" : undefined);
    navA.href = href;
    navA.textContent = isPrimary ? `${label} →` : label;
    navLi.appendChild(navA);
    return navLi;
};

