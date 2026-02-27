import React from 'react';
import styles from './styles.module.scss';
import { Link } from 'react-router-dom';

export const News = (news) => {
  return (
    <Link to={`/news/${news.id}`}>
      <div className={styles.news}>
        <div className={styles.newsOne}>
          <img alt={news.title} src={news.image} />
          <div className={styles.text}>
            <h2>{news.title}</h2>
            <p className={styles.opacityText}>{news.text}</p>
          </div>
          <p>{news.date}</p>
        </div>
      </div>
    </Link>
  );
};
