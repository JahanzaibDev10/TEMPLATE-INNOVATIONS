import Categories from "./Categories";
import RecentPosts from "./RecentPosts";
import Search from "./Search";
import Tags from "./Tags";

import Blog1Img from "../../public/images/blog/blog3.png";
import Blog2Img from "../../public/images/blog/blog4.png";
import Blog3Img from "../../public/images/blog/blog5.png";
import FadeInStagger from "../animation/FadeInStagger";
import BlogCard from "./BlogCard";

const blogData = [
	{
		id: crypto.randomUUID(),
		title: "Why Every Business Needs Managed IT Support in 2025",
		content:
			"Managed IT support reduces downtime, strengthens security, and lets your team focus on growth. Discover why outsourcing IT is the smartest move businesses are making right now.",
		category: "IT Support",
		date: "January 15, 2025",
		img: Blog1Img,
	},
	{
		id: crypto.randomUUID(),
		title: "Top 5 Cybersecurity Threats Facing SMBs Today",
		content:
			"From phishing attacks to ransomware, small and medium businesses are increasingly targeted. Learn how proactive IT support defends your business around the clock.",
		category: "Cybersecurity",
		date: "January 10, 2025",
		img: Blog2Img,
	},
	{
		id: crypto.randomUUID(),
		title: "Cloud Migration: How We Help Businesses Move Safely",
		content:
			"Migrating to the cloud unlocks scalability and remote access — but it requires expert planning. Here is how our IT team ensures a smooth, secure transition for your operations.",
		category: "Cloud Services",
		date: "January 5, 2025",
		img: Blog3Img,
	},
];
function Blog() {
	return (
		<div className="section aximo-section-padding2">
			<div className="container">
				<div className="row">
					<div className="col-lg-8">
						{blogData.map((blog, index) => (
							<FadeInStagger className="single-post-item" key={blog.id} index={index}>
								<BlogCard key={blog.id} blog={blog} />
							</FadeInStagger>
						))}
					</div>
					<div className="col-lg-4">
						<div className="right-sidebar">
							<Search />
							<Categories />
							<RecentPosts />
							<Tags />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Blog;
