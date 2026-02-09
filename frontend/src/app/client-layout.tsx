'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HomeIcon, UserIcon, ClipboardDocumentListIcon } from '@heroicons/react/24/outline';
import ThemeToggle from '@/components/ThemeToggle';

interface ClientLayoutProps {
  children: React.ReactNode;
}

export default function ClientLayout({ children }: ClientLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Navigation items defined in the client component
  const navItems = [
    { name: 'Home', href: '/', icon: HomeIcon },
    { name: 'Todos', href: '/todos', icon: ClipboardDocumentListIcon },
    { name: 'Profile', href: '/profile', icon: UserIcon },
  ];

  return (
    <>
      <main>
        {children}
      </main>
    </>
  );
}