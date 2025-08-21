import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Features from "./pages/Features";
import Dashboard from "./pages/Dashboard";
import Community from "./pages/Community";
import Contact from "./pages/Contact";
import CropRecommendation from "./pages/CropRecommendation";
import WaterCalculator from "./pages/WaterCalculator";
import ClimateAlerts from "./pages/ClimateAlerts";

export default function App() {
    return ( <
        Router >
        <
        div className = "flex flex-col min-h-screen" > { /* Navbar */ } <
        Navbar / >

        { /* Main Content */ } <
        main className = "flex-grow" >
        <
        Routes >
        <
        Route path = "/"
        element = { < Home / > }
        /> <
        Route path = "/features"
        element = { < Features / > }
        /> <
        Route path = "/dashboard"
        element = { < Dashboard / > }
        /> <
        Route path = "/community"
        element = { < Community / > }
        /> <
        Route path = "/contact"
        element = { < Contact / > }
        />

        { /* ✅ Hidden Routes (not in Navbar) */ } <
        Route path = "/crop-recommendation"
        element = { < CropRecommendation / > }
        /> <
        Route path = "/water-calculator"
        element = { < WaterCalculator / > }
        /> <
        Route path = "/climate-alerts"
        element = { < ClimateAlerts / > }
        /> {/ * Added * /} <
        /Routes> <
        /main>

        { /* Footer */ } <
        Footer / >
        <
        /div> <
        /Router>
    );
}