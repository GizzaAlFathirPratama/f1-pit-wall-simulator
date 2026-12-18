/**
 * Rule-based strategy advisor.
 *
 * This is a deterministic, explainable expert-system style helper. It does not
 * call an external AI model or require API credentials. Each insight is based
 * on values already produced by RaceSimulator.
 */
class StrategyAdvisor {
  static analyze({ simulation, detailResult, optimalResult }) {
    const playerTime = Number(simulation.totalRaceTime);
    const benchmarkTime = Number(optimalResult.totalRaceTime);
    const timeDelta = Number((playerTime - benchmarkTime).toFixed(3));
    const timeDeltaPercent = benchmarkTime > 0
      ? Number(((timeDelta / benchmarkTime) * 100).toFixed(3))
      : 0;
    const minimumTireHealth = Number(detailResult.minTireHealth);
    const lowHealthLaps = detailResult.lapTelemetry.filter(lap => lap.tireHealth < 15);

    const insights = [];

    if (timeDelta > 5) {
      insights.push({
        level: 'warning',
        title: 'Masih ada ruang untuk mengejar benchmark',
        description: `Strategi yang dijalankan ${timeDelta.toFixed(3)} detik (${timeDeltaPercent.toFixed(3)}%) lebih lambat dari kandidat terbaik yang dievaluasi algoritma. Bandingkan panjang stint dan kompon dengan strategi benchmark.`
      });
    } else if (timeDelta > 0.5) {
      insights.push({
        level: 'info',
        title: 'Strategi cukup dekat dengan benchmark',
        description: `Selisih waktu tercatat ${timeDelta.toFixed(3)} detik. Perubahan kecil pada pembagian lap antar-stint dapat diuji untuk mendekati hasil benchmark.`
      });
    } else if (timeDelta >= -0.5) {
      insights.push({
        level: 'good',
        title: 'Performa mendekati hasil optimasi',
        description: 'Waktu strategi berada dalam rentang 0,5 detik dari kandidat terbaik yang dievaluasi.'
      });
    } else {
      insights.push({
        level: 'good',
        title: 'Strategi mengungguli benchmark pencarian',
        description: `Strategi ini ${Math.abs(timeDelta).toFixed(3)} detik lebih cepat daripada kandidat benchmark. Benchmark memakai pencarian kombinasi bertahap, sehingga hasil ini dapat menjadi kandidat untuk diuji kembali.`
      });
    }

    if (minimumTireHealth < 15) {
      insights.push({
        level: 'critical',
        title: 'Tire cliff terdeteksi',
        description: `Kesehatan ban minimum mencapai ${minimumTireHealth.toFixed(1)}% dan ${lowHealthLaps.length} lap berada di bawah 15%. Pertimbangkan stint yang lebih pendek atau mode berkendara yang lebih konservatif.`
      });
    } else if (minimumTireHealth < 30) {
      insights.push({
        level: 'warning',
        title: 'Cadangan umur ban mulai menipis',
        description: `Kesehatan ban minimum ${minimumTireHealth.toFixed(1)}%. Evaluasi apakah stint terakhir terlalu panjang, terutama pada suhu lintasan yang tinggi.`
      });
    } else {
      insights.push({
        level: 'good',
        title: 'Manajemen ban relatif terkendali',
        description: `Kesehatan ban minimum ${minimumTireHealth.toFixed(1)}%; tidak ada lap yang masuk kategori tire cliff di bawah 15%.`
      });
    }

    if (simulation.drivingStyle === 'push' && minimumTireHealth < 30) {
      insights.push({
        level: 'warning',
        title: 'Mode Push meningkatkan risiko degradasi',
        description: 'Model simulasi menerapkan degradasi lebih tinggi pada mode Push. Uji mode Balanced atau Conserve untuk melihat apakah penghematan umur ban mengimbangi tambahan waktu lap.'
      });
    } else if (simulation.drivingStyle === 'conserve' && minimumTireHealth >= 50) {
      insights.push({
        level: 'info',
        title: 'Masih tersedia ruang untuk menguji pace',
        description: 'Mode Conserve menjaga degradasi ban pada tingkat lebih rendah. Anda dapat membandingkan mode Balanced untuk mengukur potensi peningkatan pace.'
      });
    }

    const status = insights.some(item => item.level === 'critical')
      ? 'critical'
      : insights.some(item => item.level === 'warning')
        ? 'attention'
        : 'stable';

    return {
      status,
      statusLabel: status === 'critical' ? 'PERLU PERHATIAN' : status === 'attention' ? 'ADA RUANG OPTIMASI' : 'KONDISI TERKENDALI',
      headline: status === 'critical'
        ? 'Prioritaskan manajemen ban pada stint berikutnya.'
        : status === 'attention'
          ? 'Beberapa penyesuaian strategi layak diuji.'
          : 'Strategi berjalan dalam rentang performa yang baik.',
      benchmarkGap: timeDelta,
      benchmarkGapPercent: timeDeltaPercent,
      lowHealthLaps: lowHealthLaps.length,
      insights
    };
  }
}

module.exports = StrategyAdvisor;
