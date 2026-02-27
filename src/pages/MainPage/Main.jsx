import styles from './styles.module.scss';
import { News } from '../../Components/News/News';

export const Main = ({ news, loading }) => {
  return (
    <div className={styles.content}>
      {loading ? (
        <h2>Загрузка...</h2>
      ) : (
        <div className={styles.main}>
          <h1>Новости</h1>
          <div className={styles.news}>
            {news.map((news) => (
              <News key={news.title} {...news} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
