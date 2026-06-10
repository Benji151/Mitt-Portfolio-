// All the content and static data for the portfolio is stored here, so it can be easily imported and used in the components.
import type {
  NavLink,
  StatsItem,
  ProjectItem,
  SkillItem,
  AboutMeItem,
  ContactItem,
} from "../types/interface";
import brokenImg from "../../styles/assets/brokenImg.jpg";
import pacbacImg from "../../styles/assets/pacbacImg.png";
import auctionImg from "../../styles/assets/auctionImg.png";

export const NAV_LINKS: NavLink[] = [
  {
    label: "Om mig",
    href: "#about",
  },
  {
    label: "Skills",
    href: "#Skills",
  },
  {
    label: "Projekt",
    href: "#projects",
  },
  {
    label: "Kontakt",
    href: "#contact-sektion",
  },
];

export const TYPEWRITER_WORDS: string[] = [
  "Frontend-elev",
  "Nybörjare",
  "Problem-solver",
  " Byggare",
  " Man lär sig något nytt varje dag",
];

export const SLIDINGSHOW_ITEMS: string[] = [
  "HTML 5",
  "CSS 3",
  "Scss",
  "JavaScript",
  "TypeScript",
  "Responsive design",
  "Git och GitHub",
  "Figma",
  "VS Code",
  "Agilt arbetssätt",
];

export const STATS: StatsItem[] = [
  { num: "7+", label: "månader av intensivt lärande" },
  { num: " ∞", label: " av youtube videor" },
];

export const SKILLS: SkillItem[] = [
  { name: "HTML 5  ", procent: 80 },
  { name: "CSS 3  ", procent: 75 },
  { name: "TypeScript", procent: 60 },
  { name: "Git och GitHub ", procent: 50 },
  { name: "Responsive design ", procent: 75 },
  { name: "Backend ", procent: 40 },
  { name: "Agilt arbetssätt ", procent: 70 },
  { name: "React ", procent: 60 },
  { name: "Tailwind", procent: 60 },
];

export const PROJECTS: ProjectItem[] = [
  {
    chips: [{ label: "html" }, { label: "css" }, { label: "javascript" }],
    titel: "Crud-API",
    description:
      "I denna uppgift skapade jag ett API som tillhandahåller CRUD-operationer.",
    link: "https://github.com/Benji151/CRUD-API-.git",
    imgage: brokenImg,
  },
  {
    chips: [{ label: "html" }, { label: "css" }, { label: "typescript" }],
    titel: "Webbshop PacBac",
    description:
      "I denna uppgift skapade jag en webbshop för ryggsäckar med HTML, CSS och TypeScript.",
    link: "https://github.com/Benji151/fed25s-the-webshop-webbshop-grupp1-backpack.git",
    imgage: pacbacImg,
  },
  {
    chips: [{ label: "html" }, { label: "css" }, { label: "typescript" }],
    titel: "Auktionssida",
    description:
      "Jag skapade en auktionssida där användare kan lägga bud på olika produkter i realtid.",
    link: "https://github.com/Benji151/BetaTradera.git",
    imgage: auctionImg,
  },
];

export const ABOUT: AboutMeItem[] = [
  {
    num: "01",
    titel: "DRIVEN",
    description:
      "Jag tar initiativ, gillar att lära mig nya tekniker och arbetar målmedvetet tills uppgiften är löst.",
  },
  {
    num: "02",
    titel: "LAGSPELARE",
    description:
      "Jag trivs med att samarbeta, dela kunskap och bidra till ett positivt arbetsklimat där vi når mål tillsammans.",
  },

  {
    num: "03",
    titel: "KREATIV",
    description:
      "Jag är en kreativ person som alltid söker nya lösningar och idéer.",
  },
  {
    num: "04",
    titel: "VILL LÄRA MIG",
    description:
      "Jag är en person som alltid vill lära mig nya saker och utvecklas.",
  },
];

export const CONTACT: ContactItem = {
  email: "benjipalmroth@gmail.com",
  socialIcons: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/benjamin-palmroth-9058a23a1/",
    },
    { label: "GitHub", href: "https://github.com/Benji151" },
  ],
};
