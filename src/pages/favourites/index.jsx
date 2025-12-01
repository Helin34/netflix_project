import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Loader from '../../components/loader';

import { baseImgUrl } from '../../utils/constans';
import Error from '../../components/error';
import { Link } from 'react-router-dom';
import { MdBookmarkRemove } from 'react-icons/md';
import { toggleFavorite } from '../../redux/actions';

const Favourites = () => {
  const dispatch= useDispatch();
const {isLoading,error,favorites}= 
 useSelector((store)=>store.favorites);

 const handleDelete=(movie)=>{
  dispatch(toggleFavorite(movie,false))

 }
console.log(isLoading,error,favorites);

if(isLoading)return <Loader/>
if(error)return <Error info={error}/>

  return (
    <div>
      <h1 className='text-2xl md:text-3xl font-semibold'>
        İzleme Listesi</h1>
        <div className='grid grid-cols-2 md:grid-cols-3 
            lg:grid-cols-4 xl:grid-cols-5 gap-5 my:10'>
        {
          favorites.map((movie)=>(
            <div key={movie.id} className='relative'>
              <button onClick={()=>handleDelete(movie)} className='absolute top-3 end-3 bg-blue-500 p-3
              rounded hover:bg-blue-600 transition '>
                <MdBookmarkRemove/>
                </button>
              <  Link to={`/movie/${movie.id}`} >
              < img src={baseImgUrl + movie.poster_path}  
              className='rounded' />
              </Link>
              <h1 className='text-xl text-center font-semibold mt-3'>{movie.title}</h1>
            </div>
          ))
        }
        </div>
    </div>
  )
}

export default Favourites
