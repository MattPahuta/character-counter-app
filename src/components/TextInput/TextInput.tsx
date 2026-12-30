import styles from "./TextInput.module.css";
import type { ChangeEvent } from "react";

interface TextInputProps {
  value: string;
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  hasError: boolean;
}

function TextInput({ value, onChange, hasError }: TextInputProps) {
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
