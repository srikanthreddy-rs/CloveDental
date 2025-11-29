import "./index.css";

const CLINIC_DATA = [
  { city: "Delhi/NCR", clinics: 190, icon: "arch" },
  { city: "Banglore", clinics: 110, icon: "dome" },
  { city: "Mumbai", clinics: 40, icon: "arch" },
  { city: "Chennai", clinics: 59, icon: "tower" },
  { city: "Hyderabad", clinics: 76, icon: "tower" },
  { city: "Punjab", clinics: 27, icon: "dome" },
  { city: "Pune", clinics: 76, icon: "arch" },
  { city: "Ahmedabad", clinics: 27, icon: "tower" },
];

const CityLandmarkIcon = ({ type }) => {
  const stroke = "#a0522d";
  const strokeWidth = 2;

  if (type === "arch") {
    return (
      <svg width="48" height="48" viewBox="0 0 64 64">
        <path
          d="M16 56V28C16 18 24 10 32 10C40 10 48 18 48 28V56H40V32C40 26 36 22 32 22C28 22 24 26 24 32V56H16Z"
          stroke={stroke}
          strokeWidth={strokeWidth}
          fill="none"
        />
      </svg>
    );
  }

  if (type === "dome") {
    return (
      <svg width="48" height="48" viewBox="0 0 64 64">
        <path
          d="M12 56H52V40C52 28 44 16 32 16C20 16 12 28 12 40V56Z"
          stroke={stroke}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <circle cx="32" cy="12" r="6" stroke={stroke} strokeWidth={strokeWidth} fill="none" />
      </svg>
    );
  }

  if (type === "tower") {
    return (
      <svg width="48" height="48" viewBox="0 0 64 64">
        <path
          d="M28 10H36L40 56H24L28 10Z"
          stroke={stroke}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <path d="M20 56H44" stroke={stroke} strokeWidth={strokeWidth} fill="none" />
      </svg>
    );
  }

  return null;
};

const CardContainer = () => {
  return (
    <div className="clinic-container">
      <div className="clinic-section">
        <h1 className="clinic-title">Find Us Across India</h1>
        <p className="clinic-subtitle">
          With over 500 clinics across India, you're never far from a Clove Dental clinic.  
          Choose your preferred city to book an appointment.
        </p>
      </div>

      <div className="card-container">
        <div className="clinic-card-grid">
          {CLINIC_DATA.map((item, index) => (
            <div key={index} className="clinic-card">
              <CityLandmarkIcon type={item.icon} />
              <h3 className="clinic-city">{item.city}</h3>
              <p className="clinic-count">{item.clinics} Clinics</p>
            </div>
          ))}
        </div>
        <div className="clinic-images-grid">
          <img src='https://i.postimg.cc/Pq2dK4Xt/Frame-260934656.png' alt='Clinic 1'/>
          <img src='https://i.postimg.cc/DZwwKNjB/Frame-260934654.png' alt='Clinic 2'/>
          <img src='https://i.postimg.cc/DZwwKNjB/Frame-260934654.png' alt='Clinic 3'/>
          <img src='https://i.postimg.cc/DZwwKNjB/Frame-260934654.png' alt='Clinic 4'/>
        </div>
      </div>
    </div>
  );
};

export default CardContainer;
