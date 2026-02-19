import React, { useState } from "react";
import "./ChemicalStorageTank.css";

const ChemicalStorageTank = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState("features");

  const images = [
    "/Images/Chemicaltank-1.webp",
    "/Images/Chemicaltank-2.webp",
    "/Images/Chemicaltank-3.webp",
    "/Images/Chemicaltank-4.webp",
  ];

  return (
    <div className="chemicalstoragetank-section">

      {/* Main Heading */}
      <h1 className="chemicalstoragetank-heading"> Chemical Storage Tanks </h1>

      {/* Image + Description Section */}
      <section className="chemicalstoragetank-content">
        <div className="chemicalstoragetank-images">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`chemicalstoragetank ${index + 1}`}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>

        <div className="chemicalstoragetank-text">
          <h2 className="blue-heading"> Storage Tanks Manufacturers </h2>
          <p>
               Many industries handle various types of chemicals, powders, and liquids for their specific application areas, and,
                based on their characteristics, they require different types of storage tanks to prevent chemical reactions with
                 other contactable materials or substances. Industrial chemical storage tanks are thus used to store chemical
                substances. Padmatech Industries is a leading manufacturer of chemical storage tanks in India. These industrial
                tanks are designed, manufactured, and tested in-house at our state-of-the-art infrastructure based in Pune,
                 Maharashtra. We are an ISO 9001:2015 certified company, and we work with minute attention to detail, from 
                the configuration phase to the fabrication phase, to result in impeccable quality Chemical Storage tanks.
         </p>             
        <p>
            We are pioneers in manufacturing chemical storage tanks and containers available for large-scale industries. We are
             capable of manufacturing and supplying industrial storage tanks in various metals, including SS304, SS316, SS316L,
              exotic alloys, duplex 2205, SMO254, CS, CS+, Hastelloy C276, B2, B3, Monel 400, 904L, Alloy 20, rubber-lined, 
              titanium, Hastelloy, nickel, etc.
        </p>
       
        </div>
      </section>

      {/* Modal */}
      {selectedImage && (
        <div className="image-modal" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="Preview" />
        </div>
      )}

      {/* Center Paragraph */}
      <section className="center-text">
         <p>
            We have a strong client base in the chemical, pharmaceutical, petrochemical, food and beverage, and oil and gas
             industries. Thus, we have been the market leader for the last 20 years for tank manufacturers in India. We 
             consistently manufacture an entire range of chemical storage tanks to meet customer requirements. Our storage tanks
              are available in various shapes and capacities, ranging from 100 liters to 1,000,000 liters, and any custom capacity.
        </p>
      </section>

      {/* Advantages Section */}
      <section className="center-text">
        <h2 className="blue-heading">Our Expertise in Custom Storage Tank Solutions </h2>
        <p>
            At Padmatech Industries, we specialize in designing and making chemical storage tanks that are tailored to meet the
             strict needs of various industries. Our tanks are built to hold different types of chemicals, such as acids, soluble
              bases, solvents, and other dangerous materials. Our main focus in design is to ensure maximum safety, strength, and 
              adherence to industry standards and regulations.
        </p>
        <h2 className="blue-heading">Development of Chemical Storage Tanks</h2>
        <p>
           Our chemical tanks are designed with various materials, selected based on the chemical properties of the substances.
            Materials incorporate stainless steel. Stainless steel tanks are especially preferred for their corrosion resistance,
             structural integrity, and lifespan, making them suitable for storing highly hazardous chemicals and ensuring a 
             negligible risk of leaks or contamination.
        </p>

        <h2 className="blue-heading"> Safety Considerations in Industrial Chemical Storage Tanks</h2>
        <p>
           Safety is foremost in the design of our chemical storage tanks. Each tank is designed to endure the particular chemical
            and actual complexities it will experience during its functional life. Features such as double-walled construction,
             secondary containment systems, and leak detection technologies are incorporated to prevent accidental spills and
              environmental contamination. Our storage tanks can be equipped with features like pressure relief valves, overfill
               prevention, and a fire system to upgrade safety.

           Our chemical storage tanks embody the highest standards of safety, reliability, and proficiency. We provide safe
            storage for many chemical compounds. It doesn’t matter if they’re used for storing bulk chemicals or just one specific
             use; we help you meet the needs of today, improving safety, compliance, and operational procedures.
        </p>

        <h2 className="blue-heading">Chemical Storage Tanks Use in Various Industries </h2>
        <p>
            Our storage tanks are used for multiple applications across various industries, like chemical, pharmaceutical, 
            petrochemical, agriculture, oil and gas, and water treatment plants. They are designed to oblige both mass storage 
            and more modest volumes, contingent upon the particular requirements of the application.
        </p>

        <h2 className="blue-heading">We manufacture high-quality chemical storage tanks </h2>
        <p>
           At Padmatech Industries, we stick to severe quality control measures throughout the assembly system. From selecting
            and making materials to the final inspection and testing, every step is thoroughly reviewed to ensure our storage 
            tanks meet the highest standards of quality and performance. Compliance with protocols like ASME, API, and OSHA is 
            met.
        </p>
        
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <button className="cta-button">Get Quotation</button>
      </section>
      
      {/* Tabs Section */}
      <section>
        <div className="tab-buttons">
          <button
            className={activeTab === "features" ? "active" : ""}
            onClick={() => setActiveTab("features")}
          >
            Product Features
          </button>
          <button
            className={activeTab === "specifications" ? "active" : ""}
            onClick={() => setActiveTab("specifications")}
          >
            Product Specifications
          </button>
        </div>

        <div className="tab-content">
          {activeTab === "features" && (
            <div className="feature-box-center">
              <div className="feature-box">
                {["Available Nauta Dryer option with jacket or limpet","Capacity range: 10 L to 20,000 L per product requirement","Uniform mixing","Low-temperature vacuum drying available"].map((feature, i) => (
                  <div key={i} className="feature-item">
                    <span className="tick">✔</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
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
                  <tr><td>Capacity</td><td>10 L to 20,000 L</td></tr>
                  <tr><td>Material of Construction</td><td>SS304, SS316L, PTFE-lined, ETFE-lined, HC-22, 904L, and Alloy-20 materials.</td></tr>
                  <tr><td>Warranty</td><td>1 Year</td></tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ChemicalStorageTank;
