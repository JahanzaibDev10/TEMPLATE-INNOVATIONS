import Image from "next/image";
import SingleImg from "../../public/images/service/service-single.png";
import Star2Img from "../../public/images/v1/star2.png";
import FadeInUp from "../animation/FadeInUp";
import WorkingApproach from "./WorkingApproach";
function ServiceDetails() {
	return (
		<div className="section aximo-section-padding2 pb-0">
			<div className="container">
				<div className="aximo-service-details-wrap">
					<FadeInUp className="aximo-service-details-thumb">
						<Image src={SingleImg} alt="Single img" sizes="100vw" />
					</FadeInUp>
					<div className="row">
						<div className="col-lg-8">
							<div className="aximo-default-content">
								<h2>
									<span className="aximo-title-animation">
										Full-Stack Tech &amp; AI
										<span className="aximo-title-icon">
											<Image src={Star2Img} alt="star" />
										</span>
									</span>
									Product Development
								</h2>
								<p>
									Full-stack development involves building both the user-facing interface (frontend) and the database, server architecture, and API endpoints (backend) to form a complete, production-ready product.
								</p>
								<p>
									By integrating advanced OpenAI GPT models, Chrome Extension automation, and high-performance databases, we create software that streamlines workflows and drives business growth.
								</p>
							</div>
						</div>
					</div>
					<div className="row">
						<div className="col-lg-6">
							<div className="aximo-user-interface">
								<h3>1/ Frontend Development:</h3>
								<ul>
									<li>
										Frontend refers to the visual interface and overall user experience of a product. We use React, Next.js, and modern CSS/SCSS to build responsive, fast-loading interfaces.
									</li>
									<li>
										Our developers are responsible for ensuring high performance, semantic markup, and cross-browser compatibility.
									</li>
									<li>
										Key aspects include responsive layouts, animations, user interactions, and clean code integration.
									</li>
								</ul>
							</div>
						</div>
						<div className="col-lg-6">
							<div className="aximo-user-interface">
								<h3>2/ Backend &amp; Database Engineering:</h3>
								<ul>
									<li>
										Backend focuses on server-side logic, database management, and API integrations that power the application.
									</li>
									<li>
										We build robust, secure APIs using Node.js, Express, and databases like PostgreSQL, MongoDB, or MySQL/Sequelize.
									</li>
									<li>
										Key aspects include authentication, data flow, server architecture, third-party API integrations, and cloud hosting.
									</li>
								</ul>
							</div>
						</div>
					</div>
					<div className="aximo-faq-wrap">
						<WorkingApproach />
					</div>
				</div>
			</div>
		</div>
	);
}

export default ServiceDetails;
