import React from 'react';
import styles from './styles.module.scss';

export const Button = ({ text, variant, click }) => {
  return (
    <button type="submit" onClick={click} className={variant === 'white' ? styles.whiteColor : ''}>
      {text}
    </button>
  );
};
