import { useEffect } from "react";
import { useQuery } from "react-query";
import { fetchRegions } from '@/features/regions/api';
import { useRegionStore } from '@/features/regions/store';

export function useRegions() {
  const setRegions = useRegionStore((state) => state.setRegions);
  const query = useQuery(["regions"], fetchRegions);

  useEffect(() => {
    if (query.data) {
      setRegions(query.data);
    }
  }, [query.data, setRegions]);

  return query;
}
