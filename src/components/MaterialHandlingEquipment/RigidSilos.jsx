import React, { useState } from "react";
import "./RigidSilos.css";

const RigidSilos = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState("features");

  const images = [
    "/Images/rigid-1.webp",
    "/Images/rigid-2.webp",
    "/Images/rigid-3.webp",
    "/Images/rigid-4.webp",
  ];

  return (
            <div className="rigid-section">

            {/* Main Heading */}
            <h1 className="rigid-heading">Rigid Silos</h1>

            <section className="section-1">
  
            {/* LEFT SIDE IMAGES */}
            <div className="section-1-left">
                 {images.map((img, idx) => (
                    <div className="image-container" key={idx}>
                    <img
                        src={img}
                        alt={`rigid ${idx + 1}`}
                        onClick={() => setSelectedImage(img)}
                    />
                    </div>
                ))}
            </div>

            {/* RIGHT SIDE TEXT */}
            <div className="section-1-right">
                <h2 className="blue-heading">Rigid Silos</h2>
                <p>
                Industries require raw materials before processing in bulk to process finished products. Storing or transporting this raw material is done using big storage structures known as Silos. Silos can also be used for the storage of granulated material and powder. Padmatech Industries are a leading rigid silo manufacturer for more than 20 years. We are ISO 9001:2015 certified company and thus our rigid silo design complies with industrial safety regulations. We are market leaders as a rigid silo supplier to many reputed industries located in and around Pune. We are known for quality work, timely delivery, and prompt services and thus emerged as the top rigid silo exporter in India.
                </p>
                <p>
                Rigid silos from Padmatech Industries represent the pinnacle of efficient and reliable storage solutions. These silos are designed to store bulk materials such as grains, powders, and other granular products. Our silos are designed with robust materials and come with top features to ensure safe, efficient and long storage of materials.
                We are pioneers in manufacturing and supplying silos with the following accessories:
                </p>
            </div>

            </section>
                {/* Modal */}
            {selectedImage && (
                <div className="image-modal" onClick={() => setSelectedImage(null)}>
                <img src={selectedImage} alt="Preview" />
                </div>
            )}
               
            <section className="rigid-types">

                <h3 className="blue-heading">Air Nozzle for Silo</h3>
                <p>
                Our air nozzles for silos are designed to ensure the aeration and flow of stored materials. These nozzles are placed to provide optimal air distribution, preventing material bridging and ensuring consistent discharge. Our air nozzles are resistant to wear and tear, providing performance in harsh environments. They are very easy to install and maintain.
                </p>

                <h3 className="blue-heading">Bin Activator for Silo</h3>
                <p>
                The bin activator is an accessory for enhancing the flow of bulk materials. It is created to induce vibration, which helps to dislodge and facilitate the movement of materials, preventing clogging. Our bin activators are created to handle various materials, from fine powders to coarse grains. They are created for easy integration into existing silo systems and require little to low maintenance, providing an effective solution.
                </p>

                <h3 lassName="blue-heading">Mechanical Agitator for Silo</h3>
                <p>
                    Our agitators are specifically designed to keep stored materials in a silo well-mixed and free-flowing. These agitators feature motors and blades that continuously stir the contents, preventing sedimentation and guaranteeing consistency. Our mechanical agitators enhance the reliability and performance of the silo.                
                </p>

                <h3 lassName="blue-heading">Rigid Silo with Handling</h3>
                <p>
                Our rigid silos with handling systems are created for the storage and management of materials in bulk. These are created from strong materials to withstand heavy use. Our silos are designed to make the best use of space utilization while ensuring safe operation.                
                </p>
            </section>

            {/* Features */}
            <section className="rigid-features">

                <h3 lassName="blue-heading">Construction</h3>
                <p>
                Made from stainless steel, our rigid silos are constructed to withstand heavy use. Our silos can handle materials without compromising on safety. We provide customized solutions, from small silos for local operations to large silos for industrial facilities. These include features such as aeration systems to maintain material quality, temperature control for sensitive products and automatic loading and unloading to streamline operations.
                </p>

                <h3 lassName="blue-heading">Safety & Compliance</h3>
                <p>
                Safety is a must-have in the manufacturing process of rigid silos. Every silo has safety features like pressure relief valves, dust collection frameworks and safe platforms. Our silos are compliant with international safety protocols so that our customers can work with ease and peace of mind.
                </p>

            </section>

            {/* Applications */}
            <section className="rigid-applications">
                <h2 className="blue-heading">Applications in Various Industries</h2>
                <h3>Food Industry:</h3>
                <p>
                        Our silos ensure the safe storage of ingredients such as flour, sugar and spices and maintain their quality.                
                </p>
                <h3>Chemicals:</h3>
                <p>
                  For chemicals, our silos provide safe storage of bulk powders and granular raw materials, ensuring they remain uncontaminated and readily available for production processes.               
                  
                 </p>

                <h3>Construction:</h3>
                <p>
                In the construction industry, materials such as cement, sand and lime are stored in our silos, ensuring a continuous supply for large construction projects.                </p>
            </section>

            {/* Conclusion */}
            <section className="rigid-conclusion">
                <h2 className="blue-heading">Conclusion</h2>
                <p>
                    Rigid silos from Padmatech Industries provide strong, efficient and customizable storage silos for many sectors. Our commitment to quality construction, safety and innovative features ensures that our silos meet the highest standards of performance and reliability. By choosing silos from Padmatech Industries, organisations can improve their storage, maintain product quality and keep up their sustainable industrial practices.               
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
                {["Quality Material","Weighing / level control option","Robust Construction","Easy installation","Low maintenance"].map((feature, i) => (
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
                  <tr><td>Capacity</td><td>100 Ltr to 25000 Ltr</td></tr>
                  <tr><td>Material of Construction</td><td>SS 304 / SS 316</td></tr>
                  <tr><td>Dimensions</td><td>Customize</td></tr>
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

export default RigidSilos;
