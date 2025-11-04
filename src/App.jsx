// src/App.jsx (Fixed with proper routing)
import { Routes, Route } from 'react-router-dom';
import Header from './Components/Custom/Header.jsx';
import CreateTrip from './CreateTrip/CreateTrip.jsx';
import Discover from './Components/Pages/Discover.jsx';
import MyTrips from './Components/Pages/MyTrips.jsx';
import Inspiration from './Components/Pages/Inspiration.jsx';
import Login from './Components/Auth/Login.jsx';
import Signup from './Components/Auth/Signup.jsx';
import Support from './Components/Pages/Support.jsx';
import Hero from './Components/Custom/Hero.jsx';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './Context/AuthContext';

const App = () => {
  return (
    <>
      <AuthProvider>
      <Header />
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/create" element={<CreateTrip />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/my-trips" element={<MyTrips />} />
        <Route path="/inspiration" element={<Inspiration />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/support" element={<Support />} />
      </Routes>
      </AuthProvider>
    </>
  );
};

export default App;