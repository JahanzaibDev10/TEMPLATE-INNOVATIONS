import Image from "next/image";
import Single2Img from "../../public/images/service/service-single2.png";
import Star2Img from "../../public/images/v1/star2.png";
import FadeInRight from "../animation/FadeInRight";

const workingApprochData = [
	{
		id: crypto.randomUUID(),
		title: "Discovery & Technical Strategy",
		description:
			"Define clear technical requirements, choose the optimal tech stack, and map the database architecture and user flows.",
		icon: "icon-search",
	},
	{
		id: crypto.randomUUID(),
		title: "Development & Clean Code",
		description:
			"Build scalable frontend components and secure backend services, maintaining best practices in security and performance.",
		icon: "icon-design-tools",
	},
	{
		id: crypto.randomUUID(),
		title: "Testing, Launch & Scaling",
		description:
			"Perform thorough end-to-end testing, deploy securely, and monitor performance to ensure the platform scales with users.",
		icon: "icon-start-up",
	},
];
function WorkingApproach() {
	return (
		<div className="row">
			<div className="col-lg-5 offset-lg-1 order-lg-1">
				<FadeInRight className="aximo-service-details-thumb2 ">
					<Image src={Single2Img} alt="service" sizes="100vw" />
				</FadeInRight>
			</div>
			<div className="col-lg-6">
				<div className="aximo-default-content">
					<h2>
						<span className="aximo-title-animation">
							Our Approach
							<span className="aximo-title-icon">
								<Image src={Star2Img} alt="star" />
							</span>
						</span>
					</h2>
					<p>
						Our engineering workflow is structured to ensure that every web application, Chrome extension, or AI system we deliver is fast, secure, and built to scale. Here is how we build:
					</p>
				</div>
				<div className="aximo-our-approach">
					{workingApprochData.map((item) => (
						<div className="aximo-iconbox-wrap5" key={item.id}>
							<div className="aximo-iconbox-icon5">
								<i className={`${item.icon}`}></i>
							</div>
							<div className="aximo-iconbox-data5">
								<h3>{item.title}:</h3>
								<div className="aximo-user-interface">
									<ul>
										<li>{item.description}</li>
									</ul>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

export default WorkingApproach;
