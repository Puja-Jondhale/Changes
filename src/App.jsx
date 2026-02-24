import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import AboutUs from "./components/AboutUs";
import OurServices from "./components/OurServices";
import OurProjects from "./components/OurProjects";
import WhyChooseUs from "./components/WhyChooseUs";
import TheValuedCustomers from "./components/TheValuedCustomers";
import About from "./components/About";
import OurCertification from "./components/OurCertification";
import FacilitiesUnit1 from "./components/Facilities/Unit1";
import FacilitiesUnit2 from "./components/Facilities/Unit2";
import FacilitiesUnit3 from "./components/Facilities/Unit3";
//import VarshaNawale from "./components/VarshaNawale";
//import KishorNawale from "./components/KishorNawale";
//import SomnathNawale from "./components/SomnathNawale";
import CryogenicReactor from "./components/ChemicalProcessingEquipment/CryogenicReactor";
import HighPressureReactor from "./components/ChemicalProcessingEquipment/HighPressureReactor";
import StainlessSteelReactor from "./components/ChemicalProcessingEquipment/StainlessSteelReactor";
import ChemicalStorageTank from "./components/ChemicalProcessingEquipment/ChemicalStorageTank";
import CondenserManufacturerInIndia from "./components/ChemicalProcessingEquipment/CondenserManufacturerInIndia";
import DistillationColumn from "./components/ChemicalProcessingEquipment/DistillationColumn";
import ChemicalReceiverTank from "./components/ChemicalProcessingEquipment/ChemicalReceiverTank";
import Centrifuge from "./components/ChemicalProcessingEquipment/Centrifuge";
import AtmosphericTrayDryer from "./components/ChemicalProcessingEquipment/AtmosphericTrayDryer";
import VacuumTrayDryer from "./components/ChemicalProcessingEquipment/VacuumTrayDryer";
import BeltConveyorManufacturers from "./components/MaterialHandlingEquipment/BeltConveyorManufacturers";
import ScrewConveyor from "./components/MaterialHandlingEquipment/ScrewConveyor";
import Elevator from "./components/MaterialHandlingEquipment/Elevator";
import RigidSilos from "./components/MaterialHandlingEquipment/RigidSilos";

import "./App.css";

function App() {
  return (
    <Router>
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              <AboutUs />
              <OurServices />
              <OurProjects />
              <WhyChooseUs />
              <TheValuedCustomers />
            </>
          }
        />

        <Route path="/about" element={<About />} />
        <Route path="/ourcertification" element={<OurCertification />} />

        <Route path="/facilities/unit1" element={<FacilitiesUnit1 />} />
        <Route path="/facilities/unit2" element={<FacilitiesUnit2 />} />
        <Route path="/facilities/unit3" element={<FacilitiesUnit3 />} />

  {/*  <Route path="/team/varsha-nawale" element={<VarshaNawale />} />
        <Route path="/team/kishor-nawale" element={<KishorNawale />} />
        <Route path="/team/somnath-nawale" element={<SomnathNawale />} />  */}

        <Route path="/products/cryogenic-reactor" element={<CryogenicReactor/>}/>
        <Route path="/products/high-pressure-reactor" element={<HighPressureReactor/>}/>
        <Route path="/products/stainless-steel-reactor" element={<StainlessSteelReactor />} />
        <Route path="/products/chemical-storage-tank" element={<ChemicalStorageTank/>}/>
        <Route path="/products/condenser-manufacturer-in-india" element={<CondenserManufacturerInIndia/>}/>
        <Route path="/products/distillation-column" element={<DistillationColumn/>}/>
        <Route path="/products/chemical-receiver-tank" element={<ChemicalReceiverTank/>}/>
        <Route path="/products/centrifuge" element={<Centrifuge/>}/>
        <Route path="/products/atmospheric-tray-dryer" element={<AtmosphericTrayDryer/>}/>
        <Route path="/products/vacuum-tray-dryer" element={<VacuumTrayDryer/>}/>  

        <Route path="/products/belt-conveyor-manufacturers" element={<BeltConveyorManufacturers/>}/>   
        <Route path="/products/screw-conveyor" element={<ScrewConveyor/>}/>
        <Route path="/products/elevator" element={<Elevator/>}/>
        <Route path="/products/rigid-silos" element={<RigidSilos/>}/>  
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
