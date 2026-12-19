import { PERFORMANCE_LABELS } from '../../utils/performance';
import './PerformanceTag.css';

/**
 * Status tag for one of the four performance bands.
 *
 * Shared by the home page highlights and the indicator register so the two
 * can never show different wording or colour for the same record. The band
 * is always stated in text, so it never depends on colour alone.
 */
export default function PerformanceTag({ band, className = '' }) {
  return (
    <span className={`perf-tag perf-tag--${band} ${className}`.trim()}>
      {PERFORMANCE_LABELS[band] || band}
    </span>
  );
}
