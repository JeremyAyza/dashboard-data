// src/config/env.ts

function getEnvVar(key: string, required = true): string {
	const value = import.meta.env[key as keyof ImportMetaEnv]

	if (required && !value) {
		throw new Error(`Missing required environment variable: ${key}`)
	}

	return value || ''
}

export const ENV = {
	IS_DEV: getEnvVar('MODE') === 'development'
}
