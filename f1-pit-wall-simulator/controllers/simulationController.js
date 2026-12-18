const { Circuit, SimulationRun } = require('../models');
const RaceSimulator = require('../services/RaceSimulator');
const StrategyAdvisor = require('../services/StrategyAdvisor');

function formatSeconds(totalSeconds) {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = (totalSeconds % 60).toFixed(3).padStart(6, '0');
  return `${hrs > 0 ? hrs + ':' : ''}${String(mins).padStart(2, '0')}:${secs}`;
}

exports.getHome = async (req, res) => {
  try {
    const circuits = await Circuit.findAll();
    const recentRuns = await SimulationRun.findAll({
      include: [Circuit],
      order: [['efficiencyScore', 'DESC'], ['totalRaceTime', 'ASC']],
      limit: 10
    });

    res.render('home', {
      title: 'Pit Wall Command Center',
      circuits,
      recentRuns,
      formatSeconds
    });
  } catch (err) {
    res.status(500).send('Terjadi kesalahan: ' + err.message);
  }
};

exports.getForm = async (req, res) => {
  try {
    const circuits = await Circuit.findAll();
    const selectedCircuitId = req.query.circuitId || (circuits[0] ? circuits[0].id : null);
    res.render('form', {
      title: 'Atur Strategi Pit Stop',
      circuits,
      selectedCircuitId,
      simulation: null,
      error: null
    });
  } catch (err) {
    res.status(500).send('Terjadi kesalahan: ' + err.message);
  }
};

exports.getEditForm = async (req, res) => {
  try {
    const circuits = await Circuit.findAll();
    const simulation = await SimulationRun.findByPk(req.params.id);
    if (!simulation) return res.status(404).send('Simulasi tidak ditemukan');

    res.render('form', {
      title: 'Edit Strategi Simulasi',
      circuits,
      selectedCircuitId: simulation.circuitId,
      simulation,
      error: null
    });
  } catch (err) {
    res.status(500).send('Terjadi kesalahan: ' + err.message);
  }
};

exports.createSimulation = async (req, res) => {
  try {
    const {
      circuitId,
      playerName,
      teamName,
      drivingStyle,
      stint1Compound,
      stint1Laps,
      stint2Compound,
      stint2Laps,
      stint3Compound,
      stint3Laps
    } = req.body;

    const circuit = await Circuit.findByPk(circuitId);
    if (!circuit) throw new Error('Sirkuit tidak ditemukan.');

    const s1Laps = parseInt(stint1Laps, 10) || 0;
    const s2Laps = parseInt(stint2Laps, 10) || 0;
    const s3Laps = parseInt(stint3Laps, 10) || 0;

    const stints = [
      { compound: stint1Compound, laps: s1Laps },
      { compound: stint2Compound, laps: s2Laps }
    ];
    if (s3Laps > 0 && stint3Compound) {
      stints.push({ compound: stint3Compound, laps: s3Laps });
    }

    const simulator = new RaceSimulator(circuit, drivingStyle);
    const playerResult = simulator.simulateStrategy(stints);
    const optimalResult = simulator.findOptimalStrategy();
    const efficiencyScore = simulator.calculateEfficiencyScore(
      playerResult.totalRaceTime,
      optimalResult.totalRaceTime,
      playerResult.minTireHealth
    );

    const savedRun = await SimulationRun.create({
      circuitId: circuit.id,
      playerName,
      teamName,
      drivingStyle,
      stint1Compound,
      stint1Laps: s1Laps,
      stint2Compound,
      stint2Laps: s2Laps,
      stint3Compound: s3Laps > 0 ? stint3Compound : null,
      stint3Laps: s3Laps,
      totalRaceTime: playerResult.totalRaceTime,
      optimalTime: optimalResult.totalRaceTime,
      efficiencyScore,
      minTireHealth: playerResult.minTireHealth
    });

    // Simpan telemetry JSON via async/await file writing
    await simulator.exportTelemetryToFile({
      id: savedRun.id,
      playerName,
      teamName,
      circuit: circuit.name,
      playerResult,
      optimalResult,
      efficiencyScore
    });

    res.redirect(`/results/${savedRun.id}`);
  } catch (err) {
    const circuits = await Circuit.findAll();
    res.render('form', {
      title: 'Atur Strategi Pit Stop',
      circuits,
      selectedCircuitId: req.body.circuitId,
      simulation: null,
      error: err.message
    });
  }
};

