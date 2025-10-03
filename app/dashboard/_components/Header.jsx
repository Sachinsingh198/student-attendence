"use client";

import { useKindeBrowserClient } from '@kinde-oss/kinde-auth-nextjs';
import React from 'react';
import Image from 'next/image';

function Header() {
  const { user } = useKindeBrowserClient();

  return (
    <div className="p-4 shadow-sm border flex justify-end">
      <div>
        <Image
          src={user?.picture }
          width={50}
          height={50}
          alt="User Avatar"
          className="rounded-full"
        />
      </div>
    </div>
  );
}

export default Header;
