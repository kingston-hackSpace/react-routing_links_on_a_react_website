import logo from "../../logo.svg"
import "../../App.css"

import React, { useEffect, useRef } from "react"


const About = () =>{
  const ref = useRef({})
    return () => {
    }
  })

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <div id="webar" style={{ maxWidth: "600px" }}></div>
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a className="App-link" href="https://reactjs.org" target="_blank" rel="noopener noreferrer">
          Learn React
        </a>
      </header>
    </div>
  )
};
export default About;
