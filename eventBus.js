// src/eventBus.js - Cross-tab enabled
const chanName = 'rewards-sync';
const bc = (typeof window !== 'undefined' && 'BroadcastChannel' in window) 
  ? new BroadcastChannel(chanName) 
  : null;

const listeners = {};

function notify(event, payload) {
  (listeners[event] || []).forEach(fn => {
    try { fn(payload); } catch {}
  });
}

if (bc) {
  bc.onmessage = (e) => {
    const { event, payload } = e.data || {};
    if (event) notify(event, payload);
  };
} else if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key !== chanName || !e.newValue) return;
    try {
      const { event, payload } = JSON.parse(e.newValue);
      if (event) notify(event, payload);
    } catch {}
  });
}

export default {
  on(event, fn) {
    (listeners[event] ||= []).push(fn);
  },
  
  off(event, fn) {
    listeners[event] = (listeners[event] || []).filter(f => f !== fn);
  },
  
  emit(event, payload) {
    // Same-tab notification
    notify(event, payload);
    
    // Cross-tab notification
    if (bc) {
      bc.postMessage({ event, payload });
    } else if (typeof window !== 'undefined') {
      localStorage.setItem(chanName, JSON.stringify({ event, payload, ts: Date.now() }));
    }
  },
  
  close() {
    if (bc) bc.close();
  }
};
