import React from 'react';
import styles from './styles.module.scss';
import { useParams } from 'react-router-dom';

export const Details = ({ news, loading }) => {
  const { id } = useParams();

  const paragraphContent = (text) => {
    const paragraphs = text.split('\n');
    return paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>);
  };

  const currentNews = news.find((item) => item.id === Number(id));

  return (
    <div className={styles.details}>
      {loading ? (
        <h2>Загрузка...</h2>
      ) : (
        <div className={styles.detailsNews}>
          <div>
            <img alt="details" src={currentNews.image} />
          </div>
          <div className={styles.detailsContent}>
            <div className={styles.titleData}>
              <h1>{currentNews.title}</h1>
              <p>{currentNews.date}</p>
            </div>
            <div className={styles.content}>
              <h3>{currentNews.content[0]}</h3>
              <p>{currentNews.content[1]}</p>
              {paragraphContent(currentNews.content[1])}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
