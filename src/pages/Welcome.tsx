import { Button } from "@/ui/button";
import { ChevronRight } from "lucide-react";
import netflixBg from "../assets/netflix_bg.jpg";
import { useNavigate } from "react-router";

export const Welcome = () => {
  const navigate = useNavigate();

  const handleNavigate = (to: string) => {
    navigate(`/${to}`);
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center gap-8"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${netflixBg})`,
      }}
    >
      <div className="flex flex-col items-center justify-center gap-8">
        <h1 className="text-[clamp(2rem,5vw,4rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-center">
          Unlimited movies, TV
          <br />
          shows and more
        </h1>
        <h2 className="text-[clamp(1.75rem,2.5vw,1.875rem)] font-normal leading-[1.3]">
          Starts at $9.99. Cancel at any time.
        </h2>
        <p>
          Ready to watch Netflix? Enter your email to create or restart your
          membership.
        </p>
        <div className="flex w-full gap-4 items-center">
          <input
            type="text"
            placeholder="Email Address"
            className=" border border-white rounded-md p-4 grow bg-black-700"
          />
          <Button size="lg" onClick={() => handleNavigate("sign-in")}>
            Get Started
            <ChevronRight />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
