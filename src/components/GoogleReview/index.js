import { Star } from "lucide-react";
import "./index.css";

const mockReviews = [
  {
    name: "Neha Singh",
    rating: 5,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    name: "Neha Singh",
    rating: 5,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    name: "Neha Singh",
    rating: 5,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  }
];

const StarRating = ({ rating, totalStars = 5 }) => {
  return (
    <div className="star-rating">
      {[...Array(totalStars)].map((_, index) => (
        <Star
          key={index}
          className={index < rating ? "star-filled" : "star-empty"}
        />
      ))}
    </div>
  );
};

const GoogleReview = () => {
  return (
    <>
    
    <div className="google-review-container">
      <h1>Google Reviews</h1>
      <div className="google-review-header">
        <div className="google-review-logo">
          <img src="https://i.ibb.co/MxR0Hfyj/Frame-51888.jpg" alt="Frame-51888" border="0"/>
        </div>
        <div className="google-review-list">
          {mockReviews.map((review, index) => (
            <div className="google-review-card" key={index}>
              <div className="google-review-user">{review.name}</div>
              <StarRating rating={review.rating} />
              <p className="google-review-text">{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
    </>
  );
};

export default GoogleReview;
