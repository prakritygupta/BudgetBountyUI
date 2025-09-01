import React from 'react';

// This function returns an <img> element with the logo for a given partner name.
export function getPartnerIcon(partnerName) {
  const logoMap = {
    'Starbucks': 'https://cdn.simpleicons.org/starbucks/00704A',
    'Third Wave Coffee': 'https://logo.clearbit.com/thirdwavecoffee.in',
    'Taco Bell': 'https://cdn.simpleicons.org/tacobell/702283',
    'McDonald\'s': 'https://cdn.simpleicons.org/mcdonalds/FFBC0A',
    'Zomato': 'https://cdn.simpleicons.org/zomato/CB202D',
    'Swiggy': 'https://logo.clearbit.com/swiggy.com',
    'Amazon': 'https://logo.clearbit.com/amazon.com',
    'Flipkart': 'https://cdn.simpleicons.org/flipkart/2874F0',
    'Myntra': 'https://logo.clearbit.com/myntra.com',
    'Nykaa': 'https://logo.clearbit.com/nykaa.com',
    'Croma': 'https://logo.clearbit.com/croma.com',
    'Decathlon': 'https://logo.clearbit.com/decathlon.com',
    'BookMyShow': 'https://logo.clearbit.com/bookmyshow.com',
    'PVR Cinemas': 'https://logo.clearbit.com/pvrcinemas.com',
    'Spotify': 'https://cdn.simpleicons.org/spotify/1ED760',
    'Netflix': 'https://cdn.simpleicons.org/netflix/E50914',
    'Prime Video': 'https://logo.clearbit.com/primevideo.com',
    'MakeMyTrip': 'https://logo.clearbit.com/makemytrip.com',
    'Goibibo': 'https://logo.clearbit.com/goibibo.com',
    'British Airways': 'https://cdn.simpleicons.org/britishairways/0F2A82',
    'Marriott Bonvoy': 'https://cdn.simpleicons.org/marriott/A70025',
    'Uber': 'https://cdn.simpleicons.org/uber/000000',
    // --- New Charity Logos ---
    'UNICEF': 'https://logo.clearbit.com/unicef.org',
    'Red Cross': 'https://logo.clearbit.com/redcross.org',
    'WWF': 'https://logo.clearbit.com/worldwildlife.org',
    'Akshaya Patra Foundation': 'https://logo.clearbit.com/akshayapatra.org',
  };

  const logoUrl = logoMap[partnerName];

  if (logoUrl) {
    // FIX: The 'alt' prop now correctly uses a template literal string
    return <img src={logoUrl} alt={`${partnerName} logo`} className="brand-logo" />;
  }

  // Return null if no logo is found, so the component can fall back to the initial.
  return null;
}