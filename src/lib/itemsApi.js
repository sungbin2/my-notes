import { supabase } from './supabase';

// 폼에 입력한 값을 저장할 모양으로 정리하기
const toRow = (values) => ({
  title: values.title.trim(),
  category: values.category.trim() || '기타',
  content: values.content.trim(),
});

export async function createItem(values) {
  const { data, error } = await supabase
    .from('items')
    .insert(toRow(values))
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateItem(id, values) {
  const { data, error } = await supabase
    .from('items')
    .update(toRow(values))
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteItem(id) {
  const { error } = await supabase.from('items').delete().eq('id', id);
  if (error) throw error;
}