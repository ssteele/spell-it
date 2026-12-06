import { useState } from 'react';

import { ADMIN_PASSWORD } from '@/Constants/Auth';

const SESSION_KEY = 'state-admin-unlocked';

export function PasswordGate({ children }) {
  const [isUnlocked, setIsUnlocked] = useState(() => 'true' === sessionStorage.getItem(SESSION_KEY));
  const [password, setPassword] = useState('');

  if (isUnlocked) {
    return children;
  }

  const submit = (e) => {
    e.preventDefault();

    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, 'true');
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
