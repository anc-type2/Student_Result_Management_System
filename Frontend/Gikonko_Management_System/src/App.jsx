import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./Pages/Dashboard";
import TraineeForm from "./Pages/TraineeForm";
import MarkForm from "./Pages/MarkForm";
import MarkReport from "./Pages/MarkReport.jsx";
import Login from "./Pages/Login";
import UpdateMark from "./Pages/UpdateMarks.jsx";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* LOGIN PAGE */}
        <Route path="/" element={<Login />} />

        {/* DASHBOARD */}
        <Route path="/dashboard" element={<Dashboard />}>

          {/* CHILD ROUTES */}
          <Route path="trainee-form" element={<TraineeForm />} />
          <Route path="mark-form" element={<MarkForm />} />
          <Route path="mark-report" element={<MarkReport />} />
           <Route path="update-mark/:id" element={<UpdateMark />} />
        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;