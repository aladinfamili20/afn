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
import Papers from './pages/Papers';
import ReadPaper from './pages/ReadPaper';
import AddPoem from './pages/AddPoem';
import AddPaper from './pages/AddPaper';
 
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

      <BrowserRouter>
     <AuthContextProvider>
      {!loading && users ? (<><UserNavigation/></>) : <ClientNavigation/>}
     
    <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/books" element={<Books />} />
    <Route path="/stories" element={<Stories />} />
    <Route path="/addshortstories" element={<PostShortStories />} />
    <Route path="/addsPoem" element={<AddPoem />} />
    <Route path="/addPaper" element={<AddPaper />} />
    <Route path="/readstory/:id" element={<ViewStory />} />
    <Route path="/login" element={<Login />} />
    <Route path="/profile" element={<Profile />} />
    <Route path="/papers" element={<Papers />} />
    <Route path="/readPaper" element={<ReadPaper />} />

    </Routes>
     </AuthContextProvider>
    </BrowserRouter>
  );
}

export default App;
