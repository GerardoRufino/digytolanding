'use client'

import { useEffect, useRef } from 'react'
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './WorldMap.module.css'

gsap.registerPlugin(ScrollTrigger)

const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

// Zero-padded ISO 3166-1 numeric codes (world-atlas format)
const GREEN_IDS = new Set([
    '840', // USA
    '484', // México
    '320', // Guatemala
    '084', // Belice
    '340', // Honduras
    '222', // El Salvador
    '558', // Nicaragua
    '188', // Costa Rica
    '591', // Panamá
    '170', // Colombia
    '862', // Venezuela
    '218', // Ecuador
    '604', // Perú
    '068', // Bolivia
    '076', // Brasil
    '600', // Paraguay
    '858', // Uruguay
    '032', // Argentina
    '152', // Chile
])

const CYAN_IDS = new Set([
    '724', // España
    '380', // Italia
    '620', // Portugal
    '250', // Francia
    '392', // Japón
])

// Countries appear in this order during the intro animation
const ANIMATION_ORDER = [
    // Americas (top → bottom)
    '840',
    '484',
    '320',
    '222',
    '340',
    '558',
    '188',
    '591',
    '170',
    '862',
    '218',
    '604',
    '068',
    '076',
    '600',
    '858',
    '032',
    '152',
    // Europe + Japan
    '620',
    '724',
    '250',
    '380',
    '392',
]

const MARKERS: { coords: [number, number]; label: string }[] = [
    { coords: [-95.0, 37.0], label: 'USA' },
    { coords: [-102.5, 23.6], label: 'México' },
    { coords: [-90.5, 15.8], label: 'Guatemala' },
    { coords: [-88.9, 13.8], label: 'El Salvador' },
    { coords: [-86.2, 14.1], label: 'Honduras' },
    { coords: [-85.2, 12.9], label: 'Nicaragua' },
    { coords: [-84.0, 9.9], label: 'Costa Rica' },
    { coords: [-79.5, 8.4], label: 'Panamá' },
    { coords: [-74.1, 4.6], label: 'Colombia' },
    { coords: [-66.6, 7.1], label: 'Venezuela' },
    { coords: [-78.2, -1.8], label: 'Ecuador' },
    { coords: [-75.0, -9.2], label: 'Perú' },
    { coords: [-65.2, -16.4], label: 'Bolivia' },
    { coords: [-51.9, -14.2], label: 'Brasil' },
    { coords: [-71.0, -33.5], label: 'Chile' },
    { coords: [-64.0, -34.6], label: 'Argentina' },
    { coords: [-3.7, 40.4], label: 'España' },
    { coords: [12.5, 41.9], label: 'Italia' },
    { coords: [138.3, 36.2], label: 'Japón' },
]

/** Normalise geo.id to 3-digit zero-padded string ("32" → "032") */
function padGeoId(id: string | number | undefined): string {
    return String(Number(String(id ?? 0))).padStart(3, '0')
}

export default function WorldMap() {
    const mapRef = useRef<HTMLDivElement>(null)
    const markerRefs = useRef<(SVGGElement | null)[]>([])

    useEffect(() => {
        if (!mapRef.current) return

        // Hide all pins initially
        markerRefs.current.forEach((m) => {
            if (m) gsap.set(m, { scale: 0, opacity: 0, svgOrigin: '0 0' })
        })

        const tl = gsap.timeline({
            paused: true,
            scrollTrigger: {
                trigger: mapRef.current,
                start: 'top 80%',
                once: true,
                onEnter: () => tl.play(),
            },
        })

        // Sequentially light up each country
        ANIMATION_ORDER.forEach((id, i) => {
            const fill = GREEN_IDS.has(id) ? '#86efac' : '#67e8f9'
            tl.call(
                () => {
                    const el = mapRef.current?.querySelector(`.geo-${id}`)
                    if (el) gsap.to(el, { attr: { fill }, duration: 0.45, ease: 'power2.out' })
                },
                [],
                i * 0.1,
            )
        })

        // Drop pins one by one after countries finish
        const markersStart = ANIMATION_ORDER.length * 0.1 + 0.3
        markerRefs.current.forEach((m, i) => {
            if (m)
                tl.to(
                    m,
                    {
                        scale: 1,
                        opacity: 1,
                        duration: 0.45,
                        ease: 'back.out(2.2)',
                        svgOrigin: '0 0',
                    },
                    markersStart + i * 0.07,
                )
        })

        return () => {
            tl.scrollTrigger?.kill()
            tl.kill()
        }
    }, [])

    return (
        <div ref={mapRef} className={styles.worldMap}>
            <ComposableMap
                projection="geoEqualEarth"
                projectionConfig={{ scale: 190, center: [0, 0] as [number, number] }}
                style={{ width: '100%', height: 'auto', display: 'block' }}
            >
                {/* Countries */}
                <Geographies geography={GEO_URL}>
                    {({ geographies }) =>
                        geographies.map((geo) => (
                            <Geography
                                key={geo.rsmKey}
                                geography={geo}
                                className={`geo-${padGeoId(geo.id as string | number | undefined)}`}
                                fill="#b8c9e6"
                                stroke="#e8edf8"
                                strokeWidth={0.4}
                                style={{
                                    default: { outline: 'none' },
                                    hover: { outline: 'none', cursor: 'default' },
                                    pressed: { outline: 'none' },
                                }}
                            />
                        ))
                    }
                </Geographies>

                {/* Red pins */}
                {MARKERS.map((marker, i) => (
                    <Marker key={marker.label} coordinates={marker.coords}>
                        <g
                            ref={(el) => {
                                markerRefs.current[i] = el
                            }}
                        >
                            {/* Teardrop pin — tip at (0, 0) */}
                            <path
                                d="M 0,-20 C -3.87,-20 -7,-16.87 -7,-13 C -7,-7.75 0,0 0,0 S 7,-7.75 7,-13 C 7,-16.87 3.87,-20 0,-20 Z"
                                fill="#ef4444"
                                stroke="white"
                                strokeWidth={1.2}
                            />
                            <circle cx={0} cy={-13} r={2.8} fill="white" />
                        </g>
                    </Marker>
                ))}
            </ComposableMap>
        </div>
    )
}
