// Menu.jsx
import React, { useEffect } from 'react';

export default function Menu() {
  useEffect(() => {
    const element = document.getElementById('menu-content');
    console.log('element:', element); // Debugging output
    if (element) {
      element.innerHTML = 'Content here';
    } else {
      console.error('Element with ID "menu-content" not found');
    }
  }, []);

  return (
    <div>
      <div id="menu-content"></div>
    </div>
  );
}
