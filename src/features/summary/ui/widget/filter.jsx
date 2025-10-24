import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import styles from './filter.module.css';

function SummaryFilter({ isOpen, onClose, onApply, currentFilters = {} }) {
  const [filters, setFilters] = useState({
    range: currentFilters.range || 'weekly',
    type: currentFilters.type || 'all',
    sort: currentFilters.sort || 'frequency'
  });

  const handleFilterChange = (category, value) => {
    setFilters(prev => ({
      ...prev,
      [category]: value
    }));
  };

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const handleClose = () => {
    setFilters({
      range: currentFilters.range || 'weekly',
      type: currentFilters.type || 'all',
      sort: currentFilters.sort || 'frequency'
    });
    onClose();
  };

  if (!isOpen) return null;

  return createPortal(
    <div className={styles.overlay} onClick={handleClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h3 className={styles.title}>Pilih sesuai kriteria</h3>
          <button className={styles.closeBtn} onClick={handleClose}>
            ✕
          </button>
        </div>

        <div className={styles.content}>
          {/* Sesuaikan Tampilan Waktu */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Sesuaikan Tampilan Waktu</h4>
            <div className={styles.radioGroup}>
              <label className={styles.radioOption}>
                <input
                  type="radio"
                  name="range"
                  value="daily"
                  checked={filters.range === 'daily'}
                  onChange={(e) => handleFilterChange('range', e.target.value)}
                />
                <span className={styles.radioLabel}>Harian</span>
              </label>
              <label className={styles.radioOption}>
                <input
                  type="radio"
                  name="range"
                  value="weekly"
                  checked={filters.range === 'weekly'}
                  onChange={(e) => handleFilterChange('range', e.target.value)}
                />
                <span className={styles.radioLabel}>Mingguan</span>
              </label>
              <label className={styles.radioOption}>
                <input
                  type="radio"
                  name="range"
                  value="monthly"
                  checked={filters.range === 'monthly'}
                  onChange={(e) => handleFilterChange('range', e.target.value)}
                />
                <span className={styles.radioLabel}>Bulanan</span>
              </label>
            </div>
          </div>

          {/* Tampilkan Berdasarkan */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Tampilkan Berdasarkan</h4>
            <div className={styles.radioGroup}>
              <label className={styles.radioOption}>
                <input
                  type="radio"
                  name="type"
                  value="all"
                  checked={filters.type === 'all'}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                />
                <span className={styles.radioLabel}>Semua</span>
              </label>
              <label className={styles.radioOption}>
                <input
                  type="radio"
                  name="type"
                  value="task"
                  checked={filters.type === 'task'}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                />
                <span className={styles.radioLabel}>Tugas</span>
              </label>
              <label className={styles.radioOption}>
                <input
                  type="radio"
                  name="type"
                  value="activity"
                  checked={filters.type === 'activity'}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                />
                <span className={styles.radioLabel}>Aktivitas</span>
              </label>
            </div>
          </div>

          {/* Urutkan Berdasarkan */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Urutkan Berdasarkan</h4>
            <div className={styles.radioGroup}>
              <label className={styles.radioOption}>
                <input
                  type="radio"
                  name="sort"
                  value="frequency"
                  checked={filters.sort === 'frequency'}
                  onChange={(e) => handleFilterChange('sort', e.target.value)}
                />
                <span className={styles.radioLabel}>Frekuensi</span>
              </label>
              <label className={styles.radioOption}>
                <input
                  type="radio"
                  name="sort"
                  value="duration"
                  checked={filters.sort === 'duration'}
                  onChange={(e) => handleFilterChange('sort', e.target.value)}
                />
                <span className={styles.radioLabel}>Durasi</span>
              </label>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <button className={styles.applyBtn} onClick={handleApply}>
            Terapkan
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default SummaryFilter;
