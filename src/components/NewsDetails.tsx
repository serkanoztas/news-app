import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllNews, getFilteredNews } from '../redux/slices/newsSlice';
import type { AppDispatch } from '../redux/store';
import type { RootState } from "../redux/store";
import News from './News';


function NewsDetails() {

    const { news } = useSelector((state: RootState) => state.news)
    
    return (
        <div className='gap-12 p-12 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 '>
            {
                news.map((item, index) => (
                    <News key={item.title ?? index} news={item} />
                ))
            }
        </div>
    )
}

export default NewsDetails