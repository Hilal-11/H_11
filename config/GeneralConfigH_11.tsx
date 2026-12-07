import { IconType } from "react-icons";

import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { RiTwitterXLine } from "react-icons/ri";
import { FaInstagram } from "react-icons/fa";
import { TbBrandLeetcode } from "react-icons/tb";

import { FaCode } from "react-icons/fa6";
import { IoLocation } from "react-icons/io5";
import { IoMdContact } from "react-icons/io";
import { SiBuiltbybit } from "react-icons/si";
import { CgGenderMale } from "react-icons/cg";
import { MdLanguage, MdOutlineMailOutline, MdPublic, MdStars, MdWorkOutline } from "react-icons/md";
import { SiLeetcode } from "react-icons/si";
import { FiDownload } from "react-icons/fi";
import { PiTerminalDuotone } from "react-icons/pi";

const img1 = '/reviews/wasif.png'
const img2 = '/reviews/faizan.jpg'
const img3 = '/reviews/manan.jpg'
const img4 = '/reviews/sahil.jpg'
const img5 = '/reviews/naveed.jpg'
const img6 = '/reviews/asif.png'
const img7 = '/reviews/abass.png'
const img8 = '/reviews/umer.jpg'
const img9 = '/reviews/linkedin.png'



// Header config
interface IHeader {
    id: string | number,
    navItem: string,
    navLink: string,
}
export const HEADER:IHeader[] = [
    {
      id: 1,
      navItem: "Products",
      navLink: "/products"
    },
    {
        id: 3,
        navItem: "Components",
        navLink: "/components",
    },
    {
        id: 4,
        navItem: "Templates",
        navLink: "/templates",
    },
    {
        id: 5,
        navItem: "Blogs",
        navLink: "/blogs",
    },
    {
        id: 9,
        navItem: "Contact me",
        navLink: "/contact",
    },
]
// social links
interface ISocialLinks {
    id: string | number,
    Icon: IconType,
    social_name: string,
    social_link: string,

}
export const SOCIAL_LINKS:ISocialLinks[] = [
    {
        id: 1, 
        Icon: FaGithub,
        social_name: 'Github',
        social_link: 'https://github.com/Hilal-11'

    },
        {
        id: 2, 
        Icon: SiLeetcode,
        social_name: 'Leetcode',
        social_link: 'https://leetcode.com/u/hilal-11/'
    },
    {
        id: 3, 
        Icon: FaLinkedin,
        social_name: 'Linkedin',
        social_link: 'https://www.linkedin.com/in/hilal-ab5466347/'
    },
    {
        id: 4, 
        Icon: RiTwitterXLine,
        social_name: 'X',
        social_link: 'https://x.com/Hilal3884871845'
    },
    {
        id: 5, 
        Icon: FaInstagram,
        social_name: 'Instagram',
        social_link: 'https://www.instagram.com/hilal_11_n/'
    },


]

// introduce | about and personal info
export interface IntroduceItem {
  option: string;
  Icon: React.ElementType;
  languages?: string[];
  techRoles?: string[];
  resume?: string;
  link?: string;
}
export const INTRODUCE:IntroduceItem[] = [
    {
        option: "Software Engineer and Senior Frontend Developer",
        Icon: FaCode
    },
    {
        option: "Founder and creator of @Lokalhost.io",
        Icon: PiTerminalDuotone,
        link: "https://lokalhost-io-eta.vercel.app/"

    },
    {
      option: "Data Analyist *",
      Icon: FaCode
    },
    {
        option: "Creator of @SpanLnk",
        Icon: PiTerminalDuotone,
        link: "https://snaplnk-gold.vercel.app/"

    },
    {
        option: "Available for Remote Work @contact",
        Icon: MdWorkOutline,
        link: "/contact"
    },

    {
        option: "India Kashmir | kupwara @lolab_valley",
        Icon: IoLocation,
        link: "/lolab-valley"

    },
    {
        option: "GMT +5:30 (Remote-friendly worldwide)",
        Icon: MdPublic,
    },
    {

        option: '+91 849 197 1794',
        Icon: IoMdContact

    },
    {
        option: "hilalahmadcodedev123@gmail.com",
        Icon: MdOutlineMailOutline
    },
    {
        option: "he/him",
        Icon: CgGenderMale
    },
    {
        option: 'Download Resume',
        resume: "Hilal.pdf",
        Icon: FiDownload
    },

]

// about yourself

export const ABOUT_MYSELF = {
    heading_1: "I’m a Software Engineer and Senior Frontend Developer with a strong focus on building scalable, production-ready web and mobile applications. I specialize in modern frontend technologies, design systems, and performance-driven UI engineering.",
    heading_2: "I believe great software is built at the intersection of design, performance, and engineering discipline. I value clear communication, thoughtful architecture, and continuous learning.",
    heading_3: "Currently, I’m open to freelance and remote opportunities where I can collaborate with teams to build meaningful, high-impact products.",

    tech_experties: [
        {
            tech_name: "Frontend Developer",
            about: "Frontend Developer with 5+ years of experience crafting scalable, high-performance user interfaces. Expert in React, Next.js, TypeScript, and modern frontend architecture, focused on delivering clean, accessible, and user-centric web experiences.",
            build: [{name: "@Lokalhost.io", link: "https://localhost.io"} , {name: "@dystopian" , link: "https://dystopian.com/"} , {name: "H_11 Codex" , link: "https://github.com/Hilal-11/H_11"}, {name: "@templates", link: "https://localhost.io"}],

        },
        {
            tech_name: "Data Analyist",
            about: "Data Analyst with experience transforming raw data into meaningful insights. Skilled in data analysis, visualization, and dashboard creation to support data-driven decisions and product improvements.",
            build: [{name: "@numpy @pandas @plotly", link: "https://localhost.io"}, {name: "@projects", link: "https://localhost.io"}]

        },
        {
            tech_name: "Design Engineer",
            about: "Design Engineer known for pixel-perfect execution and strong attention to detail. Skilled in bridging design and code using Next.js, React, TypeScript, and design systems to build polished, intuitive web and mobile interfaces.",
            build: [{name: "@Lokalhost.io Designs", link: "https://localhost.io.com/designs"}]

        },
        {
            tech_name: "Backend Engineer",
            about: "Backend Engineer with solid experience building secure, scalable, and maintainable server-side systems.Proficient in REST APIs, databases, authentication, and real-time systems, focused on performance, reliability, and clean architecture.",
            build: [{name: "@full-stack kits", link: "https://localhost.io"}, {name: "@templates", link: "https://localhost.io"}, {name: "@auth kits", link: ""}]
        },
        {
            tech_name: "Full Stack Developer",
            about: "Full Stack Developer with extensive experience delivering end-to-end web applications. Skilled in designing frontend interfaces, building robust backend services, and deploying scalable systems that work seamlessly together.",
            build: [{name: "@Lokalhost.io", link: "https://localhost.io"} , {name: "@dystopian" , link: "https://dystopian.com/"} , {name: "H_11 Codex" , link: "https://github.com/Hilal-11/H_11"}, {name: "@templates", link: "https://localhost.io"}, {name: "@auth kits", link: ""} , ],
        },
        {
            tech_name: "Mobile App Developer",
            about: "Mobile App Developer experienced in building cross-platform applications using React Native. Focused on creating smooth, responsive, and production-ready mobile experiences with shared logic and consistent UI across platforms.",
            build: [{name: "@lokalhost.io react-native apps", link: "https://localhost.io"} , {name: "@lokalhost.io apps templates" , link: "https://dystopian.com/"}, {name: "@react-native elements" , link: "https://github.com/Hilal-11/H_11"}]
        }
    ]
}


export const TEMPLATES_LIST_1 = [
    {

        id: "jd743wehqr6b3qxpd0gdxhh50x7xpxk2",
        template_image: "https://res.cloudinary.com/dou5rypdf/image/upload/v1760680292/Screenshot_2025-08-14_010122_dqcw04.png",
        template_url: "https://start-up-seven-iota.vercel.app/",
        template_name: "Agency Templete PrimeDeck"
    },
    {
        id: "jd7e2jfhf8sz24xfgpech0hzzs7xpbqm",
        template_image: "https://res.cloudinary.com/dou5rypdf/image/upload/v1760680174/Screenshot_2025-08-03_230537_f6popm.png",
        template_url: "https://portfolio-templete-five.vercel.app/",
        template_name: "Your Portfolio"
    },
    {
        id: "jd72kqr9k6104ynps1vkfedfxd7xpcgy",
        template_image: "https://res.cloudinary.com/dou5rypdf/image/upload/v1760680072/IMG-20251009-WA0001_idp5je.jpg",
        template_url: "https://portfolix-two.vercel.app/",
        template_name: "Minimal Portfolio for everyone"
    },
]
export const TEMPLATES_LIST_2 = [
      {
          id: "jd72kqr9k6104ynps1vkfedfxd7xpcgy",
          template_image: "https://res.cloudinary.com/dou5rypdf/image/upload/v1760680072/IMG-20251009-WA0001_idp5je.jpg",
          template_url: "https://portfolio-pro-seven.vercel.app/",
          template_name: "Minimal Portfolio for everyone"
      },
      {
          id: "dummy_template_1",
          template_image: "https://res.cloudinary.com/dou5rypdf/image/upload/v1760680291/Screenshot_2025-08-14_010221_gfq5nj.png",
          template_url: "https://portfolio-pro-seven.vercel.app/",
          template_name: "Developer Profile"
      },
      {
          id: "dummy_template_2",
          template_image: "https://res.cloudinary.com/dou5rypdf/image/upload/v1760680065/IMG-20251008-WA0006_qk7ywz.jpg",
          template_url: "https://portfolio-pro-seven.vercel.app/",
          template_name: "Agency Templete PrimeDeck"
      },
]


// Products and projects



// tech roles

