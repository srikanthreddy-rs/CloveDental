import { useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa";
import "./index.css";

const FrequentlyQuestion = () => {
  const items = [
    {
      title: "Can I choose the dentist on my own for treatment?",
      points: [
        "Yes, most dental clinics allow you to request a specific dentist, especially if they are available. For initial checkups, you may be assigned the next available doctor.",
      ],
    },
    {
      title: "Will I get the same doctor each time I visit the same clinic?",
      points: [
        "Usually, yes. Clinics typically ensure follow-up appointments are with the same doctor for continuity of care.",
      ],
    },
    {
      title: "How are you able to provide lower prices than other dental brands?",
      points: [
        "Economies of scale, efficient supply chain management, bundled services, and high-volume standard treatments help reduce costs.",
      ],
    },
    {
      title: "What are your dental clinic timings?",
      points: [
        "Clinic timings vary by location. Typically Monday - Saturday, 9:00 AM - 8:00 PM. Check your local clinic for exact hours.",
      ],
    },
    {
      title: "How can I book an appointment?",
      points: [
        "You can book: 1. Online via website/app, 2. By phone, 3. In-person at the clinic reception.",
      ],
    },
    {
      title: "How frequently should I visit a dentist?",
      points: [
        "Routine checkups are recommended every six months. Frequency may vary based on individual oral health.",
      ],
    },
     { 
        title: "Do you provide emergency dental services?",
         points: [
            "Yes, most clinics handle emergency dental cases. Contact the clinic directly for assistance."
        ]
    },
    { 
        title: "Are follow-up consultations free?", 
        points: [
            "Follow-ups depend on your treatment plan. Some consultations may be complimentary; check with your clinic."
        ] 
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <div className="faq-container">
      <h1 className="faq-title">Frequently Asked Questions</h1>
      <div className="faq-grid">
        {items.map((item, i) => (
          <div key={i} className={`faq-item ${openIndex === i ? "open" : ""}`}>
            <div className="faq-header" onClick={() => toggle(i)}>
              <span className="faq-question">{item.title}</span>
              <span className="faq-icon">{openIndex === i ? <FaMinus /> : <FaPlus />}</span>
            </div>
            {openIndex === i && (
              <div className="faq-body">
                <ul>
                  {item.points.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
      <hr className="faq-separator" />
    </div>
  );
};

export default FrequentlyQuestion;
