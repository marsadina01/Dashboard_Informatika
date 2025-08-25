import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Index from './component/page/Index';
import TableExternal from './component/page/TableEksternal';
import TableInternal from './component/page/TableInternal'; // Adjust the path accordingly
import DetailAppsProject from './component/page/DetailAppsProject'; // Adjust the path accordingly
import TableTraining from "./component/page/TableTraining"; // Adjust the path accordingly
import DetailAppsTraining from "./component/page/DetailAppsTraining"; // Adjust the path accordingly

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/main_dashboard" element={<Index />} /> 
        <Route path='/table_external' element={<TableExternal />}/>
        <Route path="/table_internal" element={<TableInternal />} />
        <Route path="/project_detail/:prjId" element={<DetailAppsProject />} />
        <Route path="/table_training" element={<TableTraining />} />
        <Route path="/training_detail/:trnId" element={<DetailAppsTraining />} />
      </Routes>
    </Router>
  );
}

export default App;