// reviews
export const REVIEWS = [
    {
        id: 1,
        username: "Umer Maqbool",
        profession: "Product Researcher",
        body: "Lokalhost delivers clean, scalable components built for real production use.",
        img: img1
    },
    {
        id: 2,
        username: "Mir Manan",
        profession: "Product Designer",
        body: "A complete ecosystem for building modern, creative digital products.",
        img: img2

    },
    {
        id: 3,
        username: "Mir Manan",
        profession: "Product Designer",
        body: "A complete ecosystem for building modern, creative digital products.",
        img: img3

    },
    {
        id: 4,
        username: "Naveed Lone",
        profession: "Software Developer",
        body: "Beautiful templates with thoughtful design and developer-friendly structure.",
        img: img4
    },
    {
        id: 5,
        username: "Asif Khan",
        profession: "Frontend Developer",
        body: "Components feel polished, flexible, and easy to integrate instantly.",
        img: img5
    },
    {
        id: 6,
        username: "Faizan Elahi",
        profession: "Frontend Engineer",
        body: "Lokalhost combines strong design sense with solid engineering practices.",
        img: img6
    },
    {
        id: 7,
        username: "Sahil Saleem",
        profession: "UI Engineer",
        body: "Pixel-perfect designs that scale beautifully across modern applications.",
        img: img7
    },
    {
        id: 8,
        username: "Abass Khan",
        profession: "Product Designer",
        body: "A complete ecosystem for building modern, creative digital products.",
        img: img8

    },
        {
        id: 9,
        username: "Parvaz Sheikh",
        profession: "Product Designer",
        body: "A complete ecosystem for building modern, creative digital products.",
        img: img9

    }
]

