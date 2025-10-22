import React from 'react';
import { createPortal } from 'react-dom';
import styles from './fab.module.css';

/**
 * Floating Action Button (FAB) Component
 * @param {Object} props
 * @param {function} props.onClick - Click handler
 * @param {string} props.icon - Icon (can be text like "+" or image src)
 * @param {string} props.ariaLabel - Accessibility label
 * @param {string} props.title - Tooltip text
 * @param {boolean} props.hide - Hide FAB (default: false)
 * @param {boolean} props.disabled - Disable FAB (default: false)
 */
function FAB({ 
  onClick, 
  icon = '+', 
  ariaLabel = 'Add', 
  title = 'Add',
  hide = false,
  disabled = false 
}) {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 640);
    // Set initial value on mount
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Don't render on desktop or when hidden
  if (!isMobile || hide) return null;

  // Only render if document is available (client-side)
  if (typeof document === 'undefined') return null;

  return createPortal(
    <button
      className={`${styles.fab} ${disabled ? styles.disabled : ''}`}
      onClick={onClick}
      aria-label={ariaLabel}
      title={title}
      disabled={disabled}
    >
      {icon.startsWith('/') || icon.startsWith('http') ? (
        <img src={icon} alt={ariaLabel} className={styles.fabIcon} />
      ) : (
        <span className={styles.fabText}>{icon}</span>
      )}
    </button>,
    document.body
  );
}

export default FAB;