import { useState } from 'react';
import Button from './Button';
import Input from './Input';

const emptyValues = { title: '', category: '', content: '' };

// 문제가 있는 칸만 메시지를 담아 돌려주기
const validate = (values) => {
  const errors = {};
  if (!values.title.trim()) errors.title = '제목을 입력해 주세요.';
  else if (values.title.trim().length > 50) errors.title = '제목은 50자까지 쓸 수 있습니다.';
  if (!values.content.trim()) errors.content = '내용을 입력해 주세요.';
  return errors;
};

function ItemForm({ initialValues = emptyValues, submitText = '저장', onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: '' }); // 다시 입력하면 그 칸의 에러 지우기
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const newErrors = validate(values);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      await onSubmit(values);
    } catch (error) {
      console.error(error);
      setSubmitError('저장하지 못했습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.');
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Input id="title" name="title" label="제목 (필수)" value={values.title} onChange={handleChange} error={errors.title} />
      <Input id="category" name="category" label="분류 (비우면 '기타')" value={values.category} onChange={handleChange} />
      <Input id="content" name="content" label="내용 (필수)" multiline rows={6} value={values.content} onChange={handleChange} error={errors.content} />
      <section className="preview">
        <h2>미리보기</h2>
        <strong>{values.title || '제목이 여기에 보입니다'}</strong>
        <p className="note-content">{values.content || '내용이 여기에 보입니다'}</p>
      </section>
      {submitError && <p className="field-error" role="alert">{submitError}</p>}
      <Button type="submit" disabled={submitting}>
        {submitting ? '저장 중...' : submitText}
      </Button>
    </form>
  );
}

export default ItemForm;