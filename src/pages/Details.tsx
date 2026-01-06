import type { RootState } from "../redux/store";
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { useParams } from "react-router-dom";


function Details() {

    const { encodedUrl } = useParams();
    const { news } = useSelector((state: RootState) => state.news);

    const decodedUrl = decodeURIComponent(encodedUrl!);
    const selectedNews = news.find(item => item.url === decodedUrl);

    if (!selectedNews) {
        return (
            <div>
                Loading
            </div>
        )   
    }
    const { author, content, description, urlToImage, url } = selectedNews;



    return (
        <div className="flex flex-row p-12">
            <div className="flexx flex-col items-center text-center p-2">
                <img src={urlToImage} className="w-300 h-100 rounded-2xl" />
                <h2 className="mt-12 text-2xl">AUTHOR: <span className="ml-2">{author} </span></h2>
            </div>
            <div className="flex flex-col mt-24 ml-4">
                <p className="mb-12"> {content} </p>
                <p> {description} </p>
            </div>
        </div>
    )
}

export default Details