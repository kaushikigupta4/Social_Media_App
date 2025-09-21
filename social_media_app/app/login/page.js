"use client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent
} from "@/components/ui/card";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useRouter } from "next/navigation"; // ✅ import router

const loginSchema = z.object({
  email: z.string().email("Enter a valid email id"),
  password: z.string().min(1, "Password is required"),
});

export default function LoginPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode:"onChange"
  });
// const {
//   mutate: login,
//   data,
//   isPending,
//   isError,
//   isSuccess,
//   error
// } = useMutation({
//   mutationFn: async (data) => {
//     const res = await axios.post("/api/signin", data);
//     return res.data;
//   },
//   onSuccess: (data) => {
//     console.log("login success", data);
//     reset();
//     router.push("/");
//   },
//   onError: (error) => {
//     console.error("login failed", error);
//   },
// });
// Now you can use:

// js
// Copy code
// login(formData)       // instead of loginMutation.mutate(formData)
// isPending             // instead of loginMutation.isPending
// isError, isSuccess    // same style as useQuery
  const loginMutation = useMutation({
    mutationFn: async (data) => {
      const res = await axios.post("/api/signin", data);
      return res.data;
    },
    onSuccess: (data) => {
      console.log("login success", data);
      reset();
      router.push("/");
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        console.error("login failed", error.response?.data || error.message);
        alert(error.response?.data?.message || "login failed");
      } else {
        console.error("login failed", error);
        alert("login failed");
      }
    },
  });

  const handleSubmitHandler = (data) => {
    loginMutation.mutate(data); // ✅ pass form data
  };

  const { isPending } = loginMutation;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-black via-gray-900 to-black px-4">
      <Card className="w-full max-w-md shadow-2xl rounded-2xl bg-black border border-green-600/30 text-gray-100">
        <CardHeader className="text-center">
          <div className="w-16 h-16 mx-auto mb-3 flex items-center justify-center rounded-full bg-green-600 shadow-lg shadow-green-500/30 text-white font-bold text-2xl">
            🔒
          </div>
          <CardTitle className="text-3xl font-extrabold text-green-500">
            Login
          </CardTitle>
          <CardDescription className="text-gray-400 mt-1">
            Enter your credentials to continue
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form
            onSubmit={handleSubmit(handleSubmitHandler)}
            className="flex flex-col gap-5"
          >
            <div>
              <label className="text-sm font-medium text-gray-300">Email</label>
              <Input
                type="email"
                placeholder="Enter your email"
                {...register("email")}
                className="mt-1 bg-gray-900 border border-gray-700 text-gray-100 placeholder-gray-500 focus:border-green-500 focus:ring-green-500"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium text-gray-300">
                Password
              </label>
              <Input
                type="password"
                placeholder="Enter your password"
                {...register("password")}
                className="mt-1 bg-gray-900 border border-gray-700 text-gray-100 placeholder-gray-500 focus:border-green-500 focus:ring-green-500"
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg py-2 transition-all duration-300 shadow-md shadow-green-500/20"
              disabled={isPending}
            >
              {isPending ? "Signing in..." : "Login"}
            </Button>
          </form>

          <p className="text-sm text-center mt-6 text-gray-400">
            Don’t have an account?{" "}
            <a
              href="/register"
              className="font-semibold text-green-500 hover:underline"
            >
              Sign up
            </a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