export const CONTRIBUTIONS_GITHUB = {
  "total": {
    "2023": 30,
    "2024": 4692,
    "2025": 2862,
    "2026": 534
  },
  "contributions": [
    {
      "date": "2026-01-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-01-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-01-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-01-04",
      "count": 1,
      "level": 1
    },
    {
      "date": "2026-01-05",
      "count": 1,
      "level": 1
    },
    {
      "date": "2026-01-06",
      "count": 34,
      "level": 4
    },
    {
      "date": "2026-01-07",
      "count": 1,
      "level": 1
    },
    {
      "date": "2026-01-08",
      "count": 24,
      "level": 3
    },
    {
      "date": "2026-01-09",
      "count": 7,
      "level": 1
    },
    {
      "date": "2026-01-10",
      "count": 8,
      "level": 1
    },
    {
      "date": "2026-01-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-01-12",
      "count": 27,
      "level": 3
    },
    {
      "date": "2026-01-13",
      "count": 27,
      "level": 3
    },
    {
      "date": "2026-01-14",
      "count": 37,
      "level": 4
    },
    {
      "date": "2026-01-15",
      "count": 1,
      "level": 1
    },
    {
      "date": "2026-01-16",
      "count": 25,
      "level": 3
    },
    {
      "date": "2026-01-17",
      "count": 13,
      "level": 2
    },
    {
      "date": "2026-01-18",
      "count": 23,
      "level": 3
    },
    {
      "date": "2026-01-19",
      "count": 5,
      "level": 1
    },
    {
      "date": "2026-01-20",
      "count": 20,
      "level": 3
    },
    {
      "date": "2026-01-21",
      "count": 22,
      "level": 3
    },
    {
      "date": "2026-01-22",
      "count": 10,
      "level": 2
    },
    {
      "date": "2026-01-23",
      "count": 3,
      "level": 1
    },
    {
      "date": "2026-01-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-01-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-01-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-01-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-01-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-01-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-01-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-01-31",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-02-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-02-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-02-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-02-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-02-05",
      "count": 18,
      "level": 2
    },
    {
      "date": "2026-02-06",
      "count": 14,
      "level": 2
    },
    {
      "date": "2026-02-07",
      "count": 12,
      "level": 2
    },
    {
      "date": "2026-02-08",
      "count": 4,
      "level": 1
    },
    {
      "date": "2026-02-09",
      "count": 6,
      "level": 1
    },
    {
      "date": "2026-02-10",
      "count": 9,
      "level": 1
    },
    {
      "date": "2026-02-11",
      "count": 2,
      "level": 1
    },
    {
      "date": "2026-02-12",
      "count": 5,
      "level": 1
    },
    {
      "date": "2026-02-13",
      "count": 19,
      "level": 3
    },
    {
      "date": "2026-02-14",
      "count": 12,
      "level": 2
    },
    {
      "date": "2026-02-15",
      "count": 9,
      "level": 1
    },
    {
      "date": "2026-02-16",
      "count": 6,
      "level": 1
    },
    {
      "date": "2026-02-17",
      "count": 12,
      "level": 2
    },
    {
      "date": "2026-02-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-02-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-02-20",
      "count": 11,
      "level": 2
    },
    {
      "date": "2026-02-21",
      "count": 12,
      "level": 2
    },
    {
      "date": "2026-02-22",
      "count": 15,
      "level": 2
    },
    {
      "date": "2026-02-23",
      "count": 7,
      "level": 1
    },
    {
      "date": "2026-02-24",
      "count": 33,
      "level": 4
    },
    {
      "date": "2026-02-25",
      "count": 2,
      "level": 1
    },
    {
      "date": "2026-02-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-02-27",
      "count": 4,
      "level": 1
    },
    {
      "date": "2026-02-28",
      "count": 1,
      "level": 1
    },
    {
      "date": "2026-03-01",
      "count": 1,
      "level": 1
    },
    {
      "date": "2026-03-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-03",
      "count": 1,
      "level": 1
    },
    {
      "date": "2026-03-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-06",
      "count": 3,
      "level": 1
    },
    {
      "date": "2026-03-07",
      "count": 1,
      "level": 1
    },
    {
      "date": "2026-03-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-16",
      "count": 26,
      "level": 3
    },
    {
      "date": "2026-03-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-03-31",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-04-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-05-31",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-06-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-07-31",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-08-31",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-09-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-10-31",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-11-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2026-12-31",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-01-01",
      "count": 7,
      "level": 1
    },
    {
      "date": "2025-01-02",
      "count": 2,
      "level": 1
    },
    {
      "date": "2025-01-03",
      "count": 6,
      "level": 1
    },
    {
      "date": "2025-01-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-01-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-01-06",
      "count": 3,
      "level": 1
    },
    {
      "date": "2025-01-07",
      "count": 15,
      "level": 1
    },
    {
      "date": "2025-01-08",
      "count": 12,
      "level": 1
    },
    {
      "date": "2025-01-09",
      "count": 15,
      "level": 1
    },
    {
      "date": "2025-01-10",
      "count": 1,
      "level": 1
    },
    {
      "date": "2025-01-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-01-12",
      "count": 14,
      "level": 1
    },
    {
      "date": "2025-01-13",
      "count": 10,
      "level": 1
    },
    {
      "date": "2025-01-14",
      "count": 5,
      "level": 1
    },
    {
      "date": "2025-01-15",
      "count": 7,
      "level": 1
    },
    {
      "date": "2025-01-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-01-17",
      "count": 8,
      "level": 1
    },
    {
      "date": "2025-01-18",
      "count": 11,
      "level": 1
    },
    {
      "date": "2025-01-19",
      "count": 8,
      "level": 1
    },
    {
      "date": "2025-01-20",
      "count": 15,
      "level": 1
    },
    {
      "date": "2025-01-21",
      "count": 7,
      "level": 1
    },
    {
      "date": "2025-01-22",
      "count": 12,
      "level": 1
    },
    {
      "date": "2025-01-23",
      "count": 7,
      "level": 1
    },
    {
      "date": "2025-01-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-01-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-01-26",
      "count": 8,
      "level": 1
    },
    {
      "date": "2025-01-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-01-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-01-29",
      "count": 14,
      "level": 1
    },
    {
      "date": "2025-01-30",
      "count": 5,
      "level": 1
    },
    {
      "date": "2025-01-31",
      "count": 8,
      "level": 1
    },
    {
      "date": "2025-02-01",
      "count": 11,
      "level": 1
    },
    {
      "date": "2025-02-02",
      "count": 2,
      "level": 1
    },
    {
      "date": "2025-02-03",
      "count": 5,
      "level": 1
    },
    {
      "date": "2025-02-04",
      "count": 3,
      "level": 1
    },
    {
      "date": "2025-02-05",
      "count": 5,
      "level": 1
    },
    {
      "date": "2025-02-06",
      "count": 8,
      "level": 1
    },
    {
      "date": "2025-02-07",
      "count": 9,
      "level": 1
    },
    {
      "date": "2025-02-08",
      "count": 2,
      "level": 1
    },
    {
      "date": "2025-02-09",
      "count": 6,
      "level": 1
    },
    {
      "date": "2025-02-10",
      "count": 1,
      "level": 1
    },
    {
      "date": "2025-02-11",
      "count": 4,
      "level": 1
    },
    {
      "date": "2025-02-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-02-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-02-14",
      "count": 1,
      "level": 1
    },
    {
      "date": "2025-02-15",
      "count": 2,
      "level": 1
    },
    {
      "date": "2025-02-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-02-17",
      "count": 2,
      "level": 1
    },
    {
      "date": "2025-02-18",
      "count": 4,
      "level": 1
    },
    {
      "date": "2025-02-19",
      "count": 1,
      "level": 1
    },
    {
      "date": "2025-02-20",
      "count": 2,
      "level": 1
    },
    {
      "date": "2025-02-21",
      "count": 2,
      "level": 1
    },
    {
      "date": "2025-02-22",
      "count": 2,
      "level": 1
    },
    {
      "date": "2025-02-23",
      "count": 1,
      "level": 1
    },
    {
      "date": "2025-02-24",
      "count": 14,
      "level": 1
    },
    {
      "date": "2025-02-25",
      "count": 5,
      "level": 1
    },
    {
      "date": "2025-02-26",
      "count": 10,
      "level": 1
    },
    {
      "date": "2025-02-27",
      "count": 5,
      "level": 1
    },
    {
      "date": "2025-02-28",
      "count": 10,
      "level": 1
    },
    {
      "date": "2025-03-01",
      "count": 2,
      "level": 1
    },
    {
      "date": "2025-03-02",
      "count": 4,
      "level": 1
    },
    {
      "date": "2025-03-03",
      "count": 9,
      "level": 1
    },
    {
      "date": "2025-03-04",
      "count": 21,
      "level": 2
    },
    {
      "date": "2025-03-05",
      "count": 6,
      "level": 1
    },
    {
      "date": "2025-03-06",
      "count": 6,
      "level": 1
    },
    {
      "date": "2025-03-07",
      "count": 15,
      "level": 1
    },
    {
      "date": "2025-03-08",
      "count": 4,
      "level": 1
    },
    {
      "date": "2025-03-09",
      "count": 8,
      "level": 1
    },
    {
      "date": "2025-03-10",
      "count": 10,
      "level": 1
    },
    {
      "date": "2025-03-11",
      "count": 14,
      "level": 1
    },
    {
      "date": "2025-03-12",
      "count": 23,
      "level": 2
    },
    {
      "date": "2025-03-13",
      "count": 9,
      "level": 1
    },
    {
      "date": "2025-03-14",
      "count": 18,
      "level": 1
    },
    {
      "date": "2025-03-15",
      "count": 16,
      "level": 1
    },
    {
      "date": "2025-03-16",
      "count": 15,
      "level": 1
    },
    {
      "date": "2025-03-17",
      "count": 15,
      "level": 1
    },
    {
      "date": "2025-03-18",
      "count": 15,
      "level": 1
    },
    {
      "date": "2025-03-19",
      "count": 24,
      "level": 2
    },
    {
      "date": "2025-03-20",
      "count": 29,
      "level": 2
    },
    {
      "date": "2025-03-21",
      "count": 7,
      "level": 1
    },
    {
      "date": "2025-03-22",
      "count": 35,
      "level": 2
    },
    {
      "date": "2025-03-23",
      "count": 25,
      "level": 2
    },
    {
      "date": "2025-03-24",
      "count": 27,
      "level": 2
    },
    {
      "date": "2025-03-25",
      "count": 15,
      "level": 1
    },
    {
      "date": "2025-03-26",
      "count": 15,
      "level": 1
    },
    {
      "date": "2025-03-27",
      "count": 3,
      "level": 1
    },
    {
      "date": "2025-03-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-03-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-03-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-03-31",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-04-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-04-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-04-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-04-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-04-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-04-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-04-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-04-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-04-09",
      "count": 10,
      "level": 1
    },
    {
      "date": "2025-04-10",
      "count": 10,
      "level": 1
    },
    {
      "date": "2025-04-11",
      "count": 24,
      "level": 2
    },
    {
      "date": "2025-04-12",
      "count": 23,
      "level": 2
    },
    {
      "date": "2025-04-13",
      "count": 3,
      "level": 1
    },
    {
      "date": "2025-04-14",
      "count": 9,
      "level": 1
    },
    {
      "date": "2025-04-15",
      "count": 6,
      "level": 1
    },
    {
      "date": "2025-04-16",
      "count": 17,
      "level": 1
    },
    {
      "date": "2025-04-17",
      "count": 11,
      "level": 1
    },
    {
      "date": "2025-04-18",
      "count": 5,
      "level": 1
    },
    {
      "date": "2025-04-19",
      "count": 13,
      "level": 1
    },
    {
      "date": "2025-04-20",
      "count": 6,
      "level": 1
    },
    {
      "date": "2025-04-21",
      "count": 4,
      "level": 1
    },
    {
      "date": "2025-04-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-04-23",
      "count": 6,
      "level": 1
    },
    {
      "date": "2025-04-24",
      "count": 11,
      "level": 1
    },
    {
      "date": "2025-04-25",
      "count": 21,
      "level": 2
    },
    {
      "date": "2025-04-26",
      "count": 16,
      "level": 1
    },
    {
      "date": "2025-04-27",
      "count": 14,
      "level": 1
    },
    {
      "date": "2025-04-28",
      "count": 24,
      "level": 2
    },
    {
      "date": "2025-04-29",
      "count": 16,
      "level": 1
    },
    {
      "date": "2025-04-30",
      "count": 9,
      "level": 1
    },
    {
      "date": "2025-05-01",
      "count": 8,
      "level": 1
    },
    {
      "date": "2025-05-02",
      "count": 2,
      "level": 1
    },
    {
      "date": "2025-05-03",
      "count": 13,
      "level": 1
    },
    {
      "date": "2025-05-04",
      "count": 4,
      "level": 1
    },
    {
      "date": "2025-05-05",
      "count": 12,
      "level": 1
    },
    {
      "date": "2025-05-06",
      "count": 14,
      "level": 1
    },
    {
      "date": "2025-05-07",
      "count": 13,
      "level": 1
    },
    {
      "date": "2025-05-08",
      "count": 8,
      "level": 1
    },
    {
      "date": "2025-05-09",
      "count": 17,
      "level": 1
    },
    {
      "date": "2025-05-10",
      "count": 10,
      "level": 1
    },
    {
      "date": "2025-05-11",
      "count": 13,
      "level": 1
    },
    {
      "date": "2025-05-12",
      "count": 12,
      "level": 1
    },
    {
      "date": "2025-05-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-05-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-05-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-05-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-05-17",
      "count": 6,
      "level": 1
    },
    {
      "date": "2025-05-18",
      "count": 1,
      "level": 1
    },
    {
      "date": "2025-05-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-05-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-05-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-05-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-05-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-05-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-05-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-05-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-05-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-05-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-05-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-05-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-05-31",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-06-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-07-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-07-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-07-03",
      "count": 4,
      "level": 1
    },
    {
      "date": "2025-07-04",
      "count": 10,
      "level": 1
    },
    {
      "date": "2025-07-05",
      "count": 6,
      "level": 1
    },
    {
      "date": "2025-07-06",
      "count": 9,
      "level": 1
    },
    {
      "date": "2025-07-07",
      "count": 9,
      "level": 1
    },
    {
      "date": "2025-07-08",
      "count": 5,
      "level": 1
    },
    {
      "date": "2025-07-09",
      "count": 12,
      "level": 1
    },
    {
      "date": "2025-07-10",
      "count": 2,
      "level": 1
    },
    {
      "date": "2025-07-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-07-12",
      "count": 5,
      "level": 1
    },
    {
      "date": "2025-07-13",
      "count": 4,
      "level": 1
    },
    {
      "date": "2025-07-14",
      "count": 1,
      "level": 1
    },
    {
      "date": "2025-07-15",
      "count": 15,
      "level": 1
    },
    {
      "date": "2025-07-16",
      "count": 6,
      "level": 1
    },
    {
      "date": "2025-07-17",
      "count": 8,
      "level": 1
    },
    {
      "date": "2025-07-18",
      "count": 2,
      "level": 1
    },
    {
      "date": "2025-07-19",
      "count": 7,
      "level": 1
    },
    {
      "date": "2025-07-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-07-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-07-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-07-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-07-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-07-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-07-26",
      "count": 3,
      "level": 1
    },
    {
      "date": "2025-07-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-07-28",
      "count": 11,
      "level": 1
    },
    {
      "date": "2025-07-29",
      "count": 9,
      "level": 1
    },
    {
      "date": "2025-07-30",
      "count": 10,
      "level": 1
    },
    {
      "date": "2025-07-31",
      "count": 19,
      "level": 2
    },
    {
      "date": "2025-08-01",
      "count": 19,
      "level": 2
    },
    {
      "date": "2025-08-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-08-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-08-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-08-05",
      "count": 10,
      "level": 1
    },
    {
      "date": "2025-08-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-08-07",
      "count": 30,
      "level": 2
    },
    {
      "date": "2025-08-08",
      "count": 45,
      "level": 3
    },
    {
      "date": "2025-08-09",
      "count": 28,
      "level": 2
    },
    {
      "date": "2025-08-10",
      "count": 4,
      "level": 1
    },
    {
      "date": "2025-08-11",
      "count": 1,
      "level": 1
    },
    {
      "date": "2025-08-12",
      "count": 18,
      "level": 1
    },
    {
      "date": "2025-08-13",
      "count": 24,
      "level": 2
    },
    {
      "date": "2025-08-14",
      "count": 67,
      "level": 4
    },
    {
      "date": "2025-08-15",
      "count": 57,
      "level": 4
    },
    {
      "date": "2025-08-16",
      "count": 70,
      "level": 4
    },
    {
      "date": "2025-08-17",
      "count": 60,
      "level": 4
    },
    {
      "date": "2025-08-18",
      "count": 8,
      "level": 1
    },
    {
      "date": "2025-08-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-08-20",
      "count": 10,
      "level": 1
    },
    {
      "date": "2025-08-21",
      "count": 16,
      "level": 1
    },
    {
      "date": "2025-08-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-08-23",
      "count": 13,
      "level": 1
    },
    {
      "date": "2025-08-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-08-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-08-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-08-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-08-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-08-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-08-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-08-31",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-09-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-09-02",
      "count": 13,
      "level": 1
    },
    {
      "date": "2025-09-03",
      "count": 7,
      "level": 1
    },
    {
      "date": "2025-09-04",
      "count": 10,
      "level": 1
    },
    {
      "date": "2025-09-05",
      "count": 72,
      "level": 4
    },
    {
      "date": "2025-09-06",
      "count": 18,
      "level": 1
    },
    {
      "date": "2025-09-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-09-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-09-09",
      "count": 2,
      "level": 1
    },
    {
      "date": "2025-09-10",
      "count": 11,
      "level": 1
    },
    {
      "date": "2025-09-11",
      "count": 20,
      "level": 2
    },
    {
      "date": "2025-09-12",
      "count": 12,
      "level": 1
    },
    {
      "date": "2025-09-13",
      "count": 24,
      "level": 2
    },
    {
      "date": "2025-09-14",
      "count": 18,
      "level": 1
    },
    {
      "date": "2025-09-15",
      "count": 21,
      "level": 2
    },
    {
      "date": "2025-09-16",
      "count": 18,
      "level": 1
    },
    {
      "date": "2025-09-17",
      "count": 9,
      "level": 1
    },
    {
      "date": "2025-09-18",
      "count": 2,
      "level": 1
    },
    {
      "date": "2025-09-19",
      "count": 32,
      "level": 2
    },
    {
      "date": "2025-09-20",
      "count": 16,
      "level": 1
    },
    {
      "date": "2025-09-21",
      "count": 9,
      "level": 1
    },
    {
      "date": "2025-09-22",
      "count": 14,
      "level": 1
    },
    {
      "date": "2025-09-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-09-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-09-25",
      "count": 27,
      "level": 2
    },
    {
      "date": "2025-09-26",
      "count": 2,
      "level": 1
    },
    {
      "date": "2025-09-27",
      "count": 1,
      "level": 1
    },
    {
      "date": "2025-09-28",
      "count": 22,
      "level": 2
    },
    {
      "date": "2025-09-29",
      "count": 5,
      "level": 1
    },
    {
      "date": "2025-09-30",
      "count": 4,
      "level": 1
    },
    {
      "date": "2025-10-01",
      "count": 11,
      "level": 1
    },
    {
      "date": "2025-10-02",
      "count": 8,
      "level": 1
    },
    {
      "date": "2025-10-03",
      "count": 8,
      "level": 1
    },
    {
      "date": "2025-10-04",
      "count": 17,
      "level": 1
    },
    {
      "date": "2025-10-05",
      "count": 21,
      "level": 2
    },
    {
      "date": "2025-10-06",
      "count": 14,
      "level": 1
    },
    {
      "date": "2025-10-07",
      "count": 7,
      "level": 1
    },
    {
      "date": "2025-10-08",
      "count": 4,
      "level": 1
    },
    {
      "date": "2025-10-09",
      "count": 10,
      "level": 1
    },
    {
      "date": "2025-10-10",
      "count": 11,
      "level": 1
    },
    {
      "date": "2025-10-11",
      "count": 8,
      "level": 1
    },
    {
      "date": "2025-10-12",
      "count": 11,
      "level": 1
    },
    {
      "date": "2025-10-13",
      "count": 9,
      "level": 1
    },
    {
      "date": "2025-10-14",
      "count": 2,
      "level": 1
    },
    {
      "date": "2025-10-15",
      "count": 2,
      "level": 1
    },
    {
      "date": "2025-10-16",
      "count": 1,
      "level": 1
    },
    {
      "date": "2025-10-17",
      "count": 3,
      "level": 1
    },
    {
      "date": "2025-10-18",
      "count": 3,
      "level": 1
    },
    {
      "date": "2025-10-19",
      "count": 74,
      "level": 4
    },
    {
      "date": "2025-10-20",
      "count": 1,
      "level": 1
    },
    {
      "date": "2025-10-21",
      "count": 2,
      "level": 1
    },
    {
      "date": "2025-10-22",
      "count": 13,
      "level": 1
    },
    {
      "date": "2025-10-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-10-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-10-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-10-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-10-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-10-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-10-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-10-30",
      "count": 8,
      "level": 1
    },
    {
      "date": "2025-10-31",
      "count": 10,
      "level": 1
    },
    {
      "date": "2025-11-01",
      "count": 14,
      "level": 1
    },
    {
      "date": "2025-11-02",
      "count": 23,
      "level": 2
    },
    {
      "date": "2025-11-03",
      "count": 4,
      "level": 1
    },
    {
      "date": "2025-11-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-11-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-11-06",
      "count": 4,
      "level": 1
    },
    {
      "date": "2025-11-07",
      "count": 30,
      "level": 2
    },
    {
      "date": "2025-11-08",
      "count": 27,
      "level": 2
    },
    {
      "date": "2025-11-09",
      "count": 6,
      "level": 1
    },
    {
      "date": "2025-11-10",
      "count": 7,
      "level": 1
    },
    {
      "date": "2025-11-11",
      "count": 36,
      "level": 2
    },
    {
      "date": "2025-11-12",
      "count": 18,
      "level": 1
    },
    {
      "date": "2025-11-13",
      "count": 6,
      "level": 1
    },
    {
      "date": "2025-11-14",
      "count": 9,
      "level": 1
    },
    {
      "date": "2025-11-15",
      "count": 1,
      "level": 1
    },
    {
      "date": "2025-11-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-11-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-11-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-11-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-11-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-11-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-11-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-11-23",
      "count": 2,
      "level": 1
    },
    {
      "date": "2025-11-24",
      "count": 3,
      "level": 1
    },
    {
      "date": "2025-11-25",
      "count": 3,
      "level": 1
    },
    {
      "date": "2025-11-26",
      "count": 3,
      "level": 1
    },
    {
      "date": "2025-11-27",
      "count": 2,
      "level": 1
    },
    {
      "date": "2025-11-28",
      "count": 24,
      "level": 2
    },
    {
      "date": "2025-11-29",
      "count": 38,
      "level": 3
    },
    {
      "date": "2025-11-30",
      "count": 5,
      "level": 1
    },
    {
      "date": "2025-12-01",
      "count": 7,
      "level": 1
    },
    {
      "date": "2025-12-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-12-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-12-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-12-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-12-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-12-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-12-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-12-09",
      "count": 16,
      "level": 1
    },
    {
      "date": "2025-12-10",
      "count": 19,
      "level": 2
    },
    {
      "date": "2025-12-11",
      "count": 5,
      "level": 1
    },
    {
      "date": "2025-12-12",
      "count": 4,
      "level": 1
    },
    {
      "date": "2025-12-13",
      "count": 4,
      "level": 1
    },
    {
      "date": "2025-12-14",
      "count": 10,
      "level": 1
    },
    {
      "date": "2025-12-15",
      "count": 23,
      "level": 2
    },
    {
      "date": "2025-12-16",
      "count": 9,
      "level": 1
    },
    {
      "date": "2025-12-17",
      "count": 12,
      "level": 1
    },
    {
      "date": "2025-12-18",
      "count": 18,
      "level": 1
    },
    {
      "date": "2025-12-19",
      "count": 4,
      "level": 1
    },
    {
      "date": "2025-12-20",
      "count": 4,
      "level": 1
    },
    {
      "date": "2025-12-21",
      "count": 14,
      "level": 1
    },
    {
      "date": "2025-12-22",
      "count": 16,
      "level": 1
    },
    {
      "date": "2025-12-23",
      "count": 15,
      "level": 1
    },
    {
      "date": "2025-12-24",
      "count": 32,
      "level": 2
    },
    {
      "date": "2025-12-25",
      "count": 3,
      "level": 1
    },
    {
      "date": "2025-12-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-12-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-12-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-12-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-12-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2025-12-31",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-01-01",
      "count": 11,
      "level": 1
    },
    {
      "date": "2024-01-02",
      "count": 29,
      "level": 3
    },
    {
      "date": "2024-01-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-01-04",
      "count": 1,
      "level": 1
    },
    {
      "date": "2024-01-05",
      "count": 15,
      "level": 2
    },
    {
      "date": "2024-01-06",
      "count": 36,
      "level": 3
    },
    {
      "date": "2024-01-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-01-08",
      "count": 34,
      "level": 3
    },
    {
      "date": "2024-01-09",
      "count": 4,
      "level": 1
    },
    {
      "date": "2024-01-10",
      "count": 16,
      "level": 2
    },
    {
      "date": "2024-01-11",
      "count": 25,
      "level": 3
    },
    {
      "date": "2024-01-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-01-13",
      "count": 11,
      "level": 1
    },
    {
      "date": "2024-01-14",
      "count": 4,
      "level": 1
    },
    {
      "date": "2024-01-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-01-16",
      "count": 31,
      "level": 3
    },
    {
      "date": "2024-01-17",
      "count": 18,
      "level": 2
    },
    {
      "date": "2024-01-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-01-19",
      "count": 14,
      "level": 2
    },
    {
      "date": "2024-01-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-01-21",
      "count": 31,
      "level": 3
    },
    {
      "date": "2024-01-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-01-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-01-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-01-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-01-26",
      "count": 5,
      "level": 1
    },
    {
      "date": "2024-01-27",
      "count": 21,
      "level": 2
    },
    {
      "date": "2024-01-28",
      "count": 8,
      "level": 1
    },
    {
      "date": "2024-01-29",
      "count": 14,
      "level": 2
    },
    {
      "date": "2024-01-30",
      "count": 24,
      "level": 2
    },
    {
      "date": "2024-01-31",
      "count": 20,
      "level": 2
    },
    {
      "date": "2024-02-01",
      "count": 18,
      "level": 2
    },
    {
      "date": "2024-02-02",
      "count": 34,
      "level": 3
    },
    {
      "date": "2024-02-03",
      "count": 19,
      "level": 2
    },
    {
      "date": "2024-02-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-02-05",
      "count": 17,
      "level": 2
    },
    {
      "date": "2024-02-06",
      "count": 48,
      "level": 4
    },
    {
      "date": "2024-02-07",
      "count": 21,
      "level": 2
    },
    {
      "date": "2024-02-08",
      "count": 19,
      "level": 2
    },
    {
      "date": "2024-02-09",
      "count": 12,
      "level": 1
    },
    {
      "date": "2024-02-10",
      "count": 13,
      "level": 2
    },
    {
      "date": "2024-02-11",
      "count": 32,
      "level": 3
    },
    {
      "date": "2024-02-12",
      "count": 19,
      "level": 2
    },
    {
      "date": "2024-02-13",
      "count": 11,
      "level": 1
    },
    {
      "date": "2024-02-14",
      "count": 5,
      "level": 1
    },
    {
      "date": "2024-02-15",
      "count": 34,
      "level": 3
    },
    {
      "date": "2024-02-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-02-17",
      "count": 25,
      "level": 3
    },
    {
      "date": "2024-02-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-02-19",
      "count": 25,
      "level": 3
    },
    {
      "date": "2024-02-20",
      "count": 26,
      "level": 3
    },
    {
      "date": "2024-02-21",
      "count": 3,
      "level": 1
    },
    {
      "date": "2024-02-22",
      "count": 19,
      "level": 2
    },
    {
      "date": "2024-02-23",
      "count": 29,
      "level": 3
    },
    {
      "date": "2024-02-24",
      "count": 20,
      "level": 2
    },
    {
      "date": "2024-02-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-02-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-02-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-02-28",
      "count": 24,
      "level": 2
    },
    {
      "date": "2024-02-29",
      "count": 25,
      "level": 3
    },
    {
      "date": "2024-03-01",
      "count": 19,
      "level": 2
    },
    {
      "date": "2024-03-02",
      "count": 5,
      "level": 1
    },
    {
      "date": "2024-03-03",
      "count": 3,
      "level": 1
    },
    {
      "date": "2024-03-04",
      "count": 25,
      "level": 3
    },
    {
      "date": "2024-03-05",
      "count": 5,
      "level": 1
    },
    {
      "date": "2024-03-06",
      "count": 7,
      "level": 1
    },
    {
      "date": "2024-03-07",
      "count": 14,
      "level": 2
    },
    {
      "date": "2024-03-08",
      "count": 8,
      "level": 1
    },
    {
      "date": "2024-03-09",
      "count": 15,
      "level": 2
    },
    {
      "date": "2024-03-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-03-11",
      "count": 15,
      "level": 2
    },
    {
      "date": "2024-03-12",
      "count": 24,
      "level": 2
    },
    {
      "date": "2024-03-13",
      "count": 34,
      "level": 3
    },
    {
      "date": "2024-03-14",
      "count": 12,
      "level": 1
    },
    {
      "date": "2024-03-15",
      "count": 24,
      "level": 2
    },
    {
      "date": "2024-03-16",
      "count": 27,
      "level": 3
    },
    {
      "date": "2024-03-17",
      "count": 20,
      "level": 2
    },
    {
      "date": "2024-03-18",
      "count": 28,
      "level": 3
    },
    {
      "date": "2024-03-19",
      "count": 27,
      "level": 3
    },
    {
      "date": "2024-03-20",
      "count": 26,
      "level": 3
    },
    {
      "date": "2024-03-21",
      "count": 22,
      "level": 2
    },
    {
      "date": "2024-03-22",
      "count": 22,
      "level": 2
    },
    {
      "date": "2024-03-23",
      "count": 1,
      "level": 1
    },
    {
      "date": "2024-03-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-03-25",
      "count": 8,
      "level": 1
    },
    {
      "date": "2024-03-26",
      "count": 12,
      "level": 1
    },
    {
      "date": "2024-03-27",
      "count": 20,
      "level": 2
    },
    {
      "date": "2024-03-28",
      "count": 35,
      "level": 3
    },
    {
      "date": "2024-03-29",
      "count": 19,
      "level": 2
    },
    {
      "date": "2024-03-30",
      "count": 6,
      "level": 1
    },
    {
      "date": "2024-03-31",
      "count": 31,
      "level": 3
    },
    {
      "date": "2024-04-01",
      "count": 4,
      "level": 1
    },
    {
      "date": "2024-04-02",
      "count": 34,
      "level": 3
    },
    {
      "date": "2024-04-03",
      "count": 20,
      "level": 2
    },
    {
      "date": "2024-04-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-04-05",
      "count": 8,
      "level": 1
    },
    {
      "date": "2024-04-06",
      "count": 34,
      "level": 3
    },
    {
      "date": "2024-04-07",
      "count": 23,
      "level": 2
    },
    {
      "date": "2024-04-08",
      "count": 17,
      "level": 2
    },
    {
      "date": "2024-04-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-04-10",
      "count": 6,
      "level": 1
    },
    {
      "date": "2024-04-11",
      "count": 20,
      "level": 2
    },
    {
      "date": "2024-04-12",
      "count": 20,
      "level": 2
    },
    {
      "date": "2024-04-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-04-14",
      "count": 23,
      "level": 2
    },
    {
      "date": "2024-04-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-04-16",
      "count": 29,
      "level": 3
    },
    {
      "date": "2024-04-17",
      "count": 6,
      "level": 1
    },
    {
      "date": "2024-04-18",
      "count": 21,
      "level": 2
    },
    {
      "date": "2024-04-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-04-20",
      "count": 14,
      "level": 2
    },
    {
      "date": "2024-04-21",
      "count": 7,
      "level": 1
    },
    {
      "date": "2024-04-22",
      "count": 27,
      "level": 3
    },
    {
      "date": "2024-04-23",
      "count": 14,
      "level": 2
    },
    {
      "date": "2024-04-24",
      "count": 4,
      "level": 1
    },
    {
      "date": "2024-04-25",
      "count": 4,
      "level": 1
    },
    {
      "date": "2024-04-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-04-27",
      "count": 12,
      "level": 1
    },
    {
      "date": "2024-04-28",
      "count": 1,
      "level": 1
    },
    {
      "date": "2024-04-29",
      "count": 26,
      "level": 3
    },
    {
      "date": "2024-04-30",
      "count": 11,
      "level": 1
    },
    {
      "date": "2024-05-01",
      "count": 19,
      "level": 2
    },
    {
      "date": "2024-05-02",
      "count": 26,
      "level": 3
    },
    {
      "date": "2024-05-03",
      "count": 9,
      "level": 1
    },
    {
      "date": "2024-05-04",
      "count": 34,
      "level": 3
    },
    {
      "date": "2024-05-05",
      "count": 32,
      "level": 3
    },
    {
      "date": "2024-05-06",
      "count": 10,
      "level": 1
    },
    {
      "date": "2024-05-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-05-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-05-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-05-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-05-11",
      "count": 7,
      "level": 1
    },
    {
      "date": "2024-05-12",
      "count": 26,
      "level": 3
    },
    {
      "date": "2024-05-13",
      "count": 12,
      "level": 1
    },
    {
      "date": "2024-05-14",
      "count": 10,
      "level": 1
    },
    {
      "date": "2024-05-15",
      "count": 13,
      "level": 2
    },
    {
      "date": "2024-05-16",
      "count": 16,
      "level": 2
    },
    {
      "date": "2024-05-17",
      "count": 27,
      "level": 3
    },
    {
      "date": "2024-05-18",
      "count": 28,
      "level": 3
    },
    {
      "date": "2024-05-19",
      "count": 2,
      "level": 1
    },
    {
      "date": "2024-05-20",
      "count": 33,
      "level": 3
    },
    {
      "date": "2024-05-21",
      "count": 15,
      "level": 2
    },
    {
      "date": "2024-05-22",
      "count": 15,
      "level": 2
    },
    {
      "date": "2024-05-23",
      "count": 2,
      "level": 1
    },
    {
      "date": "2024-05-24",
      "count": 13,
      "level": 2
    },
    {
      "date": "2024-05-25",
      "count": 19,
      "level": 2
    },
    {
      "date": "2024-05-26",
      "count": 4,
      "level": 1
    },
    {
      "date": "2024-05-27",
      "count": 19,
      "level": 2
    },
    {
      "date": "2024-05-28",
      "count": 14,
      "level": 2
    },
    {
      "date": "2024-05-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-05-30",
      "count": 14,
      "level": 2
    },
    {
      "date": "2024-05-31",
      "count": 27,
      "level": 3
    },
    {
      "date": "2024-06-01",
      "count": 8,
      "level": 1
    },
    {
      "date": "2024-06-02",
      "count": 20,
      "level": 2
    },
    {
      "date": "2024-06-03",
      "count": 16,
      "level": 2
    },
    {
      "date": "2024-06-04",
      "count": 13,
      "level": 2
    },
    {
      "date": "2024-06-05",
      "count": 27,
      "level": 3
    },
    {
      "date": "2024-06-06",
      "count": 6,
      "level": 1
    },
    {
      "date": "2024-06-07",
      "count": 33,
      "level": 3
    },
    {
      "date": "2024-06-08",
      "count": 8,
      "level": 1
    },
    {
      "date": "2024-06-09",
      "count": 1,
      "level": 1
    },
    {
      "date": "2024-06-10",
      "count": 26,
      "level": 3
    },
    {
      "date": "2024-06-11",
      "count": 1,
      "level": 1
    },
    {
      "date": "2024-06-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-06-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-06-14",
      "count": 20,
      "level": 2
    },
    {
      "date": "2024-06-15",
      "count": 9,
      "level": 1
    },
    {
      "date": "2024-06-16",
      "count": 15,
      "level": 2
    },
    {
      "date": "2024-06-17",
      "count": 26,
      "level": 3
    },
    {
      "date": "2024-06-18",
      "count": 3,
      "level": 1
    },
    {
      "date": "2024-06-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-06-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-06-21",
      "count": 11,
      "level": 1
    },
    {
      "date": "2024-06-22",
      "count": 26,
      "level": 3
    },
    {
      "date": "2024-06-23",
      "count": 19,
      "level": 2
    },
    {
      "date": "2024-06-24",
      "count": 21,
      "level": 2
    },
    {
      "date": "2024-06-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-06-26",
      "count": 28,
      "level": 3
    },
    {
      "date": "2024-06-27",
      "count": 34,
      "level": 3
    },
    {
      "date": "2024-06-28",
      "count": 4,
      "level": 1
    },
    {
      "date": "2024-06-29",
      "count": 14,
      "level": 2
    },
    {
      "date": "2024-06-30",
      "count": 14,
      "level": 2
    },
    {
      "date": "2024-07-01",
      "count": 19,
      "level": 2
    },
    {
      "date": "2024-07-02",
      "count": 7,
      "level": 1
    },
    {
      "date": "2024-07-03",
      "count": 34,
      "level": 3
    },
    {
      "date": "2024-07-04",
      "count": 31,
      "level": 3
    },
    {
      "date": "2024-07-05",
      "count": 14,
      "level": 2
    },
    {
      "date": "2024-07-06",
      "count": 35,
      "level": 3
    },
    {
      "date": "2024-07-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-07-08",
      "count": 2,
      "level": 1
    },
    {
      "date": "2024-07-09",
      "count": 1,
      "level": 1
    },
    {
      "date": "2024-07-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-07-11",
      "count": 21,
      "level": 2
    },
    {
      "date": "2024-07-12",
      "count": 2,
      "level": 1
    },
    {
      "date": "2024-07-13",
      "count": 26,
      "level": 3
    },
    {
      "date": "2024-07-14",
      "count": 16,
      "level": 2
    },
    {
      "date": "2024-07-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-07-16",
      "count": 2,
      "level": 1
    },
    {
      "date": "2024-07-17",
      "count": 16,
      "level": 2
    },
    {
      "date": "2024-07-18",
      "count": 33,
      "level": 3
    },
    {
      "date": "2024-07-19",
      "count": 1,
      "level": 1
    },
    {
      "date": "2024-07-20",
      "count": 28,
      "level": 3
    },
    {
      "date": "2024-07-21",
      "count": 9,
      "level": 1
    },
    {
      "date": "2024-07-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-07-23",
      "count": 4,
      "level": 1
    },
    {
      "date": "2024-07-24",
      "count": 33,
      "level": 3
    },
    {
      "date": "2024-07-25",
      "count": 34,
      "level": 3
    },
    {
      "date": "2024-07-26",
      "count": 12,
      "level": 1
    },
    {
      "date": "2024-07-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-07-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-07-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-07-30",
      "count": 16,
      "level": 2
    },
    {
      "date": "2024-07-31",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-08-01",
      "count": 17,
      "level": 2
    },
    {
      "date": "2024-08-02",
      "count": 28,
      "level": 3
    },
    {
      "date": "2024-08-03",
      "count": 5,
      "level": 1
    },
    {
      "date": "2024-08-04",
      "count": 8,
      "level": 1
    },
    {
      "date": "2024-08-05",
      "count": 17,
      "level": 2
    },
    {
      "date": "2024-08-06",
      "count": 31,
      "level": 3
    },
    {
      "date": "2024-08-07",
      "count": 7,
      "level": 1
    },
    {
      "date": "2024-08-08",
      "count": 15,
      "level": 2
    },
    {
      "date": "2024-08-09",
      "count": 12,
      "level": 1
    },
    {
      "date": "2024-08-10",
      "count": 17,
      "level": 2
    },
    {
      "date": "2024-08-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-08-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-08-13",
      "count": 35,
      "level": 3
    },
    {
      "date": "2024-08-14",
      "count": 25,
      "level": 3
    },
    {
      "date": "2024-08-15",
      "count": 32,
      "level": 3
    },
    {
      "date": "2024-08-16",
      "count": 9,
      "level": 1
    },
    {
      "date": "2024-08-17",
      "count": 8,
      "level": 1
    },
    {
      "date": "2024-08-18",
      "count": 34,
      "level": 3
    },
    {
      "date": "2024-08-19",
      "count": 31,
      "level": 3
    },
    {
      "date": "2024-08-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-08-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-08-22",
      "count": 25,
      "level": 3
    },
    {
      "date": "2024-08-23",
      "count": 1,
      "level": 1
    },
    {
      "date": "2024-08-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-08-25",
      "count": 18,
      "level": 2
    },
    {
      "date": "2024-08-26",
      "count": 1,
      "level": 1
    },
    {
      "date": "2024-08-27",
      "count": 25,
      "level": 3
    },
    {
      "date": "2024-08-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-08-29",
      "count": 20,
      "level": 2
    },
    {
      "date": "2024-08-30",
      "count": 36,
      "level": 3
    },
    {
      "date": "2024-08-31",
      "count": 4,
      "level": 1
    },
    {
      "date": "2024-09-01",
      "count": 10,
      "level": 1
    },
    {
      "date": "2024-09-02",
      "count": 6,
      "level": 1
    },
    {
      "date": "2024-09-03",
      "count": 35,
      "level": 3
    },
    {
      "date": "2024-09-04",
      "count": 16,
      "level": 2
    },
    {
      "date": "2024-09-05",
      "count": 8,
      "level": 1
    },
    {
      "date": "2024-09-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-09-07",
      "count": 22,
      "level": 2
    },
    {
      "date": "2024-09-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-09-09",
      "count": 28,
      "level": 3
    },
    {
      "date": "2024-09-10",
      "count": 33,
      "level": 3
    },
    {
      "date": "2024-09-11",
      "count": 36,
      "level": 3
    },
    {
      "date": "2024-09-12",
      "count": 9,
      "level": 1
    },
    {
      "date": "2024-09-13",
      "count": 32,
      "level": 3
    },
    {
      "date": "2024-09-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-09-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-09-16",
      "count": 2,
      "level": 1
    },
    {
      "date": "2024-09-17",
      "count": 25,
      "level": 3
    },
    {
      "date": "2024-09-18",
      "count": 18,
      "level": 2
    },
    {
      "date": "2024-09-19",
      "count": 29,
      "level": 3
    },
    {
      "date": "2024-09-20",
      "count": 13,
      "level": 2
    },
    {
      "date": "2024-09-21",
      "count": 14,
      "level": 2
    },
    {
      "date": "2024-09-22",
      "count": 36,
      "level": 3
    },
    {
      "date": "2024-09-23",
      "count": 11,
      "level": 1
    },
    {
      "date": "2024-09-24",
      "count": 27,
      "level": 3
    },
    {
      "date": "2024-09-25",
      "count": 2,
      "level": 1
    },
    {
      "date": "2024-09-26",
      "count": 25,
      "level": 3
    },
    {
      "date": "2024-09-27",
      "count": 26,
      "level": 3
    },
    {
      "date": "2024-09-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-09-29",
      "count": 1,
      "level": 1
    },
    {
      "date": "2024-09-30",
      "count": 9,
      "level": 1
    },
    {
      "date": "2024-10-01",
      "count": 33,
      "level": 3
    },
    {
      "date": "2024-10-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-10-03",
      "count": 28,
      "level": 3
    },
    {
      "date": "2024-10-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-10-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-10-06",
      "count": 11,
      "level": 1
    },
    {
      "date": "2024-10-07",
      "count": 30,
      "level": 3
    },
    {
      "date": "2024-10-08",
      "count": 21,
      "level": 2
    },
    {
      "date": "2024-10-09",
      "count": 3,
      "level": 1
    },
    {
      "date": "2024-10-10",
      "count": 35,
      "level": 3
    },
    {
      "date": "2024-10-11",
      "count": 25,
      "level": 3
    },
    {
      "date": "2024-10-12",
      "count": 17,
      "level": 2
    },
    {
      "date": "2024-10-13",
      "count": 30,
      "level": 3
    },
    {
      "date": "2024-10-14",
      "count": 5,
      "level": 1
    },
    {
      "date": "2024-10-15",
      "count": 26,
      "level": 3
    },
    {
      "date": "2024-10-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-10-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-10-18",
      "count": 20,
      "level": 2
    },
    {
      "date": "2024-10-19",
      "count": 18,
      "level": 2
    },
    {
      "date": "2024-10-20",
      "count": 27,
      "level": 3
    },
    {
      "date": "2024-10-21",
      "count": 2,
      "level": 1
    },
    {
      "date": "2024-10-22",
      "count": 3,
      "level": 1
    },
    {
      "date": "2024-10-23",
      "count": 28,
      "level": 3
    },
    {
      "date": "2024-10-24",
      "count": 21,
      "level": 2
    },
    {
      "date": "2024-10-25",
      "count": 3,
      "level": 1
    },
    {
      "date": "2024-10-26",
      "count": 23,
      "level": 2
    },
    {
      "date": "2024-10-27",
      "count": 10,
      "level": 1
    },
    {
      "date": "2024-10-28",
      "count": 6,
      "level": 1
    },
    {
      "date": "2024-10-29",
      "count": 19,
      "level": 2
    },
    {
      "date": "2024-10-30",
      "count": 6,
      "level": 1
    },
    {
      "date": "2024-10-31",
      "count": 2,
      "level": 1
    },
    {
      "date": "2024-11-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-11-02",
      "count": 26,
      "level": 3
    },
    {
      "date": "2024-11-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-11-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-11-05",
      "count": 16,
      "level": 2
    },
    {
      "date": "2024-11-06",
      "count": 29,
      "level": 3
    },
    {
      "date": "2024-11-07",
      "count": 30,
      "level": 3
    },
    {
      "date": "2024-11-08",
      "count": 6,
      "level": 1
    },
    {
      "date": "2024-11-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-11-10",
      "count": 31,
      "level": 3
    },
    {
      "date": "2024-11-11",
      "count": 28,
      "level": 3
    },
    {
      "date": "2024-11-12",
      "count": 11,
      "level": 1
    },
    {
      "date": "2024-11-13",
      "count": 22,
      "level": 2
    },
    {
      "date": "2024-11-14",
      "count": 9,
      "level": 1
    },
    {
      "date": "2024-11-15",
      "count": 25,
      "level": 3
    },
    {
      "date": "2024-11-16",
      "count": 1,
      "level": 1
    },
    {
      "date": "2024-11-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-11-18",
      "count": 18,
      "level": 2
    },
    {
      "date": "2024-11-19",
      "count": 29,
      "level": 3
    },
    {
      "date": "2024-11-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-11-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-11-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-11-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-11-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-11-25",
      "count": 7,
      "level": 1
    },
    {
      "date": "2024-11-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-11-27",
      "count": 2,
      "level": 1
    },
    {
      "date": "2024-11-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-11-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-11-30",
      "count": 1,
      "level": 1
    },
    {
      "date": "2024-12-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-17",
      "count": 1,
      "level": 1
    },
    {
      "date": "2024-12-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2024-12-31",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-01-31",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-02-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-03-31",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-04-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-05-31",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-06-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-29",
      "count": 2,
      "level": 1
    },
    {
      "date": "2023-07-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-07-31",
      "count": 4,
      "level": 2
    },
    {
      "date": "2023-08-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-02",
      "count": 1,
      "level": 1
    },
    {
      "date": "2023-08-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-08",
      "count": 6,
      "level": 3
    },
    {
      "date": "2023-08-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-08-31",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-24",
      "count": 8,
      "level": 4
    },
    {
      "date": "2023-09-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-09-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-01",
      "count": 2,
      "level": 1
    },
    {
      "date": "2023-10-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-10-31",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-04",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-05",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-10",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-19",
      "count": 1,
      "level": 1
    },
    {
      "date": "2023-11-20",
      "count": 1,
      "level": 1
    },
    {
      "date": "2023-11-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-23",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-11-30",
      "count": 1,
      "level": 1
    },
    {
      "date": "2023-12-01",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-02",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-03",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-04",
      "count": 1,
      "level": 1
    },
    {
      "date": "2023-12-05",
      "count": 1,
      "level": 1
    },
    {
      "date": "2023-12-06",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-07",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-08",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-09",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-10",
      "count": 1,
      "level": 1
    },
    {
      "date": "2023-12-11",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-12",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-13",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-14",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-15",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-16",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-17",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-18",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-19",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-20",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-21",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-22",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-23",
      "count": 1,
      "level": 1
    },
    {
      "date": "2023-12-24",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-25",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-26",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-27",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-28",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-29",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-30",
      "count": 0,
      "level": 0
    },
    {
      "date": "2023-12-31",
      "count": 0,
      "level": 0
    }
  ]

}

