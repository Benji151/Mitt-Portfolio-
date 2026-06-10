import { appendChildren, createElement } from "../utils/dom";

export const buildFooter = () => {
  const footer = document.getElementById("footer") as HTMLElement | null;
  if (!footer) return;

  footer.innerHTML = "";

  const inner = createElement("div", "footer-inner");

  const brand = createElement("div", "footer-brand");
  const brandTitle = createElement(
    "p",
    "footer-brand-title",
    "Benjamin Palmroth",
  );
  const brandText = createElement(
    "p",
    "footer-brand-text",
    "Frontend student - söker LIA / praktik",
  );
  appendChildren(brand, [brandTitle, brandText]);

  const links = createElement("nav", "footer-links");
  const linkItems = [
    { label: "Om mig", href: "#about" },
    { label: "Projekt", href: "#projects" },
    { label: "Kontakt", href: "#contact-sektion" },
    { label: "Hem", href: "#Hem" },
  ];

  for (const item of linkItems) {
    const link = createElement(
      "a",
      "footer-link",
      item.label,
    ) as HTMLAnchorElement;
    link.href = item.href;
    links.appendChild(link);
  }

  const currentYear = createElement(
    "div",
    "footer-year",
    String(new Date().getFullYear()),
  );

  appendChildren(inner, [brand, links, currentYear]);
  footer.appendChild(inner);
};
