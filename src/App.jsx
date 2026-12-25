import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuth } from './context/AuthContext.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import CareerExplorer from './pages/CareerExplorer.jsx';
import Simulator from './pages/Simulator.jsx';
import Assistant from './pages/Assistant.jsx';
import Roadmap from './pages/Roadmap.jsx';
import Resources from './pages/Resources.jsx';
import Guidance from './pages/Guidance.jsx';
import Profile from './pages/Profile.jsx';
import CareerDetails from './pages/CareerDetails.jsx';
import AdminPanel from './pages/AdminPanel.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/admin')) {
    return <><ScrollToTop /><AdminPanel /></>;
  }

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/careers" element={<CareerExplorer />} />
          <Route path="/careers/:slug" element={<CareerDetails />} />
          <Route path="/simulator" element={<Simulator />} />
          <Route path="/assistant" element={<Assistant />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/guidance" element={<Guidance />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