export const GITHHUB_REPOSITORIES = [
    {
        id: 1131548972,
        name: "H_11",
        full_name: "Hilal-11/H_11",
        username: "Hilal-11",
        html_url: "https://github.com/Hilal-11/H_11",
        description: "H_11 a moder minimal, pixel-perfect dev portfolio.",
        languages:["TypeScript", "JavaScript", "CSS"],
        created_at: "2026-01-10T08:22:51Z",
        updated_at: "2026-01-10T18:09:43Z",
        pushed_at: "2026-01-10T18:09:40Z",
        visibility: "public",
    },
    {
        id: 1076769926,
        node_id: "R_kgDOQC40hg",
        name: "Shadify.ui.com",
        full_name: "Hilal-11/Shadify.ui.com",
        languages:["TypeScript", "JavaScript", "MDX", "CSS"],
        html_url: "https://github.com/Hilal-11/Shadify.ui.com",
        description: "Shadify is a modern component librarry, not only but it's a Templete selling platform, for startups, businesses, individuals.",
        created_at: "2025-10-15T10:15:31Z",
        updated_at: "2026-01-08T23:38:46Z",
        pushed_at: "2026-01-08T23:38:43Z",
    },
    {
        "id": 1064886146,
        "name": "CodingLab",
        "full_name": "Hilal-11/CodingLab",
        languages:["TypeScript", "JavaScript", "C/C++"],
        html_url: "https://github.com/Hilal-11/CodingLab",
        description: "Shadify is a modern component librarry, not only but it's a Templete selling platform, for startups, businesses, individuals.",
        "created_at": "2025-09-26T17:52:25Z",
        "updated_at": "2025-12-17T17:05:23Z",
        "pushed_at": "2025-12-17T17:05:19Z",
    },
    {
        "id": 968594005,
        "name": "Google-Keep",
        "full_name": "Hilal-11/Google-Keep",
        languages:["TypeScript", "JavaScript", "MDX", "Tailwind"],
        "html_url": "https://github.com/Hilal-11/Google-Keep",
        "description": "Clone Google Keep, using MERN tech stack",
        "created_at": "2025-04-18T11:15:06Z",
        "updated_at": "2025-12-10T16:08:48Z",
        "pushed_at": "2025-12-10T16:08:44Z",
    },
    {
        "id": 1095210437,
        "name": "Cross-Platfrom-Mobile-Application-",
        "full_name": "Hilal-11/Cross-Platfrom-Mobile-Application-",
        languages:["TypeScript", "JavaScript"],
        "html_url": "https://github.com/Hilal-11/Cross-Platfrom-Mobile-Application-",
        "description": "mobile application development using react native and flutter",
        "created_at": "2025-11-12T18:34:03Z",
        "updated_at": "2025-11-15T08:55:29Z",
        "pushed_at": "2025-11-15T08:55:26Z",
    },
    {
        "id": 1061376085,
        "name": "AuthJS-Clerk-OAuth2-OpenID-SAML-B2B-Role-Based-Auth",
        "full_name": "Hilal-11/AuthJS-Clerk-OAuth2-OpenID-SAML-B2B-Role-Based-Auth",
        languages:["TypeScript", "JavaScript"],
        "html_url": "https://github.com/Hilal-11/AuthJS-Clerk-OAuth2-OpenID-SAML-B2B-Role-Based-Auth",
        "description": "Authentication and Autherization 🎯💀",
        "created_at": "2025-09-21T19:30:35Z",
        "updated_at": "2025-09-21T21:16:05Z",
        "pushed_at": "2025-09-21T21:16:02Z",
    }
]



