import React, { use } from 'react';
import SongWrapper from '../../../components/PageWrappers';

interface Props {
  params: Promise<{ songId: string }>;
}

export default function SongPage({ params }: Props) {
  const { songId } = use(params);
  
  return (
    <main>
      <SongWrapper view="song" songId={songId} />
    </main>
  );
}
