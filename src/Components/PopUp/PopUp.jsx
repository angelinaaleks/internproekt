import React from 'react';
import styles from './styles.module.scss';
import { Button } from '../Button/Button';
import { IMaskInput } from 'react-imask';

export const PopUp = ({ onClose }) => {
  const [nameUser, setNameUser] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [agree, setAgree] = React.useState(false);
  const [sub, setSub] = React.useState(false);
  const [errors, setErrors] = React.useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    setSub(true);

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      console.log(nameUser, phone, email, agree);
      setNameUser('');
      setPhone('');
      setEmail('');
      setAgree(false);
    }
  };

  const re =
    /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;

  const validate = () => {
    const newErrors = {};
    if (!nameUser.trim()) newErrors.nameUser = 'Введите имя';
    if (!phone.trim()) newErrors.phone = 'Введите телефон';
    if (!email.trim()) {
      newErrors.email = 'Введите email';
    } else if (!re.test(email)) {
      newErrors.email = 'Некорректный email';
    }
    if (agree === false) newErrors.agree = 'Предоставьте согласие';

    return newErrors;
  };

  return (
    <div className={styles.popUp}>
      <div className={styles.popUpContent}>
        <h2>
          Связаться с нами
          <span>
            <img onClick={onClose} alt="close" src="/img/close.png" />
          </span>
        </h2>
        <form onSubmit={console.log({ errors })}>
          <div className={styles.data}>
            <input
              type="text"
              placeholder="Имя"
              value={nameUser}
              onChange={(e) => setNameUser(e.target.value)}></input>
            {errors.nameUser && sub === true && <p className={styles.ColorP}>{errors.nameUser}</p>}
            <IMaskInput
              mask={'+7 (000) 000-00-00'}
              type="tel"
              placeholder="Телефон"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}></IMaskInput>
            {errors.phone && sub === true && <p className={styles.ColorP}>{errors.phone}</p>}
            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}></input>
            {errors.email && <p className={styles.ColorP}>{errors.email}</p>}
          </div>
          <div className={styles.chek}>
            <input
              className={styles.chekInput}
              type="checkbox"
              checked={agree}
              onChange={() => setAgree(!agree)}></input>
            <span className="caption">Я согласен (-а) на обработку персональных данных</span>
            {errors.agree && sub === true && <p className={styles.ColorP}>{errors.agree}</p>}
          </div>
          <div>
            <Button click={handleSubmit} text="Отправить" variant="black" />
          </div>
        </form>
        {sub && <h4>Данные отправлены</h4>}
      </div>
    </div>
  );
};
