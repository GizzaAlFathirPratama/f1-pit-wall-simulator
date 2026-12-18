// Base Class OOP untuk Ban F1
class TireCompound {
  constructor(name, paceOffset, baseDegradation, cliffLap) {
    if (this.constructor === TireCompound) {
      throw new Error('Abstract class TireCompound tidak dapat diinstansiasi langsung.');
    }
    this.name = name;
    this.paceOffset = paceOffset; // Selisih detik terhadap baseLapTime
    this.baseDegradation = baseDegradation; // Penurunan waktu per lap (detik)
    this.cliffLap = cliffLap; // Batas lap sebelum ban mengalami penurunan drastis (tire cliff)
  }

  // Method untuk di-override (Polymorphism)
  calculateLapTime(baseLapTime, lapAge, tempFactor = 1.0, styleMultiplier = 1.0) {
    throw new Error('Method calculateLapTime() harus diimplementasikan oleh subclass.');
  }

  calculateTireHealth(lapAge, tempFactor = 1.0, styleMultiplier = 1.0) {
    const wearRate = (100 / (this.cliffLap * 1.25)) * tempFactor * styleMultiplier;
    const health = Math.max(0, 100 - lapAge * wearRate);
    return Number(health.toFixed(1));
  }
}

class SoftTire extends TireCompound {
  constructor() {
    super('Soft', -0.95, 0.085, 16);
  }

  calculateLapTime(baseLapTime, lapAge, tempFactor = 1.0, styleMultiplier = 1.0) {
    const effectiveDeg = this.baseDegradation * tempFactor * styleMultiplier;
    const cliffPenalty = lapAge > this.cliffLap ? Math.pow(lapAge - this.cliffLap, 1.45) * 0.22 : 0;
    return baseLapTime + this.paceOffset + (lapAge - 1) * effectiveDeg + cliffPenalty;
  }
}

class MediumTire extends TireCompound {
  constructor() {
    super('Medium', -0.35, 0.052, 26);
  }

  calculateLapTime(baseLapTime, lapAge, tempFactor = 1.0, styleMultiplier = 1.0) {
    const effectiveDeg = this.baseDegradation * tempFactor * styleMultiplier;
    const cliffPenalty = lapAge > this.cliffLap ? Math.pow(lapAge - this.cliffLap, 1.35) * 0.16 : 0;
    return baseLapTime + this.paceOffset + (lapAge - 1) * effectiveDeg + cliffPenalty;
  }
}

class HardTire extends TireCompound {
  constructor() {
    super('Hard', 0.25, 0.032, 38);
  }

  calculateLapTime(baseLapTime, lapAge, tempFactor = 1.0, styleMultiplier = 1.0) {
    const effectiveDeg = this.baseDegradation * tempFactor * styleMultiplier;
    const cliffPenalty = lapAge > this.cliffLap ? Math.pow(lapAge - this.cliffLap, 1.25) * 0.12 : 0;
    return baseLapTime + this.paceOffset + (lapAge - 1) * effectiveDeg + cliffPenalty;
  }
}

function createTire(compoundName) {
  switch (compoundName) {
    case 'Soft':
      return new SoftTire();
    case 'Medium':
      return new MediumTire();
    case 'Hard':
      return new HardTire();
    default:
      return new MediumTire();
  }
}

module.exports = {
  TireCompound,
  SoftTire,
  MediumTire,
  HardTire,
  createTire
};
