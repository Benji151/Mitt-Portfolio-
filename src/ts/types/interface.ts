
export type NavLink = {
    label:string;
    href: string;
    isPrimary?: boolean
}

export type  SkillItem ={
    name: string;
    procent: number;
    
}
export type Chip ={
    label:string;
   
}

export type  ProjectItem ={
    chips:Chip[];
    titel:string;
     description:string;
    link: string;
    imgage:string;
}

  export type StatsItem ={
    num:string;
    label: string;
  }

  export type AboutMeItem ={
    num: string;
    titel:string;
    description : string 
  }



  export type SocialLink = {
    label: string;
    href: string;
}
  export type ContactItem = {
    email: string;
    socialIcons: SocialLink[];
}