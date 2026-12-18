const express = require('express');
const router = express.Router();
const simController = require('../controllers/simulationController');

router.get('/', simController.getHome);
router.get('/simulate', simController.getForm);
router.post('/simulate', simController.createSimulation);
router.get('/simulate/:id/edit', simController.getEditForm);
router.put('/simulate/:id', simController.updateSimulation);
router.delete('/simulate/:id', simController.deleteSimulation);
router.get('/results/:id', simController.getResults);

module.exports = router;
