import "./styles/main.scss";
import { NAV_LINKS,TYPEWRITER_WORDS,SLIDINGSHOW_ITEMS} from "./ts/data/all-content";

import { buildNav } from "./ts/components/nav";
import {buildHero} from "./ts/components/hero";
import { buildSlidingShow } from "./ts/components/slideshow";

const mainFunction = () =>{

    buildNav(NAV_LINKS);
    buildHero(TYPEWRITER_WORDS);
    buildSlidingShow(SLIDINGSHOW_ITEMS)

    


};

mainFunction()