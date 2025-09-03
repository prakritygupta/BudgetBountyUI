import React, { useState, useRef, useEffect } from "react";
import "./TermsPage.css";

function TermsPage() {
  const [activeSection, setActiveSection] = useState("general");
  const contentRef = useRef(null);

  const sections = {
    general: "General Terms",
    accounts: "Account Terms",
    rewards: "Rewards Program",
    privacy: "Privacy & Security",
    liability: "Liability & Disclaimers",
    changes: "Changes & Termination",
  };

  // Scroll to top of content area when section changes
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  }, [activeSection]);

  const handleSectionChange = (sectionKey) => {
    setActiveSection(sectionKey);
    if (contentRef.current) contentRef.current.scrollTop = 0;
  };

  return (
    <div className="terms-page">
      <div className="terms-banner">
        <h1>Terms & Conditions</h1>
        <p className="banner-subtitle">Last updated: January 2025</p>
      </div>

      <div className="terms-container">
        <div className="terms-sidebar">
          <h3>Quick Navigation</h3>
          <ul className="terms-nav">
            {Object.entries(sections).map(([key, label]) => (
              <li key={key}>
                <button
                  className={`nav-button ${activeSection === key ? "active" : ""}`}
                  onClick={() => handleSectionChange(key)}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="terms-content" ref={contentRef}>
          {activeSection === "general" && (
            <div className="content-section">
              <h2>General Terms</h2>
              <p>These Terms and Conditions ("Terms") govern your use of the Budget Bounty platform and services. By accessing or using our platform, you agree to be bound by these Terms.</p>
              <h3>1. Acceptance of Terms</h3>
              <p>By creating an account or using our services, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree to these Terms, please do not use our platform.</p>
              <h3>2. Eligibility</h3>
              <p>You must be at least 18 years old and have the legal capacity to enter into these Terms. You must also have a valid payment method and be a resident of a supported region.</p>
              <h3>3. Platform Description</h3>
              <p>Budget Bounty is a financial rewards platform that allows users to earn rewards through partner transactions, manage their spending, and redeem accumulated points for various benefits.</p>
            </div>
          )}

          {activeSection === "accounts" && (
            <div className="content-section">
              <h2>Account Terms</h2>
              <h3>1. Account Creation</h3>
              <p>To use our services, you must create an account by providing accurate, current, and complete information. You are responsible for maintaining the confidentiality of your account credentials.</p>
              <h3>2. Account Security</h3>
              <p>You are responsible for all activities that occur under your account. You must immediately notify us of any unauthorized use of your account or any other breach of security.</p>
              <h3>3. Account Verification</h3>
              <p>We may require you to verify your identity and provide additional information to maintain account security and comply with regulatory requirements.</p>
              <h3>4. Account Suspension</h3>
              <p>We reserve the right to suspend or terminate your account if you violate these Terms, engage in fraudulent activity, or for any other reason at our sole discretion.</p>
            </div>
          )}

          {activeSection === "rewards" && (
            <div className="content-section">
              <h2>Rewards Program</h2>
              <h3>1. Earning Rewards</h3>
              <p>Rewards are earned through qualifying transactions with our partner network. Reward rates and qualifying criteria may vary by partner and are subject to change.</p>
              <h3>2. Reward Calculation</h3>
              <p>Rewards are calculated based on the net transaction amount after returns, refunds, and applicable fees. We reserve the right to adjust reward calculations for any reason.</p>
              <h3>3. Reward Expiration</h3>
              <p>Rewards may expire if your account is inactive for an extended period. Expiration policies are clearly communicated in your account dashboard.</p>
              <h3>4. Reward Redemption</h3>
              <p>Rewards can be redeemed for cash, gift cards, charitable donations, or other benefits as available. Minimum redemption amounts may apply.</p>
              <h3>5. Partner Offers</h3>
              <p>Partner offers and reward rates are subject to change without notice. We do not guarantee the availability of specific offers or reward rates.</p>
            </div>
          )}

          {activeSection === "privacy" && (
            <div className="content-section">
              <h2>Privacy & Security</h2>
              <h3>1. Data Collection</h3>
              <p>We collect and process personal information as described in our Privacy Policy. By using our platform, you consent to such collection and processing.</p>
              <h3>2. Data Security</h3>
              <p>We implement industry-standard security measures to protect your personal information. However, no method of transmission over the internet is 100% secure.</p>
              <h3>3. Data Sharing</h3>
              <p>We may share your information with partners to facilitate rewards processing and with service providers who assist in platform operations.</p>
              <h3>4. Third-Party Services</h3>
              <p>Our platform may integrate with third-party services. We are not responsible for the privacy practices of these third parties.</p>
            </div>
          )}

          {activeSection === "liability" && (
            <div className="content-section">
              <h2>Liability & Disclaimers</h2>
              <h3>1. Service Availability</h3>
              <p>We strive to maintain platform availability but do not guarantee uninterrupted service. We are not liable for any damages resulting from service interruptions.</p>
              <h3>2. Partner Transactions</h3>
              <p>We are not responsible for the quality, delivery, or fulfillment of partner products or services. Partner disputes must be resolved directly with the partner.</p>
              <h3>3. Limitation of Liability</h3>
              <p>Our total liability to you for any claims arising from these Terms or our services shall not exceed the total amount of rewards earned in the 12 months preceding the claim.</p>
              <h3>4. Indemnification</h3>
              <p>You agree to indemnify and hold harmless Budget Bounty from any claims, damages, or expenses arising from your use of our platform or violation of these Terms.</p>
            </div>
          )}

          {activeSection === "changes" && (
            <div className="content-section">
              <h2>Changes & Termination</h2>
              <h3>1. Terms Modifications</h3>
              <p>We may modify these Terms at any time. Material changes will be communicated through email or platform notifications. Continued use constitutes acceptance of modified Terms.</p>
              <h3>2. Service Changes</h3>
              <p>We may modify, suspend, or discontinue any aspect of our services at any time with or without notice.</p>
              <h3>3. Account Termination</h3>
              <p>You may terminate your account at any time by contacting customer support. Upon termination, you may lose access to earned rewards and platform features.</p>
              <h3>4. Survival</h3>
              <p>Certain provisions of these Terms, including those relating to liability, indemnification, and dispute resolution, shall survive termination of your account.</p>
            </div>
          )}

          <div className="terms-footer">
            <h3>Contact Information</h3>
            <p>If you have any questions about these Terms and Conditions, please contact us at:</p>
            <div className="contact-info">
              <p><strong>Email:</strong> legal@budgetbounty.com</p>
              <p><strong>Phone:</strong> +1 (555) 123-4567</p>
              <p><strong>Address:</strong> 123 Financial District, New York, NY 10001</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TermsPage;
