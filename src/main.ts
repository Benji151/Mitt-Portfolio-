import "./styles/main.scss";
import { NAV_LINKS,TYPEWRITER_WORDS,SLIDINGSHOW_ITEMS,SKILLS,ABOUT} from "./ts/data/all-content";

import { buildNav } from "./ts/components/nav";
import {buildHero} from "./ts/components/hero";
import { buildSlidingShow } from "./ts/components/slideshow";
import { buildSkills } from "./ts/components/skills";
import { buildAbout } from "./ts/components/about";
import { buildFooter } from "./ts/components/footer";

const mainFunction = () =>{

    buildNav(NAV_LINKS);
    buildHero(TYPEWRITER_WORDS);
    buildSlidingShow(SLIDINGSHOW_ITEMS)
    buildSkills(SKILLS)
    buildAbout(ABOUT)
    buildFooter()

    


};

mainFunction()