// tech stack

// config/GeneralConfigH_11.ts
// config/GeneralConfigH_11.ts
import {
  SiTypescript, SiJavascript, SiPython, SiCplusplus, SiRust, SiGo, SiHtml5,
  SiFigma, SiAdobephotoshop,
  SiReact, SiNextdotjs, SiTailwindcss, SiShadcnui, SiFramer, SiRedux,
  SiThreedotjs, SiRadixui, SiReactquery, SiVite,
  SiExpo, SiFlutter, SiDart,
  SiNodedotjs, SiExpress, SiPostgresql, SiMongodb, SiRedis, SiApachekafka,
  SiSocketdotio, SiWebrtc, SiAuth0, SiFirebase, SiSupabase, SiPrisma,
  SiGraphql, SiStripe,
  SiDocker, SiKubernetes, SiLinux, SiAmazon, SiGithub, SiVercel,
  SiGithubactions, SiNginx,
  SiNumpy, SiOpenai, SiJupyter, SiPowers,
  SiZod, SiClerk, SiDrizzle, SiAnthropic, SiLangchain,
  SiGreensock, SiReacthookform, SiReactrouter, SiSass, SiStorybook, SiAdobeillustrator,
  SiNestjs, SiHono, SiTrpc, SiMysql, SiSqlite, SiMongoose, SiUpstash, SiCloudinary, SiResend,
  SiBun, SiPnpm, SiTurborepo, SiCloudflare, SiGooglecloud, SiNetlify, SiSentry, SiPostman, SiGit,
  SiJest, SiVitest, SiTestinglibrary, SiCypress,
  SiPandas, SiScikitlearn, SiHuggingface, SiOllama, SiFastapi,
} from "react-icons/si";
import {
  TbDatabase, TbCube, TbBox, TbWind, TbBolt,
  TbKey, TbInfinity, TbBinaryTree, TbSparkles,
  TbApi, TbWebhook, TbAccessible, TbGauge, TbLayoutGrid,
} from "react-icons/tb";
import { PiMicrosoftExcelLogoFill } from "react-icons/pi";

