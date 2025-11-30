export const hashString = (input: string): string => {
	let hash = 0
	if (input.length === 0) {
		return hash.toString()
	}
	for (let i = 0; i < input.length; i++) {
		const char = input.charCodeAt(i)
		hash = (hash << 5) - hash + char
		hash = hash & hash // Convierte a un entero de 32 bits
	}
	return hash.toString()
}

export const getUniqueDeviceId = (): string => {
	const platform = navigator.platform
	const userAgent = navigator.userAgent
	const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone

	const uniqueString = `${platform}-${userAgent}-${timeZone}`

	// Puedes aplicar alguna función de hash si deseas un identificador más corto
	const uniqueId = hashString(uniqueString)

	return uniqueId
}
