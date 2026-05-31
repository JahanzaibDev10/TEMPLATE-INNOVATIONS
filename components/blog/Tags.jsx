import Link from "next/link";
const tagsData = ["IT Consulting", "Cybersecurity", "Cloud Solutions", "Tech Support", "Managed IT", "Network Security"];
function Tags() {
	return (
		<div className="widget">
			<h3 className="wp-block-heading">Tags:</h3>
			<div className="wp-block-tag-cloud">
				{tagsData.map((tag) => (
					<Link key={crypto.randomUUID()} href="/blog">
						{tag}
					</Link>
				))}
			</div>
		</div>
	);
}

export default Tags;
