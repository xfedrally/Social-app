import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Divider,
  Image,
} from "@heroui/react";
import { Link } from "react-router-dom";
import Comment from "../Comment/Comment";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import CommentCreation from "../commentCreation/CommentCreation";


export default function PostCard({ post, isPostDetails = false }) {
  const { body, image, user, topComment, createdAt, id } = post;
  const MyTopComment = topComment;

  function getAllComments() {
    return axios.get(`https://route-posts.routemisr.com/posts/${id}/comments`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("userToken")}` },
    });
  }

  const { data } = useQuery({
    queryKey: ["getComments", id],
    queryFn: getAllComments,
  });

  return <>
  

    <Card className="max-w-125 mx-auto mb-6">
      <CardHeader className="flex gap-3">
        <Image
          alt="heroui logo"
          height={40}
          radius="sm"
          src={user.photo}
          width={40}
        />
        <div className="flex flex-col">
          <p className="text-md">{user.name}</p>
          <p className="text-small text-default-500">{createdAt}</p>
        </div>
      </CardHeader>
      <Divider />
      <CardBody>
        {body && <p>{body}</p>}
        {image && <img src={image} />}
      </CardBody>
      <Divider />
      <CardFooter>
        <div className="flex justify-between w-full">
          <div className="cursor-pointer">👍like</div>
          <div className="cursor-pointer">
            <Link to={`/GetSinglePost/${id}`}>💬comments</Link>
          </div>
          <div className="cursor-pointer">↗️share</div>
        </div>
      </CardFooter>

      <CommentCreation
        PostId={id}
        queryKey={isPostDetails ? ["getComments"] : ["AllPosts"]}
      />

      {isPostDetails === false && MyTopComment && (
        <Comment comment={MyTopComment} />
      )}
      {isPostDetails &&
        data?.data.data.comments.map((currentComment) => (
          <Comment comment={currentComment} />
        ))}
    </Card>
  </>
  
}
