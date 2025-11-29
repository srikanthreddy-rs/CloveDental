import "./index.css";

const Safety = () => {
  return (
    <div className="safety-container">
      <h1 className="safety-title">Safety, Precision, and Innovation</h1>
      <p className="safety-description">
        Advanced care with top safety, sterilization, and technology
      </p>
      <div className="safety-gallery">
        <div className="safety-card">
          <img
            src="https://i.postimg.cc/G3Y7rfk2/Frame-260934832.png"
            alt="Safety Feature 1"
            className="safety-image"
          />
        </div>
        <div className="safety-card">
          <img
            src="https://i.postimg.cc/tTF30LL0/Frame-260934831.png"
            alt="Safety Feature 2"
            className="safety-image"
          />
        </div>
        <div className="safety-card">
          <img
            src="https://i.postimg.cc/nrHQyM4K/Frame-260934830.png"
            alt="Safety Feature 3"
            className="safety-image"
          />
        </div>
      </div>
    </div>
  );
};

export default Safety;
