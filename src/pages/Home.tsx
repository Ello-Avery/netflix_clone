import { Carousel } from "@/components/Carousel";
import { Footer } from "@/components/Footer";
import { MediaGallery } from "@/components/MediaGallery";
import { homeGalleries } from "@/data/galleries";

const Home = () => {
  return (
    <div className="relative">
      <Carousel />
      <div className="relative -mt-16 z-10 pl-6">
        {homeGalleries.map((row) => {
          return <MediaGallery key={row.name} {...row} />;
        })}
      </div>
      <Footer />
    </div>
  );
};

export default Home;
