import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";
import { Header, PageLoader } from "./components";
import { MediaProvider } from "./context/MediaProvider";

const Welcome = lazy(() => import("./pages/Welcome"));
const SignInPage = lazy(() => import("./pages/SignIn"));
const Home = lazy(() => import("./pages/Home"));

function App() {
  return (
    <>
      <Header />
      <MediaProvider>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/sign-in" element={<SignInPage />} />
            <Route path="/home" element={<Home />} />
          </Routes>
        </Suspense>
      </MediaProvider>
    </>
  );
}

export default App;
