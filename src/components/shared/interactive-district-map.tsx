'use client'

import { TrendIndicator } from '@/components/shared/trend-indicator'
import { Card } from '@/components/ui/card'
import 'leaflet/dist/leaflet.css'
import { useEffect, useState } from 'react'
import {
	CircleMarker,
	MapContainer,
	Popup,
	TileLayer,
	useMap
} from 'react-leaflet'

// Global AI Node Locations
const nodeLocations = [
	{
		id: 1,
		name: 'San Francisco DC',
		lat: 37.7749,
		lng: -122.4194,
		participation: 95,
		stores: 2847,
		trend: 8.2
	},
	{
		id: 2,
		name: 'London DC',
		lat: 51.5074,
		lng: -0.1278,
		participation: 92,
		stores: 1820,
		trend: 6.5
	},
	{
		id: 3,
		name: 'Tokyo DC',
		lat: 35.6762,
		lng: 139.6503,
		participation: 88,
		stores: 2134,
		trend: 12.3
	},
	{
		id: 4,
		name: 'Singapore DC',
		lat: 1.3521,
		lng: 103.8198,
		participation: 85,
		stores: 1456,
		trend: 11.2
	},
	{
		id: 5,
		name: 'Frankfurt DC',
		lat: 50.1109,
		lng: 8.6821,
		participation: 90,
		stores: 1567,
		trend: 7.8
	},
	{
		id: 6,
		name: 'Sydney DC',
		lat: -33.8688,
		lng: 151.2093,
		participation: 82,
		stores: 987,
		trend: 5.6
	},
	{
		id: 7,
		name: 'São Paulo DC',
		lat: -23.5505,
		lng: -46.6333,
		participation: 78,
		stores: 876,
		trend: 4.1
	},
	{
		id: 8,
		name: 'Mumbai DC',
		lat: 19.0760,
		lng: 72.8777,
		participation: 81,
		stores: 1234,
		trend: 14.3
	},
	{
		id: 9,
		name: 'Dubai DC',
		lat: 25.2048,
		lng: 55.2708,
		participation: 76,
		stores: 678,
		trend: 9.4
	},
	{
		id: 10,
		name: 'Toronto DC',
		lat: 43.6532,
		lng: -79.3832,
		participation: 87,
		stores: 1123,
		trend: 6.9
	},
	{
		id: 11,
		name: 'Seoul DC',
		lat: 37.5665,
		lng: 126.9780,
		participation: 91,
		stores: 1789,
		trend: 10.5
	},
	{
		id: 12,
		name: 'Amsterdam DC',
		lat: 52.3676,
		lng: 4.9041,
		participation: 89,
		stores: 1345,
		trend: 7.2
	},
	{
		id: 13,
		name: 'Stockholm DC',
		lat: 59.3293,
		lng: 18.0686,
		participation: 84,
		stores: 567,
		trend: 5.8
	},
	{
		id: 14,
		name: 'Hong Kong DC',
		lat: 22.3193,
		lng: 114.1694,
		participation: 93,
		stores: 1923,
		trend: 11.7
	},
	{
		id: 15,
		name: 'Paris DC',
		lat: 48.8566,
		lng: 2.3522,
		participation: 86,
		stores: 1234,
		trend: 6.3
	}
]

// Component to adjust map view
function MapController() {
	const map = useMap()

	useEffect(() => {
		// Center on world view
		map.setView([20, 0], 2)
	}, [map])

	return null
}

interface InteractiveDistrictMapProps {
	onDistrictClick?: (districtId: number) => void
}

export function InteractiveDistrictMap({
	onDistrictClick
}: InteractiveDistrictMapProps) {
	const [hoveredDistrict, setHoveredDistrict] = useState<number | null>(null)

	// Calculate circle radius based on participation
	const getCircleRadius = (participation: number) => {
		return Math.max(8, participation / 5)
	}

	// Calculate color based on participation
	const getCircleColor = (participation: number) => {
		if (participation >= 90) return 'hsl(180, 70%, 50%)' // Cyan
		if (participation >= 80) return 'hsl(270, 70%, 60%)' // Purple
		if (participation >= 70) return 'hsl(150, 70%, 50%)' // Green
		return 'hsl(40, 70%, 50%)' // Orange
	}

	return (
		<Card className="p-0 overflow-hidden h-[500px] relative">
			<MapContainer
				center={[20, 0]}
				zoom={2}
				className="h-full w-full"
				zoomControl={true}
				scrollWheelZoom={true}
			>
				<MapController />

				{/* Dark map tiles */}
				<TileLayer
					attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
					url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
					className="map-tiles"
				/>

				{/* Node markers */}
				{nodeLocations.map((node) => (
					<CircleMarker
						key={node.id}
						center={[node.lat, node.lng]}
						radius={getCircleRadius(node.participation)}
						pathOptions={{
							fillColor: getCircleColor(node.participation),
							fillOpacity: hoveredDistrict === node.id ? 0.9 : 0.7,
							color: getCircleColor(node.participation),
							weight: hoveredDistrict === node.id ? 3 : 2,
							opacity: 1
						}}
						eventHandlers={{
							mouseover: () => setHoveredDistrict(node.id),
							mouseout: () => setHoveredDistrict(null),
							click: () => onDistrictClick?.(node.id)
						}}
					>
						<Popup>
							<div className="p-2 min-w-[200px]">
								<h3 className="font-semibold text-base mb-2">
									{node.name}
								</h3>
								<div className="space-y-1 text-sm">
									<div className="flex justify-between items-center">
										<span className="text-muted-foreground">Uptime:</span>
										<span className="font-medium">
											{node.participation}%
										</span>
									</div>
									<div className="flex justify-between items-center">
										<span className="text-muted-foreground">Active Nodes:</span>
										<span className="font-medium">{node.stores}</span>
									</div>
									<div className="flex justify-between items-center">
										<span className="text-muted-foreground">Growth:</span>
										<TrendIndicator
											value={String(node.trend)}
											type="positive"
										/>
									</div>
								</div>
							</div>
						</Popup>
					</CircleMarker>
				))}
			</MapContainer>

			{/* Legend */}
			<div className="absolute bottom-4 right-4 bg-background/95 backdrop-blur-sm border rounded-lg p-3 shadow-lg z-[1000]">
				<h4 className="text-xs font-semibold mb-2">Node Uptime</h4>
				<div className="space-y-1.5">
					<div className="flex items-center gap-2 text-xs">
						<div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'hsl(180, 70%, 50%)' }} />
						<span>≥ 90%</span>
					</div>
					<div className="flex items-center gap-2 text-xs">
						<div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'hsl(270, 70%, 60%)' }} />
						<span>80-89%</span>
					</div>
					<div className="flex items-center gap-2 text-xs">
						<div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'hsl(150, 70%, 50%)' }} />
						<span>70-79%</span>
					</div>
					<div className="flex items-center gap-2 text-xs">
						<div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'hsl(40, 70%, 50%)' }} />
						<span>{'< 70%'}</span>
					</div>
				</div>
			</div>

			{/* Custom styles */}
			<style>{`
        .leaflet-container {
          background: #0a0a0a;
        }
        .leaflet-popup-content-wrapper {
          border-radius: 8px;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
        }
        .leaflet-popup-tip {
          background: hsl(var(--background));
        }
      `}</style>
		</Card>
	)
}
