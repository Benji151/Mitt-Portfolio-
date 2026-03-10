import "./styles/main.scss";
import { NAV_LINKS,TYPEWRITER_WORDS } from "./ts/data/all-content";

import { buildNav } from "./ts/components/nav";
import {buildHero} from "./ts/components/hero";

const mainFunction = () =>{

    buildNav(NAV_LINKS);
    buildHero(TYPEWRITER_WORDS);
    


};

mainFunction()