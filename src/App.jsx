import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import "./App.css";
// import Cards from "./components/Cards";

export default function App() {
  return (
    <>
      <div>
        <Navbar />
        <Home />
        {/* <Cards /> */}
      </div>
    </>
  );
}
