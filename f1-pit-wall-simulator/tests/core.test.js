const test = require('node:test');
const assert = require('node:assert/strict');
const RaceSimulator = require('../services/RaceSimulator');
const StrategyAdvisor = require('../services/StrategyAdvisor');

const bahrain = {
  totalLaps: 57,
  baseLapTime: 93.5,
  pitLossTime: 22.8,
  trackTemp: 34
};

test('RaceSimulator menghasilkan telemetry sesuai total lap', () => {
  const simulator = new RaceSimulator(bahrain, 'balanced');
  const result = simulator.simulateStrategy([
    { compound: 'Soft', laps: 18 },
    { compound: 'Medium', laps: 39 }
  ]);

  assert.equal(result.lapTelemetry.length, 57);
  assert.equal(result.pitStops, 1);
  assert.ok(result.totalRaceTime > 0);
  assert.ok(result.minTireHealth >= 0 && result.minTireHealth <= 100);
});

test('RaceSimulator menolak strategi dengan total lap yang salah', () => {
  const simulator = new RaceSimulator(bahrain, 'balanced');
  assert.throws(
    () => simulator.simulateStrategy([
      { compound: 'Soft', laps: 18 },
      { compound: 'Medium', laps: 30 }
    ]),
    /harus sama dengan total lap sirkuit/
  );
});

test('RaceSimulator mewajibkan minimal dua kompon berbeda', () => {
  const simulator = new RaceSimulator(bahrain, 'balanced');
  assert.throws(
    () => simulator.simulateStrategy([
      { compound: 'Medium', laps: 28 },
      { compound: 'Medium', laps: 29 }
    ]),
    /minimal 2 jenis kompon ban berbeda/
  );
});

test('StrategyAdvisor memberi peringatan saat tire cliff dan gap besar', () => {
  const result = StrategyAdvisor.analyze({
    simulation: { totalRaceTime: 5400, drivingStyle: 'push' },
    detailResult: {
      minTireHealth: 12.5,
      lapTelemetry: [{ tireHealth: 12.5 }, { tireHealth: 10.2 }, { tireHealth: 45 }]
    },
    optimalResult: { totalRaceTime: 5390, type: '1-Stop' }
  });

  assert.equal(result.status, 'critical');
  assert.equal(result.lowHealthLaps, 2);
  assert.ok(result.insights.length >= 3);
});

test('StrategyAdvisor memberi status stabil untuk hasil yang terkendali', () => {
  const result = StrategyAdvisor.analyze({
    simulation: { totalRaceTime: 500, drivingStyle: 'balanced' },
    detailResult: {
      minTireHealth: 65,
      lapTelemetry: [{ tireHealth: 65 }, { tireHealth: 70 }]
    },
    optimalResult: { totalRaceTime: 500, type: '1-Stop' }
  });

  assert.equal(result.status, 'stable');
  assert.equal(result.lowHealthLaps, 0);
});
