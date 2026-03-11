import { Input } from "@heroui/react";
import axios from "axios";
import { useForm } from "react-hook-form";
import { FaMessage } from "react-icons/fa6";
import { FaImage } from "react-icons/fa";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function CommentCreation({ PostId, queryKey }) {
  const CreateComment = {
    content: "",
    image: "",
  };

  const query = useQueryClient();

  const form = useForm({
    defaultValues: { content: "", image: "" },
  });
  const { register, handleSubmit, reset } = form;

  const formData = new FormData();

  function createComment() {
    return axios.post(
      `https://route-posts.routemisr.com/posts/${PostId}/comments`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { data, isPending, mutate } = useMutation({
    mutationFn: createComment,
    onSuccess: () => {
      reset();
      console.log("done");
      query.invalidateQueries({ queryKey: queryKey });
    },
  });

  function res(values) {
    if (!values.content && !values.image[0]) {
      return;
    }

    if (values.content) {
      formData.append("content", values.content);
    }
    if (values.image[0]) {
      formData.append("image", values.image[0]);
    }
    mutate();
  }

  return (
    <>
      <div className="w-[90%] mx-auto cursor-pointer">
        <form onSubmit={handleSubmit(res)}>
          <Input
            {...register("content")}
            labelPlacement="outside"
            placeholder="Enter Your Comment Here..."
            endContent={
              <button
                disabled={isPending}
                type="submit"
                className=" disabled:cursor-not-allowed disabled:text-slate-900 cursor-pointer text-amber-300"
              >
                <FaMessage />
              </button>
            }
            type="text"
          />
          <div className="bg-blue-500 cursor-pointer p-2 w-full my-2 rounded-sm flex justify-center text-white">
            <label
              htmlFor="Comment"
              className="w-full cursor-pointer flex justify-center"
            >
              <FaImage />
            </label>
          </div>
          <input {...register("image")} id="Comment" type="file" hidden />
        </form>
      </div>
    </>
  );
}
