import React from 'react';
import { FaFacebook, FaInstagram } from 'react-icons/fa';
import { FaTwitter } from 'react-icons/fa6';

const FindUs = () => {
    return (
        <div>
            <h2 className='font-semibold mt-8 mb-4'>Find Us On</h2>
            <div className="join join-vertical flex *:bg-base-100">
                <button className="btn join-item justify-start hover:border-blue-500 hover:text-blue-500"> 
                  <FaFacebook></FaFacebook>  Facebook
                </button>
                <button className="btn join-item justify-start hover:border-blue-500 hover:text-blue-500">
                   <FaTwitter></FaTwitter> Twitter
                </button>
                <button className="btn join-item justify-start hover:border-blue-500 hover:text-blue-500">
                  <FaInstagram></FaInstagram>  Instagram
                </button>
            </div> 
        </div>
    );
};

export default FindUs;