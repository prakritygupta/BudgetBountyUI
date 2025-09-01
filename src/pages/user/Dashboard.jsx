import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

// New FAQ Component with interactive state
function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
  { 
    q: "I think I'm missing some Rewards", 
    a: "Rewards can take a few days to be credited depending on the type of transaction. Please check your recent transactions and reward terms. If you still believe Rewards are missing, contact our support team with your transaction details for investigation." 
  },
  { 
    q: "I exchanged my Rewards, but I've not received my eGift code/points ?", 
    a: "After exchanging, eGift codes or points are usually delivered within a few hours, but in some cases, it may take up to 48 hours. Please check your registered email (including spam/junk folders). If you still haven’t received them, reach out to customer support." 
  },
  { 
    q: "I can see MyRewards on my mobile app/Online Banking but I don't have a Reward current account or credit card - why?", 
    a: "Sometimes you may see the MyRewards section if you've previously held a Rewards account or product. If you don’t currently have an eligible product, you won’t be able to earn new Rewards, but any existing balance will still be shown until it is used or expires." 
  },
  { 
    q: "What happens to my MyRewards balance if I close my accounts?", 
    a: "Once your account is closed, your MyRewards balance will no longer accumulate. You will usually have a limited period to redeem any remaining Rewards before they expire. We recommend redeeming them prior to account closure." 
  },
  { 
    q: "How do I exchange my Rewards now that I have closed MyRewards?", 
    a: "If your MyRewards account is closed, you won’t be able to exchange Rewards. Please make sure to redeem your Rewards before closing the account. If the account has already been closed, any unredeemed Rewards may be forfeited." 
  }
];

  const toggleFAQ = index => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-section">
      <h2>MyRewards FAQs</h2>
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div key={index} className="faq-item" onClick={() => toggleFAQ(index)}>
            <div className="faq-question">
              <span>+</span> {faq.q}
            </div>
            {openIndex === index && <div className="faq-answer">{faq.a}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}


// It's good practice to create a separate component for a complex element like a footer
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-top-item">
            {/* Placeholder for Support icon */}
            <span>?</span> Support Centre
          </div>
          <div className="footer-top-item">
            {/* Placeholder for Branch icon */}
            <span>&#9906;</span> Find a branch
          </div>
          <div className="footer-top-item">
            {/* Placeholder for App icon */}
            <span>&#9924;</span> Get the app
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
            {/* Placeholder icons */}
            <span>f</span>
            <span>X</span>
            <span>in</span>
          </div>
        </div>
        <div className="footer-legal">
          <p>Copyright © Budget Bounty 2025. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}


function Dashboard({ user }) {
  return (
    <>
      <div className="dashboard">
        {/* Rewards Banner is now the first element */}
        <div className="rewards-banner">
          <div className="rewards-banner-text">
            <p>MyRewards</p>
            <h3>
              Earn <span className="highlight">Rewards</span> with Budget Bounty
            </h3>
          </div>
        </div>

        {/* --- New Informational Section --- */}
        <div className="rewards-info-section">
          <h2>What are Rewards?</h2>
          <p>
            MyRewards allows you to earn related Rewards in a variety of ways such as when you pay Direct Debits, spend with your debit or credit card or log in to the mobile app.
          </p>
          <p>
            You can watch your Rewards grow in the app and when you have more than £5 in Rewards you can choose to convert them into money to bank, exchange or donate.
          </p>

          <h2>How to earn Rewards</h2>
          <p>
            The way you can earn Rewards will be different depending on which current account or credit card you have with us. The easiest way to see your offers is to log into your mobile app and click 'Earn' to view your retailers. Partner offers and Reward amounts may vary.
          </p>

          {/* --- Illustrated Cards Section --- */}
          <div className="illustrated-card-container">
            <div className="illustrated-card">
              <div className="card-icon-background" style={{ backgroundColor: '#e0f8e9' }}>
                {/* Placeholder for bill icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="#34c759" viewBox="0 0 256 256"><path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,176H48V48H208V208ZM104,88a12,12,0,1,1,12,12A12,12,0,0,1,104,88Zm44,28H88a4,4,0,0,0-4,4v48a4,4,0,0,0,4,4h60a4,4,0,0,0,4-4V120A4,4,0,0,0,148,116Zm-4,48H92V124h52Z"></path></svg>
              </div>
              <h3>Earn upto 1000 in Rewards</h3>
            </div>
            <div className="illustrated-card">
              <div className="card-icon-background" style={{ backgroundColor: '#fff0d5' }}>
                {/* Placeholder for phone icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="#ff9500" viewBox="0 0 256 256"><path d="M160,24H96A32.09,32.09,0,0,0,64,56V200a32.09,32.09,0,0,0,32,32h64a32.09,32.09,0,0,0,32-32V56A32.09,32.09,0,0,0,160,24Zm16,176a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16V56a16,16,0,0,1,16-16h64a16,16,0,0,1,16,16Zm-40-36a12,12,0,1,1,12-12A12,12,0,0,1,136,164Z"></path></svg>
              </div>
              <h3>Earn upto 2500 in Rewards</h3>
            </div>
            <div className="illustrated-card">
              <div className="card-icon-background" style={{ backgroundColor: '#fde7f3' }}>
                {/* Placeholder for shopping bag icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="#ff2d55" viewBox="0 0 256 256"><path d="M216,64H176a48,48,0,0,0-96,0H40a16,16,0,0,0-16,16V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64ZM128,40a32.09,32.09,0,0,1,32,32H96A32.09,32.09,0,0,1,128,40ZM216,200H40V80H216Z"></path></svg>
              </div>
              <h3>Earn between 15-65%</h3>
            </div>
          </div>

        </div>
        {/* --- End of New Section --- */}


        {/* User greeting and intro text are now below the new section */}
        {/*<h2>Hi, {user.name}</h2>
        
        <p className="intro-text">
          Welcome to the Rewards System Dashboard.
        </p>*/}

        {/* Existing Card Container */}
        <div className="card-container">
          <div className="card">
            <h3>Say hello to our partners</h3>
            <p>Explore exclusive offers from our partner brands.</p>
            <Link to="/partners" className="btn">Explore</Link>
          </div>

          <div className="card">
            <h3>View your transactions</h3>
            <p>Check detailed reward point transactions.</p>
            <Link to="/transactions" className="btn">Go</Link>
          </div>
          
          <div className="card">
            <h3>Redeem Points</h3>
            <p>Redeem your points for gift cards and vouchers.</p>
            <Link to="/redeem" className="btn">Go</Link>
          </div>
        </div>

        {/* --- FAQ Section Added Here --- */}
        <FAQ />

      </div>
      <Footer />
    </>
  );
}

export default Dashboard;