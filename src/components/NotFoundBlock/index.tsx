import React from 'react';

import styles from './NotFoundBlock.module.scss';

const NotFoundBlock: React.FC = () => {
  return (
    <div className={styles.root}>
      <h1>
        <span>Упс</span>
        <br />
        Ничего не найдено
      </h1>
      <p>К сожалению по вашему запросу ничего не найдено</p>
    </div>
  );
};

export default NotFoundBlock;
