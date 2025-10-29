import styles from "./home_page.module.css";
import Greeting from "../widget/greeting/greeting.jsx";
import AddSection from "../widget/addsection/add_section.jsx";
import Search from "../widget/search/search.jsx";
import Filter from "../widget/filter/filter.jsx";
import Calendar from "../widget/calendar/calendar.jsx";
import TaskCount from "../widget/taskcount/taskcount.jsx";
import List from "../widget/list/list.jsx";
import Quote from "../widget/quote/quote.jsx";
import Summary from "../../../summary/ui/screen/summary.jsx";
import PageToggle from "../widget/page_toggle/page_toggle.jsx";
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../../../core/auth/AuthContext.jsx"; 

function HomePage() {
  const [filterIndex, setFilterIndex] = React.useState(0);
  const [calendarDate, setCalendarDate] = React.useState(new Date());
  const [searchQuery, setSearchQuery] = React.useState('');
  const [currentTime, setCurrentTime] = React.useState(new Date());
  const [refreshTrigger, setRefreshTrigger] = React.useState(0); // Trigger untuk refresh data
  const [pageIndex, setPageIndex] = React.useState(0); // 0 = Ringkasan, 1 = Jadwal
  const today = React.useMemo(() => new Date(), []);
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

   React.useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get("token");

    if (token) {
      // Update AuthContext
      login(token);
      // Bersihkan query string agar URL rapi
      navigate("/home", { replace: true });
    }
  }, [location, navigate, login]);

  // Update waktu setiap detik
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Handler untuk update currentDate dari Calendar
  const handleCalendarChange = (date) => {
    setCalendarDate(date);
  };

  // Handler untuk search input
  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  // Handler untuk refresh data real-time
  const handleDataRefresh = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <>
      <div className={styles.container}>
        <div className={styles.headerSection}>
          <div className={styles.greetingSection}>
            <Greeting />
          </div>
          <div className={styles.addSection}>
            <AddSection onTaskAdded={handleDataRefresh} />
          </div>
        </div>

        {/* PageToggle - hanya tampil di mobile */}
        <div className={styles.pageToggleMobile}>
          <PageToggle 
            currentIndex={pageIndex} 
            setCurrentIndex={setPageIndex}
          />
        </div>

        {/* Mode Ringkasan - Mobile - Always rendered, visibility controlled by CSS */}
        <div className={`${styles.summaryMobile} ${pageIndex === 0 ? styles.activeTab : styles.hiddenTab}`}>
          <Summary 
            selectedDate={calendarDate}
            refreshTrigger={refreshTrigger}
          />
        </div>

        {/* Mode Jadwal - Mobile - Always rendered, visibility controlled by CSS */}
        <div className={`${styles.scheduleMobile} ${pageIndex === 1 ? styles.activeTab : styles.hiddenTab}`}>
          <Search 
            onSearchChange={handleSearchChange}
            value={searchQuery}
            placeholder="Cari tugas, jadwal, atau aktivitas..."
          />
          <div className={styles.calendarMobile}>
            <Calendar
              today={today}
              currentDate={calendarDate}
              onDateChange={handleCalendarChange}
            />
          </div>
          <List 
            currentIndex={filterIndex} 
            selectedDate={calendarDate}
            searchQuery={searchQuery}
            refreshTrigger={refreshTrigger}
          />
        </div>

        {/* Desktop - tampilkan semua seperti biasa */}
        <div className={styles.desktopView}>
          <Search 
            onSearchChange={handleSearchChange}
            value={searchQuery}
            placeholder="Cari tugas, jadwal, atau aktivitas..."
          />
          {/* Summary Full Width */}
          <Summary 
            selectedDate={calendarDate}
            refreshTrigger={refreshTrigger}
          />
          
          {/* Space untuk memberikan jarak antara Summary dan elemen selanjutnya */}
          <div style={{ marginBottom: '24px' }}></div>
          
          <div className={styles.calendarMobile}>
            <Calendar
              today={today}
              currentDate={calendarDate}
              onDateChange={handleCalendarChange}
            />
          </div>
          <div className={styles.listandCalendar}>
              <List 
                currentIndex={filterIndex} 
                selectedDate={calendarDate}
                searchQuery={searchQuery}
                refreshTrigger={refreshTrigger}
              />
              <div className={styles.calendarDesktop}>
                <Calendar
                  today={today}
                  currentDate={calendarDate}
                  onDateChange={handleCalendarChange}
                />
              </div>
          </div>
        </div>
        
        <Quote />
      </div>

  {/* AddSection is rendered inside headerSection for desktop; mobile FAB renders via portal inside AddSection itself. */}
    </>
  );
}
export default HomePage;
