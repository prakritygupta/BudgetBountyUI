import React from "react";
import { useParams, Link } from "react-router-dom";
import { getPartnerIcon } from "./partner-icons.jsx";
import "./CategoryDetailPage.css";

// We need the full data here to find the correct category
const partnerDataByCategory = {
	food: {
		title: "Food & Drink",
		description: "Satisfy your cravings and get rewarded with every order.",
		partners: [
			{ id: "f1", name: "Starbucks", website: "https://www.starbucks.com" },
			{ id: "f2", name: "Third Wave Coffee", website: "https://thirdwavecoffeeroasters.com" },
			{ id: "f3", name: "Taco Bell", website: "https://www.tacobell.com" },
			{ id: "f4", name: "McDonald's", website: "https://www.mcdonalds.com" },
			{ id: "f5", name: "Zomato", website: "https://www.zomato.com" },
			{ id: "f6", name: "Swiggy", website: "https://www.swiggy.com" },
		],
	},
	retail: {
		title: "Retail Therapy",
		description: "Shop from your favorite brands and turn your wishlist into reality.",
		partners: [
			{ id: "r1", name: "Amazon", website: "https://www.amazon.com" },
			{ id: "r2", name: "Flipkart", website: "https://www.flipkart.com" },
			{ id: "r3", name: "Myntra", website: "https://www.myntra.com" },
			{ id: "r4", name: "Nykaa", website: "https://www.nykaa.com" },
			{ id: "r5", name: "Croma", website: "https://www.croma.com" },
			{ id: "r6", name: "Decathlon", website: "https://www.decathlon.in" },
		],
	},
	entertainment: {
		title: "Entertainment",
		description: "Use your points for experiences you'll never forget.",
		partners: [
			{ id: "e1", name: "BookMyShow", website: "https://www.bookmyshow.com" },
			{ id: "e2", name: "PVR Cinemas", website: "https://www.pvrcinemas.com" },
			{ id: "e3", name: "Spotify", website: "https://www.spotify.com" },
			{ id: "e4", name: "Netflix", website: "https://www.netflix.com" },
			{ id: "e5", name: "Prime Video", website: "https://www.primevideo.com" },
		],
	},
	travel: {
		title: "Travel & Adventure",
		description: "Your next getaway is closer than you think. Fly, stay, and explore.",
		partners: [
			{ id: "t1", name: "MakeMyTrip", website: "https://www.makemytrip.com" },
			{ id: "t2", name: "Goibibo", website: "https://www.goibibo.com" },
			{ id: "t3", name: "British Airways", website: "https://www.britishairways.com" },
			{ id: "t4", name: "Marriott Bonvoy", website: "https://www.marriott.com" },
			{ id: "t5", name: "Uber", website: "https://www.uber.com" },
		],
	},
	charity: {
		title: "Charity",
		description: "Make a difference by donating your points to a cause you care about.",
		partners: [
			{ id: "c1", name: "UNICEF", website: "https://www.unicef.org" },
			{ id: "c2", name: "Red Cross", website: "https://www.redcross.org" },
			{ id: "c3", name: "WWF", website: "https://www.worldwildlife.org" },
			{ id: "c4", name: "Akshaya Patra Foundation", website: "https://www.akshayapatra.org" },
		],
	},
};

function CategoryDetailPage() {
	// useParams hook from React Router gets the ':categoryId' from the URL
	const { categoryId } = useParams();
	const categoryData = partnerDataByCategory[categoryId];

	if (!categoryData) {
		return <h2>Category not found!</h2>;
	}

	const handlePartnerClick = (website) => {
		window.open(website, "_blank");
	};

	return (
		<div className="category-detail-page">
			<Link to="/partners" className="back-link">
				← Back to All Partners
			</Link>
			<div className="category-detail-header">
				<h1>{categoryData.title}</h1>
				<p className="intro-text">{categoryData.description}</p>
			</div>
			<div className="brand-grid">
				{categoryData.partners.map((partner) => (
					<div key={partner.id} className="brand-card" onClick={() => handlePartnerClick(partner.website)} title={`Visit ${partner.name} website`} style={{ cursor: "pointer" }}>
						<div className="brand-icon-container">{getPartnerIcon(partner.name) || <span className="brand-initial">{partner.name.charAt(0)}</span>}</div>
						<span className="brand-name">{partner.name}</span>
					</div>
				))}
			</div>
		</div>
	);
}

export default CategoryDetailPage;
