import styles from './page_toggle.module.css';
import React from 'react';

function PageToggle({ currentIndex, setCurrentIndex }) {
  const items = [
    { label: 'Ringkasan' },
    { label: 'Jadwal' },
  ];

  const barWidth = 100 / items.length;
  const barLeft = currentIndex * barWidth;

  return (
    <div className={styles.toggleContainer} style={{ position: 'relative' }}>
      <div
        className={styles.activeBar}
        style={{
          width: `${barWidth}%`,
          left: `${barLeft}%`,
        }}
      />
      {items.map((item, idx) => (
        <div
          key={item.label}
          className={
            styles.toggleItem +
            (currentIndex === idx ? ' ' + styles.active : '')
          }
          onClick={() => setCurrentIndex(idx)}
        >
          {item.label}
        </div>
      ))}
    </div>
  );
}

export default PageToggle;
