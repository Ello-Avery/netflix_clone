import { Link } from "react-router";

export const Footer = () => {
  return (
    <ul className="flex flex-col items-center flex-1 gap-4 h-80">
      <Link to="/home">Home</Link>
      <Link to="/">Shows</Link>
      <Link to="/">Movies</Link>
      <Link to="/">New & Popular</Link>
      <Link to="/">My List</Link>
    </ul>
  );
};
