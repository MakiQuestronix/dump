<<<<<<< Updated upstream
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

=======
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/AuthStore";
>>>>>>> Stashed changes
import eyeOpen from "../assets/eyeOpen.svg";
import eyeClose from "../assets/eyeClose.svg";

const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required.")
    .email("Please enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

type LoginFormData = z.infer<typeof loginSchema>;

function LogIn() {
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
<<<<<<< Updated upstream
  const [loading, setLoading] = useState(false);
=======
>>>>>>> Stashed changes

  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);
  useEffect(() => {
    if (user) navigate("/Layout/dashboard");
  }, [user, navigate]);

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleSubmit = async (values: LoginFormData) => {
    setServerError("");
    setLoading(true);

    try {
      //set backend api calls and checkings here.
      //add credentials and send data to the authStore for state management.

      if (rememberMe) {
        localStorage.setItem("rememberMe", "true");
      }

      navigate("/Layout/dashboard");
    } catch (err) {
<<<<<<< Updated upstream
      setError("Something went wrong. Please try again." + err);
=======
      setServerError("Something went wrong. Check your connection.");
>>>>>>> Stashed changes
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-bg flex flex-col md:flex-row h-screen">
      <div className="flex justify-center items-center md:block h-full px-40">
        <h3 className="font-semibold text-2xl text-white mt-40 text-shadow">
          Ingest IQ
        </h3>
        <h1 className="font-extrabold text-5xl md:text-8xl text-white mt-8 text-shadow">
          Welcome <br /> Back!
        </h1>
        <p className="text-white text-xl font-semibold mt-10 text-shadow">
          Get started with our powerful data ingestion platform.
        </p>
      </div>

<<<<<<< Updated upstream
        <div className="w-full flex flex-col gap-4 items-center justify-center ">
          <div className="flex flex-col bg-white rounded-3xl p-10 h-full my-10 w-fit items-center justify-center shadow-2xl">
            <h1 className="font-black text-3xl text-fourth">Ingest IQ</h1>

            <p className="text-sm mb-10 mt-2">
=======
      <div className="w-full flex flex-col gap-4 items-center justify-center">
        <Card className="rounded-3xl px-10 py-8 my-10 w-fit shadow-2xl border-0">
          <CardHeader className="items-center p-0 mb-6">
            <CardTitle className="font-black text-3xl text-fourth">
              Ingest IQ
            </CardTitle>
            <CardDescription>
>>>>>>> Stashed changes
              Manage, Process, and Approve Documents Efficiently
            </CardDescription>
          </CardHeader>

          <CardContent className="p-0 w-full max-w-md">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(handleSubmit)}
                className="flex flex-col gap-2"
              >
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <Label className="text-sm font-light ml-2">
                        Enter email
                      </Label>
                      <FormControl>
                        <Input
                          {...field}
                          type="email"
                          placeholder="Email"
                          className="rounded-full border-[#828282] focus-visible:ring-fourth"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
<<<<<<< Updated upstream
                {error && <p className="text-red-500 text-sm">{error}</p>}
                <div className="relative w-full">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Password"
                    className="w-full px-4 py-2 border border-[#828282] rounded-full focus:outline-none focus:ring-1 focus:ring-fourth"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-3 flex items-center"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    <img
                      src={showPassword ? eyeClose : eyeOpen}
                      alt={showPassword ? "Hide password" : "Show password"}
                      className="w-5 h-5"
                    />
                  </button>
                </div>
                {passError && (
                  <p className="text-red-500 text-sm">{passError}</p>
                )}
                <div className="flex items-center justify-between w-full max-w-md mt-2">
=======

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <div className="relative w-full">
                        <FormControl>
                          <Input
                            {...field}
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            className="rounded-full border-[#828282] focus-visible:ring-fourth pr-10"
                          />
                        </FormControl>
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute inset-y-0 right-3 flex items-center"
                          aria-label={
                            showPassword ? "Hide password" : "Show password"
                          }
                        >
                          <img
                            src={showPassword ? eyeClose : eyeOpen}
                            alt={
                              showPassword ? "Hide password" : "Show password"
                            }
                            className="w-5 h-5"
                          />
                        </button>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {serverError && (
                  <p className="text-red-500 text-sm">{serverError}</p>
                )}

                <div className="flex items-center justify-between w-full mt-2">
>>>>>>> Stashed changes
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="remember"
                      checked={rememberMe}
                      onCheckedChange={(checked) => setRememberMe(!!checked)}
                    />
                    <Label
                      htmlFor="remember"
                      className="text-fourth cursor-pointer"
                    >
                      Remember me
                    </Label>
                  </div>
                  <Link
                    to="/forgot-password"
                    className="ml-4 text-[#828282] hover:underline hover:text-fourth text-sm"
                  >
                    Forgot password?
                  </Link>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-fourth text-white rounded-full hover:bg-[#1E1E1E] mt-4 w-full"
                >
                  {loading ? "Logging in..." : "Login"}
                </Button>

                <p className="text-[#828282] text-sm w-2/3 text-center justify-self-center py-4">
                  By continuing, you agree to our{" "}
                  <span className="text-fourth hover:underline cursor-pointer">
                    Terms of Service
                  </span>{" "}
                  and{" "}
                  <span className="text-fourth hover:underline cursor-pointer">
                    Privacy Policy
                  </span>
                </p>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default LogIn;
