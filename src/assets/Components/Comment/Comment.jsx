import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Divider,
  Image,
} from "@heroui/react";

export default function Comment({ comment }) {
  const defaultPhoto =
    "https://avatars.githubusercontent.com/u/86160567?s=200&v=4";
  

  return (
    <>
      {comment && (
        <CardFooter>
          <CardHeader className="flex gap-3">
            <Image
              alt="heroui logo"
              height={40}
              radius="sm"
              src={comment?.commentCreator?.photo || defaultPhoto}
              width={40}
            />

            <div className="flex flex-col w-full">
              <div className="flex justify-between">
                <p className="text-md">{comment?.commentCreator.name}</p>
                <p className="text-small text-default-500">
                  {comment?.createdAt}
                </p>
              </div>
              <p className="font-medium text-slate-400 text-2xl">{comment?.content}</p>

              {comment?.image && (
                <img
                  src={comment.image}
                  alt="comment"
                  className="mt-2 rounded-lg max-h-75"
                />
              )}

            </div>
          </CardHeader>
        </CardFooter>
      )}
    </>
  );
}
