import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Logo, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Arpit",
  lastName: "Thakur",
  name: `Arpit Thakur`,
  role: "React Js Developer",
  avatar: "/images/avatar.jpg",
  email: "arpitthakut722@mail.com",
  location: "Asia/Kolkata", 
  displayLocation: "Chandigarh, India",
  // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Hindi"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/arpitthakur",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/arpit-thakur-1613821a1/",
  },
 
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Transforming ideas into interactive React applications</>,
  featured: {
    display: true,
    title: (
      <></>
      // <Row gap="12" vertical="center">
      //   <strong className="ml-4">Once UI</strong>{" "}
      //   <Line background="brand-alpha-strong" vert height="20" />
      //   <Text marginRight="4" onBackground="brand-medium">
      //     Featured work
      //   </Text>
      // </Row>
    ),
    href: "/work/building-once-ui-a-customizable-design-systems",
  },  
  subline: (
    <>
      I'm Arpit Thakur, a React Js Developer at{" "}
      Eunix Tech , where I craft 
      <br /> Modern Web Applications with React & Next.js
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.displayLocation}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
       Hey there! I’m Arpit Thakur, a passionate React.js Developer with 
       nearly 2 years of experience in bringing ideas to life through code.
       I believe great applications are a mix of creativity, performance, and user-centric design. 
       My focus is on writing clean, maintainable code and building smooth user interfaces.
      My goal is to keep growing as a developer while contributing to projects that make a real impact.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "Eunix Tech",
        timeframe: "2024 - Present",
        role: "React Js Developer",
        achievements: [
          <>
           Worked on multiple projects involving React.js and Next.js, contributing to both 
           front-end development and performance optimization.
          </>,
          <>
            Developed and integrated new features based on 
            client requirements to deliver scalable and responsive web applications.
          </>,
          <>
            Collaborated with cross-functional teams to ensure timely project delivery.

          Focused on writing clean, maintainable code while following best practices in 
          modern JavaScript frameworks.
          </>,
        ],
        images: [
      
        ],
      },
      {
        company: "Innow8 Apps",
        timeframe: "July 2023 - November 2023",
        role: "React Js Developer",
        achievements: [
          <>
            Contributed to the development of Heylime, a QR-based interactive game application.
          </>,
          <>
            Implemented new features and enhanced existing functionalities to improve user experience.
          </>,
           <>
            Worked closely with the team to resolve Jira tickets, fixing bugs and ensuring smooth gameplay.
          </>,
          <>
            Collaborated in an agile environment to deliver high-quality, scalable code using React.js.
          </>,
          
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "Govt Degree College Sarkaghat",
        description: <>Studied software engineering.</>,
      },
       {
        name: "Chandigarh University",
        description: <>Pursuing MCA(Master of Computer Application)</>,
      },
      
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "React JS",
        description: (
          <>Skilled in building scalable and dynamic web applications
           using React.js with a focus on performance and user experience.
           Experienced in developing reusable components, 
           managing state efficiently, and optimizing rendering for modern web apps.
           </>
           
        ),
        // tags: [
        //   {
        //     name: "Figma",
        //     icon: "figma",
        //   },
        // ],
        // optional: leave the array empty if you don't want to display images
        // images: [
        //   {
        //     src: "/images/projects/project-01/cover-02.jpg",
        //     alt: "Project image",
        //     width: 16,
        //     height: 9,
        //   },
        //   {
        //     src: "/images/projects/project-01/cover-03.jpg",
        //     alt: "Project image",
        //     width: 16,
        //     height: 9,
        //   },
        // ],
      },
      
      {
        title: "Next.js",
        description: (
          <>Proficient in building server-side
          rendered (SSR) and static websites with Next.js for fast, SEO-friendly applications.
          Experienced in routing, API integration, 
          and data fetching strategies (SSR, SSG, ISR, CSR) to deliver optimized web solutions.
          </>
        ),
        tags: [
          {
            name: "JavaScript",
            icon: "javascript",
          },
          {
            name: "Next.js",
            icon: "nextjs",
          },
          
        ],
        // optional: leave the array empty if you don't want to display images
        // images: [
        //   {
        //     src: "/images/projects/project-01/cover-04.jpg",
        //     alt: "Project image",
        //     width: 16,
        //     height: 9,
        //   },
        // ],
      },  
      {
        title: "JavaScript",
        description: (
          <>I have a strong command of JavaScript, the core language of the web, which allows me to build interactive and dynamic 
          applications. I work confidently with ES6+ features like arrow functions, template strings, and modules to write clean 
          and modern code. My knowledge of the DOM and event handling helps me create smooth user interactions,
           while my experience with asynchronous programming using Promises and async/await makes data fetching and API integration seamless
          </>
        ),
       
        // optional: leave the array empty if you don't want to display images
        // images: [
        //   {
        //     src: "/images/projects/project-01/cover-04.jpg",
        //     alt: "Project image",
        //     width: 16,
        //     height: 9,
        //   },
        // ],
      },  
       {
        title: "GitHub",
        description: (
          <>I use GitHub for version control, project collaboration, branch management, and showcasing my coding projects to the developer community.
          </>
        ),
       
        // optional: leave the array empty if you don't want to display images
        // images: [
        //   {
        //     src: "/images/projects/project-01/cover-04.jpg",
        //     alt: "Project image",
        //     width: 16,
        //     height: 9,
        //   },
        // ],
      }, 
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Building the Web with React & Passion",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
