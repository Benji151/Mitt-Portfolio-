// All the content and static data for the portfolio is stored here, so it can be easily imported and used in the components.
import type { NavLink,StatsItem,ProjectItem,SkillItem, AboutMeItem,ContactItem } from "../types/interface";


export const NAV_LINKS: NavLink[] = [
  {
    label: "Om mig", href: "#om mig"
  },
  {
    label: "Skills", href: "#Färdigheter"
  },
  {
    label: "Projekt", href: "#projekt"
  },
  {
    label: "Kontakt", href: "#kontakt"
  }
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
    "Sass",
    "JavaScript",
    "TypeScript",
    "Responsive design",
    "Git och GitHub",
    "Figma",
    "vscode",
    "Agilt arbetssätt",
];

export const  STATS: StatsItem[] = [
   { num: "7+", label: "månader av intensivt lärande" },
    { num: " ∞", label: " av youtube videor" }
];

export const SKILLS: SkillItem[] = [
    { name: "HTML 5  ", procent: 55 },
    { name: "CSS 3  ", procent: 45 },
    { name: "TypeScript", procent: 50 },
    { name: "Git och GitHub ", procent: 42 },
    { name: "Responsive design ", procent: 75 },
    { name: "Backens ", procent: 20 },
    { name: "Agilt arbetssätt ", procent: 70 },
];

export const PROJECTS: ProjectItem[] = [
    {
        chips: [    
       {label: "html"},
      { label: "css"},
      {  label: "javascript"},
        ],
        titel: "PROJECT 1",
        description: "......upp mina projekt och färdigheter. Byggd med HTML, CSS och JavaScript.",
        link: "#",
        imgage:"",
    },
    {
        chips: [   
       {label: "html"},
      { label: "css"},
      {  label: "javascript",}
        ],
        titel: "PROJECT 2",
        description: "......upp mina projekt och färdigheter. Byggd med HTML, CSS och JavaScript.",
        link: "#",
        imgage:"" ,
    },
    {  chips: [    
       {label: "html"},
      { label: "css"},
      {  label: "javascript"},
        ],
        titel: "PROJECT 3",
        description: "......upp mina projekt och färdigheter. Byggd med HTML, CSS och JavaScript.",
        link: "#",
        imgage: "" ,
    },
    ];


    export const ABOUT: AboutMeItem[] = [
      {
        num : "01",
        titel: "DRIVEN",
        description: "Jag är en driven person....",
      },
         {
        num : "02",
        titel: "DRIVEN",
        description: "Jag är en driven person....",
      },

         {
        num : "03",
        titel: "DRIVEN",
        description: "Jag är en driven person....",
      },
          {
        num : "04",
        titel: "DRIVEN",
        description: "Jag är en driven person....",
      },
    ];

    export const CONTACT: ContactItem = {
    email: "benjipalmroth@gmail.com",
    socialIcons: [
        { label: "LinkedIn", href: "https://www.linkedin.com/in/benjamin-palmroth-9058a23a1/" },
        { label: "GitHub",   href: "https://github.com/Benji151" },
    ]
}
