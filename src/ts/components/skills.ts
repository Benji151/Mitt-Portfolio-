
import type { SkillItem } from "../types/interface";
import { createElement,appendChildren } from "../utils/dom";


export const buildSkills = (skills:SkillItem[])=>{
    const list = document.getElementById("skills-list") as HTMLDivElement;
    for( const skill of skills){
           const name = skill.name;
              const procent = skill.procent;

              const row = createElement("div", "skill-row");
                const info = createElement("div", "skill-info");
              
                  const nameRow = createElement("div", "skill-name-row");
              
                    const title = createElement("span", "skill-title",name);
              
                      const antalProcent = createElement("span", "skill-procent", `${procent}%`);
                      const track = createElement ("div", "bar-track");
                      const fill = createElement ("div", "bar-fill");

                      fill.style.setProperty('--bar-width', `${procent}%`);

                     appendChildren(nameRow, [title, antalProcent]);
        track.appendChild(fill);
        appendChildren(info, [nameRow, track]);
        row.appendChild(info);
        list.appendChild(row);
    }

};
