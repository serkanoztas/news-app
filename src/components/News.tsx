import React from 'react'
import type { News } from "../redux/slices/newsSlice"
import { Navigate, useNavigate } from 'react-router-dom';

interface NewsProps {
    news: News
}

function News({ news }: NewsProps) {

    const { author, content, description, urlToImage, url } = news;
    const name = news.source.name;
    const navigate = useNavigate();




    return (
        <div className="flex flex-col w-30 h-40 sm:w-72 sm:h-96 rounded-2xl text-center shadow-xl shadow-gray-400">
            <img src={urlToImage} className="w-full h-24 sm:h-32 object-cover rounded-t-2xl" />

            <div className="flex flex-col gap-8 p-3">
                <h3 className="font-semibold text-xs sm:text-xl  items-center">{name}</h3>
                <p className="text-sm line-clamp-3 hidden sm:flex ">{description}</p>
                <p className="text-xs text-gray-500 hidden sm:flex">{author}</p>
            </div>
            <button onClick={() => navigate(`/details/${encodeURIComponent(url)}`)} className='mt-auto w-30 justify-center m-auto py-1 my-2 border-none rounded-2xl bg-blue-600 text-white cursor-pointer hidden sm:flex'>Details</button>
        </div>
    )
}

export default News