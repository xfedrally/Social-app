import { Spinner } from '@heroui/react'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import { useParams } from 'react-router-dom'
import PostCard from '../PostCard/PostCard'

export default function GetSinglePost() {

    const {id}=useParams()
function postDetails(){
    return axios.get(`https://route-posts.routemisr.com/posts/${id}`,{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("userToken")}`
        }
    })
}


  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["singlePost", id],
    queryFn: postDetails,
  });
  
  
  

  if (isLoading) {
    return (
      <>
        <div className="h-screen flex justify-center items-center">
          <Spinner />
        </div>
      </>
    );
  }

  if (isError) {
    return <h1>u have error{error}</h1>;
  }



  return <>
    <PostCard post={data?.data.data.post} isPostDetails/>
  </>
    
  
}
