import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/common/Header';
import { Home } from './components/common/Home';
import { ViewDoctor } from './components/doctor/ViewDoctor';
import { AddDoctor } from './components/doctor/AddDoctor';
import { UpdateDoctor } from './components/doctor/UpdateDoctor';
import { ViewSpecialization } from './components/specialization/ViewSpecialization';
import { ViewTodaysSurgery } from './components/surgery/ViewTodaysSurgery';
import { UpdateSurgery } from './components/surgery/UpdateSurgery';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/doctors" element={<ViewDoctor />} />
            <Route path="/doctors/add" element={<AddDoctor />} />
            <Route path="/doctors/edit/:id" element={<UpdateDoctor />} />
            <Route path="/specializations" element={<ViewSpecialization />} />
            <Route path="/surgeries/today" element={<ViewTodaysSurgery />} />
            <Route path="/surgeries/edit/:id" element={<UpdateSurgery />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
