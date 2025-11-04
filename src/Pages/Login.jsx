import React, { useContext, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../providers/AuthProvider";
import auth from "../firebase/firebase.config";
import { sendPasswordResetEmail } from "firebase/auth";

const Login = () => {

    const {login, setUser} = useContext(AuthContext);
    const [error, setError] = useState({});
    const location = useLocation();
    const navigate = useNavigate();
    const emailRef = useRef();
    // console.log(location);

   const handleSubmit = (e) =>{
        e.preventDefault();

        //form data
        const form = e.target;

        const email = form.email.value;
        const password = form.password.value;
        // console.log({ email, password});

        login(email, password)
        .then(result =>{
            // console.log(result.user);
            setUser(result.user);
            navigate(location?.state ? location.state : "/");
        })
        .catch((err)=>{
            setError({...error, login:err.message});
        })
   }

    const handleForgotPassword = () =>{
        console.log(emailRef.current.value);
        const email = emailRef.current.value;
        if(!email){
            console.log('Please provide a valid email address');
        }
        else{
            sendPasswordResetEmail(auth, email)
                .then(() =>{
                    alert('Reset email sent, please check your email.')
                })
            
        }
    }

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="card bg-base-100 w-full max-w-lg shrink-0 p-6">
        <h2 className="text-2xl font-semibold text-center pt-6">Login your account</h2>
        <hr className="mt-6 mx-5 text-gray-300" />
        <div className="card-body">
          <form onSubmit={handleSubmit} className="fieldset">
            <label className="label">Email</label>
            <input type="email" name="email" ref={emailRef} className="input w-full" placeholder="Email" />
            <label className="label">Password</label>
            <input type="password" name="password" className="input w-full" placeholder="Password" />
            <div onClick={handleForgotPassword}>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4">Login</button>
          </form>
          <p className="text-center font-semibold pt-2">Don't you have an account? <Link className="text-red-500" to="/auth/register">Register</Link> here.</p>
          {
            error.login && <p className="text-red-500 text-center text-sm">{error.login}</p>
          }
        </div>
      </div>
    </div>
  );
};

export default Login;
