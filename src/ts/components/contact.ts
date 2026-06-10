import type { ContactItem } from "../types/interface";
import { appendChildren, createElement } from "../utils/dom";



 export const buildContact= (contact:ContactItem)=>{
     const sektion = document.getElementById("contact-sektion") as HTMLElement;
    const inner = createElement("div","contact-inner");
    const lineText = createElement("p","contact-line-text","KONTAKT");
     const heading= createElement("h2","contact-heading","Hör av dig");
    const divTop =createElement("div","contact-divtop");

    const emailContainer=createElement("div","contact-email-container");
        const emailLabel=createElement("p","contact-email-label","E-post");
            const emailLine=createElement("div","contact-email-line",);
                const emailAdd=createElement("span","contact-email-add",contact.email);

                const copyBtn = createElement<HTMLButtonElement>("button","contact-copybtn","KOPIERA ADRESS")
                 copyBtn.type = "button";
                copyBtn.addEventListener("click",()=>{
                    navigator.clipboard.writeText(contact.email).catch
                    ((error ) => console.error(error));
                    copyBtn.textContent= "KOPIERAD";
                    copyBtn.classList.add("klar");
                    setTimeout(()=>{
                        copyBtn.textContent= "KOPIERA ADRESS";
                    copyBtn.classList.remove("klar");
                    },2000); });


                    appendChildren(emailLine,[emailAdd,copyBtn]);
                        appendChildren(emailContainer, [emailLabel, emailLine]);


                    const divBot = createElement("div","divbot");
                    
                    const socialIcons= createElement("div","socialIcons")
                    for(const icons of contact.socialIcons){
                        const link = createElement("a","contact-icon-btn", icons.label);
                        (link as HTMLAnchorElement).href = icons.href;
                       (link as HTMLAnchorElement).target= "_blank";
                       (link as HTMLAnchorElement).rel ="noopener noreferrer";
                        socialIcons.appendChild(link);
                    }
                  

                       appendChildren(inner, [lineText, heading, divTop,
                        emailContainer, divBot, socialIcons]);
                        sektion.appendChild(inner);
};