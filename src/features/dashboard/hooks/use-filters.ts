'use client'

import { useState, useCallback } from 'react'
import type { DateRange } from 'react-day-picker'

export interface FilterState {
	categoria: string
	distrito: string
	marca: string
	corte: string
	pez: string
	preparacion: string
	dateRange: DateRange | undefined
}

const initialFilters: FilterState = {
	categoria: '',
	distrito: '',
	marca: '',
	corte: '',
	pez: '',
	preparacion: '',
	dateRange: undefined
}

export function useFilters() {
	const [filters, setFilters] = useState<FilterState>(initialFilters)

	const updateFilter = useCallback((key: keyof FilterState, value: any) => {
		setFilters((prev) => ({
			...prev,
			[key]: value
		}))
	}, [])

	const clearFilter = useCallback((key: keyof FilterState) => {
		setFilters((prev) => ({
			...prev,
			[key]: key === 'dateRange' ? undefined : ''
		}))
	}, [])

	const clearAllFilters = useCallback(() => {
		setFilters(initialFilters)
	}, [])

	const getActiveFilters = useCallback(() => {
		const active: Array<{
			key: keyof FilterState
			label: string
			value: string
		}> = []

		if (filters.categoria)
			active.push({
				key: 'categoria',
				label: 'Categoría',
				value: filters.categoria
			})
		if (filters.distrito)
			active.push({
				key: 'distrito',
				label: 'Distrito',
				value: filters.distrito
			})
		if (filters.marca)
			active.push({ key: 'marca', label: 'Marca', value: filters.marca })
		if (filters.corte)
			active.push({ key: 'corte', label: 'Corte', value: filters.corte })
		if (filters.pez)
			active.push({ key: 'pez', label: 'Pez', value: filters.pez })
		if (filters.preparacion)
			active.push({
				key: 'preparacion',
				label: 'Preparación',
				value: filters.preparacion
			})

		return active
	}, [filters])

	const hasActiveFilters = useCallback(() => {
		return getActiveFilters().length > 0 || filters.dateRange !== undefined
	}, [getActiveFilters, filters.dateRange])

	return {
		filters,
		updateFilter,
		clearFilter,
		clearAllFilters,
		getActiveFilters,
		hasActiveFilters
	}
}
