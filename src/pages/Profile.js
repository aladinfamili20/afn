import React from 'react'
import { useAuth } from '../auth/AuthContext'
import '../style/Profile.css'
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { auth } from '../data/firebase';
const Profile = () => {
    const {user} = useAuth();
    const navigate = useNavigate();
    const logoutUser = () => {
        signOut(auth)
          .then(() => {
             navigate("/");
          })
          .catch((error) => {
            console.log(error.message);
          });
      };
   return (
    <div className='profileContainer'>
        <div style={{display: 'flex', gap: 10}}>
            <img src={user.photoURL} width={80} height={80} alt=''/>
            <div onClick={logoutUser} className='logout'>
            <h1>{user.displayName}</h1>
            <h2>Log out</h2>
            </div>
        </div>
    </div>
  )
}

export default Profile