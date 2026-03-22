import type { AboutMeItem } from "../types/interface";
import { appendChildren, createElement } from "../utils/dom";

export const buildAbout = (items: AboutMeItem[]) =>{
   const section = document.getElementById("about") as HTMLElement;
    const header = createElement ("div","about-header","Om mig");
      const name = createElement ("div","about-name","Benjamin Palmroth");
      const divider = createElement ("div","about-divider");
      const bio = createElement ("p","about-bio", " jag är 23 år och började plugga för att utmana mig själv och lära mig nya saker. På fritiden meckar jag på bilar och är stort bilintresserad — det är också därför jag drömmer om att en dag jobba med digitala upplevelser för premium-bilmärken.")
        const right = createElement ("div","about-right");
          const role = createElement ("div","about-role","Student — söker LIA / praktik");
          appendChildren(right,[role])
          appendChildren(header,[name,right,divider,bio])

          const timeLine = createElement ("div","timeline");

      for( const AboutMeItem of items){
    const num = AboutMeItem.num;
    const titel= AboutMeItem .titel
    const description = AboutMeItem.description 
    const dot = createElement ("div","dot")
      const card = createElement ("div","card")
        const numEl = createElement ("div","num",num);
        const titelEl = createElement ("div","titel",titel);
          const descriptionEl= createElement("div","description",description);
          appendChildren(card,[numEl,titelEl,descriptionEl]);
          const item = createElement("div","item");
          appendChildren(item,[dot,card]);
          timeLine.appendChild(item);
      }
 
      appendChildren(section,[header,timeLine]);
};