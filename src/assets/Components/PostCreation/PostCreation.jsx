import React, { useRef, useState } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
  Avatar,
} from "@heroui/react";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { FaImage } from "react-icons/fa";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function PostCreation() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [isUploaded, setisUploaded] = useState(null);

  const inputText = useRef(null);
  const inputImage = useRef(null);

  function getData() {
    const formData = new FormData();

    if (inputText.current.value) {
      formData.append("body", inputText.current.value);
    }
    if (inputImage.current.files[0]) {
      formData.append("image", inputImage.current.files[0]);
    }
    return formData;
  }

  function createPost() {
    return axios.post(`https://route-posts.routemisr.com/posts`, getData(), {
      headers: { Authorization: `Bearer ${localStorage.getItem("userToken")}` },
    });
  }
  const query = useQueryClient();

  const { data, isPending, mutate } = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
        setisUploaded(null);
        query.invalidateQueries({ queryKey: ["AllPosts"] });
        console.log("post created");
      inputText.current.value = "";
      inputImage.current.value = "";
    },
  });

  function handleImage(e) {
    const path = URL.createObjectURL(e.target.files[0]);
    setisUploaded(path);
  }
  function removeImage() {
    setisUploaded(null);
    inputImage.current.value = "";
  }

  return (
    <>
      <div className="max-w-125 mx-auto mb-6 bg-gray-500 rounded-2xl p-3 flex  gap-2">
        <Avatar
          size="md"
          src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
        />
        <input
          onClick={onOpen}
          type="text"
          className="bg-gray-700 rounded-2xl border-0 w-full p-1"
          placeholder="What Is In Your Mind..."
        />

        <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
          <ModalContent>
            {(onClose) => (
              <>
                <ModalHeader className="flex flex-col gap-1">
                  Post Creation
                </ModalHeader>
                <ModalBody>
                  <textarea
                    ref={inputText}
                    className="w-full bg-slate-700 rounded-sm p-1"
                    placeholder="What Is In Your Mind..."
                  ></textarea>

                  {isUploaded && (
                    <div className="relative">
                      <img
                        alt="Card background"
                        className="object-cover rounded-xl"
                        src={isUploaded}
                      />
                      <div
                        onClick={() => removeImage()}
                        className="cursor-pointer text-2xl rounded-full absolute top-2.5 end-2.5 bg-slate-700"
                      >
                        <IoIosCloseCircleOutline />
                      </div>
                    </div>
                  )}
                </ModalBody>
                <ModalFooter>
                  <label
                    htmlFor="postImg"
                    className="flex items-center text-2xl cursor-pointer"
                  >
                    <input
                      onChange={handleImage}
                      id="postImg"
                      type="file"
                      hidden
                      ref={inputImage}
                    />
                    <FaImage />
                  </label>
                  <Button color="danger" variant="light" onPress={onClose}>
                    Close
                  </Button>
                  <button
                    className="cursor-pointer"
                    color="primary"
                    onClick={function () {
                      onClose();
                      mutate();
                    }}
                  >
                    Create
                  </button>
                </ModalFooter>
              </>
            )}
          </ModalContent>
        </Modal>
      </div>
    </>
  );
}
