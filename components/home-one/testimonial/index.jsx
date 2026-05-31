import FadeInStagger from "@/components/animation/FadeInStagger";
import Image from "next/image";
import Star2Img from "../../../public/images/v1/star2.png";
import Thumb1Img from "../../../public/images/v1/t_thumb1.png";
import Thumb2Img from "../../../public/images/v1/t_thumb2.png";
import Thumb3Img from "../../../public/images/v1/t_thumb3.png";
import Thumb4Img from "../../../public/images/v1/t_thumb4.png";
import TestimonialCard from "./TestimonialCard";

const testimonialsData = [
	{
		id: crypto.randomUUID(),
		rating: 5,
		title: "Game-changer for our digital presence!",
		description:
			"Partnering with The Innovations has been a game-changer. They rebuilt our entire digital presence with precision, speed, and a modern UI/UX that truly reflects our brand. Their communication and technical expertise are unmatched. Highly recommended for any serious business looking to scale online.",
		author: "Jeff Turnbow",
		designation: "CEO, Winning Local",
		img: Thumb1Img,
	},
	{
		id: crypto.randomUUID(),
		rating: 5,
		title: "Incredible service from start to finish",
		description:
			"Incredible service from start to finish. From custom API integrations to front-end performance optimization, everything was delivered with attention to detail. Our marketing platform runs smoother and faster thanks to their expert development. Will be working with them again soon!",
		author: "Mathieu SAUDEL",
		designation: "CEO, Again Marketing",
		img: Thumb2Img,
	},
	{
		id: crypto.randomUUID(),
		rating: 5,
		title: "Professional, creative & results-driven",
		description:
			"They developed a high-performing website for my business that not only looks stunning but also converts better. The backend is robust and easy to manage, and the team was always ready to go the extra mile. Truly professional and creative — exceeded every expectation.",
		author: "Sandy Khuls",
		designation: "Owner, Nu Business Life",
		img: Thumb3Img,
	},
	{
		id: crypto.randomUUID(),
		rating: 5,
		title: "Transformed our brand from ordinary to extraordinary",
		description:
			"The team at The Innovations transformed our brand with exceptional technical skill and strategic thinking. Their expertise in full-stack development, performance optimization, and scalable architecture gave our platform a massive boost. A truly world-class tech partner.",
		author: "Daniel Mark",
		designation: "Marketing Director",
		img: Thumb4Img,
	},
];

function Testimonial() {
	return (
		<div className="section aximo-section-padding3">
			<div className="container">
				<div className="aximo-section-title center">
					<h2>
						Clients are always
						<span className="aximo-title-animation">
							satisfied with us
							<span className="aximo-title-icon">
								<Image src={Star2Img} alt="Star2Img" />
							</span>
						</span>
					</h2>
				</div>
				<div className="row">
					{testimonialsData.map((testimonial, index) => (
						<FadeInStagger index={index} className="col-lg-6" key={testimonial.id}>
							<TestimonialCard testimonial={testimonial} />
						</FadeInStagger>
					))}
				</div>
			</div>
		</div>
	);
}

export default Testimonial;
