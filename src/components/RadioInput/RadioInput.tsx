import styles from './RadioInput.module.css';

interface RadioInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const RadioInput = ({ label, ...otherProps }: RadioInputProps) => {
  return (
    <label className={styles.radioLabel}>
      <input type="radio" {...otherProps} className={styles.radioInput} />
      <span className={styles.labelText}>{label}</span>
    </label>
  )
}