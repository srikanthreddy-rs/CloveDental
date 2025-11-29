import { useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa";
import "./index.css";

const DentalFeatures = () => {
  const features = [
    {
      title: "DORI - A.I. enabled Dental chair",
      points: [
        "Reducing the risk of cross-contamination",
        "Rapidly analyse diagnostic images, such as X-rays or 3D scans",
        "Identify potential issues that may not be immediately visible to the human eye",
        "Quicker diagnoses and more timely treatment",
      ],
    },
    {
      title: "10x Safety and 4 steps sterilization process",
      points: [
        "Reducing the risk of cross-combination",
        "Rapidly analyse diagnostic images, such as X-rays or 3D scans",
        "Identify potential issues that may not be immediately visible to the human eye",
        "Quicker diagnoses and more timely treatment",
      ],
    },
    {
      title: "Experienced and Certified implantologist",
      points: [
        "200+ Experienced and certified implant specialists",
        "50,000+ implants successfully placed",
        "Avg experience of 10+ Years with specialized training in implantology",
        "Continuous education and skill enhancement",
        "Minimal complications with high success rate",
      ],
    },
    {
      title: "Updated with world class equipments",
      points: [
        "World class equipment like CBCT, Intraoral scanners, 3D printers",
        "Ensures accurate diagnostics and treatment planning",
        "Enhances patient comfort and experience",
        "Improves overall treatment outcomes",
      ],
    },
    {
      title: "Regular audits for safety protocols",
      points: [
        "Ensures compliance with industry standards",
        "Identifies areas for improvement in safety measures",
        "Promotes a culture of safety",
        "Reduces the risk of accidents and infections",
      ],
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="dental-features-section">
      <div className="dental-left">
        <h1 className="dental-title">Why Choose Clove Dental</h1>
        <p className="dental-subtitle">
          Clove Dental is India's Leading dental care brand with 600+ clinics nationwide.
        </p>
      </div>

      <div className="dental-container">
        <div className="dental-middle">
          <div className="features-wrapper">
            {features.map((feature, index) => (
              <div key={index} className="feature-item">
                <div
                  className="feature-header"
                  onClick={() => handleToggle(index)}
                >
                  <span className="feature-title">{feature.title}</span>
                  <span className="feature-icon">
                    {activeIndex === index ? <FaMinus /> : <FaPlus />}
                  </span>
                </div>
                <div
                  className={`feature-content ${
                    activeIndex === index ? "open" : ""
                  }`}
                >
                  <ul className="feature-list">
                    {feature.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dental-right">
          <img
            src="https://i.postimg.cc/WzjbXB28/Rectangle-27.png"
            alt="Dental Features"
            className="dental-image"
          />
        </div>
      </div>
    </section>
  );
};

export default DentalFeatures;
