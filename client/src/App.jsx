import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import JobForm from './components/JobForm'
import JobList from './components/JobList'
import Navbar from './components/Navbar'
import JobDetails from './components/JobDetails'
import EditJob from './components/EditJob'

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<JobForm />} />
        <Route path="/jobs" element={<JobList />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/edit/:id" element={<EditJob />} />

      </Routes>
    </Router>
  )
}

export default App