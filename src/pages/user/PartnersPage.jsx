// export default PartnersPage;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getPartnerIcon } from './partner-icons';
import './PartnersPage.css';

const partnerDataByCategory = {
  food: {
    id: 'food',
    title: "Food & Drink",
    description: "Satisfy your cravings and get rewarded with every order.",
    partners: [
      { id: 'f1', name: 'Starbucks' }, { id: 'f2', name: 'Third Wave Coffee' },
      { id: 'f3', name: 'Taco Bell' }, { id: 'f4', name: 'McDonald\'s' },
      { id: 'f5', name: 'Zomato' }, { id: 'f6', name: 'Swiggy' },
    ]
  },
  retail: {
    id: 'retail',
    title: "Retail Therapy",
    description: "Shop from your favorite brands and turn your wishlist into reality.",
    partners: [
      { id: 'r1', name: 'Amazon' }, { id: 'r2', name: 'Flipkart' },
      { id: 'r3', name: 'Myntra' }, { id: 'r4', name: 'Nykaa' },
      { id: 'r5', name: 'Croma' }, { id: 'r6', name: 'Decathlon' },
    ]
  },
  entertainment: {
    id: 'entertainment',
    title: "Entertainment",
    description: "Use your points for experiences you'll never forget.",
    partners: [
      { id: 'e1', name: 'BookMyShow' }, { id: 'e2', name: 'PVR Cinemas' },
      { id: 'e3', name: 'Spotify' }, { id: 'e4', name: 'Netflix' },
      { id: 'e5', name: 'Prime Video' },
    ]
  },
  travel: {
    id: 'travel',
    title: "Travel & Adventure",
    description: "Your next getaway is closer than you think. Fly, stay, and explore.",
    partners: [
      { id: 't1', name: 'MakeMyTrip' }, { id: 't2', name: 'Goibibo' },
      { id: 't3', name: 'British Airways' }, { id: 't4', name: 'Marriott Bonvoy' },
      { id: 't5', name: 'Uber' },
    ]
  },
  charity: {
    id: 'charity',
    title: "Charity",
    description: "Make a difference by donating your points to a cause you care about.",
    partners: [
      { id: 'c1', name: 'UNICEF' },
      { id: 'c2', name: 'Red Cross' },
      { id: 'c3', name: 'WWF' },
      { id: 'c4', name: 'Akshaya Patra Foundation' },
    ]
  }
};

// --- Footer Component Updated with SVGs ---
function Footer() {
  const SupportIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z"></path></svg>;
  const BranchIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path></svg>;
  const AppIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17 1H7c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-2-2-2zm0 18H7V5h10v14zM8 6h8v2H8z"></path></svg>;
  const FacebookIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2-2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2m13 2h-2.5A3.5 3.5 0 0 0 12 8.5V11H9v3h3v7h3v-7h3s0-1.45-.15-3.03C17.65 11.23 17 11 17 11h-2.5V8.5a.5.5 0 0 1 .5-.5H18V5z"></path></svg>;
  const TwitterIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M22.46 6c-.77.35-1.6.58-2.46.67.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.22-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"></path></svg>;
  const LinkedInIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2-2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-11 5H5v11h3V8zm-1.5-2.25A1.75 1.75 0 0 0 5 7.5a1.75 1.75 0 0 0 1.5-1.75A1.75 1.75 0 0 0 5 4a1.75 1.75 0 0 0-1.5 1.75M18 8h-2.5c-1.93 0-3.5 1.57-3.5 3.5V19h3v-5.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5V19h3V11.5c0-1.93-1.57-3.5-3.5-3.5z"></path></svg>;

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-top-item">
            <SupportIcon /> Support Centre
          </div>
          <div className="footer-top-item">
            <BranchIcon /> Find a branch
          </div>
          <div className="footer-top-item">
            <AppIcon /> Get the app
          </div>
        </div>

        <div className="footer-main">
          <div className="footer-column">
            <h3>Products</h3>
            <ul>
              <li><a href="#">Bank accounts</a></li>
              <li><a href="#">Savings</a></li>
              <li><a href="#">Investments</a></li>
              <li><a href="#">Credit cards</a></li>
              <li><a href="#">Loans</a></li>
              <li><a href="#">Mortgages</a></li>
              <li><a href="#">Insurance</a></li>
              <li><a href="#">Reward accounts and cards</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Life Moments</h3>
            <ul>
              <li><a href="#">View all Life moments</a></li>
              <li><a href="#">Managing your money</a></li>
              <li><a href="#">Struggling financially</a></li>
              <li><a href="#">Bereavement</a></li>
              <li><a href="#">Financial Health Check</a></li>
              <li><a href="#">First time buyer guide</a></li>
              <li><a href="#">Travel Guide</a></li>
              <li><a href="#">Financial abuse</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Help and support</h3>
            <ul>
              <li><a href="#">Support</a></li>
              <li><a href="#">Security</a></li>
              <li><a href="#">Service status</a></li>
              <li><a href="#">Mobile app</a></li>
              <li><a href="#">Online Banking</a></li>
              <li><a href="#">Banking with us</a></li>
              <li><a href="#">Home Energy Hub</a></li>
              <li><a href="#">Detecting and preventing financial crime</a></li>
              <li><a href="#">Access to cash</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-links">
            <a href="#">Privacy & Cookies</a>
            <a href="#">Website T&Cs & FSCS</a>
            <a href="#">Accessibility</a>
            <a href="#">Careers</a>
            <a href="#">Site Map</a>
          </div>
          <div className="footer-social-icons">
            <a href="#"><FacebookIcon /></a>
            <a href="#"><TwitterIcon /></a>
            <a href="#"><LinkedInIcon /></a>
          </div>
        </div>
        <div className="footer-legal">
          <p>Copyright © Budget Bounty 2025. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}


