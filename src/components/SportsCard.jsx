import React, { useEffect, useState } from 'react';

const SportsCard = () => {
        const [sports, setSports] = useState([]);
        
        useEffect(() =>{
            fetch("https://openapi.programming-hero.com/api/news/category/04")
                .then(res => res.json())
                .then(data => setSports(data.data))
        },[]);
        
  return (
    <div className="my-5 space-y-4">
      {sports.map((item) => (
        <div
          key={item._id}
          className="card bg-base-100 transition-all duration-200"
        >
          {/* Thumbnail Image */}
          <figure>
            <img
              src={item.thumbnail_url}
              alt={item.title}
              className="w-full h-50 object-cover rounded-md"
            />
          </figure>

          {/* Card Body */}
          <div className="">
            <h2 className="font-semibold text-md text-gray-700 mt-3">
              {item.title}
            </h2>

            <div className="flex justify-between items-center gap-3 text-sm text-gray-500 mt-3">
              <span className="font-medium">Sports</span>
              <span className="flex items-center gap-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 7V3m8 4V3m-9 8h10m-11 8h12a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                {new Date(item.author?.published_date).toDateString()}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );


};

export default SportsCard;