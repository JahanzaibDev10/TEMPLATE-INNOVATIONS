import About from "@/components/home-one/about";
import AutoSlider from "@/components/home-one/auto-slider";
import Hero from "@/components/home-one/hero";
import Projects from "@/components/home-one/projects";
import Services from "@/components/home-one/services";
import Teams from "@/components/home-one/teams";
import Testimonial from "@/components/home-one/testimonial";
import WhyChooseUs from "@/components/home-one/why-choose-us";

// Teams images
import Team1Img from "@/public/images/team/faisal.jpeg";
import Team2Img from "@/public/images/team/moiz.jpeg";
import Team3Img from "@/public/images/team/zaibi.jpeg";
import Team4Img from "@/public/images/team/ahmad.jpeg";

const servicesData = [
	{
		id: crypto.randomUUID(),
		title: "Full-Stack Web Development",
		description:
			"End-to-end web application development using React.js, Node.js, Next.js, and modern frameworks — built for performance, scalability, and long-term growth.",
		icon: "icon-web",
	},
	{
		id: crypto.randomUUID(),
		title: "AI-Powered Tools & Automation",
		description:
			"We build intelligent, AI-driven products including resume builders, job automation tools, and smart assistants powered by OpenAI and cutting-edge ML models.",
		icon: "icon-design-thinking",
	},
	{
		id: crypto.randomUUID(),
		title: "Chrome Extension Development",
		description:
			"Custom Chrome extensions that automate workflows, enhance browsing, and supercharge productivity — built with the Chrome Extension API and modern JavaScript.",
		icon: "icon-branding",
	},
	{
		id: crypto.randomUUID(),
		title: "SaaS Platforms & Tech Consulting",
		description:
			"We architect and deliver scalable SaaS platforms, CMS solutions, and provide expert tech consulting to help you choose the right stack and strategy for your product.",
		icon: "icon-design-tools",
	},
];

const teamsData = [
	{
		id: crypto.randomUUID(),
		name: "Faisal Yaqoob",
		designation: "CEO & Founder",
		img: Team1Img,
		linkedin: "https://www.linkedin.com/in/facebook-ads-scaling-expert/",
	},
	{
		id: crypto.randomUUID(),
		name: "Abdul Moiz",
		designation: "COO & Co-Founder",
		img: Team2Img,
		linkedin: "https://www.linkedin.com/in/chandjr0/",
	},
	{
		id: crypto.randomUUID(),
		name: "Zohaib Islam",
		designation: "CTO & Co-Founder",
		img: Team3Img,
		linkedin: "https://www.linkedin.com/in/zohaib-islam-5b9888212/",
	},
	{
		id: crypto.randomUUID(),
		name: "Ahmad Shereyar",
		designation: "Marketing Manager",
		img: Team4Img,
		linkedin: "https://www.linkedin.com/in/ahmad-shehreyar-khan-44705315b/",
	},
];

export default function HomeOne() {
	return (
		<>
			<Hero />
			<Services services={servicesData} />
			<About />
			<Projects />
			<WhyChooseUs />
			<Testimonial />
			<AutoSlider />
			<Teams teams={teamsData} />
		</>
	);
}
