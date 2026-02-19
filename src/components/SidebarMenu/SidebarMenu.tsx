import React, { useState } from 'react';
import styles from './SidebarMenu.module.css';
import type { SidebarMenuProps } from './SidebarMenu.types';

export const SidebarMenu: React.FC<SidebarMenuProps> = ({
  isOpen,
  items,
  onClose
}) => {
  return (
    <>
      {isOpen && <div className={styles.backdrop} onClick={onClose}></div>}
      <div className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
        <ul>
          {items.map((item, idx) => (
            <li key={idx}>
              {item.label}
              {item.children && (
                <ul>
                  {item.children.map((child, cidx) => (
                    <li key={cidx}>{child.label}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
