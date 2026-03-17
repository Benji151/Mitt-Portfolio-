import type { ProjectItem } from "../types/interface"
import { appendChildren, createElement } from "../utils/dom"



  export const buildProjects= ( projects:ProjectItem[])=>{
    const grid = document.getElementById("project-grid") as HTMLElement;

    for( const project of projects){
        const card = createElement ("div","project-card");
        const body = createElement ("div","project-body");

        const tagg = createElement ("div","project-tag");
        for(const chip of project.chips){
            const taggEl = createElement("span","chip",chip.label);
            tagg.appendChild(taggEl)
        }

        const titel= createElement("div","project-titel",project.titel);
        const description= createElement("p","projects-description",project.description)
        const link = createElement("a","project-link","Github");
        (link as HTMLAnchorElement).href = project.link;

        appendChildren(body,[tagg,titel,description,link]);
        card.appendChild(body);
grid.appendChild(card);   
    }
 };