export interface TechItem {
  id: string;
  icon: IconType;
  tech_name: string;
  category: string;
}

export const TECH_STACK: TechItem[] = [
  // Languages
  { id: "1", icon: SiTypescript, tech_name: "TypeScript", category: "languages" },
  { id: "2", icon: SiJavascript, tech_name: "JavaScript", category: "languages" },
  { id: "3", icon: SiPython, tech_name: "Python", category: "languages" },
  { id: "4", icon: SiCplusplus, tech_name: "C++", category: "languages" },
  { id: "36", icon: SiRust, tech_name: "Rust", category: "languages" },
  { id: "37", icon: SiGo, tech_name: "Go", category: "languages" },
  { id: "38", icon: TbDatabase, tech_name: "SQL", category: "languages" },
  { id: "39", icon: SiHtml5, tech_name: "HTML / CSS", category: "languages" },

  // Design
  { id: "35", icon: SiFigma, tech_name: "Figma", category: "design" },
  { id: "40", icon: SiAdobephotoshop, tech_name: "Photoshop", category: "design" },
  { id: "41", icon: TbCube, tech_name: "Spline", category: "design" },
  { id: "64", icon: SiAdobeillustrator, tech_name: "Illustrator", category: "design" },
  { id: "65", icon: TbLayoutGrid, tech_name: "Design Systems", category: "design" },

  // Frontend
  { id: "6", icon: SiReact, tech_name: "React.js", category: "frontend" },
  { id: "7", icon: SiNextdotjs, tech_name: "Next.js", category: "frontend" },
  { id: "8", icon: SiTailwindcss, tech_name: "Tailwind CSS", category: "frontend" },
  { id: "10", icon: SiShadcnui, tech_name: "shadcn/ui", category: "frontend" },
  { id: "9", icon: SiFramer, tech_name: "Motion", category: "frontend" },
  { id: "11", icon: SiRedux, tech_name: "Redux Toolkit", category: "frontend" },
  { id: "22", icon: SiThreedotjs, tech_name: "Three.js", category: "frontend" },
  { id: "42", icon: SiRadixui, tech_name: "Radix UI", category: "frontend" },
  { id: "43", icon: SiZod, tech_name: "Zod", category: "frontend" },
  { id: "44", icon: TbBox, tech_name: "Zustand", category: "frontend" },
  { id: "45", icon: SiReactquery, tech_name: "TanStack Query", category: "frontend" },
  { id: "46", icon: SiVite, tech_name: "Vite", category: "frontend" },
  { id: "66", icon: SiGreensock, tech_name: "GSAP", category: "frontend" },
  { id: "67", icon: SiReacthookform, tech_name: "React Hook Form", category: "frontend" },
  { id: "68", icon: SiReactrouter, tech_name: "React Router", category: "frontend" },
  { id: "69", icon: SiSass, tech_name: "Sass", category: "frontend" },
  { id: "70", icon: SiStorybook, tech_name: "Storybook", category: "frontend" },
  { id: "71", icon: TbAccessible, tech_name: "Accessibility (WCAG)", category: "frontend" },
  { id: "72", icon: TbGauge, tech_name: "Web Performance", category: "frontend" },

  // Mobile
  { id: "24", icon: SiReact, tech_name: "React Native", category: "mobile" },
  { id: "25", icon: SiExpo, tech_name: "Expo", category: "mobile" },
  { id: "33", icon: SiFlutter, tech_name: "Flutter", category: "mobile" },
  { id: "47", icon: TbWind, tech_name: "NativeWind", category: "mobile" },
  { id: "48", icon: SiDart, tech_name: "Dart", category: "mobile" },

  // Backend & DB
  { id: "5", icon: SiNodedotjs, tech_name: "Node.js", category: "backend" },
  { id: "20", icon: SiExpress, tech_name: "Express.js", category: "backend" },
  { id: "26", icon: TbBolt, tech_name: "Convex DB", category: "backend" },
  { id: "27", icon: SiPostgresql, tech_name: "PostgreSQL", category: "backend" },
  { id: "28", icon: SiMongodb, tech_name: "MongoDB", category: "backend" },
  { id: "17", icon: SiRedis, tech_name: "Redis", category: "backend" },
  { id: "29", icon: SiApachekafka, tech_name: "Kafka", category: "backend" },
  { id: "16", icon: SiSocketdotio, tech_name: "Socket.io", category: "backend" },
  { id: "15", icon: SiWebrtc, tech_name: "WebRTC", category: "backend" },
  { id: "21", icon: SiAuth0, tech_name: "Auth0 & OAuth2", category: "backend" },
  { id: "23", icon: SiFirebase, tech_name: "Firebase", category: "backend" },
  { id: "49", icon: SiSupabase, tech_name: "Supabase", category: "backend" },
  { id: "50", icon: SiPrisma, tech_name: "Prisma", category: "backend" },
  { id: "51", icon: SiDrizzle, tech_name: "Drizzle ORM", category: "backend" },
  { id: "52", icon: SiGraphql, tech_name: "GraphQL", category: "backend" },
  { id: "53", icon: SiStripe, tech_name: "Stripe", category: "backend" },
  { id: "54", icon: SiClerk, tech_name: "Clerk", category: "backend" },
  { id: "55", icon: TbKey, tech_name: "JWT", category: "backend" },
  { id: "73", icon: SiNestjs, tech_name: "NestJS", category: "backend" },
  { id: "74", icon: SiHono, tech_name: "Hono", category: "backend" },
  { id: "75", icon: SiTrpc, tech_name: "tRPC", category: "backend" },
  { id: "76", icon: SiFastapi, tech_name: "FastAPI", category: "backend" },
  { id: "77", icon: TbApi, tech_name: "REST APIs", category: "backend" },
  { id: "78", icon: TbWebhook, tech_name: "Webhooks", category: "backend" },
  { id: "79", icon: SiMysql, tech_name: "MySQL", category: "backend" },
  { id: "80", icon: SiSqlite, tech_name: "SQLite", category: "backend" },
  { id: "81", icon: SiMongoose, tech_name: "Mongoose", category: "backend" },
  { id: "82", icon: SiUpstash, tech_name: "Upstash", category: "backend" },
  { id: "83", icon: SiCloudinary, tech_name: "Cloudinary", category: "backend" },
  { id: "84", icon: SiResend, tech_name: "Resend", category: "backend" },

  // DevOps & Cloud
  { id: "12", icon: SiDocker, tech_name: "Docker", category: "devops" },
  { id: "13", icon: SiKubernetes, tech_name: "Kubernetes", category: "devops" },
  { id: "14", icon: SiLinux, tech_name: "Linux", category: "devops" },
  { id: "18", icon: SiAmazon, tech_name: "AWS", category: "devops" },
  { id: "19", icon: SiGithub, tech_name: "GitHub / Git", category: "devops" },
  { id: "34", icon: TbInfinity, tech_name: "DevOps", category: "devops" },
  { id: "56", icon: SiVercel, tech_name: "Vercel", category: "devops" },
  { id: "57", icon: SiGithubactions, tech_name: "GitHub Actions", category: "devops" },
  { id: "58", icon: SiNginx, tech_name: "Nginx", category: "devops" },
  { id: "85", icon: SiGit, tech_name: "Git", category: "devops" },
  { id: "86", icon: SiCloudflare, tech_name: "Cloudflare", category: "devops" },
  { id: "87", icon: SiGooglecloud, tech_name: "Google Cloud", category: "devops" },
  { id: "88", icon: SiNetlify, tech_name: "Netlify", category: "devops" },
  { id: "89", icon: SiSentry, tech_name: "Sentry", category: "devops" },
  { id: "90", icon: SiBun, tech_name: "Bun", category: "devops" },
  { id: "91", icon: SiPnpm, tech_name: "pnpm", category: "devops" },
  { id: "92", icon: SiTurborepo, tech_name: "Turborepo", category: "devops" },
  { id: "93", icon: SiPostman, tech_name: "Postman", category: "devops" },

  // Testing
  { id: "94", icon: SiVitest, tech_name: "Vitest", category: "testing" },
  { id: "95", icon: SiJest, tech_name: "Jest", category: "testing" },
  { id: "96", icon: SiTestinglibrary, tech_name: "Testing Library", category: "testing" },
  { id: "97", icon: SiCypress, tech_name: "Cypress", category: "testing" },

  // Data, AI & DSA
  { id: "30", icon: TbBinaryTree, tech_name: "Data Structures & Algorithms", category: "data" },
  { id: "31", icon: TbSparkles, tech_name: "GenAI", category: "data" },
  { id: "32", icon: SiNumpy, tech_name: "NumPy · Plotly · Chart.js", category: "data" },
  { id: "59", icon: SiAnthropic, tech_name: "Anthropic Claude API", category: "data" },
  { id: "60", icon: SiOpenai, tech_name: "OpenAI API", category: "data" },
  { id: "61", icon: SiLangchain, tech_name: "LangChain", category: "data" },
  { id: "62", icon: SiJupyter, tech_name: "Jupyter Notebook", category: "data" },
  { id: "63", icon: PiMicrosoftExcelLogoFill, tech_name: "Power BI / Excel", category: "data" },
  { id: "98", icon: SiPandas, tech_name: "Pandas", category: "data" },
  { id: "99", icon: SiScikitlearn, tech_name: "scikit-learn", category: "data" },
  { id: "100", icon: SiHuggingface, tech_name: "Hugging Face", category: "data" },
  { id: "101", icon: SiOllama, tech_name: "Ollama", category: "data" },
  { id: "102", icon: TbSparkles, tech_name: "RAG Pipelines", category: "data" },
];

