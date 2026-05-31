import { FadeInStaggerTwo, FadeInStaggerTwoChildren } from "@/components/animation/FadeInStaggerTwo";
import Image from "next/image";
import Link from "next/link";
import ShapeImg from "../../../public/images/v1/shape1.png";
import StarImg from "../../../public/images/v1/star.png";
import User1Img from "../../../public/images/v1/user1.png";
import User2Img from "../../../public/images/v1/user2.png";
import User3Img from "../../../public/images/v1/user3.png";

function HeroContent() {
	return (
		<FadeInStaggerTwo className="aximo-hero-content">
			<FadeInStaggerTwoChildren>
				<h1>
					<span className="aximo-title-animation">
						Empowering Your Business
						<Image src={StarImg} alt="StarImg" />
					</span>{" "}
					with Digital Expertise
				</h1>
			</FadeInStaggerTwoChildren>
			<FadeInStaggerTwoChildren>
				<p>
					We build scalable web platforms, AI-powered tools, and Chrome extensions that help businesses grow faster. Based in Pakistan, serving clients worldwide with 5+ years of tech excellence.
				</p>
			</FadeInStaggerTwoChildren>
			<FadeInStaggerTwoChildren>
				<div className="aximo-hero-user-wrap">
					<div className="aximo-hero-user-thumb">
						<div className="aximo-hero-user-thumb-item">
							<Image src={User1Img} alt="User1Img" />
						</div>
						<div className="aximo-hero-user-thumb-item">
							<Image src={User3Img} alt="User3Img" />
						</div>
						<div className="aximo-hero-user-thumb-item">
							<Image src={User2Img} alt="User2Img" />
						</div>
					</div>
					<div className="aximo-hero-user-data">
						<p>Trusted by 100+ businesses worldwide</p>
					</div>
				</div>
			</FadeInStaggerTwoChildren>
			<FadeInStaggerTwoChildren>
				<Link className="aximo-call-btn" href="/contact-us">
					Free IT Consultation <i className="icon-call"></i>
				</Link>
				<div className="aximo-hero-shape">
					<Image src={ShapeImg} alt="ShapeImg" />
				</div>
			</FadeInStaggerTwoChildren>
		</FadeInStaggerTwo>
	);
}

export default HeroContent;
