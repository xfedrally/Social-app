import axios from "axios";
import PostCard from "../PostCard/PostCard";
import { Spinner } from "@heroui/spinner";
import { useQuery } from "@tanstack/react-query";
import PostCreation from "../PostCreation/PostCreation";

export default function Home() {
  function GetAllPosts() {
    return axios.get("https://route-posts.routemisr.com/posts", {
      headers: { Authorization: `Bearer ${localStorage.getItem("userToken")}` },
    });
  }

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["AllPosts"],
    queryFn: GetAllPosts,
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

  return (
    <>
    <PostCreation />

      {data?.data.data.posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </>
  );
}
