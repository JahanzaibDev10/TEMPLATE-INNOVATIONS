import Image from "next/image";
import QuestionImg from "../../public/images/icon/question.svg";
import Star2Img from "../../public/images/v1/star2.png";
const faqData = {
	faq1: [
		{
			id: crypto.randomUUID(),
			title: "What tech services do you offer?",
			text: "We specialize in full-stack web development, AI integration (like custom chatbots), Chrome extension development, SaaS architecture, and tech consulting.",
		},
		{
			id: crypto.randomUUID(),
			title: "What is your development process like?",
			text: "Our process starts with deep technical discovery & strategy, followed by development with clean code best practices, testing, deployment, and ongoing post-launch scaling.",
		},
		{
			id: crypto.randomUUID(),
			title: "How do you handle project scope and pricing?",
			text: "Project costs depend on complexity and stack requirements. We provide a detailed technical roadmap and quote after discussing your business requirements.",
		},
	],
	faq2: [
		{
			id: crypto.randomUUID(),
			title: "What tech stack do you recommend?",
			text: "We typically use modern, high-performance stacks like React, Next.js, Node.js, and Express, with databases like PostgreSQL or MySQL/Sequelize, and OpenAI/GPT API integrations.",
		},
		{
			id: crypto.randomUUID(),
			title: "Can you integrate third-party APIs?",
			text: "Yes, we have deep experience integrating payment gateways (Stripe), email providers, AI models, custom analytics platforms, and database synchronization tools.",
		},
		{
			id: crypto.randomUUID(),
			title: "Do you support existing applications?",
			text: "Yes, we offer tech consulting and support to help you refactor, optimize performance, or scale your existing web platforms and SaaS solutions.",
		},
	],
};
function TwoColumnFaq() {
	return (
		<div className="section aximo-section-padding">
			<div className="container">
				<div className="aximo-section-title center">
					<h2>
						These FAQs help
						<span className="aximo-title-animation">
							clients learn about us
							<span className="aximo-title-icon">
								<Image src={Star2Img} alt="Star" />
							</span>
						</span>
					</h2>
				</div>
				<div className="row">
					<div className="col-lg-6">
						<div className="aximo-accordion-normal-wrap responsive-margin">
							{faqData.faq1.map((faq) => (
								<div key={faq.id} className="aximo-accordion-normal-item">
									<div className="aximo-accordion-normal-icon">
										<Image src={QuestionImg} alt="QuestionImg" />
									</div>
									<div className="aximo-accordion-normal-data">
										<h3>{faq.title}</h3>
										<p>{faq.text}</p>
									</div>
								</div>
							))}
						</div>
					</div>
					<div className="col-lg-6">
						<div className="aximo-accordion-normal-wrap">
							{faqData.faq2.map((faq) => (
								<div key={faq.id} className="aximo-accordion-normal-item">
									<div className="aximo-accordion-normal-icon">
										<Image src={QuestionImg} alt="QuestionImg" />
									</div>
									<div className="aximo-accordion-normal-data">
										<h3>{faq.title}</h3>
										<p>{faq.text}</p>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default TwoColumnFaq;
