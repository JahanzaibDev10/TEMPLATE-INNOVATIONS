import Link from "next/link";
function Categories() {
	return (
		<div className="widget">
			<h3 className="wp-block-heading">Categories:</h3>
			<ul>
				<li>
					<Link href="/blog">IT Support</Link>
				</li>
				<li>
					<Link href="/blog">Cybersecurity</Link>
				</li>
				<li>
					<Link href="/blog">Cloud Services</Link>
				</li>
				<li>
					<Link href="/blog">Network Infrastructure</Link>
				</li>
				<li>
					<Link href="/blog">Tech Consulting</Link>
				</li>
			</ul>
		</div>
	);
}

export default Categories;
