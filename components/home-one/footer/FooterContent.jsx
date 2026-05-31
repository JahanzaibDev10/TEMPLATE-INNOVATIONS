import Image from "next/image";
import Shape1Img from "../../../public/images/v1/shape1.png";
import Star2Img from "../../../public/images/v1/star2.png";

function FooterContent() {
	return (
		<div className="aximo-default-content light position-relative">
			<h2>
				<span className="aximo-title-animation">
					Let&apos;s build something
					<span className="aximo-title-icon">
						<Image src={Star2Img} alt="Star2Img" />
					</span>
				</span>
				great together
			</h2>
			<p>
				From full-stack web development to AI-powered tools and Chrome extensions — we turn bold
				ideas into scalable digital realities. Let&apos;s grow your business together.
			</p>
			<div className="aximo-info-wrap">
				<div className="aximo-info">
					<ul>
						<li>Call us:</li>
						<li>
							<a href="tel:+923088036084">+92-308-8036084</a>
						</li>
					</ul>
				</div>
				<div className="aximo-info">
					<ul>
						<li>Email us:</li>
						<li>
							<a href="mailto:support@theinnovations.tech">support@theinnovations.tech</a>
						</li>
					</ul>
				</div>
			</div>
			<div className="aximo-social-icon social-large">
				<ul>
					<li>
						<a href="https://www.facebook.com/theinnovations.tech" target="_blank" rel="noopener noreferrer">
							<i className="icon-facebook"></i>
						</a>
					</li>
					<li>
						<a href="https://www.instagram.com/theinnovations.tech/" target="_blank" rel="noopener noreferrer">
							<i className="icon-instagram"></i>
						</a>
					</li>
					<li>
						<a href="https://www.linkedin.com/company/theinnovations/" target="_blank" rel="noopener noreferrer">
							<i className="icon-linkedin"></i>
						</a>
					</li>
				</ul>
			</div>
			<div className="aximo-hero-shape aximo-footer-shape">
				<Image src={Shape1Img} alt="Shape1Img" />
			</div>
		</div>
	);
}

export default FooterContent;
