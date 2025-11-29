import './index.css';

const PatientReview = () => {
  const reviews = [
    "https://i.postimg.cc/VsncNZYs/Frame-2609512.png",
    "https://i.postimg.cc/VNrVV5vz/Frame-2609509.png",
    "https://i.postimg.cc/8PzwYsnG/Frame-2609511.png",
    "https://i.postimg.cc/tR2NFpCG/Frame-2609510.png",
    "https://i.postimg.cc/gjThQcrS/Frame-2609514.png",
  ];

  return (
    <section className="patient-review-section">
      <div className="review-header">
        <h1 className="review-title">What Our Patients Say</h1>
        <p className="review-subtitle">
          Real smiles, real stories. Here's what our patients love about their Clove Dental experience!
        </p>
      </div>
      <div className="review-gallery">
        {reviews.map((img, index) => (
          <div key={index} className="review-card">
            <img src={img} alt={`Patient Review ${index + 1}`} className="review-image" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default PatientReview;
