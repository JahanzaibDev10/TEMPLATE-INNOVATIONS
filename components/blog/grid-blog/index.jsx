import Categories from "../Categories";
import RecentPosts from "../RecentPosts";
import Search from "../Search";
import Tags from "../Tags";

import FadeInStagger from "@/components/animation/FadeInStagger";
import Blog5Img from "../../../public/images/blog/blog10.png";
import Blog6Img from "../../../public/images/blog/blog11.png";
import Blog1Img from "../../../public/images/blog/blog6.png";
import Blog2Img from "../../../public/images/blog/blog7.png";
import Blog3Img from "../../../public/images/blog/blog8.png";
import Blog4Img from "../../../public/images/blog/blog9.png";
import GridBlogCard from "./GridBlogCard";

const gridBlogData = [
	{
		id: crypto.randomUUID(),
		title: "How AI Chatbots Are Changing Customer Experience",
		category: "Technology",
		date: "January 10, 2025",
		img: Blog1Img,
	},
	{
		id: crypto.randomUUID(),
		title: "Why Custom Websites Matter in 2025",
		category: "Solutions",
		date: "January 8, 2025",
		img: Blog2Img,
	},
	{
		id: crypto.randomUUID(),
		title: "Must-Have Features for High-Converting Mobile Apps",
		date: "January 5, 2025",
		category: "Technology",
		img: Blog3Img,
	},
	{
		id: crypto.randomUUID(),
		title: "Optimizing E-Commerce Platforms for Performance",
		category: "Solutions",
		date: "January 2, 2025",
		img: Blog4Img,
	},
	{
		id: crypto.randomUUID(),
		title: "Choosing the Right Tech Stack for Startups",
		category: "Consulting",
		date: "December 28, 2024",
		img: Blog5Img,
	},
	{
		id: crypto.randomUUID(),
		title: "The Power of Custom Chrome Extensions in Automation",
		category: "Automation",
		date: "December 22, 2024",
		img: Blog6Img,
	},
];
function GridBlog() {
	return (
		<div className="section aximo-section-padding2">
			<div className="container">
				<div className="row">
					<div className="col-lg-8">
						<div className="row">
							{gridBlogData.map((blog, index) => (
								<FadeInStagger className="col-xl-6" key={blog.id} index={index}>
									<GridBlogCard blog={blog} />
								</FadeInStagger>
							))}
						</div>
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

export default GridBlog;
