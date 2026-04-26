"use client";

import { useEffect, useRef } from "react";

interface MapPickerProps {
    center: [number, number];
    onLocationChange: (lat: number, lon: number, label: string) => void;
}

export default function MapPicker({
    center,
    onLocationChange,
}: MapPickerProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const mapRef = useRef<ReturnType<(typeof import("leaflet"))["map"]> | null>(
        null,
    );
    const markerRef = useRef<ReturnType<
        (typeof import("leaflet"))["marker"]
    > | null>(null);
    const initializedRef = useRef(false);
    const onLocationChangeRef = useRef(onLocationChange);

    useEffect(() => {
        onLocationChangeRef.current = onLocationChange;
    }, [onLocationChange]);

    useEffect(() => {
        if (!containerRef.current || initializedRef.current) return;
        initializedRef.current = true;

        let destroyed = false;

        const init = async () => {
            const L = (await import("leaflet")).default;
            await import("leaflet/dist/leaflet.css");

            if (destroyed || !containerRef.current) return;

            const icon = L.divIcon({
                className: "",
                html: `<div style="width:36px;height:44px;display:flex;flex-direction:column;align-items:center;filter:drop-shadow(0 4px 12px rgba(153,53,86,0.5))">
                    <div style="width:34px;height:34px;background:linear-gradient(135deg,#993556,#c0415e);border-radius:50% 50% 50% 0;transform:rotate(-45deg);display:flex;align-items:center;justify-content:center;border:3px solid white;">
                        <div style="width:9px;height:9px;background:white;border-radius:50%;transform:rotate(45deg)"></div>
                    </div>
                </div>`,
                iconSize: [36, 44],
                iconAnchor: [18, 44],
            });

            const map = L.map(containerRef.current!, {
                center,
                zoom: 16,
                zoomControl: false,
            });

            L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
                attribution: "© OpenStreetMap",
                maxZoom: 19,
            }).addTo(map);

            L.control.zoom({ position: "bottomright" }).addTo(map);

            const marker = L.marker(center, { icon, draggable: true }).addTo(
                map,
            );

            const reverseGeocode = async (
                lat: number,
                lon: number,
            ): Promise<string> => {
                try {
                    const res = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&addressdetails=1`,
                        { headers: { "Accept-Language": "uz,ru;q=0.9" } },
                    );
                    const data = await res.json();
                    const addr = data.address || {};
                    const parts = [
                        addr.road,
                        addr.suburb,
                        addr.city || addr.town || addr.village,
                    ].filter(Boolean);
                    return parts.length > 0
                        ? parts.join(", ")
                        : data.display_name
                              ?.split(",")
                              .slice(0, 3)
                              .join(", ")
                              .trim() || `${lat.toFixed(5)}, ${lon.toFixed(5)}`;
                } catch {
                    return `${lat.toFixed(5)}, ${lon.toFixed(5)}`;
                }
            };

            marker.on("dragend", async () => {
                const pos = marker.getLatLng();
                const label = await reverseGeocode(pos.lat, pos.lng);
                onLocationChangeRef.current(pos.lat, pos.lng, label);
            });

            map.on(
                "click",
                async (e: { latlng: { lat: number; lng: number } }) => {
                    marker.setLatLng([e.latlng.lat, e.latlng.lng]);
                    const label = await reverseGeocode(
                        e.latlng.lat,
                        e.latlng.lng,
                    );
                    onLocationChangeRef.current(
                        e.latlng.lat,
                        e.latlng.lng,
                        label,
                    );
                },
            );

            if (!destroyed) {
                mapRef.current = map;
                markerRef.current = marker;
            } else {
                map.remove();
            }
        };

        init();

        return () => {
            destroyed = true;
            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
                markerRef.current = null;
            }
            initializedRef.current = false;
        };
    }, []);

    useEffect(() => {
        if (!mapRef.current || !markerRef.current) return;
        markerRef.current.setLatLng(center);
        mapRef.current.setView(center, 16, { animate: true });
    }, [center]);

    return <div ref={containerRef} style={{ width: "100%", height: "100%" }} />;
}
