import React, { useState } from "react";
import { useForm } from "react-hook-form";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const schema = zod
  .object({
    name: zod
      .string()
      .min(3, "min length is 3")
      .max(10, "max length is 10")
      .nonempty("the name is requierd"),

    username: zod
      .string()
      .nonempty("username should be contain username")
      .regex(/^[a-z0-9_]{3,30}$/, "should be valid username"),

    email: zod
      .email()
      .nonempty()
      .regex(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "should be valid email",
      ),

    password: zod
      .string()
      .nonempty("should be contain")
      .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
        "should be valid password",
      ),

    rePassword: zod.string().nonempty("password is requierd"),

    dateOfBirth: zod
  .string()
  .nonempty("date is required"),

    gender: zod.enum(["male", "female"]),

  })
  .refine(
    (object) => {
      return object.password === object.rePassword;
    },
    { error: "there is error in rePassword", path: ["rePassword"] },
  );

export default function Register() {
  const navigate=useNavigate()
  const [Err, setErr] = useState()
  const [isLoading, setisLoading] = useState(false)

  const form = useForm({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      dateOfBirth: "",
      gender: "",
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(schema),
    mode: "onChange",
  });

  const { register, handleSubmit, formState } = form;


  function saveData(data) {
    setisLoading(true)
    axios.post("https://route-posts.routemisr.com/users/signup", data)
    .then((res)=> {if(res.data.message ==="account created"){
      navigate("/login")
      
    }}
    )
    .catch((error)=> {setErr(error.response.data.errors)
      
    }
    )
    .finally(()=>{setisLoading(false)})
    
    
  }

  return (
    <>


      <form
        onSubmit={handleSubmit(saveData)}
        className="max-w-md mx-auto text-center"
      >
        <h1 className="text-5xl font-bold m-10">Register Now</h1>
      <div className="mb-7 bg-red-600 text-2xl text-white font-bold">{Err}</div>
        <div className="relative z-0 w-full mb-8 group">
          <input
            type="text"
            {...register("name")}
            id="name"
            className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            placeholder=" "
          />
          <label
            htmlFor="name"
            className="absolute start-[5px] top-[5px] text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
          >
            Enter Your Name
          </label>
          {formState.errors.name && formState.touchedFields.name && (
            <p className="bg-slate-400 text-red-500 p-1 m-2 font-bold rounded-sm">
              {formState.errors.name?.message}
            </p>
          )}
        </div>
        <div className="relative z-0 w-full mb-8 group">
          <input
            type="text"
            {...register("username")}
            id="userName"
            className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            placeholder=" "
          />
          <label
            htmlFor="userName"
            className="absolute start-[5px] top-[5px] text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
          >
            Enter Your UserName
          </label>
          {formState.errors.username && formState.touchedFields.username && (
            <p className="bg-slate-100 text-red-500 p-1 m-2 font-bold rounded-sm">
              {formState.errors.username?.message}
            </p>
          )}
        </div>
        <div className="relative z-0 w-full mb-8 group">
          <input
            type="email"
            {...register("email")}
            id="Email"
            className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            placeholder=""
          />
          <label
            htmlFor="Email"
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
            id="Password"
            className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            placeholder=" "
          />
          <label
            htmlFor="Password"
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
        <div className="relative z-0 w-full mb-8 group">
          <input
            type="password"
            {...register("rePassword")}
            id="rePassword"
            className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            placeholder=" "
          />
          <label
            htmlFor="rePassword"
            className="absolute start-[5px] top-[5px] text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
          >
            Enter Your rePassword
          </label>
          {formState.errors.rePassword &&
            formState.touchedFields.rePassword && (
              <p className="bg-slate-100 text-red-500 p-1 m-2 font-bold rounded-sm">
                {formState.errors.rePassword?.message}
              </p>
            )}
        </div>
        <div className="relative z-0 w-full mb-8 group">
          <input
            type="date"
            {...register("dateOfBirth")} 
            id="date"
            className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            placeholder=" "
          />
          <label
            htmlFor="date"
            className="absolute start-[5px] top-[5px] text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
          >
            Enter Your date
          </label>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center">
            <input
              id="male"
              type="radio"
              defaultValue="male"
              {...register("gender")}
              className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none"
            />
            <label
              htmlFor="male"
              className="select-none ms-2 text-sm font-medium text-heading"
            >
              male
            </label>
          </div>
          <div className="flex items-center">
            <input
              defaultChecked
              id="female"
              type="radio"
              defaultValue="female"
              {...register("gender")}
              className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none"
            />
            <label
              htmlFor="female"
              className="select-none ms-2 text-sm font-medium text-heading"
            >
              female
            </label>
          </div>
        </div>

        <button
        disabled={isLoading}
          type="submit"
          className="disabled:cursor-not-allowed disabled:bg-slate-900 disabled:text-slate-300 bg-blue-500 p-3 rounded-2xl text-white w-full mt-3 cursor-pointer"
        >
          
          {isLoading? "isLoading... ": "Register"}
        </button>
      </form>
    </>
  );
}
