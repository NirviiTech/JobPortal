// server/routes/jobRoutes.js
import express from 'express';
import {
  createJob,
  getAllJobs,
  getJobById,
  deleteJob,
  updateJob
} from '../controllers/jobController.js';

const router = express.Router();

router.post('/', createJob);         
router.get('/', getAllJobs);         
router.get('/:id', getJobById);      
router.delete('/:id', deleteJob);    
router.put('/:id', updateJob);       


export default router;
