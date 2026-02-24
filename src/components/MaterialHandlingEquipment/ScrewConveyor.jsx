import React, { useState } from "react";
import "./ScrewConveyor.css";

const ScrewConveyor = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState("features");

  const images = [
    "/Images/screw-1.webp",
    "/Images/screw-2.webp",
    "/Images/screw-3.webp",
    "/Images/screw-4.webp",
  ];

  return (
            <div className="screw-section">

            {/* Main Heading */}
            <h1 className="screw-heading">Screw Conveyor</h1>

            {/* Image + Description Section */}
            <section className="screw-content">
                <div className="screw-images">
                {images.map((img, index) => (
                    <img
                    key={index}
                    src={img}
                    alt={`screw ${index + 1}`}
                    onClick={() => setSelectedImage(img)}
                    />
                ))}
                </div>

                {/* RIGHT SIDE TEXT */}
                <div className="screw-conveyor-right">
                <h2 className="blue-heading">Screw Conveyor</h2>
                <p>
                    Conveyors are mainly used to carry materials from one place to another in an industry. They are best suited for a variety of units such as packing machines, sieving units, heat treatment tunnels, cooling systems, storage, steel blasts, and more. 
                    <strong>Padmatech Industries</strong> is a leading conveyor system manufacturer, designing solutions according to material properties. We provide a wide range of options including screw conveyors, flexible screw conveyors, and more.
                </p>
                <p>
                    We are <strong>ISO 9001:2015 certified</strong>, ensuring that all our conveyor systems meet international standards. We supply conveyors to reputed industries across India.
                </p>
                <h3 className="sub-heading">Types of Conveyor Systems</h3>
                <ul>
                    <li>Down Take Conveyor</li>
                    <li>In-feed Conveyor</li>
                    <li>Inclined Conveyor</li>
                    <li>Nose Conveyor</li>
                    <li>Screw Conveyor</li>
                    <li>Transfer Conveyor</li>
                </ul>
                <p>
                    All systems are made from high-quality materials to provide fast, smooth, and reliable material handling.
                </p>
                </div>
            </section>

            {/* Modal */}
            {selectedImage && (
                <div className="image-modal" onClick={() => setSelectedImage(null)}>
                <img src={selectedImage} alt="Preview" />
                </div>
            )}

            <section className="section-left-text">
        <h2 className="blue-heading-left">Screw Conveyors – Design & Usage</h2>
        <p>
            At <strong>Padmatech Industries</strong>, our screw conveyors show our commitment to efficient and robust material handling solutions. 
            These conveyors are widely used across industries like farming, food processing, mining, and manufacturing. They consist of a rotating 
            helical screw blade (flight) housed inside a tube or trough, moving materials smoothly from fine powders to large aggregates.
        </p>

        <h3 className="blue-heading-left">Precision Design & Performance</h3>
        <p>
            Our screw conveyors are engineered for optimal performance and durability. They provide controlled and uniform material flow, ideal for 
            straight and inclined conveying. Key advantages include:
        </p>
        <ul>
            <li>Low maintenance requirements</li>
            <li>Easy operation</li>
            <li>Ability to handle abrasive, wet, or sticky materials</li>
        </ul>

        <h3 cclassName="blue-heading-left">Different Types</h3>
        <p>
            Padmatech Industries offers a wide range of screw conveyors tailored to specific applications:
        </p>
        <ul>
            <li>Flat screw conveyors – reliable material transport</li>
            <li>Inclined screw conveyors – vertical elevation applications</li>
            <li>Special pitch screws and multiple discharge points</li>
            <li>Enclosed or open trough designs for unique processing needs</li>
        </ul>

        <h3 className="blue-heading-left">Materials Used</h3>
        <p>
            We select materials for durability and longevity, including:
        </p>
        <ul>
            <li>High-quality stainless steel</li>
            <li>Carbon steel</li>
            <li>Special alloys for wear resistance under demanding conditions</li>
        </ul>

        <h3 className="blue-heading-left">Energy Efficiency</h3>
        <p>
            Optimized pitch, diameter, and screw speed improve material flow while reducing energy consumption, lowering operational costs and 
            environmental impact.
        </p>

        <h3 className="blue-heading-left">Safety & Maintenance</h3>
        <ul>
            <li>Safety covers and inspection hatches for operator protection</li>
            <li>Easy-to-access bearings for quick maintenance</li>
            <li>Seamless integration into existing systems for scalability</li>
        </ul>

        <h3 className="blue-heading-left">Industry Applications</h3>
        <p>
            <strong>Food processing:</strong> Hygienic handling of ingredients and products.<br/>
            <strong>Mining & heavy industries:</strong> Transport of metals, coal, and bulk materials efficiently and reliably.
        </p>

        <h3 className="blue-heading-left">Conclusion</h3>
        <p>
            <strong>Padmatech Industries</strong> screw conveyors stand out for reliability, efficiency, and versatility. Our innovative designs meet 
            diverse industry needs, providing a powerful solution for bulk material handling. Choose Padmatech Industries for unparalleled operational 
            efficiency and productivity.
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
                {["Premium quality rubber material","Highly Durable","Fully automatic","No slip back of materials","Easy installation"].map((feature, i) => (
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
                  <tr><td>Capacity</td><td>100 KG to 20000 KG / Hour</td></tr>
                  <tr><td>Material of Construction</td><td>SS 304, SS 316, SS 316L Contact material</td></tr>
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

export default ScrewConveyor;
