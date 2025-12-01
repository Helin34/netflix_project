import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom"
import api from "../../utils/api";
import Error from "../../components/error";
import Loader from "../../components/loader";
import Banner from "./Banner";
import Content from "./Content";
import ActorList from "./ActorList";
import VideoList from "./VideoList";
import Button from "./Button";
import { MdKeyboardArrowLeft } from "react-icons/md";


const Detail = () => {
    const [movie,setMovie]= useState(null);
    const[error,setError]=useState(null);
    const {id}= useParams();

    useEffect(()=>{
        const params={
            append_to_response:"credits,videos",
            language:"tr",

        }
        api.get(`/movie/${id}`,{params})
        .then((res)=> setMovie(res.data))
        .catch((err)=>setError((err.message)));
    },[])
    console.log(movie);
    if(error) return <Error info={message}/>

    if(!movie) return <Loader/>
    console.log(movie)
    
  return (
    <div>

       <div>
        <div className='mb-5 flex justify-between'>
      <Link to={".."} className='bg-gray-600 py-2 px-4 rounded 
      hover:bg-gray-500 transition flex gap-2 items-center'>
        <MdKeyboardArrowLeft className='text-xl' />Geri
      </Link>

      
        <Button movie={movie}/>
        </div>

       <Banner movie={movie}/>

        <Content movie={movie}/>

        <ActorList actors={movie.credits.cast}/>

        <VideoList videos={movie.videos.results}/>
</div>
    </div>
  )
}

export default Detail
