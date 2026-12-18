const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', 'database.sqlite'),
  logging: false
});

const Circuit = sequelize.define('Circuit', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  country: {
    type: DataTypes.STRING,
    allowNull: false
  },
  totalLaps: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  baseLapTime: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  pitLossTime: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  trackTemp: {
    type: DataTypes.FLOAT,
    defaultValue: 32.0
  }
});

const SimulationRun = sequelize.define('SimulationRun', {
  playerName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  teamName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  drivingStyle: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'balanced'
  },
  stint1Compound: {
    type: DataTypes.STRING,
    allowNull: false
  },
  stint1Laps: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  stint2Compound: {
    type: DataTypes.STRING,
    allowNull: false
  },
  stint2Laps: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  stint3Compound: {
    type: DataTypes.STRING,
    allowNull: true
  },
  stint3Laps: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  totalRaceTime: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  optimalTime: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  efficiencyScore: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  minTireHealth: {
    type: DataTypes.FLOAT,
    allowNull: false
  }
});

// Relasi One-to-Many: 1 Circuit memiliki banyak SimulationRun
Circuit.hasMany(SimulationRun, { foreignKey: 'circuitId', onDelete: 'CASCADE' });
SimulationRun.belongsTo(Circuit, { foreignKey: 'circuitId' });

async function initDatabase() {
  await sequelize.sync();
  const count = await Circuit.count();
  if (count === 0) {
    await Circuit.bulkCreate([
      {
        name: 'Bahrain International Circuit',
        country: 'Bahrain',
        totalLaps: 57,
        baseLapTime: 93.5,
        pitLossTime: 22.8,
        trackTemp: 34.0
      },
      {
        name: 'Silverstone Circuit',
        country: 'United Kingdom',
        totalLaps: 52,
        baseLapTime: 89.2,
        pitLossTime: 20.5,
        trackTemp: 24.0
      },
      {
        name: 'Autodromo Nazionale Monza',
        country: 'Italy',
        totalLaps: 53,
        baseLapTime: 81.4,
        pitLossTime: 24.2,
        trackTemp: 31.0
      },
      {
        name: 'Suzuka International Racing Course',
        country: 'Japan',
        totalLaps: 53,
        baseLapTime: 91.8,
        pitLossTime: 21.6,
        trackTemp: 27.5
      }
    ]);
  }
}

module.exports = {
  sequelize,
  Circuit,
  SimulationRun,
  initDatabase
};
