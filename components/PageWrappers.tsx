'use client'

import React from 'react';
import { useRouter } from 'next/navigation';
import { LandingPage } from './LandingPage';
import { CreateSurvey } from './CreateSurvey';
import { SongPlayer } from './SongPlayer';
import { SuccessPage } from './SuccessPage';

export default function PageWrappers({ view, songId }: { view: 'home' | 'create' | 'success' | 'song', songId?: string }) {
  const router = useRouter();

  const navigate = (path: string) => {
    try {
      // Use path segments without leading slash (consistent with older behavior)
      if (path === 'home') return router.push('/');
      if (path === 'demo') return router.push('/#song/demo');
      router.push(`/${path}`);
    } catch (e) {
      console.warn('Navigation blocked:', e);
    }
  };

  if (view === 'home') return <LandingPage navigate={navigate} />;
  if (view === 'create') return <CreateSurvey navigate={navigate} />;
  if (view === 'success') return <SuccessPage navigate={navigate} />;
  if (view === 'song') return <SongPlayer songId={songId} navigate={navigate} />;

  return null;
}
