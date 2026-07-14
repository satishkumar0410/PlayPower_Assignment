import { Share, Heart } from "lucide-react";
import listing from "../data/listing";

function ListingHeader() {
  return (
    <div className="listing-header">
      <h1>{listing.title}</h1>
      <div className="header-actions">
        <button className="text-icon-button">
          <Share size={16} />
          <span>Share</span>
        </button>
        <button className="text-icon-button">
          <Heart size={16} />
          <span>Save</span>
        </button>
      </div>
    </div>
  );
}

export default ListingHeader;