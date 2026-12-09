import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter, HashRouter } from "react-router-dom"
import App from "./App"
import { IS_FILE, installFileMode } from "./lib/file-mode"
import "./index.css"
import "./redox.css"
import "./redox-pages.css"
import "./lp.css"
import "./sekora.css"
import "./pages.css"

// On a web address pages have clean URLs (/services). Opened straight from a
// folder (file://) there is no server, so pages are chosen with #/services.
installFileMode()
const Router = IS_FILE ? HashRouter : BrowserRouter

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Router>
      <App />
    </Router>
  </React.StrictMode>,
)
