import listing from "../data/listing";

function PropertySummary() {
    return (
        <div className="property-summary">
            <div className="summary-text">
                <h2>{listing.propertyType}</h2>
                <p>
                    {listing.guests} guests · {listing.bedrooms} bedroom · {listing.beds} bed ·{" "}
                    {listing.bathrooms} bathroom
                </p>
            </div>

            <div className="summary-badges-container">
                {listing.isGuestFavourite && (
                    <div className="favourite-badge">
                        <img src={listing.laurelLeft} alt="" className="laurel-icon" />
                        <div className="favourite-text">
                            <p className="favourite-label">Guest<br />favourite</p>
                        </div>
                        <img src={listing.laurelRight} alt="" className="laurel-icon" />
                    </div>
                )}

                <div className="badge-description">
                    One of the most loved homes on Airbnb, according to guests
                </div>

                <div className="rating-badge">
                    <span className="rating-value">{listing.rating}</span>
                    <div className="stars-row">
                        {[...Array(5)].map((_, i) => (
                            <span key={i} className="star">★</span>
                        ))}
                    </div>
                </div>

                <div className="badge-divider"></div>

                <div className="review-badge">
                    <span className="review-count">{listing.reviewCount}</span>
                    <span className="review-label">Reviews</span>
                </div>
            </div>

            <div className="host-row">
                <img src={listing.host.avatar} alt={listing.host.name} className="host-avatar" />
                <div>
                    <p className="host-name">Hosted by {listing.host.name}</p>
                    <p className="host-meta">{listing.host.yearsHosting} years hosting</p>
                </div>
            </div>
        </div>
    );
}

export default PropertySummary;