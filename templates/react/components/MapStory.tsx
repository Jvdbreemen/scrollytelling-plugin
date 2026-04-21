"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * MapStory — sticky Mapbox map that flies between locations per beat.
 * Requires mapbox-gl and a token. Pass token via props.
 *
 * Install:
 *   npm i mapbox-gl
 *   npm i -D @types/mapbox-gl
 *
 * Expects Beat.location: { lng, lat, zoom?, pitch?, bearing? }
 */

export interface MapBeat {
  id: string;
  text: string;
  location: {
    lng: number;
    lat: number;
    zoom?: number;
    pitch?: number;
    bearing?: number;
  };
  title?: string;
}

interface Props {
  beats: MapBeat[];
  mapboxToken: string;
  mapStyle?: string;
  initialCenter?: [number, number];
  className?: string;
}

export function MapStory({
  beats,
  mapboxToken,
  mapStyle = "mapbox://styles/mapbox/dark-v11",
  initialCenter,
  className = "",
}: Props) {
  const reduced = useReducedMotion();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const [active, setActive] = useState(0);
  const beatRefs = useRef<(HTMLElement | null)[]>([]);

  // Init map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    (async () => {
      const mapboxgl = (await import("mapbox-gl")).default;
      mapboxgl.accessToken = mapboxToken;

      const first = beats[0]?.location;
      mapRef.current = new mapboxgl.Map({
        container: mapContainerRef.current!,
        style: mapStyle,
        center: initialCenter ?? (first ? [first.lng, first.lat] : [0, 0]),
        zoom: first?.zoom ?? 10,
        pitch: first?.pitch ?? 0,
        bearing: first?.bearing ?? 0,
        interactive: false,
      });
    })();

    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [mapboxToken, mapStyle, initialCenter, beats]);

  // Observe beats
  useEffect(() => {
    if (reduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-index"));
            if (!Number.isNaN(idx)) setActive(idx);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    beatRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [reduced]);

  // Fly to active beat
  useEffect(() => {
    if (!mapRef.current) return;
    const loc = beats[active]?.location;
    if (!loc) return;

    mapRef.current.flyTo({
      center: [loc.lng, loc.lat],
      zoom: loc.zoom ?? 12,
      pitch: loc.pitch ?? 0,
      bearing: loc.bearing ?? 0,
      duration: 1500,
      essential: true,
    });
  }, [active, beats]);

  return (
    <section className={`scrolly scrolly--map ${className}`} data-scrolly>
      <div className="scrolly__sticky" aria-hidden="true">
        <div ref={mapContainerRef} className="scrolly__map" style={{ width: "100%", height: "100%" }} />
      </div>

      <div className="scrolly__beats">
        {beats.map((beat, i) => (
          <article
            key={beat.id}
            ref={(el) => { beatRefs.current[i] = el; }}
            data-index={i}
            data-active={i === active}
            className="scrolly__beat"
          >
            {beat.title && <h3 className="scrolly__beat-title">{beat.title}</h3>}
            <p className="scrolly__beat-text">{beat.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
