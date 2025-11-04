import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../providers/AuthProvider';

const Register = () => {

    const {createUser, setUser, updateUserProfile} = useContext(AuthContext);
    const navigate = useNavigate();
     const [error, setError] = useState({});

    const handleSubmit = (e) =>{
        e.preventDefault();

        //form data
        const form = new FormData(e.target);
        const name = form.get("name");
        const photo = form.get("photo");
        const email = form.get("email");
        const password = form.get("password");
        if(password.length < 6){
            setError({...error, password: "must be more than 6 characters."});
            return;
        }
        // console.log({name, photo, email, password});

        createUser(email, password)
        .then((result) =>{
            // console.log(result.createUser);
            setUser(result.createUser);

            //update profile from register
            updateUserProfile({displayName:name, photoURL:photo})
            .then(()=>{
                navigate("/");
            })
            .catch(err =>{
                console.log(err);
            })
        })
        .catch((err) =>{
            console.log('Error', err.code, err.message);
        })

    };

    return (
        <div className="min-h-screen flex justify-center items-center">
            <div className="card bg-base-100 w-full max-w-lg shrink-0 p-6">
                <h2 className="text-2xl font-semibold text-center pt-6">Register your account</h2>
                <hr className="mt-6 mx-5 text-gray-300" />
                <div className="card-body">
                <form onSubmit={handleSubmit} className="fieldset">

                    <label className="label">Name</label>
                    <input type="text" className="input w-full" name="name" placeholder="Name" required />

                    <label className="label">Photo URL</label>
                    <input type="text" className="input w-full" name="photo" placeholder="Photo URL" required />

                    <label className="label">Email</label>
                    <input type="email" name='email' className="input w-full" placeholder="Email" required/>

                    <label className="label">Password</label>
                    <input type="password" name='password' className="input w-full" placeholder="Password" required/>

                    <button className="btn btn-neutral mt-4">Register</button>
                </form>
                <p className="text-center font-semibold pt-2">Already have an account? <Link className="text-red-500" to="/auth/login">Login</Link> here.</p>
                <p>
                    {
                        error.password && (
                            <p className='text-red-500 text-sm'> {error.password}</p>

                        )
                    }
                </p>
                </div>
            </div>
        </div>
    );
};

export default Register;