exports.updateSimulation = async (req, res) => {
  try {
    const simulation = await SimulationRun.findByPk(req.params.id);
    if (!simulation) return res.status(404).send('Simulasi tidak ditemukan');

    const {
      circuitId,
      playerName,
      teamName,
      drivingStyle,
      stint1Compound,
      stint1Laps,
      stint2Compound,
      stint2Laps,
      stint3Compound,
      stint3Laps
    } = req.body;

    const circuit = await Circuit.findByPk(circuitId);
    const s1Laps = parseInt(stint1Laps, 10) || 0;
    const s2Laps = parseInt(stint2Laps, 10) || 0;
    const s3Laps = parseInt(stint3Laps, 10) || 0;

    const stints = [
      { compound: stint1Compound, laps: s1Laps },
      { compound: stint2Compound, laps: s2Laps }
    ];
    if (s3Laps > 0 && stint3Compound) {
      stints.push({ compound: stint3Compound, laps: s3Laps });
    }

    const simulator = new RaceSimulator(circuit, drivingStyle);
    const playerResult = simulator.simulateStrategy(stints);
    const optimalResult = simulator.findOptimalStrategy();
    const efficiencyScore = simulator.calculateEfficiencyScore(
      playerResult.totalRaceTime,
      optimalResult.totalRaceTime,
      playerResult.minTireHealth
    );

    await simulation.update({
      circuitId: circuit.id,
      playerName,
      teamName,
      drivingStyle,
      stint1Compound,
      stint1Laps: s1Laps,
      stint2Compound,
      stint2Laps: s2Laps,
      stint3Compound: s3Laps > 0 ? stint3Compound : null,
      stint3Laps: s3Laps,
      totalRaceTime: playerResult.totalRaceTime,
      optimalTime: optimalResult.totalRaceTime,
      efficiencyScore,
      minTireHealth: playerResult.minTireHealth
    });

    await simulator.exportTelemetryToFile({
      id: simulation.id,
      playerName,
      teamName,
      circuit: circuit.name,
      playerResult,
      optimalResult,
      efficiencyScore
    });

    res.redirect(`/results/${simulation.id}`);
  } catch (err) {
    const circuits = await Circuit.findAll();
    const simulation = await SimulationRun.findByPk(req.params.id);
    res.render('form', {
      title: 'Edit Strategi Simulasi',
      circuits,
      selectedCircuitId: req.body.circuitId,
      simulation,
      error: err.message
    });
  }
};

exports.deleteSimulation = async (req, res) => {
  try {
    const simulation = await SimulationRun.findByPk(req.params.id);
    if (simulation) {
      await simulation.destroy();
    }
    res.redirect('/');
  } catch (err) {
    res.status(500).send('Gagal menghapus simulasi: ' + err.message);
  }
};

exports.getResults = async (req, res) => {
  try {
    const simulation = await SimulationRun.findByPk(req.params.id, {
      include: [Circuit]
    });
    if (!simulation) return res.status(404).send('Hasil simulasi tidak ditemukan');

    const stints = [
      { compound: simulation.stint1Compound, laps: simulation.stint1Laps },
      { compound: simulation.stint2Compound, laps: simulation.stint2Laps }
    ];
    if (simulation.stint3Laps > 0 && simulation.stint3Compound) {
      stints.push({ compound: simulation.stint3Compound, laps: simulation.stint3Laps });
    }

    const simulator = new RaceSimulator(simulation.Circuit, simulation.drivingStyle);
    const detailResult = simulator.simulateStrategy(stints);
    const optimalResult = simulator.findOptimalStrategy();
    const advisorInsights = StrategyAdvisor.analyze({ simulation, detailResult, optimalResult });

    res.render('results', {
      title: 'Telemetry & Hasil Simulasi',
      simulation,
      detailResult,
      optimalResult,
      advisorInsights,
      formatSeconds
    });
  } catch (err) {
    res.status(500).send('Terjadi kesalahan: ' + err.message);
  }
};
