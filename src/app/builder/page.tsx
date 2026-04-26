// filepath: src/app/builder/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useApp } from '@/lib/context';
import ModuleBuilder from '@/components/builder/ModuleBuilder';
import { useRouter } from 'next/navigation';

export default function BuilderPage() {
  const { userState } = useApp();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Redirect to home if no profile (not onboarded)
  if (!userState.profile) {
    router.push('/');
    return null;
  }

  return <ModuleBuilder />;
}