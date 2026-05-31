import FadeInStagger from "@/components/animation/FadeInStagger";
import Portfolio1Img from "../../../public/images/portfolio/p_1.png";
import Portfolio2Img from "../../../public/images/portfolio/p_2.png";
import Portfolio3Img from "../../../public/images/portfolio/p_3.png";
import Portfolio4Img from "../../../public/images/portfolio/p_4.png";
import Portfolio5Img from "../../../public/images/portfolio/p_5.png";
import Portfolio6Img from "../../../public/images/portfolio/p_6.png";
import Portfolio7Img from "../../../public/images/portfolio/p_7.png";
import Portfolio8Img from "../../../public/images/portfolio/p_8.png";
import PortfolioCard from "./PortfolioCard";

const portfolioListData = [
	{
		id: crypto.randomUUID(),
		title: "Streamlined Resume Creation Platform",
		description:
			"A powerful web-based Resume Builder supporting multiple modern templates, real-time preview, and PDF generation.",
		img: Portfolio1Img,
	},
	{
		id: crypto.randomUUID(),
		title: "Job Application Autofill Chrome Extension",
		description:
			"A custom Chrome Extension that automates job applications by auto-filling fields on popular job boards.",
		img: Portfolio2Img,
	},
	{
		id: crypto.randomUUID(),
		title: "Dynamic Drone Data — 3D Aerial Services",
		description:
			"A MERN stack aerial services platform with advanced GSAP animations and a secure admin panel.",
		img: Portfolio3Img,
	},
	{
		id: crypto.randomUUID(),
		title: "Markhor Naturals — E-commerce Platform",
		description:
			"A premium Shilajit sales site for the US, UK, and Dubai markets built with React and Sequelize.",
		img: Portfolio4Img,
	},
	{
		id: crypto.randomUUID(),
		title: "EV4PK — E-bike Store",
		description:
			"An e-commerce storefront for electric bikes and scooties across Pakistan.",
		img: Portfolio5Img,
	},
	{
		id: crypto.randomUUID(),
		title: "Tech Consulting & Strategy",
		description:
			"Architecting systems, selecting tech stacks, and designing growth strategies for modern SaaS products.",
		img: Portfolio6Img,
	},
	{
		id: crypto.randomUUID(),
		title: "Custom SaaS Architecture",
		description:
			"Custom software-as-a-service platforms with stripe payments, subscription control, and user workspaces.",
		img: Portfolio7Img,
	},
	{
		id: crypto.randomUUID(),
		title: "API Integrations & Dashboards",
		description:
			"Building robust server-side logic, secure RESTful APIs, and administrative control panels.",
		img: Portfolio8Img,
	},
];
function PortfolioList() {
	return (
		<div className="section aximo-project-page aximo-section-padding5">
			<div className="container">
				<div className="row">
					{portfolioListData.map((portfolio, index) => (
						<FadeInStagger className="col-lg-6" key={portfolio.id} index={index}>
							<PortfolioCard portfolio={portfolio} />
						</FadeInStagger>
					))}
				</div>
			</div>
		</div>
	);
}

export default PortfolioList;
