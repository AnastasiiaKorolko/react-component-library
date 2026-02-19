import React, { useEffect } from 'react';
import styles from './Toast.module.css';
import type { ToastProps } from './Toast.types';
import { AiOutlineClose } from 'react-icons/ai';

export const Toast: React.FC<ToastProps> = ({
  message,
  type = 'info',
  duration = 3000,
  onClose
}) => {
  useEffect(() => {
    if (!onClose) return;
  
    const timer = setTimeout(onClose, duration);
  
    return () => clearTimeout(timer);
  }, [duration, onClose]);
  

  return (
    <div className={`${styles.toast} ${styles[type]}`}>
      <span>{message}</span>
      {onClose && (
        <button className={styles.close} onClick={onClose}>
          <AiOutlineClose />
        </button>
      )}
    </div>
  );
};
