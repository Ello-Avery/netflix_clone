import { Button } from "@/ui/button";
import netflixLogo from "@/assets/Netflix_Logo_PMS.png";
import { useState } from "react";
import { Link } from "react-router";

export const Header = () => {
  const [signInStatus, setSignInStatus] = useState(false);

  const toggleSignIn = () => {
    setSignInStatus(!signInStatus);
  };

  const navList = (
    <ul className="flex items-center flex-1 gap-4">
      <Link to="/home">Home</Link>
      <Link to="/">Shows</Link>
      <Link to="/">Movies</Link>
      <Link to="/">New & Popular</Link>
      <Link to="/">My List</Link>
    </ul>
  );

  return (
    <>
      <header className="absolute top-0 left-0 right-0 z-10 flex justify-between items-center gap-12 px-4 py-2 md:px-12 lg:px-16">
        <Link to="/">
          <img
            src={netflixLogo}
            alt="Netflix Logo"
            className="h-10 md:h-12 lg:h-14 w-auto"
          />
        </Link>

        {signInStatus && navList}
        <Button onClick={toggleSignIn}>
          {signInStatus ? "Sign Out" : "Sign In"}
        </Button>
      </header>
    </>
  );
};
