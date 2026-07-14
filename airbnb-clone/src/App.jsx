import { useState } from "react";
import Navbar from "./components/Navbar";
import ListingHeader from "./components/ListingHeader";
import ImageGrid from "./components/ImageGrid";
import PropertySummary from "./components/PropertySummary";
import BookingCard from "./components/BookingCard";
import PhotoTour from "./components/PhotoTour";
import "./App.css";

function App() {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const handleOpenGallery = () => setGalleryOpen(true);

  const handleOpenLightbox = (index) => {
    setLightboxIndex(index);
    console.log("Open lightbox at index:", index);
  };

  return (
    <div className="app">
      <Navbar />
      <ListingHeader />
      <ImageGrid onOpenGallery={handleOpenGallery} />

      <div className="main-layout">
        <div className="main-content">
          <PropertySummary />
        </div>
        <div className="sidebar">
          <BookingCard />
        </div>
      </div>

      {galleryOpen && (
        <PhotoTour
          onClose={() => setGalleryOpen(false)}
          onOpenLightbox={handleOpenLightbox}
        />
      )}
    </div>
  );
}

export default App;