import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { PRODUCTS, type Product } from '../data/products';
import { isSupabaseConfigured } from '../lib/supabase';
import { fetchSkillsFromSupabase } from '../services/skillsService';

export type SkillsSource = 'local' | 'supabase';

interface SkillsContextValue {
  skills: Product[];
  source: SkillsSource;
  loading: boolean;
  error: string | null;
  refreshSkills: () => Promise<void>;
  getSkillBySlug: (slug: string) => Product | undefined;
  getRelatedSkills: (currentSlug: string) => Product[];
}

const SkillsContext = createContext<SkillsContextValue | undefined>(undefined);

export function SkillsProvider({ children }: { children: React.ReactNode }) {
  const [skills, setSkills] = useState<Product[]>(PRODUCTS);
  const [source, setSource] = useState<SkillsSource>('local');
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);
  const [error, setError] = useState<string | null>(null);

  const refreshSkills = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setSkills(PRODUCTS);
      setSource('local');
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    try {
      const remoteSkills = await fetchSkillsFromSupabase();
      if (remoteSkills.length > 0) {
        setSkills(remoteSkills);
        setSource('supabase');
      } else {
        setSkills(PRODUCTS);
        setSource('local');
      }
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load skills from Supabase');
      setSkills(PRODUCTS);
      setSource('local');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSkills();
  }, [refreshSkills]);

  const getSkillBySlug = useCallback(
    (slug: string) => skills.find((item) => item.slug === slug),
    [skills]
  );

  const getRelatedSkills = useCallback(
    (currentSlug: string) => skills.filter((item) => item.slug !== currentSlug),
    [skills]
  );

  return (
    <SkillsContext.Provider
      value={{
        skills,
        source,
        loading,
        error,
        refreshSkills,
        getSkillBySlug,
        getRelatedSkills,
      }}
    >
      {children}
    </SkillsContext.Provider>
  );
}

export function useSkills() {
  const ctx = useContext(SkillsContext);
  if (!ctx) {
    throw new Error('useSkills must be used inside SkillsProvider');
  }
  return ctx;
}
