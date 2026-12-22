import { useEffect, useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';

function Layout() {
  const [notice, setNotice] = useState('');

  // 알림이 생기면 3초 뒤에 지우기
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 3000);
    return () => clearTimeout(timer);
  }, [notice]);

  return (
    <>
      <header className="header">
        <nav className="nav">
          <NavLink to="/" end>홈</NavLink>
          <NavLink to="/items" end>노트 목록</NavLink>
          <NavLink to="/items/new">새 노트</NavLink>
        </nav>
      </header>
      <main className="main">
        <Outlet context={{ showNotice: setNotice }} />
      </main>
      <div role="status">
        {notice && <p className="notice">{notice}</p>}
      </div>
    </>
  );
}

export default Layout;