import React, { useEffect, useState } from 'react';
import Marquee from 'react-fast-marquee';
import { Link } from 'react-router-dom';

const LatestNews = () => {
  const [latestNews, setLatestNews] = useState([]);

  useEffect(() => {
    fetch(`https://openapi.programming-hero.com/api/news/category/01`) 
      .then(res => res.json())
      .then(data => setLatestNews(data.data)); 
  }, []);

  return (
    <div className="flex gap-2 items-center bg-base-300 p-3">
      <p className="bg-red-700 text-base-100 px-3 py-1">Latest</p>
      <Marquee pauseOnHover={true} className="space-x-10">
        {latestNews.map((news) => (
          <Link key={news._id} to={`/news/${news._id}`}>
            <p className="hover:underline">{news.title}</p>
          </Link>
        ))}
      </Marquee>
    </div>
  );
};

export default LatestNews;
