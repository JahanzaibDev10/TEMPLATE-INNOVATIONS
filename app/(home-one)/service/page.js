import BreadCrumb from "@/components/common/Breadcrumb";
import TwoColumnFaq from "@/components/contact/TwoColumnFaq";
import AutoSlider from "@/components/home-one/auto-slider";
import Services from "@/components/home-one/services";
import WhyChooseUs from "@/components/home-one/why-choose-us";

const services = [
	{
		id: crypto.randomUUID(),
		title: "Full-Stack Web Development",
		description:
			"End-to-end web application development using React.js, Node.js, Next.js, and modern databases — built for high performance and long-term scalability.",
		icon: "icon-web",
	},
	{
		id: crypto.randomUUID(),
		title: "AI-Powered Tools & Automation",
		description:
			"Building custom AI chatbots, resume builders, and job search automation systems powered by OpenAI GPT APIs and machine learning models.",
		icon: "icon-design-thinking",
	},
	{
		id: crypto.randomUUID(),
		title: "Chrome Extension Development",
		description:
			"Developing customized browser extensions that automate repetitive online actions, extract web data, and boost user productivity.",
		icon: "icon-branding",
	},
	{
		id: crypto.randomUUID(),
		title: "SaaS Platforms & Tech Consulting",
		description:
			"Providing strategic advice on technical architectures, select modern tech stacks, and develop highly scalable SaaS portals.",
		icon: "icon-design-tools",
	},
	{
		id: crypto.randomUUID(),
		title: "E-Commerce Web Solutions",
		description:
			"Creating customized, high-converting checkout flows and online stores built for local and international markets with secure payments.",
		icon: "icon-layers",
	},
	{
		id: crypto.randomUUID(),
		title: "Custom Dashboards & Admin Panels",
		description:
			"Architecting internal administration systems, analytics tools, and databases with role-based user management.",
		icon: "icon-target-1",
	},
	{
		id: crypto.randomUUID(),
		title: "3D Mapping & Drone Portals",
		description:
			"Integrating advanced animations, 3D photography systems, and custom maps to showcase drone photography and mapping services.",
		icon: "icon-chef",
	},
	{
		id: crypto.randomUUID(),
		title: "API Integrations & Backend",
		description:
			"Developing robust RESTful APIs, securing backend services, and integrating third-party messaging, payment, and mailing APIs.",
		icon: "icon-rating-stars-1",
	},
];

function ServicePage() {
	return (
		<>
			<BreadCrumb title="Service" />
			<Services services={services} />
			<AutoSlider />
			<WhyChooseUs />
			<TwoColumnFaq />
		</>
	);
}

export default ServicePage;
