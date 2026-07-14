import { Grid3x3 } from "lucide-react";
import listing from "../data/listing";

function ImageGrid({ onOpenGallery }) {
  const [hero, ...thumbnails] = listing.images;

  return (
    <div className="image-grid">
      <div className="hero-image" onClick={() => onOpenGallery(0)}>
        <img src={hero.url} alt={hero.alt} />
      </div>

      <div className="thumbnail-grid">
        {thumbnails.map((img, index) => (
          <div
            key={img.id}
            className="thumbnail"
            onClick={() => onOpenGallery(index + 1)}
          >
            <img src={img.url} alt={img.alt} />
            {index === thumbnails.length - 1 && (
              <button
                className="show-all-photos"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenGallery(0);
                }}
              >
                <Grid3x3 size={16} />
                Show all photos
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ImageGrid;