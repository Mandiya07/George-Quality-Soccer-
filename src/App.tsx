/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import Teams from './pages/Teams';
import Registration from './pages/Registration';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
import Sponsorship from './pages/Sponsorship';
import Fixtures from './pages/Fixtures';
import Players from './pages/Players';
import SuccessStories from './pages/SuccessStories';
import CoachingStaff from './pages/CoachingStaff';
import PlayerDevelopment from './pages/PlayerDevelopment';
import Tournaments from './pages/Tournaments';
import CommunityImpact from './pages/CommunityImpact';
import Shop from './pages/Shop';
import Blog from './pages/Blog';

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/registration" element={<Registration />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/sponsorship" element={<Sponsorship />} />
            <Route path="/fixtures" element={<Fixtures />} />
            <Route path="/players" element={<Players />} />
            <Route path="/success-stories" element={<SuccessStories />} />
            <Route path="/coaching-staff" element={<CoachingStaff />} />
            <Route path="/player-development" element={<PlayerDevelopment />} />
            <Route path="/tournaments" element={<Tournaments />} />
            <Route path="/community-impact" element={<CommunityImpact />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/blog" element={<Blog />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

