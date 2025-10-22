import React from "react";
import styles from "./summary.module.css";

function Summary() {
  // Data untuk chart distribusi waktu
  const chartData = [
    { day: 'Sen', akademik: 35, hiburan: 5, pekerjaan: 10, olahraga: 15, sosial: 8, spiritual: 12, pribadi: 10, istirahat: 5 },
    { day: 'Sel', akademik: 30, hiburan: 8, pekerjaan: 12, olahraga: 10, sosial: 10, spiritual: 15, pribadi: 8, istirahat: 7 },
    { day: 'Rab', akademik: 40, hiburan: 10, pekerjaan: 8, olahraga: 8, sosial: 6, spiritual: 10, pribadi: 12, istirahat: 6 },
    { day: 'Kam', akademik: 25, hiburan: 15, pekerjaan: 20, olahraga: 5, sosial: 12, spiritual: 8, pribadi: 10, istirahat: 5 },
    { day: 'Jum', akademik: 45, hiburan: 8, pekerjaan: 15, olahraga: 12, sosial: 10, spiritual: 5, pribadi: 3, istirahat: 2 },
    { day: 'Sab', akademik: 20, hiburan: 20, pekerjaan: 5, olahraga: 15, sosial: 20, spiritual: 10, pribadi: 8, istirahat: 2 },
    { day: 'Min', akademik: 15, hiburan: 25, pekerjaan: 3, olahraga: 10, sosial: 15, spiritual: 20, pribadi: 10, istirahat: 2 }
  ];

  // Data kategori dengan warna
  const categories = [
    { name: 'Akademik', color: '#3B82F6', time: '1 jam, 3 menit' },
    { name: 'Hiburan', color: '#8B5CF6', time: '32 menit' },
    { name: 'Pekerjaan', color: '#DC2626', time: '4 jam, 3 menit' },
    { name: 'Olahraga', color: '#F59E0B', time: '4 jam, 18 menit' },
    { name: 'Sosial', color: '#F97316', time: '1 jam, 3 menit' },
    { name: 'Spiritual', color: '#10B981', time: '1 jam, 3 menit' },
    { name: 'Pribadi', color: '#EAB308', time: '1 jam, 3 menit' },
    { name: 'Istirahat', color: '#6366F1', time: '1 jam, 3 menit' }
  ];

  // Data rekomendasi
  const recommendations = [
    { title: 'Lari Pagi Konsisten', date: '12/02/2025', time: '19:00 - 22:00', priority: 'high' },
    { title: 'Lari Pagi Konsisten', date: '13/02/2025', time: '19:00 - 22:00', priority: 'high' },
    { title: 'Lari Pagi Konsisten', date: '14/02/2025', time: '19:00 - 22:00', priority: 'high' }
  ];

  const maxValue = Math.max(...chartData.map(d => 
    d.akademik + d.hiburan + d.pekerjaan + d.olahraga + d.sosial + d.spiritual + d.pribadi + d.istirahat
  ));

  return (
    <div className={styles.summaryContainer}>
      {/* Bagian Kiri - Chart Distribusi Waktu */}
      <div className={styles.leftSection}>
        <div className={styles.chartHeader}>
          <div className={styles.chartTitle}>
            <span className={styles.chartIcon}>📊</span>
            <span>Distribusi Waktu</span>
          </div>
          <div className={styles.dateRange}>7-13 April 2025</div>
          <button className={styles.filterBtn}>Filter</button>
        </div>

        <div className={styles.chartContainer}>
          <div className={styles.yAxis}>
            {[60, 50, 40, 30, 20, 10, 0].map(val => (
              <div key={val} className={styles.yLabel}>{val}</div>
            ))}
          </div>
          
          <div className={styles.chartArea}>
            {chartData.map((data, index) => {
              const total = data.akademik + data.hiburan + data.pekerjaan + data.olahraga + data.sosial + data.spiritual + data.pribadi + data.istirahat;
              const heightPercent = (total / maxValue) * 100;
              
              return (
                <div key={data.day} className={styles.chartBar}>
                  <div className={styles.barContainer} style={{ height: `${heightPercent}%` }}>
                    <div className={styles.barSegment} style={{ backgroundColor: '#3B82F6', height: `${(data.akademik/total)*100}%` }}></div>
                    <div className={styles.barSegment} style={{ backgroundColor: '#8B5CF6', height: `${(data.hiburan/total)*100}%` }}></div>
                    <div className={styles.barSegment} style={{ backgroundColor: '#DC2626', height: `${(data.pekerjaan/total)*100}%` }}></div>
                    <div className={styles.barSegment} style={{ backgroundColor: '#F59E0B', height: `${(data.olahraga/total)*100}%` }}></div>
                    <div className={styles.barSegment} style={{ backgroundColor: '#F97316', height: `${(data.sosial/total)*100}%` }}></div>
                    <div className={styles.barSegment} style={{ backgroundColor: '#10B981', height: `${(data.spiritual/total)*100}%` }}></div>
                    <div className={styles.barSegment} style={{ backgroundColor: '#EAB308', height: `${(data.pribadi/total)*100}%` }}></div>
                    <div className={styles.barSegment} style={{ backgroundColor: '#6366F1', height: `${(data.istirahat/total)*100}%` }}></div>
                  </div>
                  <div className={styles.xLabel}>{data.day}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className={styles.legend}>
          {categories.map(cat => (
            <div key={cat.name} className={styles.legendItem}>
              <span className={styles.legendColor} style={{ backgroundColor: cat.color }}></span>
              <span className={styles.legendText}>{cat.name}</span>
              <span className={styles.legendTime}>{cat.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bagian Kanan */}
      <div className={styles.rightSection}>
        {/* Kanan Atas - Ringkasan Produktivitas */}
        <div className={styles.productivitySection}>
          <div className={styles.productivityHeader}>
            <span className={styles.productivityIcon}>📈</span>
            <span>Ringkasan Produktivitas</span>
          </div>
          <div className={styles.productivityContent}>
            <p className={styles.productivityText}>
              Minggu ini kamu paling mendominasi adalah <span className={styles.highlight}>Akademik</span> dengan total <span className={styles.highlight}>12 jam</span>. Kamu berhasil fokus apa yang kamu inginkan, lanjutkan, tapi jangan lupa napas juga ya!
            </p>
            <div className={styles.topCategory}>
              <span className={styles.categoryIcon}>🏆</span>
              <span className={styles.categoryLabel}>Top Kategori</span>
              <div className={styles.categoryInfo}>
                <span className={styles.categoryName}>Akademik</span>
                <span className={styles.categoryDuration}>1 jam, 3 menit</span>
              </div>
            </div>
          </div>
        </div>

        {/* Kanan Bawah - Rekomendasi */}
        <div className={styles.recommendationSection}>
          <div className={styles.recommendationHeader}>
            <span className={styles.recommendationIcon}>💡</span>
            <span>Rekomendasi untuk kamu</span>
          </div>
          <div className={styles.recommendationList}>
            {recommendations.map((rec, index) => (
              <div key={index} className={styles.recommendationItem}>
                <div className={styles.recInfo}>
                  <div className={styles.recTitle}>{rec.title}</div>
                  <div className={styles.recDetails}>
                    <span className={styles.recDate}>📅 {rec.date}</span>
                    <span className={styles.recTime}>🕐 {rec.time}</span>
                  </div>
                </div>
                <button className={styles.addBtn}>+ Tambah</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Summary;
