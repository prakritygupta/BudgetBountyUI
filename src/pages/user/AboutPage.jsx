import React from "react";
import "./AboutPage.css";

function AboutPage() {
  return (
    <div className="about-page">
      <div className="about-banner">
        <h1>About Budget Bounty</h1>
        <p className="banner-subtitle">Empowering Financial Wellness Through Smart Rewards</p>
      </div>

      <div className="about-content">
        <div className="content-section">
          <h2>Our Mission</h2>
          <p>At Budget Bounty, we believe that financial wellness should be accessible to everyone. Our innovative rewards system is designed to help you save money while earning valuable rewards on your everyday spending. We're committed to making financial management simple, rewarding, and sustainable.</p>
        </div>

        <div className="content-section">
          <h2>What We Do</h2>
          <p>Budget Bounty is a comprehensive financial rewards platform that partners with leading brands across various industries to offer you exclusive deals and cashback opportunities. Whether you're shopping for groceries, dining out, or planning your next vacation, our platform ensures you get the most value from every transaction.</p>
        </div>

        <div className="content-section">
          <h2>How It Works</h2>
          <div className="how-it-works">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Sign Up</h3>
              <p>Create your free account and link your payment methods</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Shop & Earn</h3>
              <p>Make purchases through our partner network and earn rewards automatically</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Redeem</h3>
              <p>Convert your accumulated points into cash, gift cards, or charitable donations</p>
            </div>
          </div>
        </div>

        <div className="content-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-item">
              <h3>Transparency</h3>
              <p>Clear, honest communication about how rewards are earned and redeemed</p>
            </div>
            <div className="value-item">
              <h3>Security</h3>
              <p>Bank-level security to protect your financial information and transactions</p>
            </div>
            <div className="value-item">
              <h3>Innovation</h3>
              <p>Continuous improvement of our platform to better serve our users</p>
            </div>
            <div className="value-item">
              <h3>Community</h3>
              <p>Building a supportive network of users who share financial goals</p>
            </div>
          </div>
        </div>

        <div className="content-section">
          <h2>Our Partners</h2>
          <p>We've carefully selected our partner network to include brands that align with our values and offer genuine value to our users. From major retailers to local businesses, our partners represent the best in their respective industries.</p>
          <p>Our partnerships span across multiple categories including:</p>
          <div className="partner-categories">
            <div className="partner-category">
              <h3>Food & Beverage</h3>
              <p>Restaurants, cafes, and food delivery services</p>
            </div>
            <div className="partner-category">
              <h3>Retail</h3>
              <p>Online and offline shopping destinations</p>
            </div>
            <div className="partner-category">
              <h3>Entertainment</h3>
              <p>Streaming services, cinemas, and gaming platforms</p>
            </div>
            <div className="partner-category">
              <h3>Travel</h3>
              <p>Airlines, hotels, and transportation services</p>
            </div>
            <div className="partner-category">
              <h3>Charity</h3>
              <p>Non-profit organizations making a difference</p>
            </div>
          </div>
        </div>

        <div className="content-section">
          <h2>Technology & Innovation</h2>
          <p>Our platform leverages cutting-edge technology to provide a seamless user experience. We use advanced algorithms to match you with the best offers, real-time tracking for your rewards, and secure APIs to ensure smooth integration with our partner network.</p>
          <p>We're constantly exploring new technologies like artificial intelligence and machine learning to improve our service offerings and provide personalized recommendations based on your spending patterns and preferences.</p>
        </div>

        <div className="content-section">
          <h2>Community Impact</h2>
          <p>Beyond individual rewards, Budget Bounty is committed to making a positive impact on our community. Through our charitable giving program, users can donate their earned points to support various causes and organizations.</p>
          <p>We also partner with educational institutions to promote financial literacy and help people develop better money management skills.</p>
        </div>

        <div className="content-section">
          <h2>Get Started Today</h2>
          <p>Ready to start earning rewards while managing your finances better? Join thousands of users who are already benefiting from the Budget Bounty platform. Sign up today and discover how easy it is to turn your everyday spending into valuable rewards.</p>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
