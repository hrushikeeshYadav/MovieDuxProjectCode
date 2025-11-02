import React from "react";      
import '../styles.css';

export default function Header() {
  return (
    <header className="header">
        <img className="logo" src="logo.png" alt="MovieDux" />
      <h2 className="app-subtitle">It is time for popcorn! Find your next moview here.</h2>
    </header>
  );
}   

