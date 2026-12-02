// Text follows Ronak's LinkedIn entries. The AMAYAM and Invictus photos also
// appear in fourtysevencode/sponsor-my-build, which supplies their originals.
const profile = "https://www.linkedin.com/in/ronakpal/";
const awardSource = { label: "Honors on LinkedIn ↗", url: `${profile}details/honors/` };

export const honors = [
    {
        slug: "hack-club-haven-bangalore-2026",
        title: "Best Game at Hack Club Haven Bangalore Game Jam",
        issuer: "Hack Club Haven",
        date: "2026-11",
        summary: "Our game, Super Huangs!, was voted Best Game at Haven Bangalore.",
        paragraphs: [
            "Aarav Kohli, Aayush Kadlimatti and I built Super Huangs! for the game jam. Teenagers organized the event at Polaris School of Technology."
        ],
        images: [{
            src: "/assets/honors/haven-best-game.webp",
            width: 1000, height: 563,
            alt: "Super Huangs! and the team’s names on the screen as the Best Game result is announced at Haven Bangalore."
        }],
        source: awardSource
    },
    {
        slug: "ascendant-2026",
        title: "First Runner-Up at Ascendant Hackathon + CTF",
        issuer: "Ascendant Team at Delhi Public School Bangalore East",
        date: "2026-07",
        summary: "Ivan, Harsh, Ritish and I placed second out of more than 30 teams at Ascendant 2026.",
        paragraphs: [
            "The competition combined a hackathon with a capture-the-flag event. HackerEarth, Loadmill and AI Grants India sponsored it."
        ],
        images: [
            { src: "/assets/honors/ascendant-trophy.webp", width: 450, height: 800, alt: "The first runner-up trophy held in front of the Ascendant event banner." },
            { src: "/assets/honors/ascendant-certificate.webp", width: 1280, height: 930, alt: "Certificate of merit for first runner-up at Ascendant 2026." }
        ],
        source: awardSource
    },
    {
        slug: "amayam-2026",
        title: "First Runner-Up at AMAYAM 2026 Hackathon",
        issuer: "National Public School Jayanagar",
        date: "2026-06",
        summary: "My team placed second out of more than 30 teams in Algorithm Arena at the AMAYAM 2026 Hackathon.",
        images: [
            { src: "/assets/honors/amayam-trophy.webp", width: 1175, height: 1600, alt: "The Algorithm Arena trophy from the AMAYAM 2026 Hackathon." },
            { src: "/assets/honors/amayam-certificate.webp", width: 1600, height: 1164, alt: "Certificate of merit from National Public School Jayanagar for Algorithm Arena." }
        ],
        source: awardSource
    },
    {
        slug: "invictus-2025",
        title: "Second Runner-Up at Invictus 2025 CTF",
        issuer: "Delhi Public School Bangalore East",
        date: "2025-08",
        summary: "My team placed third out of 13 teams in Code and Capture, the cybersecurity capture-the-flag competition at Invictus 2025.",
        images: [{
            src: "/assets/honors/invictus-certificate-medal.webp",
            width: 1600, height: 1289,
            alt: "Certificate of merit and medal for third place in Code and Capture at Invictus 2025."
        }],
        source: awardSource
    }
];

export const volunteering = [
    {
        organization: "Hack Club",
        role: "Project Reviewer & Helper for Terra",
        date: "October 2026 – present",
        paragraphs: [
            "I review projects and mentor high school builders around the world through Hack Club Terra, giving technical guidance and feedback on their products."
        ],
        source: { label: "Volunteering on LinkedIn ↗", url: profile }
    },
    {
        organization: "Samanvay",
        role: "Member",
        date: "2026–27",
        paragraphs: [
            "At Samanvay, my school’s mental health and positive psychology club, I create short videos to promote mental health awareness. I also contribute to the club’s fundraising and volunteering initiatives."
        ],
        source: { label: "Education on LinkedIn ↗", url: `${profile}details/education/` }
    }
];
