import React from "react";
import "../style/Login.css";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../data/firebase";
import { useAuth } from "./AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const {user} = useAuth();
  const uid = user?.uid;
  const handleSaveUser = async (user) => {
    const saveUserRef = doc(db, "users", uid);

    try {
      await setDoc(saveUserRef, {
        userId: uid,
        displayName: user.displayName,
        email: user.email,
        profPhoto: user.photoURL,
      });

      console.log("User saved successfully", uid);
    } catch (err) {
      console.log("Error saving user", err);
    }
  };

  const signWithGoogle = async () => {
    const auth = getAuth();
    const provider = new GoogleAuthProvider();

    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      await handleSaveUser(user);
      navigate("/");
    } catch (error) {
      console.log("Error", error);
    }
  };

  return (
    <div className="loginMainContainer">
      <section className="loginContainer">
        <div className="LoginInfo">
          <h1>Log In</h1>

          <div className="LoginInfoConetents">
            <div className="ServiceLogins">
              <div>
                <div className="faceTweet">
                  <div className="SocialButtons" onClick={signWithGoogle}>
                    <img
                      src={require("../assets/Google.png")}
                      alt="Google logo"
                    />
                    <h4>Continue with Google</h4>
                  </div>
                </div>
              </div>
            </div>

            <small>
              Don&apos;t have an account?{" "}
              <a href="/Signup" className="sgnupin">
                Sign up
              </a>
            </small>

            <small>
              By signing up, you agree to our Terms, Data Policy and Cookies
              Policy.
            </small>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Login;
