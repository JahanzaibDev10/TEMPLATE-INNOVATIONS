"use client";
import Image from "next/image";
import { Mousewheel, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Project1Img from "../../../public/images/v1/project1.png";
import Project2Img from "../../../public/images/v1/project2.png";
import Project3Img from "../../../public/images/v1/project3.png";
import Project4Img from "../../../public/images/v1/project4.png";
import Star2Img from "../../../public/images/v1/star2.png";
import ProjectCard from "./ProjectCard";

const projectsData = [
	{
		id: crypto.randomUUID(),
		title: "Streamlined Resume Creation Platform",
		description:
			"A powerful web-based Resume Builder using React.js and Node.js — supporting multiple modern templates, real-time preview, auto-save, and downloadable PDF generation.",
		img: Project1Img,
	},
	{
		id: crypto.randomUUID(),
		title: "Job Application Autofill Chrome Extension",
		description:
			"A custom Chrome Extension that accelerates online job applications by auto-filling profile data across popular job boards — built with JavaScript and the Chrome Extension API.",
		img: Project2Img,
	},
	{
		id: crypto.randomUUID(),
		title: "Dynamic Drone Data — 3D Aerial Services",
		description:
			"A MERN stack platform for a professional drone company with GSAP animations, 3D mapping showcases, aerial photography, and a powerful admin panel for bookings and content management.",
		img: Project3Img,
	},
	{
		id: crypto.randomUUID(),
		title: "Markhor Naturals — E-Commerce Platform",
		description:
			"An SEO-optimized MERN stack e-commerce site for premium Shilajit sales in the US, UK, and Dubai — with secure payments, Framer Motion animations, and a custom admin dashboard.",
		img: Project4Img,
	},
	{
		id: crypto.randomUUID(),
		title: "EV4PK — Electric Bike Sales Platform",
		description:
			"A cutting-edge e-commerce platform for electric bikes and scooties in Pakistan — built with MERN and Sequelize, featuring product comparisons, real-time inventory, and secure payments.",
		img: Project1Img,
	},
	{
		id: crypto.randomUUID(),
		title: "Custom Full-Stack Web Solutions",
		description:
			"Bespoke, high-performance web platforms tailored for global businesses — from SaaS applications and CMS solutions to AI-integrated dashboards and enterprise-grade web systems.",
		img: Project2Img,
	},
];

const swiperSettings = {
	spaceBetween: 24,
	direction: "horizontal",
	pagination: {
		clickable: true,
	},
	modules: [Pagination, Mousewheel],
	mousewheel: true,
	breakpoints: {
		640: {
			slidesPerView: 1,
		},
		900: {
			slidesPerView: 2,
		},
		1600: {
			slidesPerView: 3.5,
		},
	},
};

function Projects() {
	return (
		<div className="section dark-bg aximo-section-padding">
			<div className="container">
				<div className="aximo-section-title center light">
					<h2>
						Explore our latest
						<span className="aximo-title-animation">
							digital projects
							<span className="aximo-title-icon">
								<Image src={Star2Img} alt="Star2Img" />
							</span>
						</span>
					</h2>
				</div>
			</div>
			<div className="swiper aximo-project-slider">
				<Swiper {...swiperSettings}>
					{projectsData.map((project) => (
						<SwiperSlide key={project.id}>
							<ProjectCard project={project} />
						</SwiperSlide>
					))}
				</Swiper>
			</div>
		</div>
	);
}

export default Projects;
