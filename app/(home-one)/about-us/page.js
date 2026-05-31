import Story from "@/components/about/story";
import BreadCrumb from "@/components/common/Breadcrumb";
import About from "@/components/home-one/about";
import AutoSlider from "@/components/home-one/auto-slider";
import Teams from "@/components/home-one/teams";

import Team1Img from "../../../public/images/team/faisal.jpeg";
import Team2Img from "../../../public/images/team/moiz.jpeg";
import Team3Img from "../../../public/images/team/zaibi.jpeg";
import Team4Img from "../../../public/images/team/ahmad.jpeg";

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

function AboutUs() {
	return (
		<>
			<BreadCrumb title="About Us" />
			<About />
			<Story />
			<AutoSlider />
			<Teams teams={teamsData} />
		</>
	);
}

export default AboutUs;
