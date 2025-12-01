
import { Link } from 'react-router-dom'
import { MdKeyboardArrowLeft } from "react-icons/md";
import { MdBookmarkAdd } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../../redux/actions';
import { MdBookmarkRemove } from "react-icons/md";
const Button = ({movie}) => {
 const {favorites}= useSelector((store)=>store.favorites);

    const dispatch =useDispatch();
     
    const handleClick =()=>{
        dispatch(toggleFavorite(movie,!isFav));
    };

   const isFav= favorites.find((item)=>item.id === movie.id);
   


  return (
    
      <button onClick={handleClick} className='bg-blue-600 py-2 px-4 rounded 
      hover:bg-blue-500 transition flex gap-2 items-center'>
        {isFav ? <>
         <MdBookmarkRemove  className='text-xl'/> İzleme Listesinden Çıkar
        </>:
        <>
           <MdBookmarkAdd className='text-xl'/>İzleme Listesine Ekle
        
        </>}
        
      </button>
    
  )
}

export default Button
