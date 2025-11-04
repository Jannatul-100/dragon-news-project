import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import SportsCard from "../SportsCard";


const LeftNavbar = () => {

    const [categories, setCategories] = useState([]);
    
    useEffect(() =>{
        fetch("https://openapi.programming-hero.com/api/news/categories")
            .then(res => res.json())
            .then(data => setCategories(data.data.news_category))
    },[])

    return (
        <div>
            <h2 className='font-semibold mb-4'>All Category : {categories.length}</h2>
            <div className="flex flex-col">
                {
                    categories.map((category) => (
                    <NavLink 
                    to={`/category/${category.category_id}`} 
                    key={category.category_id} 
                    className="btn bg-base-100 hover:bg-base-300 border-none mb-2">
                        {category.category_name}
                        </NavLink>
                    ))
                }
            </div>

            {/* sports for visulize */}

            <div>
                <SportsCard></SportsCard>
            </div>
        
        </div>
    );
};

export default LeftNavbar;