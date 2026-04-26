const ErrorMessage: React.FC = () => {
  return (
    <div className="error">
      <h1 className="error__header">Упс! Что-то пошло не так при загрузке пицц</h1>
      <p className="error__text">Попробуй обновить страницу или зайти позже</p>
      <p className="error__footer">Если и это не поможет — возможно, сервер ушёл перекусить</p>
    </div>
  );
};

export default ErrorMessage;
