import { useEffect, useState } from 'react';

import { ADMIN_PASSWORD } from '@/Constants/Auth';
import { isAdminUnlocked, unlockAdminPages } from '@/Utils/AdminLock';

export function PasswordGate({ children }) {
  const [isUnlocked, setIsUnlocked] = useState(isAdminUnlocked);
  const [password, setPassword] = useState('');

  // the browser's back button can restore an unlocked page from its cache
  // without re-running this component, so re-check the lock when that happens
  useEffect(() => {
    const onPageShow = (e) => {
      if (e.persisted) {
        setIsUnlocked(isAdminUnlocked());
        setPassword('');
      }
    };
    window.addEventListener('pageshow', onPageShow);
    return () => window.removeEventListener('pageshow', onPageShow);
  }, []);

  if (isUnlocked) {
    return children;
  }

  const submit = (e) => {
    e.preventDefault();

    if (password === ADMIN_PASSWORD) {
      unlockAdminPages();
      setIsUnlocked(true);
      return;
    }

    window.location.href = '/';
  };

  return (
    <section className="w-9/12 my-8 mx-auto text-lg lg:text-xl lg:w-1/2">
      <form className="grid grid-cols-1 gap-4" onSubmit={submit}>
        <label htmlFor="adminPassword">Password:</label>
        <input
          autoFocus
          className="p-2"
          id="adminPassword"
          type="password"
          value={password}
          onChange={(e) => setPassword(e?.target?.value)}
        />
        <button className="p-2 bg-gray-200" type="submit">Enter</button>
      </form>
    </section>
  );
}

export default PasswordGate;
