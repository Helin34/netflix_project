import axios from "axios";

const api=axios.create({
    baseURL:"https://api.themoviedb.org/3",
   
    headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyNmQ5ZTc5MzFkMDdlMTcwMjg1OTMyODIxYWYzN2UwNSIsIm5iZiI6MTcxOTQwMDgwNy43NzYsInN1YiI6IjY2N2JmOTY3NGViZWFiNThkYjU1NzhiMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.wKOoS0grcAgPnboEEQ4CbzPZatK9z6CP8w1sETqrINs'
  }

});
export default api;