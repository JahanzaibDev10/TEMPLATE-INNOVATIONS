import Image from "next/image";
import Star2Img from "./star2.png";

function Content() {
	return (
		<div className="aximo-default-content">
			<h2>
				<span className="aximo-title-animation">
					Our proven process
					<span className="aximo-title-icon">
						<Image src={Star2Img} alt="Star2Img" />
					</span>
				</span>
				delivers results
			</h2>
			<p>
				We follow a clear, collaborative process from discovery to launch — ensuring every solution is
				strategically aligned with your business goals and built for long-term scalability.
			</p>
			<p>
				Our expert team combines deep technical knowledge with real business insight to deliver
				future-ready digital products that drive measurable growth for our clients.
			</p>
		</div>
	);
}

export default Content;
