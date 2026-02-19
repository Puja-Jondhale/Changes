import React, { useState } from "react";
import "./CondenserManufacturerInIndia.css";

const CondenserManufacturerInIndia = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState("features");

  const images = [
    "/Images/condenser-1.webp",
    "/Images/condenser-2.webp",
    "/Images/condenser-3.webp",
    "/Images/condenser-4.webp",
  ];

  return (
    <div className="condensermanufacturerinindia-section">

      {/* Main Heading */}
      <h1 className="condensermanufacturerinindia-heading">Condenser Manufacturer In India </h1>

      {/* Image + Description Section */}
      <section className="condensermanufacturerinindia-content">
        <div className="condensermanufacturerinindia-images">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`condensermanufacturerinindia ${index + 1}`}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>

        <div className="condensermanufacturerinindia-text">
          <h2 className="blue-heading"> Condenser Supplier In India </h2>
          <p>
               A condenser is an equipment many industries use to carry condensation of vapours. Padmatech Industries, based in
                Pune, is a leading condenser manufacturer in India. We Manufacturer a broad range of condensers, including gas
                 condensers, distillation condensers, surface condensers, air-cooled condensers, horizontal condensers, industrial
                condensers, vent condensers, and more. We are working with many reputed firms in the chemical industry and have
                successfully installed high-quality condensers in numerous chemical plants. With a skilled and experienced 
                team of in-house fabricators, we ensure complete control over the fabrication process delivering reliable,
                on-time equipment to our clients.
         </p>             
        <p>
           Recognized as a trusted condenser manufacturer in India, we are also market leaders in the manufacturing of a wide
            range of Process Equipment Manufacturer. Our global client network continues to expand, and we are proud to manage
             the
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
            erection and commissioning of export condensers for international clients. Our highly trained engineers are proficient
             in both process and mechanical design, ensuring every condenser meets industry standards and specific project needs.
        </p>
      </section>

      {/* Advantages Section */}
      <section className="center-text">
        <h2 className="blue-heading">Condenser Designs for Maximum Efficiency </h2>
        <p>
            At Padmatech Industries, our condensers are designed to convey predominant execution in heat trade applications across
             a large number of industries. condensers turn vapour into liquid by eliminating heat, a cycle necessary for different
              industrial tasks including power generation, chemical processing, HVAC systems, and refrigeration.

            Our designs prioritize efficiency and reliability, ensuring maximum heat transfer with minimal energy consumption.
             The core principle involves cooling vapour by passing it through a heat exchange surface, where it releases latent
              heat and condenses into liquid. This process is crucial in facilities where steam from turbines is recovered as 
              water for reuse.
        </p>
        <h2 className="blue-heading">Applications of Condenser in Various Industries</h2>
        <p>
           Padmatech condensers play a critical role in solvent recovery, offering both economic and environmental advantages by
            minimizing waste and promoting material reuse. They are essential in distillation processes as well, where precise 
            temperature control is needed to separate components based on their boiling points. our condensers are widely used
             across industries such as chemical, pharmaceutical, petrochemical, food & beverage, biotechnology, and power
              generation, ensuring efficient process performance and sustainable operations.
        </p>

        <h2 className="blue-heading"> Quality Materials Used for Condenser Manufacturing</h2>
        <p>
          Padmatech’s condensers are manufactured utilizing top-notch materials like stainless steel, copper, and advanced alloys,
           guaranteeing solidness and protection from corrosion. Our designs incorporate shell and tube, air-cooled, and plate 
           condensers, each customized to explicit functional requirements.
          Shell and tube condensers are great for dealing with huge volumes and high pressures, making them reasonable for 
          industrial and power-age applications. Air-cooled condensers are useful in areas where water is limited or costly.
        </p>

        <h2 className="blue-heading">Energy-Efficient Condenser Solutions in India </h2>
        <p>
            Our plate condensers, designed by a leading condenser manufacturer in India, highlight compact design and high 
            efficiency which is especially helpful in applications requiring space-saving solutions and low maintenance. They 
            are regularly utilized in air conditioning frameworks and refrigeration units where effective heat exchange and 
            compact size are important.

            We focus on energy-efficient designs that reduce operating costs and environmental impact. Features like optimized
             flow paths and advanced control systems ensure superior efficiency and dependable performance. making Padmatech
              Industries a trusted condenser manufacturer in India.

            To enhance usability and longevity, our condensers come equipped with automated cleaning systems and easy access for
             inspection and maintenance guaranteeing long-term reliability and safety.
        </p>

        <h2 className="blue-heading">Padmatech Industries for Condenser Manufacturer </h2>
        <p>
           Padmatech Industries stands out as a leading condenser manufacturer in India, delivering cutting-edge heat exchange
            solutions. Our condensers are built for durability, high performance, and adaptability, helping industries optimize
             processes, improve energy efficiency, and lower operational costs. With innovative design and a strong commitment to
             quality, Padmatech delivers dependable solutions for diverse industrial applications.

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
                {["Quality Material","Rugged Design","Low maintenance cost","Highly Durable"].map((feature, i) => (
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
                  <tr><td>Capacity</td><td>2 m^2 / 4 m^2 /6^m2/ 8^m2/ 10^m2/ 12^m2</td></tr>
                  <tr><td>Material of Construction</td><td>Stainless Steel and Exotic Alloy</td></tr>
                  <tr><td>Max Design Pressure</td><td>15 Bar</td></tr>
                  <tr><td>Automation Type</td><td>Shell & Tube / Round / Box Typ</td></tr>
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

export default CondenserManufacturerInIndia;
