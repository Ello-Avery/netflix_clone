import { Button } from "@/ui/button";
import { Eye } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

const SignInPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-netflix-black">
      <div className="flex flex-col gap-4">
        <h1 className="text-[clamp(1.75rem,2.5vw,1.875rem)] font-normal leading-[1.3]">
          Enter your info to sign in
        </h1>
        <p className="opacity-80 text-[clamp(1rem,1.5vw,1.125rem)] leading-[1.3]">
          Or get started with a new account.
        </p>

        <div className="grid grid-cols-1 gap-2">
          <input
            type="text"
            placeholder="Email Address"
            className=" border border-white rounded-md  mt-2 p-2 grow bg-black-700"
          />
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="border border-white rounded-md p-2 w-full bg-black-700 pr-10"
            />
            <Eye
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
              onMouseDown={() => setShowPassword(true)}
              onMouseUp={() => setShowPassword(false)}
            />
          </div>

          <Button className="w-full justify-center">
            <Link to="/home">Continue</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
