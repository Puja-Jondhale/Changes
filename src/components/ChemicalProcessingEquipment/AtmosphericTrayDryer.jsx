import React, { useState } from "react";
import "./AtmosphericTrayDryer.css";

const AtmosphericTrayDryer = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState("features");

  const images = [
    "/Images/atmospheric-1.webp",
    "/Images/atmospheric-2.webp",
    "/Images/atmospheric-3.webp",
    "/Images/atmospheric-4.webp",
  ];

  return (
    <div className="atmospheric-section">

      {/* Main Heading */}
      <h1 className="atmospheric-heading"> Atmospheric Tray Dryer</h1>

      {/* Image + Description Section */}
      <section className="atmospheric-content">
        <div className="atmospheric-images">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`atmospheric ${index + 1}`}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>

        <div className="atmospheric-text">
          <h2 className="blue-heading"> Atmospheric Tray Dryer </h2>
            <p>
                To achieve the best drying results in a conventional process, an atmospheric tray dryer is used mostly in the
                Chemical, Pharmaceutical, and Food industries. Padmatech Industries is a leading atmospheric tray dryer manufacture
                . We are based in Pune and are proud to announce that we are the top atmospheric tray dryer supplier for many
                 reputed industries in and around Pune. All our tray dryers are provided with unique features like a control panel 
                board, process timer, digital temperature controller cum indicator, etc.

                We have worked with many clients from the chemical and pharmaceutical industries thus supplying our atmospheric tray 
                dryer for chemical plants and atmospheric tray dryer for pharmaceutical plants prominently. We are an ISO 9001:2015 
                company, and the design and manufacture of our dryer are of international standard. We also have a strong customer 
                base abroad and based on our timely and quality service, we have been known as a trusted atmospheric tray dryer 
                exporter for many years. We also manufacture and supply custom-designed industrial atmospheric tray dryers as per 
                project needs. We pride ourselves on conveying the best-in-class dryers custom-made to meet the different requirements
                of different industries. Our atmospheric tray dryer stand as a demonstration of our obligation to develop proficiency 
                in the industrial drying process.
            </p>
            </div>
            </section>
     <section className="center-text">

                <p>
                  This kind of dryer works under atmospheric pressure, utilizing hot air to eliminate moisture from wet materials put on trays inside a drying chamber. This technique ends up being highly compelling for a wide range of materials that can be spread meagerly on trays, exhibiting its flexibility and proficiency.
                </p>

                <h2 className="blue-heading">Principle of Operation</h2>
                <p>
                  At Padmatech Industries, the central rule behind our atmospheric tray dryers is the use of hot air to dissipate moisture from materials. The drying system starts with the cautious placement of materials on trays, which are then coordinated on racks inside the dryer. Warmers produce hot air, which is flowed through the drying chamber by fans, guaranteeing constrained convection for ideal air circulation. As the hot wind currents over the material, it retains dampness, which is then removed from the framework. This nonstop wind current guarantees proficient drying by keeping a dampness inclination inclining toward the exchange from material to air.
                </p>

                <h2 className="blue-heading">Design</h2>
                <p>
                  Our atmospheric tray dryers are designed with precision and feature these key parts:
                </p>

                <div className="numbered-block">
                  <h3>1. Drying Chamber:</h3>
                  <p>Our well-insulated chambers are made to hold heat and guarantee uniform airflow which increases drying productivity.</p>

                  <h3>2. Trays and Shelves:</h3>
                  <p>The trays, intended for an ideal air course, hold the material to be dried and are upheld by decisively organized shelves for drying.</p>

                  <h3>3. Heating System:</h3>
                  <p>Our dryers feature energy-efficient systems fueled by electricity, gas, or steam, custom-fitted to meet the particular necessities of our clients.</p>

                  <h3>4. Air Circulation System:</h3>
                  <p>High-execution fans guarantee even hot air distribution, upgrading the drying system through forced convection.</p>

                  <h3>5. Exhaust System:</h3>
                  <p>A high-level exhaust framework efficiently removes hot air from the chamber, keeping up with the humidity gradient for powerful drying.</p>
                </div>

                <h2 className="blue-heading">Benefits of Atmospheric Tray Dryers</h2>

                <div className="numbered-block">
                  <h3>1. Versatility:</h3>
                  <p>Fit for taking care of many materials, from granular and powdery to fibrous substances, our dryers are reasonable for food items, drugs, chemicals, and more.</p>

                  <h3>2. Uniform Drying:</h3>
                  <p>Intended for even intensity and air distribution, our dryers guarantee drying across all trays, keeping up with item quality.</p>

                  <h3>3. Scalability:</h3>
                  <p>Accessible in different sizes, from little research centre units to enormous industrial systems, our dryers adjust consistently to various production scales.</p>

                  <h3>4. Ease of Operation:</h3>
                  <p>With direct operation and support, our dryers feature accessible parts for simple cleaning, stacking, and dumping of trays.</p>

                  <h3>5. Energy Efficiency:</h3>
                  <p>Our designs improve energy utilization, using protected chambers, productive warmers, and controlled air flow to bring down energy costs.</p>
                </div>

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
                        {["Robust Construction","Suitably reinforced with angles and sections","Quality SS Material Used","Adjustable air outlet flap and door at front","Customized automation"].map((feature, i) => (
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
                        <tr><td>Capacity</td><td>12 Trays, 24 Trays, 36 Trays, 96 Trays</td></tr>
                        <tr><td>Material of Construction</td><td>SS316 / SS 304</td></tr>
                        <tr><td>Type</td><td>Electrical/Steam/Thermic Fluid</td></tr>
                        <tr><td>Warranty</td><td>Standard 1 year</td></tr>

                        </tbody>
                    </table>
                    </div>
                )}
                </div>
            </section>
    </div>
  );
};

export default AtmosphericTrayDryer;
