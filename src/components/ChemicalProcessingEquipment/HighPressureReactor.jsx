import React, { useState } from "react";
import "./HighPressureReactor.css";

const HighPressureReactor = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState("features");

  const images = [
    "/Images/HighPressure-1.webp",
    "/Images/HighPressure-2.webp",
    "/Images/HighPressure-3.webp",
    "/Images/HighPressure-4.webp",
  ];

  return (
    <div className="reactor-page">
      <h1>High Pressure Reactor </h1>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h2 className="blue-heading">Leading Manufacturer of High Pressure Reactor</h2>
          <p>
            A high-pressure reactor is a chemical reaction vessel that conducts a chemical reaction under pressure. 
            Padmatech Industries is a leading high-pressure reactor manufacturer in India. Our high-pressure reactor 
            features a unique modular design and flexible configuration options. It also consists of a magnetic drive
             for safe & easy operation. We are an ISO 9001:2015 company, and thus our high-pressure reactors are dimensioned,
              fabricated, and tested in compliance with international standards.
           </p>
           <p>
            We undertake manufacturing of high-pressure reactors on a turnkey basis. We deliver high-pressure reactors that
             satisfy the needs of current industrial cycles. High-pressure reactors are fundamental for carrying out reactions 
             under increased pressures, and important for processes in pharmaceuticals, petrochemicals, and high-level product
              development. These reactors empower exact command over reaction conditions, prompting higher yields, further
               developed reaction rates, and the amalgamation of unique compounds.
           </p>
        </div>
        
      </section>

      {/* Images + Description */}
      <section className="high-pressure-section">
        <div className="image-gallery">
          {images.map((img, index) => (
            <div key={index} className="gallery-item" onClick={() => setSelectedImage(img)}>
              <img src={img} alt={`Reactor ${index + 1}`} />
            </div>
          ))}
        </div>

        <div className="text-content">          
          <p>
            The design of a high-pressure reactor comprises a round and hollow sidelong shell with a normal ellipsoidal dish at 
            the top closures. The external side of the reactor has a coat for warming and cooling. The surface between the shell
             and the coat has stiffener rings that give normal warming or cooling media dissemination and increment the vessel’s
              solidarity.
          </p>
          <p>
            The high-pressure reactor is mounted on the top dish of the batch reactor. It comprises a light gathering on the 
            top end that upholds the shaft. This part likewise contains an orientation lodging with a tightened roller to 
            persevere through impact and vibratory burdens. Subsequently, there is a smooth pivot of the shaft. Shafts can have 
            a few instigators like single anchor, double anchor, turbine, and propeller. It additionally holds baffles inside
             the shell according to prerequisites.
          </p>
        </div>
      </section>

      {/* Modal */}
      {selectedImage && (
        <div className="image-modal" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="Preview" />
        </div>
      )}

      {/* Center Content */}
      <section className="center-content">
          <h2 className="blue-heading">Advanced Design and Development of High-Pressure Reactor</h2>
        <p>
           A high-pressure reactor is a customary gadget in the chemical business that has the essential capability of performing
            blending systems for chemical responses in the liquid stage. A high-pressure reactor is a chemical response vessel
             that completes a chemical response under high pressure and temperature. Analysts can work the vessel in batch mode
              at temperatures going from 150 °C to 500 °C. It is manufactured from stainless steel grade 316-L according to the
               process necessities.
          </p>

        <h2 className="blue-heading">Advanced Design and Development of High-Pressure Reactor</h2>
        <p>
         The design of a high-pressure reactor comprises a round and hollow sidelong shell with a normal ellipsoidal dish at the 
         top closures. The external side of the reactor has a coat for warming and cooling. The surface between the shell and the
          coat has stiffener rings that give normal warming or cooling media dissemination and increment the vessel’s solidarity.
        </p>
        <p>
          The high-pressure reactor is mounted on the top dish of the batch reactor. It comprises a light gathering on the top
           end that upholds the shaft. This part likewise contains an orientation lodging with a tightened roller to persevere 
           through impact and vibratory burdens. Subsequently, there is a smooth pivot of the shaft. Shafts can have a few
            instigators like single anchor, double anchor, turbine, and propeller. It additionally holds baffles inside the shell 
            according to prerequisites.
        </p>
        <h2 className="blue-heading">Advantages of High Pressure Reactor</h2>
        <p>
         A high-pressure reactor has different advantages over a normal round-base jar. For instance, it can play out a reaction
          over a dissolvable limit. Second, pressure can bring down the reaction volume, including the fluid stage, expanding
           focus and impact recurrence while speeding up a reaction. Temperature increments can fasten the expected reaction as
            well as rush the breakdown of chemicals and materials. Then again, the pressure could speed up the ideal reaction 
            and possibly influence decay when it incorporates the release of a gas or interaction with gas in the vessel.
        </p>
      </section>
      {/* Call to Action */}
      <section className="cta-section">
        <button className="cta-button">Get Quotation</button>
      </section>

      {/* Tabs: Features & Specs */}
      <section className="tabs-section">
        <div className="tab-buttons">
          <button className={activeTab === "features" ? "active" : ""} onClick={() => setActiveTab("features")}>
            Product Features
          </button>
          <button className={activeTab === "specifications" ? "active" : ""} onClick={() => setActiveTab("specifications")}>
            Product Specifications
          </button>
        </div>

        <div className="tab-content">
          {activeTab === "features" && (
            <div className="feature-box">
              {[
                "Easy to handle (Quick open/close)",
                "Extraordinary resistance to chemicals",
                "Manufactured with high-quality materials",
                "Available in High and Low Pressure Models",
                "Safety features: Safety Valve, Rupture Disc",
                "Magnetic drive design for safe operation",
              ].map((feature, i) => (
                <div key={i} className="feature-item">
                  <span className="tick">✔</span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === "specifications" && (
            <div className="spec-table-container">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>Specification</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Capacity</td><td>100 Ltr to 40,000 Ltr</td></tr>
                  <tr><td>Max Design Pressure</td><td>Up to 45 Bar</td></tr>
                  <tr><td>Automation Type</td><td>Manual / Semi Automation / Full Automation</td></tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Modal for Images */}
      {selectedImage && (
        <div className="modal-backdrop" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="Preview" className="modal-img" />
        </div>
      )}

    </div>
  );
};

export default HighPressureReactor;
