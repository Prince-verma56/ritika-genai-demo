import { useEffect } from "react";
import { useQuery } from "react-query";
import { fetchLayers } from "../services/layers";
import { useLayerStore } from "../stores/layerStore";

export function useLayers(region?: string, year?: number) {
  const setLayers = useLayerStore((state) => state.setLayers);
  const query = useQuery(["layers", region, year], () => fetchLayers(region ?? "", year ?? 2024), {
    enabled: Boolean(region)
  });

  useEffect(() => {
    if (query.data) {
      setLayers(query.data);
    }
  }, [query.data, setLayers]);

  return query;
}
