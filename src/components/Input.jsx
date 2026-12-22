function Input({ id, label, error, multiline = false, ...rest }) {
  const Tag = multiline ? 'textarea' : 'input';

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Tag id={id} aria-describedby={`${id}-error`} {...rest} />
      <p className="field-error" id={`${id}-error`}>{error}</p>
    </div>
  );
}

export default Input;