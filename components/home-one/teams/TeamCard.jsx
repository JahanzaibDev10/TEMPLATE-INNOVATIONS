import Image from "next/image";

function TeamCard({ team: { name, designation, img, linkedin } }) {
	return (
		<div className="aximo-team-wrap">
			<div className="aximo-team-thumb">
				<a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={`View ${name} on LinkedIn`}>
					{/* Fixed-height container → all cards same size, image covers without distortion */}
					<div style={{ position: "relative", width: "100%", height: "340px", overflow: "hidden" }}>
						<Image
							src={img}
							alt={name}
							fill
							style={{ objectFit: "cover", objectPosition: "top center", transition: "transform 0.5s", transform: "scale(1)" }}
							sizes="(max-width: 768px) 100vw, 25vw"
						/>
					</div>
				</a>
				<div className="aximo-social-icon team-social">
					<ul>
						<li>
							<a href={linkedin} target="_blank" rel="noopener noreferrer">
								<i className="icon-linkedin"></i>
							</a>
						</li>
					</ul>
				</div>
			</div>
			<div className="aximo-team-data">
				<a href={linkedin} target="_blank" rel="noopener noreferrer">
					{/* font-weight 600 = semibold, visibly lighter than the default heavy heading */}
					<h3 style={{ fontWeight: "600" }}>{name}</h3>
				</a>
				{designation && (
					<p style={{ fontSize: "16px", color: "#666", marginTop: "4px" }}>{designation}</p>
				)}
			</div>
		</div>
	);
}

export default TeamCard;
