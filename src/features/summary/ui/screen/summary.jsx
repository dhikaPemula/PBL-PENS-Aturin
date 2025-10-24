import React, { useState, useMemo, useEffect } from "react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import styles from "./summary.module.css";
import { useSummary } from "../../../../core/hooks/useSummary.js";
import { categories as allCategories } from "../../../../core/widgets/badge/categories/categories.jsx";
import { useTaskAutoRefresh } from "../../../../core/hooks/useGlobalTaskRefresh";
import SummaryFilter from "../widget/filter.jsx";
import filterIcon from "../../../../../public/assets/home/filter-list.svg";
import summaryIcon from "../../../../../public/assets/home/summary.svg";

function Summary() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [filters, setFilters] = useState({
    type: "all",
    range: "daily",
    sort: "duration",
  });

  // Handle window resize for responsive behavior
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    handleResize(); // Initial check
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Fetch data from API with current filters
  const {
    data: summaryData,
    loading,
    error,
    refresh,
  } = useSummary({
    ...filters,
    autoFetch: true,
  });

  // Auto-refresh when data changes (tasks/activities added/updated)
  useTaskAutoRefresh(refresh);

  const handleFilterApply = (newFilters) => {
    setFilters(newFilters);
    // Refresh akan terjadi otomatis karena useSummary akan re-fetch ketika filters berubah
  };

  // Convert API data to recharts format
  const prepareChartData = (apiData) => {
    if (!apiData) return [];

    const payload = apiData.data || apiData;
    if (!Array.isArray(payload.chart)) return [];

    // Convert to recharts format - each entry is an object with date and category values
    const chartData = payload.chart.map((entry) => {
      const dateLabel = formatChartAxisLabel(entry.start, entry.end);
      const dataPoint = { date: dateLabel };
      
      // Add each category as a property
      allCategories.forEach((category) => {
        dataPoint[category.name] = entry.categories?.[category.name] || 0;
      });
      
      return dataPoint;
    });

    console.log("Prepared data for recharts:", chartData);
    return chartData;
  };

  // Get categories that have data for rendering bars
  const categoriesWithData = useMemo(() => {
    const payload = summaryData?.data || summaryData || {};
    if (!Array.isArray(payload.chart)) return [];
    
    return allCategories.filter((category) => {
      return payload.chart.some(
        (entry) => entry.categories && entry.categories[category.name] > 0
      );
    });
  }, [summaryData]);

  // Helper: format start/end for chart axis (trim for daily mode)
  function formatChartAxisLabel(startStr, endStr) {
    try {
      const s = new Date(startStr);
      const e = new Date(endStr);

      // Indonesian month names mapping
      const monthNames = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "Mei",
        "Jun",
        "Jul",
        "Agu",
        "Sep",
        "Okt",
        "Nov",
        "Des",
      ];

      // Check if range is 'monthly' - show only month name
      if (filters.range === "monthly") {
        return monthNames[s.getMonth()];
      }

      // Check if range is 'daily' - show only start date for chart axis
      if (filters.range === "daily") {
        return `${s.getDate()} ${monthNames[s.getMonth()]}`;
      }

      // For weekly ranges, format like '6-12 Okt' if same month, otherwise '6 Okt - 12 Nov'
      if (
        s.getMonth() === e.getMonth() &&
        s.getFullYear() === e.getFullYear()
      ) {
        return `${s.getDate()}-${e.getDate()} ${monthNames[s.getMonth()]}`;
      }
      return `${s.getDate()} ${monthNames[s.getMonth()]} - ${e.getDate()} ${
        monthNames[e.getMonth()]
      }`;
    } catch (err) {
      return startStr || "";
    }
  }

  // Helper: format start/end for header (always show full range)
  function formatDateRangeLabel(startStr, endStr) {
    try {
      const s = new Date(startStr);
      const e = new Date(endStr);

      // Indonesian month names mapping
      const monthNames = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "Mei",
        "Jun",
        "Jul",
        "Agu",
        "Sep",
        "Okt",
        "Nov",
        "Des",
      ];

      // Always show full range for header (no daily trimming)
      if (
        s.getMonth() === e.getMonth() &&
        s.getFullYear() === e.getFullYear()
      ) {
        return `${s.getDate()}-${e.getDate()} ${monthNames[s.getMonth()]}`;
      }
      return `${s.getDate()} ${monthNames[s.getMonth()]} - ${e.getDate()} ${
        monthNames[e.getMonth()]
      }`;
    } catch (err) {
      return startStr || "";
    }
  }

  // Use API data if available
  const chartData = prepareChartData(summaryData);

  // Debug: log the data to check what we're receiving
  console.log("Summary Data received:", summaryData);
  console.log("Processed Chart Data (for react-charts):", chartData);
  console.log(
    "Color mapping for chart:",
    chartData.map((dataset, index) => ({
      category: dataset.label,
      color: dataset.color,
      index,
    }))
  );

  // Data kategori - ONLY use chart data for categories mapping
  const payload = summaryData?.data || summaryData || {};

  // Create map of API data by category name FROM CHART DATA ONLY
  const apiDataMap = {};
  if (Array.isArray(payload.chart)) {
    // Calculate totals from chart data only
    payload.chart.forEach((entry) => {
      if (entry.categories) {
        Object.keys(entry.categories).forEach((categoryKey) => {
          apiDataMap[categoryKey] =
            (apiDataMap[categoryKey] || 0) + entry.categories[categoryKey];
        });
      }
    });
  }

  // Generate categories using allCategories as master list
  const categories = allCategories.map((cat) => ({
    name: cat.label,
    key: cat.name,
    color: cat.foreground,
    iconPath: cat.iconPath,
    duration: apiDataMap[cat.name] || 0, // Use CHART data only
    hasData: (apiDataMap[cat.name] || 0) > 0,
  }))
  // Sort categories by duration/frequency (descending order)
  .sort((a, b) => b.duration - a.duration);

  // Debug: log categories after initialization
  console.log("Categories mapping (from CHART data only):", categories);
  console.log("Chart data totals by category:", apiDataMap);
  if (payload.summary) {
    console.log("Summary data (NOT USED for visualization):", payload.summary);
  }

  function formatDuration(minutesRaw) {
    if (!minutesRaw && minutesRaw !== 0) return "-";
    const minutes = Number(minutesRaw) || 0;

    // Check if current sort filter is 'frequency' to use 'kali' instead of 'menit'
    const isFrequencyMode = filters.sort === "frequency";

    if (isFrequencyMode) {
      // For frequency mode, show as "X kali"
      return `${minutes} kali`;
    }

    // Default time format
    if (minutes < 60) return `${minutes} menit`;
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    if (m === 0) return `${h} jam`;
    return `${h} jam, ${m} menit`;
  }

  // Data rekomendasi
  const recommendations = payload.recommendations || [];

  // Compute dynamic date range from chart data
  const getDateRangeLabel = () => {
    if (!Array.isArray(payload.chart) || payload.chart.length === 0) {
      return "Tidak ada data";
    }

    // Get the first and last dates from chart data
    const firstEntry = payload.chart[0];
    const lastEntry = payload.chart[payload.chart.length - 1];

    if (!firstEntry || !lastEntry) {
      return "Tidak ada data";
    }

    // Use existing formatDateRangeLabel function
    return formatDateRangeLabel(firstEntry.start, lastEntry.end);
  };

  const dateRangeLabel = getDateRangeLabel();

  console.log("Dynamic date range label:", dateRangeLabel);

  // Loading state
  if (loading) {
    return (
      <div className={styles.summaryContainer}>
        <div className={styles.loadingContainer}>
          <div className={styles.loadingSpinner}></div>
        </div>
      </div>
    );
  }

  // Error state - only show if there's an error AND no data available
  if (error && !summaryData) {
    return (
      <div className={styles.summaryContainer}>
        <div className={styles.errorState}>
          <p>❌ {error}</p>
          <button onClick={refresh} className={styles.retryButton}>
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.summaryContainer}>
      {/* Bagian Kiri - Chart Distribusi Waktu */}
      <div className={styles.leftSection}>
        <div className={styles.chartHeader}>
          <div className={styles.chartTitle}>
            <img
              src={summaryIcon}
              alt="Chart"
              className={styles.chartIcon}
            />
            <span>Distribusi Waktu</span>
          </div>
          <div className={styles.rightGroup}>
            <div className={styles.dateRange}>{dateRangeLabel || "—"}</div>
            <button
              className={styles.filterBtn}
              onClick={() => setIsFilterOpen(true)}
            >
              <img 
                src={filterIcon} 
                alt="Filter" 
                className={styles.filterIcon} 
              />
              Filter
            </button>
          </div>
        </div>

        <div className={styles.chartContainer}>
          {chartData.length === 0 ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                height: "300px",
                color: "#6b7280",
                fontSize: "14px",
              }}
            >
              Tidak ada data chart untuk ditampilkan
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{
                  top: 20,
                  right: 20,
                  left: 10,
                  bottom: isMobile ? 50 : 25,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tick={(props) => {
                    return (
                      <g>
                        <text
                          x={props.x}
                          y={props.y}
                          dy={16}
                          textAnchor={isMobile ? "end" : "middle"}
                          fill="#666"
                          fontSize={isMobile ? 10 : 14}
                          transform={isMobile ? `rotate(-45 ${props.x} ${props.y})` : ""}
                        >
                          {props.payload.value}
                        </text>
                      </g>
                    );
                  }}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                  height={isMobile ? 50 : 30}
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip 
                  content={({ active, payload, label }) => {
                    if (!active || !payload || !payload.length) return null;
                    
                    // Filter out categories with 0 values
                    const nonZeroPayload = payload.filter(item => item.value > 0);
                    if (nonZeroPayload.length === 0) return null;
                    
                    return (
                      <div style={{
                        background: 'white',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        padding: '16px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                        minWidth: '220px',
                        maxWidth: '280px'
                      }}>
                        <div style={{
                          fontWeight: '600',
                          marginBottom: '8px',
                          fontSize: '14px',
                          color: '#374151'
                        }}>
                          {label}
                        </div>
                        {nonZeroPayload.map((entry) => {
                          const category = allCategories.find(cat => cat.name === entry.dataKey);
                          if (!category) return null;
                          
                          return (
                            <div key={entry.dataKey} style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              marginBottom: '8px',
                              fontSize: '13px',
                              paddingLeft: '4px',
                              paddingRight: '4px'
                            }}>
                              <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                              }}>
                                <div style={{
                                  width: '12px',
                                  height: '12px',
                                  backgroundColor: entry.color,
                                  borderRadius: '2px',
                                  flexShrink: 0
                                }}></div>
                                <span style={{ 
                                  color: category.foreground,
                                  textTransform: 'capitalize'
                                }}>
                                  {category.name}
                                </span>
                              </div>
                              <span style={{ 
                                fontWeight: '500', 
                                color: '#374151',
                                marginLeft: '12px'
                              }}>
                                {filters.sort === 'frequency' ? `${entry.value} kali` : `${entry.value} menit`}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    );
                  }}
                />
                {categoriesWithData.map((category) => (
                  <Bar 
                    key={category.name}
                    dataKey={category.name} 
                    stackId="a" 
                    fill={category.foreground}
                  />
                ))}
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className={styles.legend}>
          {categories.map((cat) => (
            <div
              key={cat.key}
              className={`${styles.legendCard} ${
                !cat.hasData ? styles.legendCardEmpty : ""
              }`}
            >
              <div className={styles.legendLeft}>
                <img
                  src={cat.iconPath}
                  alt={cat.name}
                  className={styles.legendIcon}
                />
                <span 
                  className={styles.legendName}
                  style={{ color: cat.color }}
                >
                  {cat.name}
                </span>
              </div>
              <span className={styles.legendDuration}>
                {formatDuration(cat.duration)}
              </span>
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
            {categories.length > 0 ? (
              <>
                <p className={styles.productivityText}>
                  Minggu ini kamu paling mendominasi adalah{" "}
                  <span className={styles.highlight}>
                    {categories[0]?.name}
                  </span>{" "}
                  dengan total{" "}
                  <span className={styles.highlight}>
                    {formatDuration(categories[0]?.duration)}
                  </span>
                  . Kamu berhasil fokus apa yang kamu inginkan, lanjutkan, tapi
                  jangan lupa napas juga ya!
                </p>
                <div className={styles.topCategory}>
                  <span className={styles.categoryIcon}>🏆</span>
                  <span className={styles.categoryLabel}>Top Kategori</span>
                  <div className={styles.categoryInfo}>
                    <span className={styles.categoryName}>
                      {categories[0]?.name}
                    </span>
                    <span className={styles.categoryDuration}>
                      {formatDuration(categories[0]?.duration)}
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <p className={styles.productivityText}>
                Belum ada data aktivitas minggu ini.
              </p>
            )}
          </div>
        </div>

        {/* Kanan Bawah - Rekomendasi */}
        <div className={styles.recommendationSection}>
          <div className={styles.recommendationHeader}>
            <span className={styles.recommendationIcon}>💡</span>
            <span>Rekomendasi untuk kamu</span>
          </div>
          <div className={styles.recommendationList}>
            {recommendations.length > 0 ? (
              recommendations.map((rec, index) => (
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
              ))
            ) : (
              <p className={styles.productivityText}>
                Belum ada rekomendasi tersedia.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Filter Modal */}
      <SummaryFilter
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApply={handleFilterApply}
        currentFilters={filters}
      />
    </div>
  );
}

export default Summary;
