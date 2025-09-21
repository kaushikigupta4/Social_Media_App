"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

const registerSchema = z.object({
  username: z.string().min(2, "Name must be atleast 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "minimum password length is 6")
});

export default function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(registerSchema)
  });

  const signupMutation = useMutation({
    mutationFn: async (data) => {
      const res = await axios.post("/api/register", data);
      return res.data;
    },
    onSuccess: (data) => {
      console.log("signup success", data);
      reset();
      router.push("/login");
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        console.error("Signup failed", error.response?.data || error.message);
        alert(error.response?.data?.message || "Signup failed");
      } else {
        console.error("Signup failed", error);
        alert("Signup failed");
      }
    }
  });
  const handleSubmitHandler = (data) => {
    signupMutation.mutate(data);
  };
  const { isPending } = signupMutation;
  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="w-full max-w-md bg-zinc-900 p-8 rounded-2xl shadow-lg border border-zinc-800">
        <h1 className="text-3xl font-bold text-green-500 mb-6 text-center">
          Create Account
        </h1>
        <form
          className="space-y-4"
          onSubmit={handleSubmit(handleSubmitHandler)}
        >
          <div>
            <label className="block text-sm font-medium mb-1">Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              className="w-full px-4 py-2 rounded-lg bg-black border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              {...register("username")}
            />
            {errors.username && (
              <p className="text-red-500 text-sm mt-1">
                {errors.username.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded-lg bg-black border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 rounded-lg bg-black border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
          >
            {isPending ? "Registering..." : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-sm text-zinc-400 mt-6">
          Already have an account?{" "}
          <a href="/login" className="text-green-500 hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
