import React, { useState } from "react";
import "./Elevator.css";

const Elevator = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState("features");

  const images = [
    "/Images/elevator-1.webp",
    "/Images/elevator-2.webp",
    "/Images/elevator-3.webp",
    "/Images/elevator-4.webp",
  ];

  return (
            <div className="elevator-section">

            {/* Main Heading */}
            <h1 className="elevator-heading">Elevator</h1>

            <section className="section-1">
  
            {/* LEFT SIDE IMAGES */}
            <div className="section-1-left">
                 {images.map((img, idx) => (
                    <div className="image-container" key={idx}>
                    <img
                        src={img}
                        alt={`Belt Conveyor ${idx + 1}`}
                        onClick={() => setSelectedImage(img)}
                    />
                    </div>
                ))}
            </div>

            {/* RIGHT SIDE TEXT */}
            <div className="section-1-right">
                <h2 className="blue-heading">Elevator</h2>
                <p>
                Industrial elevators are used to lift/transport a variety of service personnel, tools, and equipment in an industry.
                 Padmatech Industries are trusted innovators and manufacturers of industrial elevator solutions. We are a leading industrial
                  elevator manufacturer with high-quality materials ensuring its perfect working. We are an ISO 9001:2015 certified company
                   and thus all our industrial elevator designs are of world-class standards. All our industrial elevators are promptly used 
                   in industries like electrical services, telecommunications, painting, automotive, etc. Your employee’s safety is our 
                   first concern and thus we manufacture all our elevator products by international safety standards.
                </p>
                <p>
                We are leading industrial elevator supplier for many reputed industries in and around pune. Our range of industrial elevator
                 exporter products is used by many top international industries.
                </p>
            </div>

            </section>
                {/* Modal */}
            {selectedImage && (
                <div className="image-modal" onClick={() => setSelectedImage(null)}>
                <img src={selectedImage} alt="Preview" />
                </div>
            )}
               
            <section className="elevator-types">
                <h2 className="blue-heading">Types of Industrial Elevators</h2>

                <h3>Bucket Elevator</h3>
                <p>
                Bucket elevators are designed to transport bulk materials. Bucket elevators are made for durability and high performance, for handling grains, minerals, and other materials.
                Whether you need to move materials to great heights or require a solution that can handle large volumes, our bucket elevators offer an optimal balance of speed, capacity and durability.
                </p>

                <h3>Freezer Feed Elevator</h3>
                <p>
                Freezer feed elevators are specially used in the food industry to transport products to and from freezing equipment. Our 
                freezer feed elevators are designed to operate efficiently in low-temperature environments, guaranteeing that food products
                 are handled with care and precision. Whether you are dealing with packaged or unpackaged food, our freezer fed elevators
                  ensure a smooth, consistent feed to your freezing units.
                </p>

                <h3>Inclined Elevator</h3>
                <p>
                    Inclined elevators are for transporting materials at an inclined angle, suitable for a range of applications. 
                    Our inclined elevators are equipped with advanced controls and safety mechanisms to ensure efficient and safe
                     material handling. These elevators provide an efficient means of moving materials between different levels,
                      optimizing space and improving workflow efficiency in your facility.                
                      </p>

                <h3>Z-Type Elevator</h3>
                <p>
                Z-type elevators are designed to transport materials in a Z-shaped path, providing flexibility and efficiency in
                 material handling. With modular designs, our Z-type elevators can be easily integrated into existing systems, 
                 offering scalable solutions to meet growing production needs. Z-type elevators provide reliable and consistent 
                 performance, making them an excellent choice for industries such as food processing and pharmaceuticals.

                Each type of industrial elevator offered by Padmatech Industries is designed with a deep understanding of the 
                specific challenges and requirements of various industries.                
                </p>
            </section>

            {/* Features */}
            <section className="elevator-features">
                <h2 className="blue-heading">Key Features & Advantages</h2>

                <h3>Robust Design</h3>
                <p>
                    These types of lift are made with materials like stainless steel. These lifts are manufactured to withstand industrial environments and harsh use. The robust design assures a long life and low downtime which is necessary for productivity.                </p>

                <h3>Safety Features</h3>
                <p>
                    Safety is the most important factor in industrial elevator design. Every lift has safety features like emergency stop buttons, weight-based sensors and auto braking systems. These features prevent accidents and ensure the safe transport of both goods and people. In addition, these elevators comply with international safety standards as well.                </p>

                <h3>Customized Installation</h3>
                <p>
                    Considering that different industries have different requirements, we provide custom industrial elevators. Whether you need an elevator to transport heavy equipment, raw materials or finished products, we can customize a design to suit your needs. Options include various load capacities, platform sizes and lift heights. We also build elevators with special features, like explosion-proof units especially made for dangerous and hazardous environments and weatherproof units for outdoor installations.                </p>
            </section>

            {/* Applications */}
            <section className="elevator-applications">
                <h2 className="blue-heading">Applications in Various Industries</h2>
                <p>
                        Our industrial elevators have a wide variety of applications in various sectors.
                         They help in the movement of materials and finished products between different levels of the building
                          during the manufacturing process. In construction sites, they are used to transport materials and 
                          equipment to various floors. Warehouses use this kind of elevator to help with the storage and retrieval
                           process and increase operational productivity.                
                </p>
                
            </section>

            {/* Conclusion */}
            <section className="elevator-conclusion">
                <h2 className="blue-heading">Conclusion</h2>
                <p>
                    Industrial elevators by Padmatech Industries are the best option for improving the efficiency, safety and 
                    productivity of industries. With rigid construction, safety features and multiple customization options, our
                    elevators meet the needs of so many industries. You can have access to high-performance vertical transportation
                     solutions that support your operational goals and ensure safe transportation.               
                 </p>
            </section>

      {/* Tabs Section */}
      <section>
        <div className="tab-buttons">
          <button
            className={activeTab === "features" ? "active" : ""}
            onClick={() => setActiveTab("features")} >
            Product Features
          </button>
          
        </div>

        <div className="tab-content">
          {activeTab === "features" && (
            <div className="feature-box-center">
              <div className="feature-box">
                {["Flawless Working","Robust Construction","Capable enough to accommodate goods","High speed and functionality","Easy installation","Low maintenance"].map((feature, i) => (
                  <div key={i} className="feature-item">
                    <span className="tick">✔</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          
        </div>
      </section>
    </div>
  );
};

export default Elevator;
