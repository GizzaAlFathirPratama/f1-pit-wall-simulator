const fs = require('fs').promises;
const path = require('path');
const { createTire } = require('./TireCompound');

class RaceSimulator {
  constructor(circuit, drivingStyle = 'balanced') {
    this.circuit = circuit;
    this.drivingStyle = drivingStyle;
  }

  getStyleParameters() {
    switch (this.drivingStyle) {
      case 'push':
        return { paceBonus: -0.35, degMultiplier: 1.22, label: 'Aggressive Push' };
      case 'conserve':
        return { paceBonus: 0.30, degMultiplier: 0.82, label: 'Tire Conservation' };
      default:
        return { paceBonus: 0.0, degMultiplier: 1.0, label: 'Balanced Pace' };
    }
  }

  // Menghitung faktor suhu lintasan terhadap degradasi
  getTemperatureFactor() {
    const deltaTemp = this.circuit.trackTemp - 28.0;
    return Math.max(0.85, 1 + deltaTemp * 0.015);
  }

  // Simulasi detail lap-by-lap
  simulateStrategy(stints) {
    const validStints = stints.filter(s => s.laps > 0);
    const totalInputLaps = validStints.reduce((sum, s) => sum + s.laps, 0);

    if (totalInputLaps !== this.circuit.totalLaps) {
      throw new Error(
        `Total lap strategi (${totalInputLaps} lap) harus sama dengan total lap sirkuit (${this.circuit.totalLaps} lap).`
      );
    }

    const compoundsUsed = new Set(validStints.map(s => s.compound));
    if (compoundsUsed.size < 2) {
      throw new Error('Regulasi F1 mewajibkan penggunaan minimal 2 jenis kompon ban berbeda dalam balapan kering.');
    }

    const tempFactor = this.getTemperatureFactor();
    const style = this.getStyleParameters();
    let totalTime = 0;
    let currentLap = 1;
    let minTireHealth = 100;
    const lapTelemetry = [];

    validStints.forEach((stint, stintIdx) => {
      const tire = createTire(stint.compound);
      // Tambahkan pit loss time jika melakukan pit stop (stint ke-2 dst)
      if (stintIdx > 0) {
        totalTime += this.circuit.pitLossTime;
      }

      for (let lapInStint = 1; lapInStint <= stint.laps; lapInStint++) {
        // Efek pengurangan beban bahan bakar seiring berkurangnya lap (-0.032 detik/lap)
        const fuelCorrection = -(currentLap - 1) * 0.032;
        const rawLapTime = tire.calculateLapTime(
          this.circuit.baseLapTime + style.paceBonus + fuelCorrection,
          lapInStint,
          tempFactor,
          style.degMultiplier
        );
        const pitPenalty = stintIdx > 0 && lapInStint === 1 ? this.circuit.pitLossTime : 0;
        const tireHealth = tire.calculateTireHealth(lapInStint, tempFactor, style.degMultiplier);

        if (tireHealth < minTireHealth) {
          minTireHealth = tireHealth;
        }

        totalTime += rawLapTime;
        lapTelemetry.push({
          lap: currentLap,
          stint: stintIdx + 1,
          compound: stint.compound,
          lapAge: lapInStint,
          lapTime: Number(rawLapTime.toFixed(3)),
          pitStop: pitPenalty > 0,
          tireHealth
        });

        currentLap++;
      }
    });

    return {
      totalRaceTime: Number(totalTime.toFixed(3)),
      minTireHealth: Number(minTireHealth.toFixed(1)),
      pitStops: validStints.length - 1,
      lapTelemetry
    };
  }

  // Algoritma Optimasi Matematis (CPMK-1): Mencari kombinasi strategi 1-stop & 2-stop tercepat
  findOptimalStrategy() {
    const totalLaps = this.circuit.totalLaps;
    const compounds = ['Soft', 'Medium', 'Hard'];
    let bestResult = null;

    // Evaluasi kandidat 1-Stop
    for (const c1 of compounds) {
      for (const c2 of compounds) {
        if (c1 === c2) continue;
        for (let l1 = 10; l1 <= totalLaps - 10; l1 += 2) {
          const l2 = totalLaps - l1;
          const stints = [
            { compound: c1, laps: l1 },
            { compound: c2, laps: l2 }
          ];
          const sim = this.simulateStrategy(stints);
          if (!bestResult || sim.totalRaceTime < bestResult.totalRaceTime) {
            bestResult = {
              type: '1-Stop',
              stints,
              totalRaceTime: sim.totalRaceTime
            };
          }
        }
      }
    }

    // Evaluasi kandidat 2-Stop
    for (const c1 of compounds) {
      for (const c2 of compounds) {
        for (const c3 of compounds) {
          if (new Set([c1, c2, c3]).size < 2) continue;
          for (let l1 = 10; l1 <= totalLaps - 20; l1 += 4) {
            for (let l2 = 10; l2 <= totalLaps - l1 - 10; l2 += 4) {
              const l3 = totalLaps - l1 - l2;
              const stints = [
                { compound: c1, laps: l1 },
                { compound: c2, laps: l2 },
                { compound: c3, laps: l3 }
              ];
              const sim = this.simulateStrategy(stints);
              if (!bestResult || sim.totalRaceTime < bestResult.totalRaceTime) {
                bestResult = {
                  type: '2-Stop',
                  stints,
                  totalRaceTime: sim.totalRaceTime
                };
              }
            }
          }
        }
      }
    }

    return bestResult;
  }

  // Menghitung skor efisiensi strategi pemain dibanding benchmark optimasi matematis (0 - 100)
  calculateEfficiencyScore(playerTime, optimalTime, minTireHealth) {
    const timeDelta = Math.max(0, playerTime - optimalTime);
    const timePenalty = timeDelta * 1.4;
    const tirePenalty = minTireHealth < 15 ? (15 - minTireHealth) * 0.8 : 0;
    const score = Math.max(0, Math.min(100, 100 - timePenalty - tirePenalty));
    return Number(score.toFixed(1));
  }

  // Operasi File I/O Asynchronous (Promise / Async-Await)
  async exportTelemetryToFile(simulationData) {
    const exportDir = path.join(__dirname, '..', 'exports');
    await fs.mkdir(exportDir, { recursive: true });
    const fileName = `telemetry_run_${simulationData.id || Date.now()}.json`;
    const filePath = path.join(exportDir, fileName);
    await fs.writeFile(filePath, JSON.stringify(simulationData, null, 2), 'utf-8');
    return fileName;
  }
}

module.exports = RaceSimulator;
