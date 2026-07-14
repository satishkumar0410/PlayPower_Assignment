import { ArrowLeft, Share, Heart } from "lucide-react";
import listing from "../data/listing";

function PhotoTour({ onClose, onOpenLightbox }) {
  const grouped = listing.images.reduce((acc, img) => {
    if (!acc[img.section]) acc[img.section] = [];
    acc[img.section].push(img);
    return acc;
  }, {});

  const sectionEntries = Object.entries(grouped);

  const scrollToSection = (sectionName) => {
    const el = document.getElementById(`section-${sectionName}`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="photo-tour-overlay">
      <div className="photo-tour-header">
        <button className="icon-button" onClick={onClose}>
          <ArrowLeft size={20} />
        </button>
        <h1>Photo tour</h1>
        <div className="header-actions">
          <button className="icon-button">
            <Share size={18} />
          </button>
          <button className="icon-button">
            <Heart size={18} />
          </button>
        </div>
      </div>

      <div className="photo-tour-nav">
        {sectionEntries.map(([sectionName, images]) => (
          <div
            key={sectionName}
            className="photo-tour-nav-item"
            onClick={() => scrollToSection(sectionName)}
          >
            <img src={images[0].url} alt={sectionName} />
            <p>{sectionName}</p>
          </div>
        ))}
      </div>

      <div className="photo-tour-content">
        {sectionEntries.map(([sectionName, images]) => (
          <div key={sectionName} id={`section-${sectionName}`} className="photo-tour-section">
            <h2>{sectionName}</h2>
            <p className="section-tags">{images[0].tags}</p>

            <div className="section-photos">
              {images.map((img) => {
                const globalIndex = listing.images.findIndex((i) => i.id === img.id);
                return (
                  <div
                    key={img.id}
                    className="photo-tour-image-wrapper"
                    onClick={() => onOpenLightbox(globalIndex)}
                  >
                    <img src={img.url} alt={img.alt} />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PhotoTour;