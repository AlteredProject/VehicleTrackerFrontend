import { BrowserRouter, Routes, Route } from "react-router";
import FrontLayout from "./components/layouts/FrontLayout";
import MainLayout from "./components/layouts/MainLayout";
import FlowLayout from "./components/layouts/FlowLayout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import CreateUser from "./pages/CreateUser";

import Vehicles from "./pages/Vehicles";
import VehicleStatistics from "./pages/VehicleStatistics";
import AddVehicle from "./pages/AddVehicle";
import AddManual from "./pages/AddManual";

import AddFuelEntry from "./pages/AddFuelEntry";
import AddMaintenanceEntry from "./pages/AddMaintenanceEntry";
import AddMileageEntry from "./pages/AddMileageEntry";

import About from "./pages/About";
import Settings from "./pages/Settings";

import './App.css'
import ProtectedRoute from "./services/ProtectedRoute";
import EditVehicle from "./pages/EditVehicle";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<FrontLayout />}>
          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />
          <Route path="/createuser" element={<CreateUser />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/vehicles" element={<Vehicles />} />

            <Route path="/vehicles/:vehicleId/statistics" element={<VehicleStatistics />} />

            <Route path="/about" element={<About />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          <Route element={<FlowLayout />}>
            <Route path="/vehicles/add" element={<AddVehicle />} />

            <Route path="/vehicles/:vehicleId/fuel-entries/add" element={<AddFuelEntry />} />
            <Route path="/vehicles/:vehicleId/maintenance-entries/add" element={<AddMaintenanceEntry />} />
            <Route path="/vehicles/:vehicleId/mileage-entries/add" element={<AddMileageEntry />} />
          </Route>

          <Route element={<FlowLayout wide />}>
            <Route path="/vehicles/add/manual" element={<AddManual />} />
            <Route path="/vehicles/:vehicleId/edit" element={<EditVehicle />} />
          </Route>

        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App