function PartnersPage() {
  const [expandedCard, setExpandedCard] = useState(null);

  const toggleCard = (categoryId) => {
    setExpandedCard(expandedCard === categoryId ? null : categoryId);
  };

  return (
    <div className="partners-page">
      <div className="partners-banner">
        <div className="banner-content-wrapper">
          <p className="banner-subtitle">MyRewards</p>
          <h1 className="banner-title">BudgetBounty MyRewards Partners</h1>
        </div>
      </div>

      <div className="info-section">
        <h2>With MyRewards partners you can...</h2>
        <div className="info-cards-container">
          <div className="info-card">
            <h3>Earn Rewards when you spend with your debit or credit card</h3>
            <p>Maybe you enjoy a morning coffee on your way to work, or like to do your weekly shop at a supermarket partner. As a Reward customer, you could earn back a percentage of your spend as Rewards when you use your card at our partners. Partners can change, so log in to MyRewards regularly to see new offers.</p>
          </div>
          <div className="info-card">
            <h3>Exchange your Rewards for eGift codes</h3>
            <p>Your Rewards can be exchanged for e-gift cards which you can use at selected partners either in store or online. For example, 5,000 points could be exchanged for a ₹500 eGift card, plus you could get 4% back in extra Rewards. Our partners change regularly, so log in to see new ways to exchange your Rewards.</p>
          </div>
          <div className="info-card">
            <h3>Donate your Rewards</h3>
            <p>Feel like making a difference? We'll exchange your Rewards into cash and send your donation directly to one of our chosen charities. A donation of 5,000 points could become a ₹500 donation to causes like UNICEF, Red Cross, and more. It’s easy and can all be done within your app.</p>
          </div>
        </div>
      </div>
      
      <div className="earn-rewards-section">
        {/* Earn rewards content */}
      </div>

      <div className="category-title-bar">
        <div className="category-title-content">
          <svg width="24" height="24" viewBox="0 0 24 24"><path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zm0-8h14V7H7v2z"></path></svg>
          <h2>Partner categories</h2>
        </div>
      </div>

      <div className="card-container">
        {partnerDataByCategory && Object.values(partnerDataByCategory).map(category => (
          <div key={category.id || category.title} className="card">
            <div className="card-main-content">
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <div className="card-buttons">
                {/* FIX 1: The 'to' prop now uses a template literal string */}
                <Link to={`/partners/${category.id}`} className="btn">Explore</Link>
                {category.partners.length > 0 && (
                  <button
                    onClick={() => toggleCard(category.id)}
                    className="btn-secondary"
                  >
                    {expandedCard === category.id ? 'Hide Partners' : 'Show Partners'}
                  </button>
                )}
              </div>
            </div>
            {/* FIX 2: The 'className' prop now uses a template literal string */}
            <div className={`partner-logo-container ${expandedCard === category.id ? 'expanded' : ''}`}>
              <div className="logo-scroller">
                {category.partners.map(partner => (
                  <div key={partner.id} className="mini-logo">
                    {getPartnerIcon(partner.name)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <Footer />
    </div>
  );
}

export default PartnersPage;