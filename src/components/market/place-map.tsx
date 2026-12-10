import { useEffect, useRef } from "react";
import type { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";

export type MapPin = {
  id: string;
  lat: number;
  lng: number;
  zoom?: number;
  title: string;
  subtitle: string;
};

export function PlaceMap({
  pins,
  onPick,
  className = "h-72",
}: {
  pins: MapPin[];
  onPick?: (id: string) => void;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const pick = useRef(onPick);
  pick.current = onPick;
  const sig = pins.map((pin) => `${pin.id}:${pin.lat}:${pin.lng}:${pin.zoom ?? ""}`).join("|");

  useEffect(() => {
    const el = ref.current;
    if (!el || pins.length === 0) return;
    let map: LeafletMap | undefined;
    let dead = false;

    void (async () => {
      const mod = await import("leaflet");
      const clustered = await import("leaflet.markercluster");
      const L = mod.default ?? mod;
      if (dead || !ref.current) return;
      const node = ref.current;
      if ("_leaflet_id" in node) return;

      map = L.map(node, { scrollWheelZoom: false, zoomControl: true });
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
        {
          attribution: "© Esri",
          maxZoom: 19,
        },
      ).addTo(map);

      const iconFor = () =>
        L.divIcon({
          className: "tk-pin",
          html: '<span class="tk-pin-dot"></span>',
          iconSize: [22, 22],
          iconAnchor: [11, 11],
        });
      const markers = pins.map((pin) => {
        const marker = L.marker([pin.lat, pin.lng], { icon: iconFor(), title: pin.title });
        marker.bindTooltip(`${pin.title} — ${pin.subtitle}`, { direction: "top", offset: [0, -8] });
        marker.on("click", () => pick.current?.(pin.id));
        return marker;
      });

      if (pins.length === 1) {
        markers[0].addTo(map);
        map.setView([pins[0].lat, pins[0].lng], pins[0].zoom ?? 14);
      } else {
        const group = new clustered.MarkerClusterGroup({
          maxClusterRadius: 42,
          showCoverageOnHover: false,
          spiderfyOnMaxZoom: true,
          disableClusteringAtZoom: 15,
          iconCreateFunction: (cluster) =>
            L.divIcon({
              className: "tk-cluster-wrap",
              html: `<span class="tk-cluster">${cluster.getChildCount()}</span>`,
              iconSize: [36, 36],
              iconAnchor: [18, 18],
            }),
        });
        group.addLayers(markers);
        map.addLayer(group as never);
        map.fitBounds(
          pins.map((pin) => [pin.lat, pin.lng]),
          { padding: [28, 28], maxZoom: 13 },
        );
      }
      window.setTimeout(() => map?.invalidateSize(), 60);
    })();

    return () => {
      dead = true;
      map?.remove();
    };
  }, [sig]);

  return <div ref={ref} className={`place-map w-full overflow-hidden rounded-2xl ${className}`} />;
}
