import type { AboutMeItem } from "../types/interface";
import { appendChildren, createElement } from "../utils/dom";

export const buildAbout = (items: AboutMeItem[]) =>{
    const section = document.getElementById("about")as HTMLEmbedElement;
    const header = createElement ("div","about-header");
      const name = createElement ("div","about-name");
        const right = createElement ("div","about-right");
          const role = createElement ("div","about-role");
          appendChildren(right,[role])
          appendChildren(header,[name,right])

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