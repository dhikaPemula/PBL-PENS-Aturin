import React, { useState, useMemo, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import styles from "./summary.module.css";
import { useSummary } from "../../../../core/hooks/useSummary.js";
import { getProductivitySummary, getActivityRecommendations } from "../../../../core/services/api/summary_api_service.js";
import { createActivity } from "../../../../core/services/api/activity_api_service.js";
import { categories as allCategories } from "../../../../core/widgets/badge/categories/categories.jsx";
import Badge from "../../../../core/widgets/badge/buildbadge/badge.jsx";
import { useTaskAutoRefresh } from "../../../../core/hooks/useGlobalTaskRefresh";
import { useDataRefresh } from "../../../../core/context/DataRefreshContext";
import SummaryFilter from "../widget/filter.jsx";
import UserPreference from "../../../user_preference/screen/user-preference.jsx";
import ActivityCrudPage from "../../../crudactivity/screen/activity-crud-page.jsx";
import Toast from "../../../../core/widgets/toast/toast.jsx";
import filterIcon from "../../../../../public/assets/home/filter-list.svg";
import summaryIcon from "../../../../../public/assets/home/summary.svg";
import ringkasanIcon from "../../../../../public/assets/home/ringkasan.svg";
import awardIcon from "../../../../../public/assets/home/award.svg";
import lampIcon from "../../../../../public/assets/home/lamp-on.svg";
import calendarIcon from "../../../../../public/assets/home/jadwal.svg";
import clockIcon from "../../../../../public/assets/home/clock.svg";

function Summary() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [productivityData, setProductivityData] = useState(null);
  const [productivityLoading, setProductivityLoading] = useState(false);
  const [productivityError, setProductivityError] = useState(null);
  const [recommendationsData, setRecommendationsData] = useState(null);
  const [recommendationsLoading, setRecommendationsLoading] = useState(false);
  const [recommendationsError, setRecommendationsError] = useState(null);
  const [showUserPreference, setShowUserPreference] = useState(false);
  const [showActivityCrud, setShowActivityCrud] = useState(false);
  const [selectedRecommendation, setSelectedRecommendation] = useState(null);
  const [toastConfig, setToastConfig] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "success",
    duration: 3000,
  });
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
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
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

  // Get refresh triggers for both tasks and activities
  const { taskRefreshTrigger, activityRefreshTrigger } = useDataRefresh();

  // Fetch productivity summary with same filters as chart
  const fetchProductivityData = async (filterParams = filters) => {
    try {
      setProductivityLoading(true);
      setProductivityError(null);
      
      const result = await getProductivitySummary({
        type: filterParams.type,
        range: filterParams.range,
        sort: filterParams.sort,
      });
      
      console.log('Productivity Summary API Response:', result);
      console.log('Productivity Summary Text:', result?.data?.productivity_summary);
      setProductivityData(result);
    } catch (err) {
      setProductivityError(err.message);
      console.error('Productivity data fetch error:', err);
    } finally {
      setProductivityLoading(false);
    }
  };

  // Fetch activity recommendations with same filters as chart
  const fetchRecommendationsData = async (filterParams = filters) => {
    try {
      setRecommendationsLoading(true);
      setRecommendationsError(null);
      
      const result = await getActivityRecommendations({
        type: filterParams.type,
        range: filterParams.range,
        sort: filterParams.sort,
      });
      
      console.log('Activity Recommendations API Response:', result);
      setRecommendationsData(result);
    } catch (err) {
      setRecommendationsError(err.message);
      console.error('Recommendations data fetch error:', err);
    } finally {
      setRecommendationsLoading(false);
    }
  };

  // Auto-refresh when tasks or activities change
  useEffect(() => {
    refresh();
    fetchProductivityData(filters);
    fetchRecommendationsData(filters);
  }, [taskRefreshTrigger, activityRefreshTrigger]);

  // Fetch productivity and recommendations data when filters change
  useEffect(() => {
    fetchProductivityData(filters);
    fetchRecommendationsData(filters);
  }, [filters]);

  const handleFilterApply = (newFilters) => {
    setFilters(newFilters);
    // Both summary and productivity data will refresh automatically via useEffect
  };

  const handleUserPreferenceSave = () => {
    setShowUserPreference(false);
    // Show success toast
    showToast(
      "Berhasil Tersimpan!",
      "Pengaturan preferensi telah diperbarui",
      "success"
    );
    // Refresh data after user preference is saved
    refresh();
    fetchProductivityData(filters);
    fetchRecommendationsData(filters);
  };

  // Toast functions
  const showToast = (title, message, type = "success", duration = 3000) => {
    setToastConfig({
      isOpen: true,
      title,
      message,
      type,
      duration,
    });
  };

  const hideToast = () => {
    setToastConfig((prev) => ({
      ...prev,
      isOpen: false,
    }));
  };

  const handleAddRecommendation = (recommendation) => {
    // Format data sesuai dengan struktur yang diharapkan ActivityCrudPage
    const formattedData = {
      judul: recommendation.activity_title || '',
      tanggal: recommendation.activity_date || '',
      waktuMulai: recommendation.activity_start_time || '',
      waktuSelesai: recommendation.activity_complete_time || '',
      kategori: recommendation.activity_category || 'Akademik',
    };
    
    console.log('Formatted recommendation data for CRUD:', formattedData);
    console.log('Original recommendation:', recommendation);
    
    setSelectedRecommendation(formattedData);
    setShowActivityCrud(true);
  };

  const handleActivityCrudClose = () => {
    setShowActivityCrud(false);
    setSelectedRecommendation(null);
  };

  const handleActivityCrudSave = async (activityData) => {
    try {
      console.log('Saving activity data:', activityData);
      
      // Call API to create new activity
      const response = await createActivity(activityData);
      
      console.log('Activity created successfully:', response);
      
      // Show success toast
      showToast("Berhasil", "Aktivitas berhasil ditambahkan dari rekomendasi!", "success");
      
      // Close modal and reset state
      setShowActivityCrud(false);
      setSelectedRecommendation(null);
      
      // Refresh data after adding new activity
      refresh();
      fetchProductivityData(filters);
      fetchRecommendationsData(filters);
      
    } catch (error) {
      console.error('Error saving activity:', error);
      
      // Show error toast
      showToast("Error", `Gagal menambahkan aktivitas: ${error.message}`, "error");
      
      // Re-throw error so ActivityCrudPage can handle it
      throw error;
    }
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

      // Indonesian day names mapping
      const dayNames = [
        "Min", // Minggu
        "Sen", // Senin  
        "Sel", // Selasa
        "Rab", // Rabu
        "Kam", // Kamis
        "Jum", // Jumat
        "Sab", // Sabtu
      ];

      // Check if range is 'monthly' - show only month name
      if (filters.range === "monthly") {
        return monthNames[s.getMonth()];
      }

      // Check if range is 'daily' - show day name for chart axis
      if (filters.range === "daily") {
        return dayNames[s.getDay()];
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

      // Always show full range for header with year
      if (
        s.getMonth() === e.getMonth() &&
        s.getFullYear() === e.getFullYear()
      ) {
        return `${s.getDate()}-${e.getDate()} ${
          monthNames[s.getMonth()]
        } ${s.getFullYear()}`;
      }

      // Different months or years
      if (s.getFullYear() === e.getFullYear()) {
        // Same year, different months
        return `${s.getDate()} ${monthNames[s.getMonth()]} - ${e.getDate()} ${
          monthNames[e.getMonth()]
        } ${s.getFullYear()}`;
      } else {
        // Different years
        return `${s.getDate()} ${
          monthNames[s.getMonth()]
        } ${s.getFullYear()} - ${e.getDate()} ${
          monthNames[e.getMonth()]
        } ${e.getFullYear()}`;
      }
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
  const categories = allCategories
    .map((cat) => ({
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

  // Data rekomendasi - use separate recommendations endpoint
  const recommendations = recommendationsData?.data?.recommendations || [];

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
            <img src={summaryIcon} alt="Chart" className={styles.chartIcon} />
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
                  right: isMobile? 25 : 10,
                  bottom: isMobile ? 5 : 10,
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
                          transform={
                            isMobile ? `rotate(-45 ${props.x} ${props.y})` : ""
                          }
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
                    const nonZeroPayload = payload.filter(
                      (item) => item.value > 0
                    );
                    if (nonZeroPayload.length === 0) return null;

                    return (
                      <div
                        style={{
                          background: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                          padding: "16px",
                          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                          minWidth: "220px",
                          maxWidth: "280px",
                        }}
                      >
                        <div
                          style={{
                            fontWeight: "600",
                            marginBottom: "8px",
                            fontSize: "14px",
                            color: "#374151",
                          }}
                        >
                          {label}
                        </div>
                        {nonZeroPayload.map((entry) => {
                          const category = allCategories.find(
                            (cat) => cat.name === entry.dataKey
                          );
                          if (!category) return null;

                          return (
                            <div
                              key={entry.dataKey}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                marginBottom: "8px",
                                fontSize: "13px",
                                paddingLeft: "4px",
                                paddingRight: "4px",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "8px",
                                }}
                              >
                                <div
                                  style={{
                                    width: "12px",
                                    height: "12px",
                                    backgroundColor: entry.color,
                                    borderRadius: "2px",
                                    flexShrink: 0,
                                  }}
                                ></div>
                                <span
                                  style={{
                                    color: category.foreground,
                                    textTransform: "capitalize",
                                  }}
                                >
                                  {category.name}
                                </span>
                              </div>
                              <span
                                style={{
                                  fontWeight: "500",
                                  color: "#374151",
                                  marginLeft: "12px",
                                }}
                              >
                                {filters.sort === "frequency"
                                  ? `${entry.value} kali`
                                  : `${entry.value} menit`}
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
            <img
              src={ringkasanIcon}
              alt="Ringkasan"
              className={styles.chartIcon}
            />
            <span>Ringkasan Produktivitas</span>
          </div>
          <div className={styles.productivityContent}>
            {productivityLoading ? (
              <div className={styles.productivityLoadingContainer}>
                <div className={styles.loadingSpinner}></div>
              </div>
            ) : productivityError ? (
              // Check if error is about missing preferences
              productivityError.toLowerCase().includes('preferensi') || 
              productivityError.toLowerCase().includes('preference') ? (
                <div className={styles.noPreferenceContainer}>
                  <p className={styles.noPreferenceText}>
                    {productivityError}
                  </p>
                  <button 
                    className={styles.preferenceButton}
                    onClick={() => setShowUserPreference(true)}
                  >
                    Isi Preferensi
                  </button>
                </div>
              ) : (
                <div className={styles.noPreferenceContainer}>
                  <p className={styles.noPreferenceText}>
                    {productivityError.includes('500') || productivityError.toLowerCase().includes('internal server error') 
                      ? 'Internal Server Error - Server sedang mengalami masalah'
                      : productivityError.includes('404') 
                      ? 'Data tidak ditemukan'
                      : productivityError.includes('401') || productivityError.includes('403')
                      ? 'Anda tidak memiliki akses untuk melihat data ini'
                      : productivityError.includes('timeout') || productivityError.includes('network')
                      ? 'Koneksi bermasalah, coba lagi'
                      : `Error: ${productivityError}`
                    }
                  </p>
                  <button 
                    className={styles.preferenceButton}
                    onClick={() => fetchProductivityData(filters)}
                  >
                    Coba Lagi
                  </button>
                </div>
              )
            ) : !productivityData?.data?.productivity_summary ? (
              <div className={styles.noPreferenceContainer}>
                <p className={styles.noPreferenceText}>
                  Kamu belum mengisi preferensi, ayo isi sekarang!
                </p>
                <button 
                  className={styles.preferenceButton}
                  onClick={() => setShowUserPreference(true)}
                >
                  Isi Preferensi
                </button>
              </div>
            ) : productivityData?.data?.productivity_summary ? (
              <>
                {console.log('Rendering productivity summary:', productivityData.data.productivity_summary)}
                <div className={styles.productivitySummaryText}>
                  {(productivityData.data.productivity_summary || '').split('\n').map((line, index) => {
                    // Skip empty lines
                    if (!line.trim()) return null;
                    
                    return (
                      <p key={index} className={styles.productivityText}>
                        {line}
                      </p>
                    );
                  })}
                </div>
                
                <div className={styles.separator}></div>
                
                {/* Top Category and Duration Display - Horizontal Layout with Separator */}
                <div className={styles.topCategoriesContainer}>
                  {categories.length > 0 && categories[0].hasData && (
                    <>
                      {/* Top Category */}
                      <div className={styles.categoryItem}>
                        <div className={styles.topCategoryHeader}>
                          <img src={awardIcon} alt="Award" className={styles.awardIcon} />
                          <span>Kategori Teratas</span>
                        </div>
                        <Badge 
                          name={categories[0].key}
                          size="medium"
                          className={styles.categoryBadge}
                        />
                      </div>
                      
                      {/* Separator */}
                      <div className={styles.verticalSeparator}></div>
                      
                      {/* Duration Display */}
                      <div className={styles.categoryItem}>
                        <div className={styles.categoryDetails}>
                          <span className={styles.categoryItemName}>
                            Durasi
                          </span>
                          <span className={styles.categoryItemDuration}>
                            {formatDuration(categories[0].duration)}
                          </span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </>
            ) : (
              <p className={styles.productivityText}>
                {filters.range === 'daily' ? 'Belum ada data aktivitas hari ini.' :
                 filters.range === 'weekly' ? 'Belum ada data aktivitas minggu ini.' :
                 'Belum ada data aktivitas bulan ini.'}
              </p>
            )}
          </div>
        </div>

        {/* Kanan Bawah - Rekomendasi */}
        <div className={styles.recommendationSection}>
          <div className={styles.recommendationHeader}>
            <img src={lampIcon} alt="Rekomendasi" className={styles.recommendationIcon} />
            <span>Rekomendasi untuk kamu</span>
          </div>
          <div className={styles.recommendationList}>
            {recommendationsLoading ? (
              <div className={styles.productivityLoadingContainer}>
                <div className={styles.loadingSpinner}></div>
              </div>
            ) : recommendationsError ? (
              // Check if error is about missing preferences
              recommendationsError.toLowerCase().includes('preferensi') || 
              recommendationsError.toLowerCase().includes('preference') ? (
                <div className={styles.noPreferenceContainer}>
                  <p className={styles.noPreferenceText}>
                    {recommendationsError}
                  </p>
                  <button 
                    className={styles.preferenceButton}
                    onClick={() => setShowUserPreference(true)}
                  >
                    Isi Preferensi
                  </button>
                </div>
              ) : (
                <div className={styles.noPreferenceContainer}>
                  <p className={styles.noPreferenceText}>
                    {recommendationsError.includes('500') || recommendationsError.toLowerCase().includes('internal server error') 
                      ? 'Internal Server Error - Server sedang mengalami masalah'
                      : recommendationsError.includes('404') 
                      ? 'Data tidak ditemukan'
                      : recommendationsError.includes('401') || recommendationsError.includes('403')
                      ? 'Anda tidak memiliki akses untuk melihat data ini'
                      : recommendationsError.includes('timeout') || recommendationsError.includes('network')
                      ? 'Koneksi bermasalah, coba lagi'
                      : `Error: ${recommendationsError}`
                    }
                  </p>
                  <button 
                    className={styles.preferenceButton}
                    onClick={() => fetchRecommendationsData(filters)}
                  >
                    Coba Lagi
                  </button>
                </div>
              )
            ) : !recommendationsData?.data?.recommendations ? (
              <div className={styles.noPreferenceContainer}>
                <p className={styles.noPreferenceText}>
                  Kamu belum mengisi preferensi, ayo isi sekarang untuk mendapatkan rekomendasi!
                </p>
                <button 
                  className={styles.preferenceButton}
                  onClick={() => setShowUserPreference(true)}
                >
                  Isi Preferensi
                </button>
              </div>
            ) : recommendations.length > 0 ? (
              recommendations.map((rec, index) => {
                // Format date to Indonesian format
                const formatDate = (dateStr) => {
                  try {
                    const date = new Date(dateStr);
                    const options = { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    };
                    return date.toLocaleDateString('id-ID', options);
                  } catch (err) {
                    return dateStr;
                  }
                };

                // Format time range
                const formatTimeRange = (startTime, endTime) => {
                  return `${startTime} - ${endTime}`;
                };

                // Find category data for the recommendation
                const categoryData = allCategories.find(cat => cat.name === rec.activity_category);
                
                return (
                  <div key={index} className={styles.recommendationItem}>
                    {/* Category Icon */}
                    <div 
                      className={styles.categoryIconContainer}
                      style={{ backgroundColor: categoryData?.background || '#f3f4f6' }}
                    >
                      <img 
                        src={categoryData?.iconPath || ''} 
                        alt={categoryData?.label || rec.activity_category}
                        className={styles.categoryIconRec}
                      />
                    </div>
                    
                    <div className={styles.recInfo}>
                      <div className={styles.recTitle}>{rec.activity_title}</div>
                      <div className={styles.recDetails}>
                        <span className={styles.recDate}>
                          <img src={calendarIcon} alt="Date" className={styles.recIcon} />
                          {formatDate(rec.activity_date)}
                        </span>
                        <span className={styles.recTime}>
                          <img src={clockIcon} alt="Time" className={styles.recIcon} />
                          {formatTimeRange(rec.activity_start_time, rec.activity_complete_time)}
                        </span>
                      </div>
                    </div>
                    <button 
                      className={styles.addBtn3D}
                      onClick={() => handleAddRecommendation(rec)}
                    >
                      + Tambah
                    </button>
                  </div>
                );
              })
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

      {/* User Preference Modal */}
      <UserPreference
        isOpen={showUserPreference}
        onClose={() => setShowUserPreference(false)}
        onSave={handleUserPreferenceSave}
      />

      {/* Activity CRUD Modal */}
      {showActivityCrud && (
        <ActivityCrudPage
          isOpen={showActivityCrud}
          onClose={handleActivityCrudClose}
          onSave={handleActivityCrudSave}
          activity={selectedRecommendation}
        />
      )}

      {/* Toast Notification */}
      <Toast
        isOpen={toastConfig.isOpen}
        title={toastConfig.title}
        message={toastConfig.message}
        type={toastConfig.type}
        duration={toastConfig.duration}
        onClose={hideToast}
      />
    </div>
  );
}

export default Summary;
