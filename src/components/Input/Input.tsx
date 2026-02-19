import React, { useState, forwardRef } from 'react';
import styles from './Input.module.css';
import type { InputProps } from './Input.types'
import { AiOutlineEye, AiOutlineEyeInvisible, AiOutlineClose } from 'react-icons/ai';

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ type = 'text', clearable = false, value, onChange, placeholder }, ref) => {
    const [isVisible, setIsVisible] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.(e.target.value);
    };

    const handleClear = () => {
      onChange?.('');
    };

    const inputType =
      type === 'password' ? (isVisible ? 'text' : 'password') : type;

    return (
      <div className={styles.wrapper}>
        <input
          ref={ref}
          type={inputType}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className={styles.input}
        />
        {type === 'password' && (
          <button
            type="button"
            className={styles.toggle}
            onClick={() => setIsVisible(!isVisible)}
          >
            {isVisible ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
          </button>
        )}
        {clearable && value && (
          <button type="button" className={styles.clear} onClick={handleClear}>
            <AiOutlineClose />
          </button>
        )}
      </div>
    );
  }
);
