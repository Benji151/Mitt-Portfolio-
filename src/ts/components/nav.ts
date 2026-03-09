import { navLinkavLink } from "../types/interface";
import { navLinks } from "../data/all-content";

export const renderNav = (links: avLink[]): void => {
    const nav_ul = document.getElementById("nav-links") as HTMLUListElement;
    links.forEach(link => {
        nav_ul.appendChild(createNavLink(link));
    });
};

const createNavLink = ({ label, href, isPrimary }: NavLink): HTMLLIElement => {
    const nav_li = createElement<HTMLLIElement>("li");
    const nav_a = createElement<HTMLAnchorElement>("a", isPrimary ? "nav-cta" : undefined);
    nav_a.href = href;
    nav_a.textContent = isPrimary ? `${label} →` : label;
    nav_li.appendChild(nav_a);
    return nav_li;
};