// Experiance data config

// Certifications
  //✅ DONE

// FAQ's
  //✅ DONE
export const GENERAL_QUESTIONS = [
  {
    title: "What do I specialize in?",
    content:
      "I specialize in building modern, scalable web and mobile interfaces using React, Next.js, and TypeScript, with a strong focus on performance, accessibility, and clean UI architecture."
  },
  {
    title: "What makes my work different?",
    content:
      "I combine strong engineering fundamentals with design thinking, ensuring every product is not only functional but also visually polished, user-friendly, and maintainable."
  },
  {
    title: "Do I work on both frontend and backend?",
    content:
      "Yes. While my primary strength is frontend engineering, I also build and integrate robust backend systems, APIs, authentication flows, and real-time features when required."
  },
  {
    title: "How do I approach learning new technologies?",
    content:
      "I follow a problem-driven learning approach by studying core concepts, building side projects, and applying best practices to real-world use cases."
  },
  {
    title: "Am I open to remote and international work?",
    content:
      "Yes. I work remotely with clients worldwide and adapt easily to different time zones, workflows, and collaboration tools."
  }
];


export const ABOUT_CLIENT_WORK = [
  {
    title: "What type of clients do I usually work with?",
    content:
      "I work with startups, product teams, founders, and agencies who value clean code, thoughtful design, and scalable solutions."
  },
  {
    title: "How do I handle project communication?",
    content:
      "I maintain clear and consistent communication through regular updates, shared progress, and structured feedback to ensure alignment throughout the project."
  },
  {
    title: "Can I work with existing designs or systems?",
    content:
      "Absolutely. I can work with existing design systems, codebases, and workflows, or help improve and refactor them for better performance and scalability."
  },
  {
    title: "How do I ensure code quality and performance?",
    content:
      "I follow best practices such as modular architecture, reusable components, performance optimization, and clean, maintainable code standards."
  },
  {
    title: "What can a client expect after project delivery?",
    content:
      "Clients receive clean, well-documented code, deployment support if needed, and guidance for future improvements or scaling."
  }
];



