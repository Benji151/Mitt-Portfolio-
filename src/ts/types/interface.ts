
export type NavLink = {
    label:string;
    href: string;
    isPrimery?: boolean
}

export type  SkillItem ={
    name: string;
    procent: number;
    
}
export type chip ={
    label:string;
   
}

export type  ProjectItem ={
    chips:chip[];
    titel:string;
     description:string;
    link: string;
}

  export type StatsItem ={
    num:string;
    label: string;
  }