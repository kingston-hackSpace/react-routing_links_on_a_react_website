import logo from "./logo.svg"
import "./App.css"


import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Menu from "./pages/Menu";
import Story from "./pages/Story";
import Archive from "./pages/Archive";

import React, { useEffect, useRef } from "react"

function App() {
return (
<BrowserRouter>
	<Routes>
		<Route path= "/" element={<Home />} />
		<Route path= "/about" element={<About />} />
		<Route path= "/menu" element={<Menu />} />
		<Route path= "/story" element={<Story />} />
		<Route path= "/archive" element={<Archive />} />
	</Routes>
</BrowserRouter>);
 
}
export default App
