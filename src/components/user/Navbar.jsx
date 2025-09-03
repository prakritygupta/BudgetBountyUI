// // import React from 'react';
// // import { Link } from 'react-router-dom';
// // import './Navbar.css';

// // function Navbar({ currentUser, onLogout }) {
// //   return (
// //     <nav className="navbar">
// //       <h1 className="nav-title">Rewards System</h1>
      
// //       {currentUser ? (
// //         <ul className="nav-links">
// //           <li><Link to="/dashboard">Dashboard</Link></li>
// //           <li><Link to="/profile">Activities</Link></li>
// //           <li>
// //             <button className="logout-btn" onClick={onLogout}>
// //               Logout
// //             </button>
// //           </li>
// //         </ul>
// //       ) : (
// //         <ul className="nav-links">
// //           <li><Link to="/login">Login</Link></li>
// //         </ul>
// //       )}
// //     </nav>
// //   );
// // }

// // export default Navbar;
// // Navbar.jsx
// import React from 'react';
// import { Link } from 'react-router-dom';
// import './Navbar.css';

// // optional icons (install: npm i react-icons)
// import { LuLayoutDashboard, LuActivity, LuUsers } from 'react-icons/lu';
// import { LuReceiptText } from 'react-icons/lu';
// import { LuGift } from 'react-icons/lu';
// import { MdLogout } from 'react-icons/md';

// function Navbar({ currentUser, onLogout }) {
//   return (
//     <nav className="navbar">
//       <h1 className="nav-title">Rewards System</h1>

//       {currentUser ? (
//         <ul className="nav-links">
//           {/* Primary navigation */}
//           <li>
//             <Link to="/dashboard">
//               <span className="nav-icon" aria-hidden="true"><LuLayoutDashboard /></span>
//               <span className="nav-text">Dashboard</span>
//             </Link>
//           </li>
//           <li>
//             <Link to="/profile">
//               <span className="nav-icon" aria-hidden="true"><LuActivity /></span>
//               <span className="nav-text">Activities</span>
//             </Link>
//           </li>

//           {/* Divider */}
//           <li className="nav-divider" aria-hidden="true" />

//           {/* Quick actions (the three container buttons moved into sidebar) */}
//           <li>
//             <Link to="/partners" className="cta">
//               <span className="nav-icon" aria-hidden="true"><LuUsers /></span>
//               <span className="nav-text">Partners</span>
//             </Link>
//           </li>
//           <li>
//             <Link to="/transactions" className="cta">
//               <span className="nav-icon" aria-hidden="true"><LuReceiptText /></span>
//               <span className="nav-text">Transactions</span>
//             </Link>
//           </li>
//           <li>
//             <Link to="/redeem" className="cta">
//               <span className="nav-icon" aria-hidden="true"><LuGift /></span>
//               <span className="nav-text">Redeem Points</span>
//             </Link>
//           </li>

//           {/* Logout stays last so it pins to bottom */}
//           <li className="logout-item">
//             <button className="logout-btn" onClick={onLogout} aria-label="Logout">
//               <span className="nav-icon" aria-hidden="true"><MdLogout /></span>
//               <span className="nav-text">Logout</span>
//             </button>
//           </li>
//         </ul>
//       ) : (
//         <ul className="nav-links">
//           <li><Link to="/login">Login</Link></li>
//         </ul>
//       )}
//     </nav>
//   );
// }

// export default Navbar;

import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

// Single, consolidated icon import (tree-shakable)
import {
  FiLayout as FiLayoutDashboard,
  FiActivity,
  FiUsers,
  FiFileText,   // used for Transactions and Terms
  FiGift,
  FiInfo,
  FiLogOut
} from 'react-icons/fi';

function Navbar({ currentUser, onLogout }) {
  return (
    <nav className="navbar">
      <h1 className="nav-title">Rewards System</h1>

      {currentUser ? (
        <ul className="nav-links">
          {/* Primary navigation */}
          <li>
            <Link to="/dashboard">
              <span className="nav-icon" aria-hidden="true"><FiLayoutDashboard /></span>
              <span className="nav-text">Dashboard</span>
            </Link>
          </li>
          <li>
            <Link to="/profile">
              <span className="nav-icon" aria-hidden="true"><FiActivity /></span>
              <span className="nav-text">Activities</span>
            </Link>
          </li>

          {/* Divider */}
          <li className="nav-divider" aria-hidden="true" />

          {/* Quick actions in sidebar */}
          <li>
            <Link to="/partners" className="cta">
              <span className="nav-icon" aria-hidden="true"><FiUsers /></span>
              <span className="nav-text">Partners</span>
            </Link>
          </li>
          <li>
            <Link to="/transactions" className="cta">
              <span className="nav-icon" aria-hidden="true"><FiFileText /></span>
              <span className="nav-text">Transactions</span>
            </Link>
          </li>
          <li>
            <Link to="/redeem" className="cta">
              <span className="nav-icon" aria-hidden="true"><FiGift /></span>
              <span className="nav-text">Redeem Points</span>
            </Link>
          </li>

          {/* New pages */}
          <li>
            <Link to="/about" className="cta">
              <span className="nav-icon" aria-hidden="true"><FiInfo /></span>
              <span className="nav-text">About</span>
            </Link>
          </li>
          <li>
            <Link to="/terms" className="cta">
              <span className="nav-icon" aria-hidden="true"><FiFileText /></span>
              <span className="nav-text">Terms</span>
            </Link>
          </li>

          {/* Logout pinned at bottom (last li) */}
          <li className="logout-item">
            <button className="logout-btn" onClick={onLogout} aria-label="Logout">
              <span className="nav-icon" aria-hidden="true"><FiLogOut /></span>
              <span className="nav-text">Logout</span>
            </button>
          </li>
        </ul>
      ) : (
        <ul className="nav-links">
          <li><Link to="/login">Login</Link></li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
