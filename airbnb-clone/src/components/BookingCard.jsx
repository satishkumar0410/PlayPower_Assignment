import listing from "../data/listing";

function BookingCard() {
  return (
    <div className="booking-card">
      <div className="promo-banner">
        <span>🏷️ Get 10% off your next stay.</span>
        <a href="#" className="terms-link">Terms apply</a>
        <button className="claim-button">Claim</button>
      </div>

      <div className="booking-box">
        <div className="price-row">
          <span className="price">₹{listing.price.toLocaleString("en-IN")}</span>
          <span className="nights">for {listing.nights} nights</span>
        </div>

        <div className="date-inputs">
          <div className="date-input">
            <label>CHECK-IN</label>
            <span>{formatDate(listing.checkIn)}</span>
          </div>
          <div className="date-input">
            <label>CHECKOUT</label>
            <span>{formatDate(listing.checkOut)}</span>
          </div>
        </div>

        <div className="guests-input">
          <label>GUESTS</label>
          <span>{listing.defaultGuests} guests</span>
        </div>

        <button className="cancellation-pill">
          Free cancellation before {listing.freeCancellationBefore}
        </button>

        <button className="reserve-button">Reserve</button>

        <p className="no-charge-text">You won't be charged yet</p>
      </div>

      <a href="#" className="report-link">Report this listing</a>
    </div>
  );
}

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", { month: "numeric", day: "numeric", year: "numeric" });
}

export default BookingCard;