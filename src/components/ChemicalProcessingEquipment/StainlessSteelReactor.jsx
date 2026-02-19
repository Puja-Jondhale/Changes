import React, { useState } from "react";
import "./StainlessSteelReactor.css";

const StainlessSteelReactor = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState("features");

  const images = [
    "/Images/ss-1.webp",
    "/Images/ss-2.webp",
    "/Images/ss-3.webp",
    "/Images/ss-4.webp",
  ];

  return (
    <div className="stainlesssteelreactor-section">

      {/* Main Heading */}
      <h1 className="stainlesssteelreactor-heading"> Stainless Steel Reactor</h1>

      {/* Image + Description Section */}
      <section className="stainlesssteelreactor-content">
        <div className="stainlesssteelreactor-images">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`stainlesssteelreactor ${index + 1}`}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>

        <div className="stainlesssteelreactor-text">
          <h2 className="blue-heading"> SS Reactor Manufacturer </h2>
          <p>
                Padmatech Industries has been a leading manufacturer of stainless steel reactors for over 20 years. We know the
                 exact importance of these reactors for chemical plants, and thus we manufacture them using quality materials.
                 We are an ISO 9001:2015 certified company. These SS reactors are essential equipment for industries of any size
                involved in chemical processing. Thus, we manufacture custom-built stainless steel reactors as per industry
                 requirements. We have an experienced and qualified team to take care of your reactor design as per your
                 project requirements.
         </p>             
        <p>
            We are a leading stainless steel reactor supplier in India on a turnkey basis. We have good relations with many
             reputable industries. We have also installed our stainless steel reactors at the sites of our esteemed customers
            abroad, and thus we are also recognized as a leading exporter.  We deal in high-quality chemical and industrial
            equipment, which has gained fame for its state-of-the-art stainless steel reactor. 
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
            These reactors are fundamental in a variety of industries, including pharmaceuticals, chemicals, food processing,
             drugs, and materials science, where exact control of reaction conditions is critical. Our stainless steel reactor
            works with reactions under low-pressure conditions, providing benefits in terms of efficiency, product quality, 
            and safety.
        </p>
      </section>

      {/* Advantages Section */}
      <section>
        <h2 className="blue-heading"> Stainless Steel Reactor Working Principle </h2>
        <p>
            Our reactors operate in a low-pressure environment inside the reaction chamber. This reduction in pressure can
             fundamentally bring down the limits of solvents and reactants, enabling reactions to occur at lower temperatures
            than would be conceivable under normal atmospheric conditions. It is useful for heat-sensitive materials, as it
            prevents thermal degradation and preserves the integrity of delicate compounds. By keeping in a vacuum, these
            reactors likewise limit the presence of air and moisture, which can hinder certain reactions, especially with
             highly reactive or hygroscopic materials.
        </p>
        <h2 className="blue-heading">Advantages of Stainless Steel Reactor</h2>
        <p>
            An important advantage of Padmatech’s stainless steel reactor is its ability to increase reaction productivity and
             output. Working in vacuum conditions, these reactors can speed up the reaction rates and work on large-scale
            exchange, which leads to a high yield of the desired goods.

            Trendsetting is a sign of our stainless steel reactor. They are outfitted with refined vacuum siphons and control
             frameworks that take into consideration the exact guidelines of pressure inside the reactor. This degree of control
            is essential for keeping up with the ideal circumstances for every particular reaction. Our reactors are equipped
            with accurate sensors and monitoring equipment that give information on key details like pressure, temperature,
            and vacuum levels. These details are for experts, permitting them to adjust the reaction conditions to accomplish 
            ideal results.
        </p>

        <h2 className="blue-heading"> Safety Features in SS Reactor</h2>
        <p>
            Safety is the most important concern in the plan of our reactor design. The reactors incorporate different
             well-being highlights to safeguard both the equipment and the workers. These highlights incorporate vacuum relief
            valves, pressure sensors, and automatic shutdown systems that act in case of a pressure or temperature trip.
             The plan likewise consolidates safeguards to forestall the tainting of the reaction climate, which is fundamental
             for keeping up with item immaculateness, particularly in drug and food handling applications.
        </p>

        <h2 className="blue-heading">Customizable Stainless Steel Reactors for Industrial Needs </h2>
        <p>
            One component of our reactors is their ability to adapt. They’re built to serve a variety of reactions,
             from small to large industrial reactions. Our reactors offer the adaptability and quality to satisfy different needs.

            Our organization provides continuous help so that our clients can expand the exhibition and advantages of their 
            stainless steel reactor. This consumer loyalty highlights our devotion to greatness and its job as a confided-in
             accomplice in the industrial and chemical equipment sector.
        </p>

        <h2 className="blue-heading">Reliable and Efficient Stainless Steel Reactor </h2>
        <p>
            Overall, the stainless steel reactor of Padmetech Industries reaches the pinnacle of design and development in the 
            field of chemical and industrial equipment. Our strong development, trend-setting innovation, and safety features
             make our reactors essential equipment for industries seeking high-performance processing capabilities. These 
             reactors are a demonstration of our responsibility to provide high-quality solutions that bring productivity, 
             sustainability, and innovation to industrial operations.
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
                {["Low Operating Cost","High Efficiency","Maintenance free long term operations","High durability against corrosive solvents","Vacuum Trap Provision / Vacuum Breaker"].map((feature, i) => (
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
                  <tr><td>Capacity</td><td>100 Ltr to 50000 Ltr</td></tr>
                  <tr><td>Max Design Pressure</td><td>Full Vacuum</td></tr>
                  <tr><td>Automation Type</td><td>Manual / Semi Automation / Automation</td></tr>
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

export default StainlessSteelReactor;
