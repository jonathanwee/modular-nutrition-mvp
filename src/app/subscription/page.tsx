// filepath: src/app/subscription/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useApp } from '@/lib/context';
import SubscriptionDashboard from '@/components/subscription/SubscriptionDashboard';
import { useRouter } from 'next/navigation';

export default function SubscriptionPage() {
  const { userState } = useApp();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !userState.profile) {
      router.push('/');
    }
  }, [mounted, userState.profile, router]);

  if (!mounted || !userState.profile) return null;

  return <SubscriptionDashboard onBack={() => router.push('/')} />;
}