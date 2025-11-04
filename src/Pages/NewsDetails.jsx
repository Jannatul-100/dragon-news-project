import React from "react";
import Header from "../components/Header";
import RightNavbar from "../components/layout-component/RightNavbar";
import { Link, useLoaderData } from "react-router-dom";

const NewsDetails = () => {
  const data = useLoaderData();
  // console.log(data);
  const news = data.data[0];
//   console.log(news);

  return (
    <div className="font-poppins">
      <header>
        <Header></Header>
      </header>
      <main className="w-10/12 mx-auto grid grid-cols-12 gap-6">

        <section className="col-span-9 mt-8">
          <h2 className="font-semibold mb-4">Dragon News</h2>
          <div className="card bg-base-100 shadow-sm">
            <figure className="p-6">
              <img
                src={news?.image_url}
                alt=""
                className="rounded-lg"
              />
            </figure>
            <div className="card-body ">
              <h2 className="card-title font-bold ">{news?.title}</h2>
              <p className="text-gray-500">
                {news?.details}
              </p>
              <div className="card-actions">
                <Link to={`/category/${news?.category_id}`} className="btn bg-red-600 text-white mt-2">Back To Category</Link>
              </div>
            </div>
          </div>
        </section>

        <aside className="col-span-3">
          <RightNavbar></RightNavbar>
        </aside>
      </main>
    </div>
  );
};

export default NewsDetails;