// CTA
  //✅ DONE
// Products page (/products) — bio + blogs & case studies
export type PostKind = "Blog" | "Case study";
export interface IPost {
    slug: string,          // used for /blogs/[slug]
    title: string,
    kind: PostKind,
    date: string,          // ISO date (YYYY-MM-DD) — displayed as "Month YYYY"
    description?: string,
    image?: string,        // cover image shown on the home page (path in /public)
}
export const PRODUCTS_PAGE = {
    name: "@hilal_11",
    image: "/lolab.jpg",
    imageAlt: "Illustration",
    bio: [
        "I'm a software engineer who builds products end to end — from the first sketch to the production deploy. I design interfaces, write the backend, and ship things people actually use.",
        "This is where I document that work: case studies of the products I've built, and blogs on what I learned along the way. I'm based in Kashmir and always open to interesting work.",
    ],
}
export const POSTS: IPost[] = [
    // Case studies — shown as the underlined two-column list
    { slug: "lokalhost_ui", title: "Lokalhostui case-study", kind: "Case study", date: "2025-08-01" , image: "/case-studies/lokalhost-case-study/landing-hero.png" },
    { slug: "snaplnk", title: "Snaplnk case-study", kind: "Case study", date: "2026-03-10" , image: "/case-studies/snaplnk-case-study/landing-hero.png" },
    { slug: "sloplessui", title: "SloplessUI case-study", kind: "Case study", date: "2026-11-29", image: "/projects/sloplessui/landing.png" },
    { slug: "prettybills", title: "PrettyBills case-study", kind: "Case study", date: "2026-11-24", image: "/projects/prettybills/landing.png" },
    { slug: "tensorlm", title: "TensorLM case-study", kind: "Case study", date: "2026-11-18" },
    { slug: "async_js", title: "Asynchronous JavaScript", kind: "Case study", date: "2023-02-22" },
    { slug: "js_prototypes", title: "Javascript prototype __ptoto", kind: "Case study", date: "2026-05-15" },
    { slug: "rag_systems", title: "RAG Architecture", kind: "Case study", date: "2026-04-02" },
    { slug: "computer_electronics", title: "Computer electronics and circutery design", kind: "Case study", date: "2026-02-18" },
    {
        slug: "building-hilal-11-ui",
        title: "Building the Hilal_11 component library",
        kind: "Blog",
        date: "2026-10-01",
    },
    {
        slug: "custom-work-platform",
        title: "Shipping a custom work platform for clients",
        kind: "Blog",
        date: "2026-08-12",
    },
    {
        slug: "templates-that-convert",
        title: "Designing landing page templates that convert",
        kind: "Blog",
        date: "2026-06-20",
    },
    {
        slug: "nextjs-portfolio-lessons",
        title: "What I learned building my portfolio in Next.js",
        kind: "Blog",
        date: "2026-03-05",
    },
    {
        slug: "animations-with-gsap",
        title: "Animations that feel right with GSAP and Motion",
        kind: "Blog",
        date: "2025-12-14",
    },
]
