import React, { useState } from "react";
import "./ChemicalReceiverTank.css";

const ChemicalReceiverTank = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState("features");

  const images = [
    "/Images/chemical-1.webp",
    "/Images/chemical-2.webp",
    "/Images/chemical-3.webp",
    "/Images/chemical-4.webp",
  ];

  return (
    <div className="chemicalreceivertank-section">

      {/* Main Heading */}
      <h1 className="chemicalreceivertank-heading"> Chemical Receiver Tank </h1>

      {/* Image + Description Section */}
      <section className="chemicalreceivertank-content">
        <div className="chemicalreceivertank-images">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`chemicalreceivertank ${index + 1}`}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>

        <div className="chemicalreceivertank-text">
          <h2 className="blue-heading"> Chemical Receiver Tank </h2>
          <p>Many industries require a chemical receiver tank to store chemicals, solvents, and various types of liquids required 
            for the processing of finished products. Padmatech Industries is a leading chemical receiver tank manufacturer based in
             Pune. We use top-quality stainless steel material for chemical receiver tank design and deliver the same within 
             committed deadlines. Many of our clients are from the chemical and pharmaceutical industries and thus we are a highly 
             recommended manufacturer of chemical receiver tanks for chemical plants and chemical receiver tanks for a 
             pharmaceutical plant.

            We are ISO 9001:2015 certified company and thus manufacture all our equipment in accordance with international 
            standards. We are market leaders for chemical receiver tank suppliers for more than 20 years. We are also working for
             many international clients under various industry segments and thus gain a reputation as a trusted chemical receiver
              tank exporter.
         </p>   
            {/* Modal */}
        {selectedImage && (
            <div className="image-modal" onClick={() => setSelectedImage(null)}>
            <img src={selectedImage} alt="Preview" />
            </div>
        )}
         
        </div>
      </section>

     

      {/* Center Paragraph */}
      <section className="center-text">
     <h2 className="blue-heading">Intended Usage </h2>
         <p>
           At Padmatech Industries, our chemical receiver tanks represent unrivaled design and usefulness, meeting the tough
            prerequisites of diverse industrial applications. Intended to securely store and manage different chemicals, these 
            tanks are necessary for operations in sectors, for example, pharmaceuticals, petrochemicals, food processing, and 
            water treatment.  

            Chemical receiver tanks are fundamental for briefly storing and transferring chemicals during production processes. Our 
             tanks are made from great materials like stainless steel, which gives incredible protection from corrosion, ensuring the
            safe containment of aggressive and reactive substances. This toughness is critical for keeping up with the integrity of
             the stored chemicals and forestalling contamination.
        </p>
      </section>

      {/* Advantages Section */}
      <section className="center-text">
        <h2 className="blue-heading">Manufacturing </h2>
        <p>
            The manufacturing of our tanks centers around security and efficiency. Each tank is equipped with features like 
            pressure valves, level indicators, and secure components. These parts guarantee that the tanks can deal with varying
             pressure levels and prevent leakage, in this way defending both the environment and the workforce. The tanks comply
              with security protocols and guidelines, providing our clients with true safety and compliance.
        </p>
        <h2 className="blue-heading">Versatility</h2>
        <p>
           One of the features of our chemical tanks is versatility. We ship them in different sizes and configurations to suit
            specific necessities, whether for small lab use or large-scale industrial processes. Our tanks are manufactured with
             features like heating or cooling jackets for sensitive processes, and monitoring systems for real-time data tracking
              and process control.
        </p>

        <h2 className="blue-heading">Maintenance and Low Energy Consumption</h2>
        <p>
           Low maintenance is part of our chemical receiver tanks. The tanks are built to restrict buildup and promote easy cleaning
           , which is helpful for limiting contamination and guaranteeing product quality. Access ports and inspection further 
           simplify maintenance tasks, reducing downtime and upgrading productivity.

            Energy proficiency is a part of the building design for our tanks. By incorporating sturdy materials and thermal 
            management systems, our tanks help restrict energy consumption during chemical storage. This energy efficiency
             reduces operational expenses as well as lines up with modern economic practices.
        </p>

        <h2 className="blue-heading">Summary </h2>
        <p>
            Padmatech Enterprises’ chemical receiver tanks are an essential part of securely and proficiently taking care of 
            chemicals in different sectors. Our obligation to great materials, inventive plans, and rigid safety guidelines
             guarantee that our tanks convey dependable performance and durability. By picking Padmatech Ventures, organizations
              can improve their operational productivity, keep up with safety guidelines, and support sustainable practices in 
              their chemical handling processes.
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
                {["Quality Material","Rugged Design","High resistance to corrosion","Low maintenance","Customized design as per site conditions"].map((feature, i) => (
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
                  <tr><td>Capacity</td><td>50 Ltr to 50000 Ltr</td></tr>
                  <tr><td>Material of Construction</td><td>SS304, SS316, SS316L, exotic alloy, Duplex 2205,SMO254, MS, CS, CS+, Hastelloy C276, B2,B3, Monel 400, 904 L, Alloy 20 Rubber lined, Titanium, Hast alloy, Nickel etc.</td></tr>
                  <tr><td>Max Design Pressure</td><td>Full Vacuum</td></tr>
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

export default ChemicalReceiverTank;
