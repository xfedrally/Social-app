import { zodResolver } from "@hookform/resolvers/zod";
import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import * as zod from "zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthConText/AuthConText";

const schema = zod.object({
  email: zod.string().nonempty("should be containt bro"),
  password: zod
    .string()
    .nonempty("where is password bro")
    .regex(
      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
      "should be valid password",
    ),
});

export default function Login() {
  const [Login, setLogin] = useState(false);
  const navigate = useNavigate();
  const [Err, setErr] = useState();
  const [isLoading, setisLoading] = useState(false)
  const { Token, setToken } = useContext(AuthContext);


  const form = useForm({
    defaultValues: { email: "", password: "" },
    resolver: zodResolver(schema),
    mode: "onChange",
  });

  const { register, handleSubmit, formState } = form;

  function handleLogin(data) {
    setLogin(true);
    console.log(data);
    setisLoading(true)

    axios
      .post("https://route-posts.routemisr.com/users/signin", data)
      .then((res) => {
        if (res.data.message === "signed in successfully") {
          navigate("/");
          localStorage.setItem("userToken", res.data.data.token);
          setToken(res.data.data.token);
          
        }
      })
      .catch((error) => {
        setErr(error.response.data.errors);
      })
      .finally(()=>{setisLoading(false)})
  }

  return (
    <>
      <form
        onSubmit={handleSubmit(handleLogin)}
        className="max-w-md mx-auto text-center"
      >
        <h1 className="text-5xl font-bold m-10">Login</h1>
        <div className="mb-7 bg-red-600 text-2xl text-white font-bold">
          {Err}
        </div>
        <div className="relative z-0 w-full mb-8 group">
          <input
            type="email"
            {...register("email")}
            id="email"
            className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            placeholder=" "
          />
          <label
            htmlFor="email"
            className="absolute start-[5px] top-[5px] text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
          >
            Enter Your Email
          </label>

          {formState.errors.email && formState.touchedFields.email && (
            <p className="bg-slate-100 text-red-500 p-1 m-2 font-bold rounded-sm">
              {formState.errors.email?.message}
            </p>
          )}
        </div>
        <div className="relative z-0 w-full mb-8 group">
          <input
            type="password"
            {...register("password")}
            id="password"
            className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            placeholder=" "
          />
          <label
            htmlFor="password"
            className="absolute start-[5px] top-[5px] text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
          >
            Enter Your Password
          </label>

          {formState.errors.password && formState.touchedFields.password && (
            <p className="bg-slate-100 text-red-500 p-1 m-2 font-bold rounded-sm">
              {formState.errors.password?.message}
            </p>
          )}
        </div>

        <button
        disabled={isLoading}
          type="submit"
          className=" disabled:cursor-not-allowed disabled:bg-slate-900 disabled:text-slate-300 bg-blue-500 cursor-pointer text-white font-bold w-full p-2 rounded-2xl"
        >
          {isLoading? "Login... ": "Login"}
        </button>
      </form>
    </>
  );
}
