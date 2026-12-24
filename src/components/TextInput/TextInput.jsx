import styles from "./TextInput.module.css";

function TextInput({ value, onChange, hasError }) {
  return (
    <div className={styles.inputWrapper}>
      <textarea
        id="text-input"
        aria-label="Enter your text"
        className={`${styles.textarea} ${hasError ? styles.error : ""}`}
        value={value}
        onChange={onChange}
        placeholder="Start typing here… (or paste your text)"></textarea>
    </div>
  );
}

export default TextInput;
