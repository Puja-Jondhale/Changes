import React, { useState } from "react";
import "./Centrifuge.css";

const Centrifuge = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState("features");

  const images = [
    "/Images/Centrifuse-1.webp",
    "/Images/Centrifuse-2.webp",
    "/Images/Centrifuse-3.webp",
    "/Images/Centrifuse-4.webp",
  ];

  return (
    <div className="centrifuse-section">

      {/* Main Heading */}
      <h1 className="centrifuse-heading"> Centrifuge</h1>

      {/* Image + Description Section */}
      <section className="centrifuse-content">
        <div className="centrifuse-images">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`centrifuse ${index + 1}`}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>

        <div className="centrifuse-text">
          <h2 className="blue-heading"> Centrifuge </h2>
          <p>
                A piece of equipment used for the separation of components in a simple mixture while it rotates around a fixed 
                axis is known as a Centrifuge. Padmatech Industries is a leading centrifuge machine manufacturer in India. We
                 manufacture and supply centrifuge machines by international standards. We are an ISO 9001:2015 certified company
                and thus centrifuge equipment used in our machines is of high quality. We are pioneers in manufacturing and 
                supplying refrigerated centrifuges, laboratory centrifuges, high-speed centrifuges, industrial centrifuges, mini
                centrifuges, cooling centrifuges, decanter centrifuges, and basket centrifuges.

                We have strong connections with quality raw material suppliers across the nation since many years and thus 
                centrifuge machine price offered by us are very moderate. We have great client base across all the industry
                 sectors and thus we are trusted industrial centrifuge manufacturers based in Pune.
            </p>
            <h2 className="blue-heading">Productivity</h2>
            <p>
                Our centrifuge solutions improve the productivity and quality in the separation market. Centrifuges work on 
                centrifugal force, using rapid rotations to diverge parts of different densities in a mixture. This is used in 
                different sectors of industries, including pharmaceuticals, food processing and waste.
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
        <h2 className="blue-heading">Advantages</h2>
         <p>
           Our machines are designed to take care of a diverse range of applications. In the drug industry, centrifuges are used
            in biological products, the differentiation of ingredients, and the clarification process of cultures. In chemical,
             centrifuges are utilized to bifurcate compounds, purify ingredients, and recuperate solvents. The food industry uses
            our centrifuges in the processing of dairy products, the extraction of oils, and the clarification of juices. Waste
             management utilizes centrifuges for dewatering slime, reusing wastewater and processing mining waste.
        </p>
      </section>

      {/* Advantages Section */}
      <section>
        <h2 className="blue-heading"> Use case</h2>
        <p>The best use of our centrifuges lies in their high-level design rotating at high velocities, the centrifuge creates a 
            strong centrifugal force that pushes denser particles outward to the edge of the turning chamber, while lighter
             particles stay nearer to the middle. This exact separation process guarantees high-virtue results and the greatest
              recuperation of significant materials.
        </p>

        <h2 className="blue-heading">Development</h2>
        <p>
            Padmatech Industries’ centrifuges are known for their hearty development and strength. We utilize excellent materials and 
            best-in-class producing methods to guarantee our equipment endures the afflictions of ceaseless activity. Additionally, our
             centrifuges are designed with easy-to-understand interfaces and computerized highlights, making them simple to work and keep
              up with. Safety is likewise a fundamental thought in our designs, with elements, for example, automatic imbalance detection 
              and secure enclosures to protect operators.
        </p>

        <h2 className="blue-heading"> Low energy usage</h2>
        <p>
           Low energy consumption is one more benefit of our centrifuges. Our machines help in power utilization, reducing expenses
            while keeping up with execution. The capability to handle rapidly and efficiently settles on our centrifuges, a savvy
             decision for high-throughput conditions.
        </p>

        <h2 className="blue-heading">Summary </h2>
        <p>
            Considering everything, Padmatech Industries’ centrifuges stand apart for their accuracy, reliability, and adaptability.
             They play a part in improving the effectiveness and nature of processes. Our obligation to innovation states that we
              provide state-of-the-art centrifuge solutions that meet the needs of our clients. By choosing our centrifuge, 
              companies can fully utilise solutions that help with productivity and sustainability.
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
                {["Quality Material","Rugged Design","Low maintenance cost","Highly Durable","Reverse current breaking mechanism with capacitor","Imported GERB make viscomass equipment for vibration"].map((feature, i) => (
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
                  <tr><td>Size</td><td>12”, 24”, 36”, 48”</td></tr>
                  <tr><td>Material of Construction</td><td>SS 304 / SS 316</td></tr>
                 <tr><td>Type</td><td>3 Point / 4 Point Suspension</td></tr>
                  <tr><td>Type of Loading</td><td>Top Loading (Vertical) / Side Loading (Horizontal)</td></tr>
                 <tr><td>Warranty</td><td>1 year</td></tr>

                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Centrifuge;
