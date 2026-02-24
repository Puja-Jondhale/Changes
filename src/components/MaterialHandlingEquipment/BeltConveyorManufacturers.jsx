import React, { useState } from "react";
import "./BeltConveyorManufacturers.css";

const BeltConveyorManufacturers = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState("features");

  const images = [
    "/Images/belt-1.webp",
    "/Images/belt-2.webp",
    "/Images/belt-3.webp",
    "/Images/belt-4.webp",
  ];

  return (
    <div className="belt-section">

      {/* Main Heading */}
      <h1 className="belt-heading">Belt Conveyor Manufacturers in India</h1>

      {/* Section 1: Image Gallery + Overview */}
      <section className="section-1">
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

        <div className="section-1-right">
          <h2 className="blue-heading">Overview of Belt Conveyors</h2>
          <p>
            Every industry deals with various tasks related to material handling, like moving boxes inside a factory, transporting
             bulk materials, shifting large volumes, and managing agricultural products. To facilitate these tasks, we have designed
              a simple-to-operate and fully automated system known as a belt conveyor. It simply consists of two pulleys with an endless 
              loop of carrying medium and a belt conveyor that rotates around them. Padmatech Industries is a leading industrial belt 
              conveyor manufacturer catering to almost all types of industries. All our conveyor designs are tailored to suit specific 
              process requirements like foundries, production lines, bag handling in storage and more.          
            </p>
          <p>
            We are an ISO 9001:2015 certified manufacturer of belt conveyor systems, specializing in all types of conveyor solutions
             across Pune and India. Understanding the cost considerations of every industry, we produce versatile and cost-effective 
             belt conveyors. As a leading supplier, we serve many reputed industries in Pune.          
        </p>
        <p>
            With 20 years of experience in industrial equipment, we also manufacture and supply the following products, ensuring 
            high performance and quality output
        </p>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="image-modal" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="Preview" />
        </div>
      )}

      {/* Section 2: Conveyor Types */}
      <section className="section-2">
        <h2 className="blue-heading">Our Conveyor Systems</h2>
        <p>We manufacture a comprehensive range of belt conveyors:</p>
        <ul className="conveyor-list">
          {[
            "Belt Conveyors for Bulk Materials",
            "Electric Conveyor Belts",
            "Portable Conveyor Belts",
            "Chain Belt Conveyors",
            "Industrial Conveyor Belts",
            "Flat Belt Conveyors",
            "Flighted Belt Conveyors",
            "Homogeneous Belt Conveyors",
            "Stainless Steel (SS) Belt Conveyors",
            "Tilt Belt Conveyors"
          ].map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>

        <h2 className="blue-heading">Advanced Design</h2>
        <p>
            At Padmatech Industries, belt conveyors are designed with efficiency and versatile materials for a cluster of 
            industries. Belt conveyors are important to various manufacturing processes, empowering the seamless movement 
            of materials across different phases of manufacturing, processing, and distribution.       
            
         </p>
         <p>
            Our belt conveyors are planned with precision and toughness, guaranteeing they can deal with the rigorous demands of
             industrial environments. The conveyor is basically a loop which is built from rubber, fabric, or metal, that moves 
             over pulleys to deliver materials from one point to another. This is used in mining, farming, food processing,
              manufacturing, and logistic operations.
         </p>
      </section>

      {/* Section 3: Applications + Video */}
      <section className="section-3">
        <div className="section-3-left">
          <h2 className="blue-heading">Applications Across Industries</h2>
          <p>
            Our conveyors efficiently transport materials like metals and coal, improving efficiency by decreasing handling and
             accelerating the transportation process. They are also useful in the production of grains, seeds, and other products
              for convenient processing. The food industry benefits from conveyors by keeping up with hygienic conditions while
               transporting food items through different phases of production and packaging.
          </p>
           <p>
            Manufacturing plants depend on our belt conveyors for the smooth and efficient manufacturing of raw materials, components,
             and finished parts along assembly lines. In logistics and warehousing, our conveyors streamline the sorting, loading, 
             and unloading of goods, essentially working on functional efficiency and throughput.
           </p>
          <h2 className="blue-heading">High-Quality Development</h2>
          <p>
            Padmatech Industries belt conveyors are built with great materials to endure weighty burdens and rigorous circumstances. 
            Our designs incorporate flat belts, trough belts, and modular belts, each custom-made to explicit application needs.
             Flat conveyors are great for shipping lightweight and medium-weight materials, giving a smooth surface. Trough belt conveyors,
             with their inclined surfaces, are suited for handling bulk materials, preventing spillage, and promoting steady movement. 
            Modular belt conveyors, produced using interlocking plastic portions, offer flexibility, simple maintenance, and the capacity
             to deal with complex routing
          </p>
        </div>

        <div className="section-3-right">
          <video controls>
            <source src="/Videos/belt-conveyor-demo.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </section>

      {/* Section 4: Energy & Benefits */}
      <section className="section-center-text">
        <h2 className="blue-heading">Energy Efficiency</h2>
        <p>
            Energy efficiency is a significant consideration in our belt designs. We incorporate energy-saving features like low-friction
             materials, efficient motors, and improved drive systems to diminish power consumption and functional expenses. Advanced-level
              control systems guarantee precise speed and load management, upgrading general efficiency and productivity.        
        </p>

        <h2 className="blue-heading">Why Choose Padmatech Industries</h2>
        <p>
            Padmatech Industries belt conveyors are at the bleeding edge of product handling, offering reliable, efficient, and 
            versatile solutions for different industrial applications. Our obligation to quality, innovation, and consumer loyalty 
            guarantees that our conveyors fulfil the most noteworthy guidelines of performance and durability. By picking Padmatech
             Industries, organizations can streamline their material handling processes, upgrade efficiency, and accomplish more 
             noteworthy operational efficiency.         
        </p>
      </section>

      {/* Section 5: Product Features */}
      <section className="tabs-section">
        <div className="tab-buttons">
          <button
            className={activeTab === "features" ? "active" : ""}
            onClick={() => setActiveTab("features")}
          >
            Product Features
          </button>
        </div>

        <div className="tab-content">
          {activeTab === "features" && (
            <div className="feature-box-center">
              <div className="feature-box">
                {[
                  "Durable and reliable components for bulk material handling",
                  "Fully automated for continuous operation",
                  "Rubber-covered belts for strength and flexibility",
                  "Efficient, cost-effective, and easy to maintain"
                ].map((feature, i) => (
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

export default BeltConveyorManufacturers;