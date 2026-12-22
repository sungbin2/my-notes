import Button from './Button';

function ErrorState({ message = '불러오지 못했습니다.', onRetry }) {
  return (
    <div className="state" role="alert">
      <p>{message}</p>
      {onRetry && <Button onClick={onRetry}>다시 시도</Button>}
    </div>
  );
}

export default ErrorState;