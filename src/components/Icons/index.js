import { FaClinicMedical, FaUserMd, FaUsers, FaTooth, FaBone } from "react-icons/fa";
import "./index.css";

const Stats = () => {
  const statsData = [
    { icon: <FaClinicMedical />, label: "Clinics", value: "600+" },
    { icon: <FaUserMd />, label: "Dentists", value: "1300+" },
    { icon: <FaUsers />, label: "Happy Patients", value: "30L+" },
    { icon: <FaTooth />, label: "Ortho Cases", value: "35K+" },
    { icon: <FaBone />, label: "Implants Placed", value: "55K+" },
  ];

const scrollData = [...statsData, ...statsData];

  return (
    <div className="stats-wrapper">
      <div className="stats-container">
        {scrollData.map((item, index) => (
          <div className="stat-item" key={index}>
            <div className="stat-icon">{item.icon}</div>
            <div className="stat-info">
              <span className="stat-value">{item.value}</span>
              <span className="stat-label">{item.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stats;
