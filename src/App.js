import logo from './logo.svg';
import './App.css';
import { AuthContextProvider } from './auth/AuthContext';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ClientNavigation from './components/ClientNavigation';
import Home from './pages/Home';
import Books from './pages/Books';
import Stories from './pages/Stories';
import PostShortStories from './pages/PostShortStories';
import ViewStory from './pages/ViewStory';
import Login from './auth/LoginPage';
import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './data/firebase';
import UserNavigation from './components/UserNavigation';
import Profile from './pages/Profile';
 
function App() {
  const [users, setUser] = useState({});
  const [loading, setLoading] = useState(true);
   useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
       setUser(currentUser);
      setLoading(false);
    });
    return () => {
      unsubscribe();
    };
  }, []);

  return (

     <AuthContextProvider>
      {!loading && users ? (<><UserNavigation/></>) : <ClientNavigation/>}
      <BrowserRouter>
     
    <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/books" element={<Books />} />
    <Route path="/stories" element={<Stories />} />
    <Route path="/addshortstories" element={<PostShortStories />} />
    <Route path="/readstory/:id" element={<ViewStory />} />
    <Route path="/login" element={<Login />} />
    <Route path="/profile" element={<Profile />} />


    </Routes>
    </BrowserRouter>
     </AuthContextProvider>
  );
}

export default App;
