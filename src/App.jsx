import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

// Admin Pages
import ManageStudents from './pages/admin/ManageStudents';
import ManageAssessments from './pages/admin/ManageAssessments';
import ManageQuestions from './pages/admin/ManageQuestions';
import ManageCarousel from './pages/admin/ManageCarousel';
import PerformanceDashboard from './pages/admin/PerformanceDashboard';
import ManageCourses from './pages/admin/ManageCourses';
import AdminQueries from './pages/admin/AdminQueries';
import AdminResults from './pages/admin/AdminResults';

// Student Pages
import AvailableAssessments from './pages/student/AvailableAssessments';
import TakeAssessment from './pages/student/TakeAssessment';
import MyResults from './pages/student/MyResults';
import StudentCourses from './pages/student/StudentCourses';
import StudentQueries from './pages/student/StudentQueries';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Navbar />
          <main className="flex-grow flex flex-col">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              
              {/* Dashboard Nested Routes */}
              <Route path="/dashboard" element={<Dashboard />}>
                {/* Admin Routes */}
                <Route path="students" element={<ManageStudents />} />
                <Route path="assessments" element={<ManageAssessments />} />
                <Route path="assessments/:id/questions" element={<ManageQuestions />} />
                <Route path="carousel" element={<ManageCarousel />} />
                <Route path="performance" element={<PerformanceDashboard />} />
                <Route path="courses" element={<ManageCourses />} />
                <Route path="queries" element={<AdminQueries />} />
                <Route path="results" element={<AdminResults />} />
                
                {/* Student Routes */}
                <Route path="available-assessments" element={<AvailableAssessments />} />
                <Route path="take-assessment/:id" element={<TakeAssessment />} />
                <Route path="my-results" element={<MyResults />} />
                <Route path="my-courses" element={<StudentCourses />} />
                <Route path="my-queries" element={<StudentQueries />} />
              </Route>
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
