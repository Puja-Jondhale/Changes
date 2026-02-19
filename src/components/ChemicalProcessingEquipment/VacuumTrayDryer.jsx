import React, { useState } from "react";
import "./VacuumTrayDryer.css";

const VacuumTrayDryer = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState("features");

  const images = [
    "/Images/Vacuum-1.webp",
    "/Images/Vacuum-2.webp",
    "/Images/Vacuum-3.webp",
    "/Images/Vacuum-4.webp",
  ];

  return (
    <div className="vacuum-section">

      {/* Main Heading */}
      <h1 className="vacuum-heading"> Vacuum Tray Dryer</h1>

      {/* Image + Description Section */}
      <section className="vacuum-content">
        <div className="vacuum-images">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`vacuum ${index + 1}`}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>

        <div className="vacuum-text">
            <h2 className="blue-heading"> Vacuum Tray Dryer Manufacturer </h2>
                <p>
                    Removal of wet solids by creating a vacuum through the mass transfer method is known as vacuum drying. The vacuum 
                    tray dryer is the primary equipment used in this process. A vacuum dryer is primarily used for processing food 
                    products, electronic components, and various machined parts. Padmatech Industries has been a leading manufacturer
                    of vacuum drying machine for over 20 years. We are pioneers in the manufacturing of tray dryers, rotary dryers,
                    drying ovens, industrial dryers, spray dryers, and drum dryers. As an ISO 9001:2015 certified company, we ensure
                    that all our vacuum drying equipment is of the highest quality.

                    We are a leading vacuum tray dryer supplier to the chemical, pharmaceutical, and food industries. With a strong
                    customer base outside India, we also serve as a trusted exporter of vacuum tray dryers. Our custom trays are
                    manufactured to meet specific project requirements, ensuring flexibility and precision. Our high-quality vacuum
                    tray dryers cater to the diverse needs of various industries. They are specifically designed for heat-sensitive
                    materials and products that require low-temperature drying. The system operates by creating a low-pressure 
                    environment, which significantly reduces the boiling point of water and other solvents. This enables efficient
                    moisture removal at lower temperatures, helping preserve the quality and integrity of delicate materials.
                </p>
         </div>
    </section>
     <section className="center-text">

         <h2 className="blue-heading">Working Principle of Vacuum Tray Dryer</h2>
             <p>
                 The functioning rule of our vacuum tray dryer includes putting the wet material on trays inside a drying chamber.
                When the chamber is closed, a vacuum pump decreases the internal pressure, and heat is applied to the trays
                through conduction, frequently facilitated by heated shelves. The reduced pressure lowers the boiling point of
                the moisture inside the material, allowing it to dissipate at significantly lower temperatures than it would 
                under atmospheric conditions. The vacuum pump then removes the moisture from the chamber, ensuring an intensive
                drying process.               
             </p>

            <h2 className="blue-heading">Benefits of Industrial Vacuum Tray Dryers</h2>
                <p>
                    Our vacuum tray dryers offer several key benefits. Firstly, they are ideal for drying heat-sensitive materials
                     like biological products and certain chemicals, where high temperatures could cause degradation or loss of
                    efficacy. This ensures that these items don’t lose their properties. Moreover, the vacuum environment
                    minimizes the risk of oxidation and contamination, further protecting product integrity.                
                </p>

                <h2 className="blue-heading">Vacuum Tray Dryer Design</h2>
                   <p>
                    Another major advantage is the uniform drying achieved across all trays. Our high-quality design ensures consistent heat distribution, 
                    resulting in uniform moisture removal from all parts of the material. This is especially important in industries where product
                     consistency and quality are paramount. The efficiency of vacuum drying also leads to shorter drying times compared to 
                     conventional methods, improving efficiency and throughput for industrial operations.
                   </p>

                <h2 className="blue-heading">Energy Efficiency in Vacuum Tray Dryer Systems</h2>
                   <p>
                    Padmatech Industries’ Industrial vacuum tray dryers are also designed with energy efficiency in mind. By using 
                    lower temperatures and reducing drying times, our systems help monitor energy consumption and minimize operational 
                    expenses. The robust construction and use of high-quality materials guarantee durability and longevity, furnishing our 
                    clients with dependable and long-lasting equipment.
                   </p>

                <h2 className="blue-heading">Why Choose Padmatech Industries for Tray Dryers?</h2>
                    <p>
                        They are ideal for sensitive and high-value products. Their capacity to operate at low temperatures while 
                        maintaining product quality, combined with uniform drying and energy efficiency, makes them must-have 
                        equipment across different industries. By continuing to enhance and refine our drying solutions, we remain
                         focused on meeting the evolving needs of our clients and supporting their success in a highly competitive
                          marketplace.
                    </p>
        </section>

         {/* Call to Action */}
         <section className="cta-section">
            <button className="cta-button">Get Quotation</button>
        </section>

        {/* Modal */}
            {selectedImage && (
                <div className="image-modal" onClick={() => setSelectedImage(null)}>
                    <img src={selectedImage} alt="Preview" />
                </div>
        )}  

     
            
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
                        {["Requires Minimum Power Input","Optimized for maximize discharge during emptying","Bear high vacuum pressure","High Durable","Energy Efficient Model","Easy to Operation"].map((feature, i) => (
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
                        <tr><td>Capacity</td><td>12/24/36/48/96 Tray</td></tr>
                        <tr><td>Material of Construction</td><td>SS316 / SS 304</td></tr>
                        <tr><td>Max Design Pressure</td><td>Full Vacuum</td></tr>
                         <tr><td>Model</td><td>Addition Limpet Coil Model is also available / PLC HMT will be provided</td></tr>
                        <tr><td>Warranty</td><td> 1 year</td></tr>
                        </tbody>
                    </table>
                    </div>
                )}
                </div>
            </section>
    </div>
  );
};

export default VacuumTrayDryer;
