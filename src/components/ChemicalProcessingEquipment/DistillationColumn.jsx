import React, { useState } from "react";
import "./DistillationColumn.css";

const DistillationColumn = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState("features");

  const images = [
    "/Images/Distillation-1.png",
    "/Images/Distillation-2.png",
    "/Images/Distillation-3.png",
    "/Images/Distillation-4.png",
  ];

  return (
    <div className="distillationcolumn-section">

      {/* Main Heading */}
      <h1 className="distillationcolumn-heading"> Distillation Column</h1>

      {/* Image + Description Section */}
      <section className="distillationcolumn-content">
        <div className="distillationcolumn-images">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`distillationcolumn ${index + 1}`}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>

        <div className="distillationcolumn-text">
          <h2 className="blue-heading"> Distillation Column Manufacture </h2>
          <p>
                The process of separating a mixture into its components or fractions is known as distillation. A distillation 
                column is an instrument that carries out this process efficiently. Padmatech Industries has been a leading
                 distillation column manufacturer in india for more than 20 years. We have experienced and professional designers
                  who deliver quality distillation column designs as per your project requirements. We have successfully installed
                   fully functional distillation towers and industrial distillation columns across various industries.

                Recently, we successfully manufactured and supplied SS 316 stainless steel distillation columns for the 
                pharmaceutical industry. Till now, we have manufactured and delivered more than 1,000 distillation columns of 
                various sizes for projects across India and globally. Our team is always ready to take on complex challenges and 
                provide practical solutions through in-house design, manufacturing, supply, installation, and commissioning of
                 advanced systems across India.
            </p>
       
        </div>
         {/* Call to Action */}
        <section className="cta-section">
            <button className="cta-button">Get Quotation</button>
        </section>
      </section>

      {/* Modal */}
      {selectedImage && (
        <div className="image-modal" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="Preview" />
        </div>
      )}

      {/* Center Paragraph */}
      <section className="center-text">
        <h2 className="blue-heading">Types of Distillation Columns We Offer</h2>
         <p>
            We are also pioneers in manufacturing and supplying packed columns, fractionating columns, rectification columns,
             Stainless steel distillation columns  and more. Many of our clients rely on us for their industrial distillation
              needs. We have supplied distillation columns to several esteemed clients for crude oil distillation as well. As an 
              ISO 9001:2015 certified company, we also serve a strong international customer base, meeting their requirements as a
               trusted exporter of industrial distillation columns.
        </p>
      </section>

      {/* Advantages Section */}
      <section>
        <h2 className="blue-heading"> Principle of Operation in Distillation Column </h2>
        <p>
           We take pride in offering high-quality distillation columns and essential equipment for the separation and purification
            of chemical mixtures. Distillation columns operate on the principle of separating components based on differences in
             their boiling points, making them indispensable in industries such as petrochemicals, pharmaceuticals, food and
              beverage, and environmental management.
        </p>

        <h2 className="blue-heading">Application of Distillation Columns</h2>
        <div className="advantages-list">
          <ol>
            <li><strong>Petrochemical Industry:</strong> They play a key role in refining crude oil into valuable products such as gasoline, diesel, and jet fuel.</li>
            <li><strong>Pharmaceuticals Industry: </strong>They are used for the purification of active ingredients and solvents.</li>
            <li><strong>Food and Beverage Industry: </strong>Relies on distillation columns for processes such as alcohol distillation and the concentration of flavors and fragrances.</li>
            <li><strong>Environmental Management:</strong> Applications include solvent recovery, recycling, and the treatment of industrial wastewater.</li>
          </ol>
        </div>

        <h2 className="blue-heading"> Understanding the Working of a Distillation Column</h2>
        <p>
            The efficiency of our distillation column is driven by advanced design and precise control systems. The process begins
             with heating the mixture in a reboiler, causing it to vaporize. The vapour then rises through the column, which is
            packed with trays or structured packing designed to enhance contact between the vapour and liquid phases. As the 
            vapour ascends, components with higher boiling points condense back into liquid and are collected as distillate,
            while lower boiling point components continue rising until they are collected at the top.

            Padmatech Industries’ distillation columns are renowned for their durability and consistent quality. Constructed from 
            high-grade materials such as stainless steel, our columns are built to withstand high temperatures, corrosive 
            environments, and the demands of continuous operation. Our columns are additionally furnished with sophisticated 
            control frameworks that consider exact monitoring and adjustment of parameters, guaranteeing ideal separation 
            efficiency and product purity.
        </p>

        <h2 className="blue-heading">Energy Efficiency in Distillation Columns </h2>
        <p>
            Energy efficiency is a critical component of our distillation columns. By upgrading heat combinations and using
             advanced protective materials, we limit energy utilization and reduce operational expenses. This upgrades monetary
              effectiveness as well as aligns with maintainability objectives by bringing down the ecological impression of the
               distillation process.
        </p>

        <h2 className="blue-heading">Conclusion of Distillation Column </h2>
        <p>
            Padmatech Industries is committed to delivering the best distillation columns in India, recognized for their superior
             design, durability, and efficiency. Whether you need a fractional distillation column, packed column, or a complete 
             industrial distillation system, we provide end-to-end solutions. By choosing Padmatech, you partner with a trusted
              distillation column manufacturer that ensures innovation, cost-effectiveness, and long-term reliability.
        </p>
        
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
                {["Quality Material","Rugged Design","Low maintenance cost","Highly Durable","High Grade and Effective packing material","Use Advance Technology for Vacuum Application"].map((feature, i) => (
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
                  <tr><td>Capacity</td><td>100 Ltr to 50000 Ltr per batch / hour</td></tr>
                  <tr><td>Material of Construction</td><td>SS 304, SS 316, Exotic Alloys</td></tr>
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

export default DistillationColumn;
