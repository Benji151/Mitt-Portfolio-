import { createElement } from "../utils/dom";

 export const buildFooter =()=>{
    const footer= createElement("footer","footer")
    const currentYear = createElement("div","fotter-year");
    
    currentYear.textContent =String (new Date().getFullYear());

   footer.append(currentYear);
   document.body.appendChild(footer)

}