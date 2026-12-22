# 나의 학습 노트

배운 내용을 등록하고, 보고, 고치고, 지우는 웹사이트

## 데이터: 노트(items)
- id: 노트 번호
- title: 제목
- content: 내용
- category: 분류
- created_at: 작성 시각

배포 주소: https://my-notes-21d7.vercel.app/


## 기술 스택
React, Vite, React Router, Supabase, Vercel

## 실행 방법
1. `npm install`
2. 프로젝트 맨 위 폴더에 `.env`를 만들고 값을 넣기
   ```
   VITE_SUPABASE_URL=
   VITE_SUPABASE_PUBLISHABLE_KEY=
   ```
3. `npm run dev`