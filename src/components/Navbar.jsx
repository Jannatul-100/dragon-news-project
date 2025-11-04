import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import userIcon from '../assets/user.png';
import { AuthContext } from '../providers/AuthProvider';

const Navbar = () => {
    const {user, logout} = useContext(AuthContext);

    return (
        <div className='flex justify-between items-center my-4'>
            <div>{user && user.email}</div>
             
            <div className='space-x-5'>
                <Link to="/">Home</Link>
                <Link to="/career">Career</Link>
                <Link to="/about">About</Link>
            </div>

            <div className='flex gap-2 items-center'>
                {
                    user && user?.email ? 
                    <div className='flex items-center gap-2'>
                        <p>{user.displayName}</p>
                        <img className='w-10 h-10 rounded-full' src={user?.photoURL} alt="" />

                    </div> 
                    : 
                    <img src={userIcon} alt=''></img>
                }
                
                {
                    user && user?.email ? <button onClick={logout} className='btn btn-neutral rounded-none'>Logout</button> 
                    : 
                    <Link to="/auth/login" className='btn btn-neutral rounded-none'>Login</Link> 
                }
                
            </div>
        </div>
    );
};

export default Navbar;