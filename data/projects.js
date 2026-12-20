export const PROJECT_DISPLAY_FILTERS = [
  "all",
  "learning",
  "community",
  "research",
  "exhibitions",
  "web",
  "moving image"
];

export const PROJECTS = [
  {
    slug: "arts-ai-playground",
    title: "ARTS AI Playground",
    year: "2025-present",
    projectType: "Research infrastructure / AI pilot",
    role: "Technical development and day-to-day operations",
    categories: [
      "research",
      "learning"
    ],
    tags: [
      "Aalto",
      "AI",
      "research infrastructure",
      "teaching"
    ],
    shortDescription: "Shared AI workstations at Aalto ARTS for artistic practice, design, teaching, and research.",
    fullDescription: [
      "The ARTS AI Playground is a joint pilot by Aalto University's School of Arts, Design and Architecture and Aalto IT Services. Staff can book local, AI-ready workstations in Väre to experiment with AI tools for artistic practice, design, teaching, and research.",
      "I lead the pilot's technical development and day-to-day operations, including GPU infrastructure, local AI model deployment, software integration, and user support. Development began in September 2025, and the pilot opened for staff bookings in June 2026."
    ],
    links: [
      {
        label: "AI Playground, Aalto University",
        url: "https://www.aalto.fi/en/arts-infra-workshops/ai-playground"
      },
      {
        label: "Launch news, June 2026",
        url: "https://www.aalto.fi/en/news/arts-launches-ai-playground-pilot-in-vare"
      }
    ],
    media: [
      {
        type: "image",
        src: "assets/projects/arts-ai-playground/ai-playground-illustration.jpg",
        thumbnail: "assets/projects/arts-ai-playground/ai-playground-illustration-thumb.jpg",
        alt: "AI-generated illustration of a workstation with two monitors showing image-generation software, a computer tower, and an empty chair",
        width: 1024,
        height: 819,
        credit: "AI-generated illustration published by Aalto University."
      }
    ]
  },
  {
    slug: "programming-for-visual-artists",
    title: "Programming for Visual Artists",
    year: "2025-present",
    projectType: "Teaching / Creative Coding / Education",
    role: "Teaching, and author of the course materials and archive",
    categories: [
      "learning",
      "research",
      "web"
    ],
    tags: [
      "Aalto",
      "creative coding",
      "p5.js",
      "Processing",
      "teaching"
    ],
    shortDescription: "Materials for an Aalto course on drawing with code and treating software as studio material.",
    fullDescription: [
      "Programming for Visual Artists (ARTS-A0639) is an Aalto University course on learning code through visual practice. I teach it once a year, and this public archive gathers the materials I develop and maintain for it, using Processing, JavaScript, and p5.js as studio materials.",
      "The sessions move from coordinates, colour, and interaction toward loops, noise, functions, particles, and small systems. The teaching asks artists to observe how a rule becomes an image, how a sketch becomes a method, and how programming can stay close to experimentation.",
      "The site gathers slides, exercises, source sketches, and browser-based examples so students can return to the material during and after the course."
    ],
    links: [
      {
        label: "Course archive",
        url: "https://tiagomartinspinto.github.io/aalto-programming-visual-artists/"
      },
      {
        label: "GitHub repository",
        url: "https://github.com/tiagomartinspinto/aalto-programming-visual-artists"
      }
    ],
    media: [
      {
        type: "image",
        src: "assets/projects/programming-for-visual-artists/site-preview.png",
        thumbnail: "assets/projects/programming-for-visual-artists/site-preview-thumb.jpg",
        alt: "Programming for Visual Artists course website landing page",
        width: 1200,
        height: 630,
        caption: "Current public course archive landing page."
      },
      {
        type: "image",
        src: "assets/projects/programming-for-visual-artists/particles-noise-sketch.png",
        thumbnail: "assets/projects/programming-for-visual-artists/particles-noise-sketch-thumb.jpg",
        alt: "Generative sketch of pale particle trails drifting across a black canvas",
        width: 780,
        height: 780,
        caption: "Particles with Noise, a generative sketch from the course."
      },
      {
        type: "image",
        src: "assets/projects/programming-for-visual-artists/spiral-spins-sketch.png",
        thumbnail: "assets/projects/programming-for-visual-artists/spiral-spins-sketch-thumb.jpg",
        alt: "A red spiral traced on a black canvas using polar coordinates",
        width: 780,
        height: 780,
        caption: "Spiral Spins, exploring polar coordinates."
      }
    ],
    thumbnailPosition: "50% 50%"
  },
  {
    slug: "this-n-that",
    title: "THIS ’N’ THAT",
    year: "2025-2026",
    projectType: "Group exhibition",
    role: "Exhibitor; contribution to curation, installation, and technical production",
    categories: [
      "exhibitions",
      "moving image"
    ],
    tags: [
      "Aalto",
      "exhibition",
      "video",
      "interactive installation"
    ],
    shortDescription: "Workshop masters' exhibition at Aalto ARTS, with video works and an interactive installation.",
    fullDescription: [
      "THIS ’N’ THAT is an exhibition of work by the workshop masters of Aalto University's School of Arts, Design and Architecture, shown in Väre. I exhibited in the 2025 and 2026 editions and contributed to curation, installation, and technical production.",
      "In 2025, I showed my video Éolo (2012) and a recording of the complete performance From the Dead Air Orgy, for which I had handled technical production.",
      "In 2026, I showed my video Memórias de Espaços (2015) and Proxy, an interactive installation in which a digital double of me converses with visitors using local AI models."
    ],
    links: [
      {
        label: "Exhibition 2025",
        url: "https://www.aalto.fi/en/events/this-n-that-exhibition-works-from-the-workshop-masters-at-the-school-of-arts-design-and-architecture"
      },
      {
        label: "Exhibition 2026",
        url: "https://www.aalto.fi/en/news/this-n-that-exhibition-workshop-masters-exhibition-until-18112026"
      }
    ],
    media: []
  },
  {
    slug: "kuperkeikka",
    title: "Kuperkeikka",
    year: "2024-2026",
    projectType: "Podcast series",
    role: "Podcast concept, hosting and facilitation, production coordination, recording, and editing",
    categories: [
      "learning",
      "community"
    ],
    tags: [
      "podcast",
      "participatory media",
      "inclusion",
      "education"
    ],
    shortDescription: "Podcast with teenagers in Eastern Helsinki on school, belonging, and being heard.",
    fullDescription: [
      "Kuperkeikka is a podcast series made with teenagers in Eastern Helsinki, asking how schools and communities can listen and respond with more care.",
      "The project brings together public pedagogy, youth work, and participatory media. The podcast is built around the teenagers' own perspectives on school and belonging.",
      "I developed the podcast with the young people and the project team, hosted and facilitated the discussions, coordinated production, and worked on the sound recording and editing. I received a public information grant from the Committee for Public Information (TJNK) for the project."
    ],
    links: [
      {
        label: "Listen on Spotify",
        url: "https://open.spotify.com/show/2itv5aRXDMaBTgLUOo389W"
      },
      {
        label: "TJNK grant decisions 2024",
        url: "https://tjnk.fi/fi/ajankohtaista/tiedonjulkistamisen-apurahamyonnot-2024"
      }
    ],
    media: [
      {
        type: "image",
        src: "assets/projects/kuperkeikka/kuperkeikka-logo.png",
        thumbnail: "assets/projects/kuperkeikka/kuperkeikka-logo-thumb.jpg",
        alt: "Kuperkeikka podcast cover, featuring stylised silhouettes in shades of grey against a dark background, with the subtitle “Youth voices on Finnish education”",
        width: 1600,
        height: 1600,
        caption: "Podcast cover artwork.",
        credit: "Created by Tiago Martins Pinto using ChatGPT."
      }
    ]
  },
  {
    slug: "cooler-planet-2024",
    title: "FinnCERES",
    year: "2024-2026",
    projectType: "Exhibition installation",
    role: "Exhibition and spatial design, graphics, prop design and fabrication, installation, and coordination with the researchers",
    categories: [
      "exhibitions",
      "research"
    ],
    tags: [
      "bioeconomy",
      "Helsinki Design Week",
      "materials research",
      "installation"
    ],
    shortDescription: "Exhibition design and fabricated props for FinnCERES bio-based materials research, first shown in 2024 and reused in its final exhibition in 2026.",
    fullDescription: [
      "Aalto University and VTT presented Bioeconomy 2.0 during Helsinki Design Week 2024 as part of Designs for a Cooler Planet.",
      "Working with the researchers, I designed the FinnCERES exhibition area, including the wall, spatial layout, graphics, props, and display elements, and built and installed parts of the exhibition. The design translated FinnCERES and VTT research on bio-based materials into a physical exhibition environment.",
      "In May 2026, I designed and installed the FinnCERES final exhibition at Marsio, for the Innovation in Every Fiber seminar and documentary premiere. It reused several of the props I had made in 2024, including the SolarSafe mask and pathogen sculptures.",
      "I worked on both exhibitions as a freelance exhibition designer for Photino Science Communications."
    ],
    links: [
      {
        label: "Event information",
        url: "https://www.aalto.fi/en/events/bioeconomy-20"
      },
      {
        label: "Innovation in Every Fiber premiere",
        url: "https://www.finnceres.fi/post/premiere-of-innovation-in-every-fiber"
      }
    ],
    media: [
      {
        type: "image",
        src: "assets/projects/cooler-planet-2024/cooler-planet-01.jpg",
        thumbnail: "assets/projects/cooler-planet-2024/cooler-planet-01-thumb.jpg",
        alt: "A visitor looks at the SolarSafe display, a masked head among dark pathogen sculptures, in the FinnCERES exhibition area at Bioeconomy 2.0, 2024",
        width: 645,
        height: 644,
        caption: "The FinnCERES exhibition area, designed for Bioeconomy 2.0."
      },
      {
        type: "image",
        src: "assets/projects/cooler-planet-2024/cooler-planet-04.jpg",
        thumbnail: "assets/projects/cooler-planet-2024/cooler-planet-04-thumb.jpg",
        alt: "The SolarSafe display at Cooler Planet 2024, with sculptural virus-like props and a masked mannequin head",
        width: 1126,
        height: 1432,
        caption: "The SolarSafe project display, with props illustrating light-activated, self-sterilising cellulosic materials."
      },
      {
        type: "image",
        src: "assets/projects/cooler-planet-2024/finnceres-2026-01.jpg",
        thumbnail: "assets/projects/cooler-planet-2024/finnceres-2026-01-thumb.jpg",
        alt: "A wall of bio-based material samples and screens at the 2026 FinnCERES presentation, including wood blocks and jars of pulp",
        width: 1600,
        height: 1200,
        caption: "Material samples on display in the FinnCERES presentation at Marsio in 2026."
      },
      {
        type: "image",
        src: "assets/projects/cooler-planet-2024/finnceres-2026-02.jpg",
        thumbnail: "assets/projects/cooler-planet-2024/finnceres-2026-02-thumb.jpg",
        alt: "The SolarSafe masked head and pathogen sculptures mounted on a wall at the 2026 FinnCERES presentation",
        width: 1600,
        height: 1200,
        caption: "SolarSafe props remounted in the FinnCERES presentation at Marsio in 2026."
      }
    ],
    thumbnailPosition: "58% center"
  },
  {
    slug: "sattuma-com",
    title: "Sattuma",
    year: "2023-2024, 2026",
    projectType: "Hybrid card game and web tool",
    role: "Full-stack web development, card graphics and visual design, interaction design, and game mechanics; independent open-source development in 2026",
    categories: [
      "learning",
      "web"
    ],
    tags: [
      "game interface",
      "creative tools",
      "digital pedagogy",
      "collaboration"
    ],
    shortDescription: "Hybrid card game and web tool for collaborative play, chance, and pedagogy.",
    fullDescription: [
      "Sattuma is a hybrid card game and web tool for exploring teaching situations in arts education. It was developed in Taiteet ja digi (2021-2023), a project coordinated by Uniarts Helsinki with Aalto University and funded by the Finnish Ministry of Education and Culture.",
      "In 2023 and 2024, I worked on the project's web development, card graphics, and game mechanics, and built the multiplayer browser version, alongside Tomi Slotte Dufva, Mikael Brygger, and Tomi Humalisto. The project moved between artistic process, interface design, and accessible online play as a shared space for making.",
      "After the original project ended, I continued developing the browser version on my own initiative and released it as open source under the MIT licence in 2026. The updates include game rooms with host controls, a bilingual Finnish and English interface, reconnection support, automated tests, and deployment tools."
    ],
    links: [
      {
        label: "Play Sattuma",
        url: "https://sattuma.onrender.com/"
      },
      {
        label: "Source code (MIT licence)",
        url: "https://github.com/tiagomartinspinto/sattumacards"
      },
      {
        label: "Aalto research page",
        url: "https://research.aalto.fi/en/publications/sattuma/"
      },
      {
        label: "Taiteet ja digi",
        url: "https://www.uniarts.fi/projektit/taiteet-ja-digi/"
      }
    ],
    media: [
      {
        type: "image",
        src: "assets/projects/sattuma-com/sattuma-01.png",
        thumbnail: "assets/projects/sattuma-com/sattuma-01-thumb.jpg",
        alt: "Sattuma project cover with handwritten yellow logo on dark background",
        width: 675,
        height: 452,
        caption: "Sattuma project cover artwork."
      },
      {
        type: "image",
        src: "assets/projects/sattuma-com/sattuma-02.png",
        thumbnail: "assets/projects/sattuma-com/sattuma-02-thumb.jpg",
        alt: "Sattuma interface showing illustrated cards and game layout",
        width: 809,
        height: 707,
        caption: "Sattuma web interface mid-session, with two cards revealed."
      },
      {
        type: "image",
        src: "assets/projects/sattuma-com/sattuma-03.jpg",
        thumbnail: "assets/projects/sattuma-com/sattuma-03-thumb.jpg",
        alt: "The printed Sattuma card deck fanned out beside its box",
        width: 1500,
        height: 974,
        caption: "The printed Sattuma card deck beside its box."
      },
      {
        type: "image",
        src: "assets/projects/sattuma-com/sattuma-04.png",
        thumbnail: "assets/projects/sattuma-com/sattuma-04-thumb.jpg",
        alt: "The illustrated card-back design for the printed Sattuma deck",
        width: 750,
        height: 1107,
        caption: "The card-back design for the printed Sattuma deck."
      }
    ]
  },
  {
    slug: "carried-by-invisible-bodies",
    title: "Carried by Invisible Bodies",
    year: "2022",
    projectType: "Performance documentation",
    role: "Video and sound design, editing, visual identity, teasers, photography, and video documentation",
    categories: [
      "moving image"
    ],
    tags: [
      "performance",
      "memory",
      "movement",
      "poetry",
      "documentation"
    ],
    shortDescription: "Visual identity and documentation for a performance of memory, body, and sound.",
    fullDescription: [
      "Carried by Invisible Bodies, created by Anne Naukkarinen, explores memory, movement, and materiality through dance, sculpture, poetry, and live harp music by Natalia Castrillón.",
      "The work developed through residencies at Arts Centre BUDA in Kortrijk and Ehkä-production's Contemporary Art Space Kutomo in Turku. It premiered at Titanik, Turku, on 28 and 29 May 2022, and was later shown at MAA-tila, Helsinki, in September 2022.",
      "My video and sound design, editing, visual identity, teasers, photography, and documentation stayed close to the performance's shifting relation between body, material, space, and sound. I took part in the residency at BUDA in Kortrijk, Belgium, and worked on the technical production in Turku and Helsinki.",
      "I was also a conversation partner during the work's development, alongside Laura Cemin, Sara Grotenfelt, and Venla Helenius."
    ],
    links: [
      {
        label: "Project page",
        url: "https://www.buda.be/en/residentie/carried-by-invisible-bodies/"
      }
    ],
    media: [
      {
        type: "image",
        src: "assets/projects/carried-by-invisible-bodies/carried-by-invisible-bodies-02.jpg",
        thumbnail: "assets/projects/carried-by-invisible-bodies/carried-by-invisible-bodies-02-thumb.jpg",
        alt: "Detail from the Carried by Invisible Bodies teaser video, showing a performer's hands in motion",
        width: 1538,
        height: 921,
        caption: "Hands in motion, from the teaser video."
      },
      {
        type: "video",
        src: "assets/projects/carried-by-invisible-bodies/carried-by-invisible-bodies-05.mp4",
        thumbnail: "assets/projects/carried-by-invisible-bodies/carried-by-invisible-bodies-05-poster.jpg",
        alt: "Teaser video for Carried by Invisible Bodies, showing black-and-white movement, body, typography, and sculptural detail",
        width: 1920,
        height: 1080,
        caption: "Teaser for Carried by Invisible Bodies, with harp music by Natalia Castrillón."
      },
      {
        type: "image",
        src: "assets/projects/carried-by-invisible-bodies/carried-by-invisible-bodies-01.png",
        thumbnail: "assets/projects/carried-by-invisible-bodies/carried-by-invisible-bodies-01-thumb.jpg",
        alt: "Carried by Invisible Bodies title image with pale typography on white field",
        width: 1053,
        height: 705,
        caption: "Title card from the teaser."
      },
      {
        type: "image",
        src: "assets/projects/carried-by-invisible-bodies/carried-by-invisible-bodies-04.jpg",
        thumbnail: "assets/projects/carried-by-invisible-bodies/carried-by-invisible-bodies-04-thumb.jpg",
        alt: "Carried by Invisible Bodies performance teaser frame",
        width: 1538,
        height: 921,
        caption: "A sculptural detail from the performance."
      }
    ],
    thumbnailPosition: "50% 100%"
  },
  {
    slug: "tyohuoneella-swap",
    title: "SWAP / Työhuoneella",
    year: "2020-2022",
    projectType: "Exhibition documentation",
    role: "Cinematography, video production and editing, sound design, documentation, and technical production",
    categories: [
      "moving image",
      "exhibitions"
    ],
    tags: [
      "exhibition",
      "studio process",
      "collaboration",
      "documentation"
    ],
    shortDescription: "Video documentation across exhibition, studio, and shared process.",
    fullDescription: [
      "SWAP at Gallery Oksasenkatu 11 in Helsinki in 2020 brought together four artists working across performance, poetry, costume, and visual art.",
      "That process continued into Työhuoneella at Seinäjoen Taidehalli, the postponed second part of SWAP, where a video I filmed, produced, and edited was screened in February 2022. The documentation follows the work across exhibition, performance, and shared process. SWAP is the four artists' work; my part was the audiovisual production."
    ],
    links: [
      {
        label: "Research portal",
        url: "https://research.aalto.fi/en/publications/ty%C3%B6huoneella-videon%C3%A4yt%C3%B6s/"
      },
      {
        label: "SWAP exhibition",
        url: "https://oksasenkatu11.fi/rea-liina-brunou-pauliina-haasjoki-anne-naukkarinen-piia-rinne-swap-eng"
      }
    ],
    media: [
      {
        type: "image",
        src: "assets/projects/tyohuoneella-swap/tyohuoneella-swap-01.jpg",
        thumbnail: "assets/projects/tyohuoneella-swap/tyohuoneella-swap-01-thumb.jpg",
        alt: "Performers writing and painting text on the walls during SWAP at Gallery Oksasenkatu 11",
        width: 1600,
        height: 1067,
        caption: "Performers during SWAP at Gallery Oksasenkatu 11."
      },
      {
        type: "image",
        src: "assets/projects/tyohuoneella-swap/tyohuoneella-swap-02.jpg",
        thumbnail: "assets/projects/tyohuoneella-swap/tyohuoneella-swap-02-thumb.jpg",
        alt: "Exterior signage for the SWAP exhibition at Galleria Oksasenkatu 11, Helsinki",
        width: 1600,
        height: 1068,
        caption: "The SWAP exhibition space in Helsinki, 2020."
      },
      {
        type: "image",
        src: "assets/projects/tyohuoneella-swap/tyohuoneella-swap-05.jpg",
        thumbnail: "assets/projects/tyohuoneella-swap/tyohuoneella-swap-05-thumb.jpg",
        alt: "A video installation in a second exhibition space during SWAP",
        width: 1600,
        height: 1068,
        caption: "A video installation in the exhibition's second space."
      },
      {
        type: "video",
        src: "assets/projects/tyohuoneella-swap/tyohuoneella-swap-06.mp4",
        thumbnail: "assets/projects/tyohuoneella-swap/tyohuoneella-swap-06-poster.jpg",
        alt: "Video documentation of the SWAP exhibition, Helsinki, 2020",
        width: 1920,
        height: 1080,
        caption: "Video documentation of the SWAP exhibition, Helsinki, 2020."
      }
    ]
  },
  {
    slug: "from-the-dead-air-orgy",
    title: "From the Dead Air Orgy",
    year: "2021",
    projectType: "Distributed live performance broadcast",
    role: "Live video production, technical design, coordination, and live switching",
    categories: [
      "moving image"
    ],
    tags: [
      "livestream",
      "OBS",
      "distributed performance",
      "multicam"
    ],
    shortDescription: "Live video production for distributed performance and remote stages.",
    fullDescription: [
      "From the Dead Air Orgy: On The Nature of Things was a five-night distributed live broadcast performance conceived and directed by Simon Vincenzi for the BAD HOUSE festival in October 2021, combining multicam live feeds, pre-recorded material, and remote performance spaces.",
      "As technical project manager at Mad House Helsinki, I was responsible for the technical set-up and production. I built a recording system using mobile phone cameras and Wi-Fi across a full building, coordinated multiple stages, and live-mixed the broadcast in OBS.",
      "A recording of the complete performance was shown in THIS ’N’ THAT at Aalto ARTS in 2025."
    ],
    links: [
      {
        label: "Broadcasts",
        url: "https://fromthedeadairorgy.hotglue.me/?broadcasts/"
      },
      {
        label: "Mad House Helsinki archive",
        url: "https://archive.madhousehelsinki.fi/events/onthenatureofthings"
      }
    ],
    media: [
      {
        type: "image",
        src: "assets/projects/from-the-dead-air-orgy/from-the-dead-air-orgy-01.jpg",
        thumbnail: "assets/projects/from-the-dead-air-orgy/from-the-dead-air-orgy-01-thumb.jpg",
        alt: "Overhead view of The Lost Survivalist asleep in the reception, surrounded by the broadcast's circle of chairs",
        width: 1441,
        height: 1012,
        caption: "The Lost Survivalist asleep in the reception, surrounded by a circle of chairs."
      },
      {
        type: "image",
        src: "assets/projects/from-the-dead-air-orgy/from-the-dead-air-orgy-02.jpg",
        thumbnail: "assets/projects/from-the-dead-air-orgy/from-the-dead-air-orgy-02-thumb.jpg",
        alt: "Sybil in the Sauna reciting into a microphone before an orange slash curtain",
        width: 1538,
        height: 1052,
        caption: "Sybil in the Sauna, reciting into a microphone."
      },
      {
        type: "image",
        src: "assets/projects/from-the-dead-air-orgy/from-the-dead-air-orgy-03.jpg",
        thumbnail: "assets/projects/from-the-dead-air-orgy/from-the-dead-air-orgy-03-thumb.jpg",
        alt: "Overhead view of The Pole Dancer/The Core performing beneath the fixed camera",
        width: 1052,
        height: 554,
        caption: "The Pole Dancer performing an aerial routine."
      },
      {
        type: "image",
        src: "assets/projects/from-the-dead-air-orgy/from-the-dead-air-orgy-04.jpg",
        thumbnail: "assets/projects/from-the-dead-air-orgy/from-the-dead-air-orgy-04-thumb.jpg",
        alt: "A night-time aerial drone shot of the broadcast venue's exterior",
        width: 1538,
        height: 1052,
        caption: "A night-time drone shot by Aukusti Heinonen, used between sections of the live broadcast."
      }
    ]
  },
  {
    slug: "chladni-plate-assembly",
    title: "Chladni Particle Assembly",
    year: "2020-2021",
    projectType: "Scientific illustration and video editing",
    role: "3D scientific illustration, figure preparation, and video editing",
    categories: [
      "research",
      "moving image"
    ],
    tags: [
      "scientific illustration",
      "3D rendering",
      "video editing",
      "Aalto"
    ],
    shortDescription: "Scientific illustration and video editing for a Science Advances paper on programmable particle assembly.",
    fullDescription: [
      "Programmable Assembly of Particles on a Chladni Plate is research by Artur Kopitca, Kourosh Latifi, and Quan Zhou at Aalto University, published in Science Advances in 2021. The system uses controlled vibrations to move small particles across a plate and assemble them into predetermined shapes.",
      "I created the 3D schematic illustration and prepared figures for the publication, and edited experimental footage into videos showing the particle-assembly procedure, including particles forming different shapes and spelling \"AALTO.\" My contribution was the visual communication and video editing, not the scientific research itself."
    ],
    links: [
      {
        label: "Science Advances paper",
        url: "https://www.science.org/doi/10.1126/sciadv.abi7716"
      },
      {
        label: "Aalto research page",
        url: "https://research.aalto.fi/en/publications/programmable-assembly-of-particles-on-a-chladni-plate/"
      }
    ],
    media: [
      {
        type: "image",
        src: "assets/projects/chladni-plate-assembly/chladni-01.jpg",
        thumbnail: "assets/projects/chladni-plate-assembly/chladni-01-thumb.jpg",
        alt: "3D scientific illustration of a Chladni plate with particles, motion paths, and an overhead camera",
        width: 1599,
        height: 1600,
        caption: "3D illustration explaining the particle-assembly system."
      },
      {
        type: "video",
        src: "assets/projects/chladni-plate-assembly/chladni-02.mp4",
        thumbnail: "assets/projects/chladni-plate-assembly/chladni-02-poster.jpg",
        alt: "Experimental footage of particles reorganising into a triangle on a vibrating plate",
        width: 1280,
        height: 720,
        caption: "Particles reorganising into a triangle on the plate."
      },
      {
        type: "video",
        src: "assets/projects/chladni-plate-assembly/chladni-03.mp4",
        thumbnail: "assets/projects/chladni-plate-assembly/chladni-03-poster.jpg",
        alt: "Experimental footage of particles forming the letters AALTO on a vibrating plate",
        width: 1280,
        height: 720,
        caption: "Particles spelling the letters AALTO."
      }
    ]
  },
  {
    slug: "body-interrupted",
    title: "Body Interrupted",
    year: "2019",
    projectType: "Theatre performance",
    role: "Set design with Virpi Velin; spatial and lighting design, prop design and fabrication, installation, and technical production",
    categories: [
      "community",
      "exhibitions"
    ],
    tags: [
      "theatre",
      "scenography",
      "prop making",
      "Caisa",
      "Helsinki"
    ],
    shortDescription: "Shared set design with Virpi Velin and prop making for a theatre performance at Caisa in Helsinki.",
    fullDescription: [
      "Body Interrupted is a feminist theatre performance by UtoUto, created by Anna Olkinuora and Katia Skylar, exploring expectations around the female body and body image through video, live sound, text, spoken word, and butoh-inspired movement.",
      "For the 2019 production at Kulttuurikeskus Caisa in Helsinki, I shared the set design with Virpi Velin. I also worked on the spatial and lighting design, made props, and took part in the installation and technical production."
    ],
    links: [
      {
        label: "Performance video",
        url: "https://www.youtube.com/watch?v=WABGmp_dLTU"
      },
      {
        label: "UtoUto",
        url: "https://www.tinfo.fi/fi/Teatterihaku/1132/UtoUto"
      },
      {
        label: "Event page, City of Helsinki",
        url: "https://tapahtumat.hel.fi/fi/events/kulke:48459"
      }
    ],
    media: [
      {
        type: "image",
        src: "assets/projects/body-interrupted/body-interrupted-01.jpeg",
        thumbnail: "assets/projects/body-interrupted/body-interrupted-01-thumb.jpg",
        alt: "Empty theatre stage lit in blue, with two open frame structures, suspended pale body-shaped forms, and a chair at centre stage",
        width: 1600,
        height: 1200,
        caption: "The Body Interrupted stage set at Caisa."
      },
      {
        type: "image",
        src: "assets/projects/body-interrupted/body-interrupted-02.jpeg",
        thumbnail: "assets/projects/body-interrupted/body-interrupted-02-thumb.jpg",
        alt: "Two performers standing inside open frame structures on opposite sides of a dark stage, with a cellist at centre beneath suspended body-shaped forms",
        width: 1598,
        height: 1200,
        caption: "A performer stands inside each frame, with a live cellist between them."
      },
      {
        type: "image",
        src: "assets/projects/body-interrupted/body-interrupted-03.jpeg",
        thumbnail: "assets/projects/body-interrupted/body-interrupted-03-thumb.jpg",
        alt: "Two performers on the floor together, with the cellist playing in the background",
        width: 1200,
        height: 1600,
        caption: "A closer, more physical moment between the performers, with the cellist playing on."
      },
      {
        type: "image",
        src: "assets/projects/body-interrupted/body-interrupted-04.jpeg",
        thumbnail: "assets/projects/body-interrupted/body-interrupted-04-thumb.jpg",
        alt: "Wide view of the stage, with three performers and both frame structures",
        width: 1600,
        height: 1200,
        caption: "The performers and the set together, in a wider view of the stage."
      }
    ]
  },
  {
    slug: "off-the-lab",
    title: "Off the Lab",
    year: "2019",
    projectType: "Collaborative performance and installation",
    role: "Co-creation, performance, and prop making",
    categories: [
      "community",
      "exhibitions"
    ],
    tags: [
      "performance",
      "installation",
      "sound",
      "collaboration"
    ],
    shortDescription: "Collaborative performance and installation at EMMA responding to Michael Jackson: On the Wall.",
    fullDescription: [
      "Off the Lab was a collaborative residency organised by Globe Art Point (G.A.P.) and EMMA, the Espoo Museum of Modern Art. Artists selected through an open call responded to the exhibition Michael Jackson: On the Wall. On Espoo Day 2019, the group presented two connected works: the performance In Recognition of Their Desperation and the installation Unlearning MJ.",
      "The artists included Natalia Castrillón, Majella Clarke, Anna Olkinuora, Camila Rosa, Laura Sariola and me.",
      "I co-created and performed in both works, and made props for the project. One of them was a hand-cranked record player with a Michael Jackson vinyl, used as a noise-making instrument. The performance ended with a procession through the gallery. The residency also included EMMA Talks and a Globe Art Point showcase."
    ],
    links: [
      {
        label: "EMMA announcement",
        url: "https://emmamuseum.fi/en/artists-of-collaborative-project-by-g-a-p-and-emma-announced/"
      },
      {
        label: "Michael Jackson: On the Wall",
        url: "https://emmamuseum.fi/en/exhibitions/michael-jackson-on-the-wall/"
      }
    ],
    media: [
      {
        type: "image",
        src: "assets/projects/off-the-lab/off-the-lab-01.jpeg",
        thumbnail: "assets/projects/off-the-lab/off-the-lab-01-thumb.jpg",
        alt: "Tiago Martins Pinto performing with the hand-cranked record-player box he built, Off the Lab, EMMA, 2019",
        width: 1600,
        height: 1200,
        caption: "Performing with the hand-cranked record-player box I built."
      },
      {
        type: "image",
        src: "assets/projects/off-the-lab/off-the-lab-05.jpeg",
        thumbnail: "assets/projects/off-the-lab/off-the-lab-05-thumb.jpg",
        alt: "The hand-cranked record-player box Tiago Martins Pinto built for Off the Lab, EMMA, 2019, shown with its crank mechanism",
        width: 901,
        height: 1600,
        caption: "The record-player box I built."
      },
      {
        type: "image",
        src: "assets/projects/off-the-lab/off-the-lab-03.jpeg",
        thumbnail: "assets/projects/off-the-lab/off-the-lab-03-thumb.jpg",
        alt: "One of the white wheeled figures Tiago Martins Pinto made as props for Off the Lab, EMMA, 2019",
        width: 760,
        height: 1024,
        caption: "One of the wheeled figures I made for the performance."
      }
    ],
    thumbnailPosition: "80% 60%"
  },
  {
    slug: "eating-together",
    title: "Eating Together",
    year: "2019",
    projectType: "Research performance",
    role: "Authorship and performance",
    categories: [
      "learning",
      "community",
      "research"
    ],
    tags: [
      "community",
      "cooking",
      "participatory practice",
      "conference"
    ],
    shortDescription: "Community research through cooking, performance, and shared ritual.",
    fullDescription: [
      "Eating Together explored togetherness through cooking as both artistic practice and research method.",
      "Eating Together grew out of \"Visual arts in context,\" a Nordic doctoral course held at the University of Agder in November 2018 and taught by Helene Illeris, Mira Kallio-Tavin (Aalto University), and Anette Göthlund (Konstfack).",
      "Eating Together was my individual contribution, presented the following year at MAKING | INSEA 2019 in Vancouver as part of a six-author collaborative paper."
    ],
    links: [],
    media: [
      {
        type: "image",
        src: "assets/projects/eating-together/eating-together-01.jpeg",
        thumbnail: "assets/projects/eating-together/eating-together-01-thumb.jpg",
        alt: "Conference participants around a table, each holding red string connecting across the room, with a small pot of soup and cooking materials on the table",
        width: 1532,
        height: 1147,
        caption: "Participants connected by a shared red string, with the soup prepared for Eating Together."
      }
    ]
  },
  {
    slug: "flying-duets",
    title: "Flying Duets",
    year: "2017",
    projectType: "Performance and video art project",
    role: "Videography and video editing",
    categories: [
      "community",
      "learning",
      "moving image"
    ],
    tags: [
      "Goethe-Institut",
      "multiculturalism",
      "borders",
      "young people"
    ],
    shortDescription: "Performance and video project exploring contact through paired movement.",
    fullDescription: [
      "Flying Duets was a performance and video art project conceived and directed by Vassia Valkanioti at Schloss Bröllin, Germany, in 2017, supported through START, Create Cultural Change (Robert Bosch Stiftung). The project brought participants from different backgrounds into two-person movement duets, exploring contact and connection through shared movement.",
      "I worked as videographer and video editor, filming and editing a series of short videos from the project, alongside fellow videographer Judith Ferreira."
    ],
    links: [
      {
        label: "Project site",
        url: "https://flyingduets.wordpress.com/"
      }
    ],
    media: [
      {
        type: "image",
        src: "assets/projects/flying-duets/flying-duets-01.jpeg",
        thumbnail: "assets/projects/flying-duets/flying-duets-01-thumb.jpg",
        alt: "Two people on a large wooden A-frame structure at Schloss Bröllin, Germany",
        width: 789,
        height: 368,
        caption: "Two performers in a movement duet at Schloss Bröllin, Germany."
      },
      {
        type: "video",
        src: "assets/projects/flying-duets/flying-duets-02.mp4",
        thumbnail: "assets/projects/flying-duets/flying-duets-02-poster.jpg",
        alt: "Two participants moving on a wooden A-frame structure in the grounds of Schloss Bröllin, Germany",
        width: 1280,
        height: 720,
        caption: "Movement and contact between two performers, from one of the Flying Duets videos."
      },
      {
        type: "video",
        src: "assets/projects/flying-duets/flying-duets-03.mp4",
        thumbnail: "assets/projects/flying-duets/flying-duets-03-poster.jpg",
        alt: "Two participants in a field, engaging in a close physical movement and contact exercise",
        width: 1280,
        height: 720,
        caption: "Two participants exploring contact and exchange through movement in Flying Duets."
      }
    ],
    thumbnailPosition: "56% center"
  },
  {
    slug: "bqg",
    title: "BQG",
    year: "2014-2015",
    projectType: "Participatory photography project",
    role: "Art mediation, photography facilitation, and project coordination",
    categories: [
      "learning",
      "community"
    ],
    tags: [
      "Lisbon",
      "photography",
      "community",
      "participatory practice"
    ],
    shortDescription: "Participatory photography with young people in Lisbon.",
    fullDescription: [
      "BQG was a participatory photography project with young people from Bairro Quinta Grande in Lisbon, developed within Projeto Claquete E5G as part of Programa Escolhas. I worked as a mediator, facilitating the photography process while the participants photographed their own neighbourhood.",
      "The young people selected and curated their photographs for the exhibition Quinta Grande a Preto e Branco, presented at Casa dos Mundos in Lisbon in November 2015."
    ],
    links: [],
    mediaNote: "Photographs from this project are not shown online, to protect the privacy of the people in them.",
    media: []
  },
  {
    slug: "sagrada-familia",
    title: "Sagrada Família",
    year: "2015",
    projectType: "Community portrait project",
    role: "Concept and portrait photography",
    categories: [
      "community",
      "research"
    ],
    tags: [
      "portraiture",
      "home",
      "community",
      "belonging"
    ],
    shortDescription: "Portrait project about home, trust, and invitation.",
    fullDescription: [
      "Sagrada Família grew from questions of home, privacy, and who gets invited across the threshold into family space. Developed in Bairro da Quinta Grande, Lisbon, the project involved portraits made inside residents' homes.",
      "Diogo P. and Filipa F. helped me build the trust that made these visits possible. The portraits were returned to the families afterwards, and the visits were audio-recorded as part of the process."
    ],
    links: [],
    mediaNote: "Photographs from this project are not shown online, to protect the privacy of the people in them.",
    media: []
  },
  {
    slug: "viagem-de-volta",
    title: "Viagem de Volta",
    year: "2012",
    projectType: "Installation",
    role: "Concept, installation, and electronics",
    categories: [
      "exhibitions"
    ],
    tags: [
      "installation",
      "arduino",
      "migration",
      "Aveiro"
    ],
    shortDescription: "Installation shaped by memories of the Portuguese Colonial War and decolonisation, built around a suitcase and fog.",
    fullDescription: [
      "Viagem de Volta grew from different traces of Portugal's colonial history. Friends had families who returned to Portugal from former Portuguese colonies in Africa during decolonisation. My uncle served in the Portuguese military during the Portuguese Colonial War and later showed me photographs from that period, including images of the conflict's violence. The installation also used a real suitcase connected to a child's return from Guinea during the same period.",
      "I designed the installation and an Arduino-controlled timer that cycled a fog machine, gradually filling the space with mist around the suitcase. The work was shown at Museu de Aveiro in 2012 as part of the University of Aveiro's Mestrado em Criação Artística Contemporânea."
    ],
    links: [],
    media: [
      {
        type: "image",
        src: "assets/projects/viagem-de-volta/viagem-de-volta-01.jpg",
        thumbnail: "assets/projects/viagem-de-volta/viagem-de-volta-01-thumb.jpg",
        alt: "A suitcase standing alone in a fog-filled room, lit warmly and casting a long shadow across the floor",
        width: 1600,
        height: 1066,
        caption: "The suitcase at the centre of Viagem de Volta, part of the installation at Museu de Aveiro."
      },
      {
        type: "image",
        src: "assets/projects/viagem-de-volta/viagem-de-volta-02.jpg",
        thumbnail: "assets/projects/viagem-de-volta/viagem-de-volta-02-thumb.jpg",
        alt: "The Viagem de Volta installation room without fog, showing the suitcase alone on the floor",
        width: 1600,
        height: 1066,
        caption: "Viagem de Volta before the fog cycle."
      },
      {
        type: "image",
        src: "assets/projects/viagem-de-volta/viagem-de-volta-03.jpg",
        thumbnail: "assets/projects/viagem-de-volta/viagem-de-volta-03-thumb.jpg",
        alt: "Hand-drawn circuit diagram for an Arduino-controlled relay and fog-machine timer",
        width: 640,
        height: 336,
        caption: "Hand-drawn circuit for the timed fog-machine control."
      }
    ]
  },
  {
    slug: "prossigo",
    title: "Prossigo",
    year: "2012",
    projectType: "Sound and video installation",
    role: "Creative coding, videography, prop making, and sound design",
    categories: [
      "exhibitions"
    ],
    tags: [
      "installation",
      "sound",
      "video",
      "São Pedro do Sul"
    ],
    shortDescription: "A diverted stream, recorded and rebuilt into a four-channel sound and video installation.",
    fullDescription: [
      "Created during the Festival Som e Arquitectura Rural in São Pedro do Sul, Prossigo began by diverting the course of a stream with flat stones and recording the resulting movement and sound. The material was later reconstructed as a four-channel sound and video installation.",
      "Created with Emídio Medeiros, Rodrigo Malvar, and Rogério Guimarães."
    ],
    links: [
      {
        label: "Aalto research page",
        url: "https://research.aalto.fi/en/publications/prossigo"
      },
      {
        label: "PÚBLICO article",
        url: "https://www.publico.pt/2012/04/04/culturaipsilon/noticia/um-festival-para-redescobrir-a-ruralidade-303011"
      }
    ],
    media: [
      {
        type: "image",
        src: "assets/projects/prossigo/prossigo-01.jpg",
        thumbnail: "assets/projects/prossigo/prossigo-01-thumb.jpg",
        alt: "Flat stones redirect water through a stream during the Prossigo field intervention",
        width: 1600,
        height: 1066,
        caption: "Flat stones redirecting the stream during the field intervention."
      },
      {
        type: "image",
        src: "assets/projects/prossigo/prossigo-drawing.jpg",
        thumbnail: "assets/projects/prossigo/prossigo-drawing-thumb.jpg",
        alt: "Drawing by Emídio Medeiros showing the stream route, rural stone structures, and sound-recording positions for Prossigo",
        width: 1416,
        height: 1600,
        caption: "Working drawing for Prossigo by Emídio Medeiros."
      },
      {
        type: "image",
        src: "assets/projects/prossigo/prossigo-02.jpg",
        thumbnail: "assets/projects/prossigo/prossigo-02-thumb.jpg",
        alt: "Water flowing around a large stone at the Prossigo field site",
        width: 1600,
        height: 1066,
        caption: "Water moving around a stone in the altered stream."
      },
      {
        type: "image",
        src: "assets/projects/prossigo/prossigo-03.jpg",
        thumbnail: "assets/projects/prossigo/prossigo-03-thumb.jpg",
        alt: "Projected stream footage across stone structures in the Prossigo installation",
        width: 1600,
        height: 898,
        caption: "Field recordings projected across the reconstructed installation."
      }
    ]
  }
];
