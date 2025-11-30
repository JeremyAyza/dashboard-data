export enum DevicePlatform {
	Win32 = 'Windows',
	MacIntel = 'Mac',
	Linux = 'Linux',
	Android = 'Android',
	iPhone = 'iOS',
	Unknown = 'Unknown'
}

export enum Browser {
	Chrome = 'Chrome',
	Firefox = 'Firefox',
	Safari = 'Safari',
	Edge = 'Edge',
	IE = 'IE',
	Brave = 'Brave',
	Unknown = 'Unknown'
}

export const getDevicePlatform = (): DevicePlatform => {
	const platformInfo = navigator.platform

	switch (platformInfo) {
		case 'Win32':
			return DevicePlatform.Win32
		case 'MacIntel':
			return DevicePlatform.MacIntel
		case 'Linux':
			return DevicePlatform.Linux
		case 'Android':
			return DevicePlatform.Android
		case 'iPhone':
			return DevicePlatform.iPhone
		default:
			return DevicePlatform.Unknown
	}
}

export const getBrowser = (): Browser => {
	const userAgent = navigator.userAgent.toLowerCase()
	const nav = navigator as Navigator & { brave?: unknown }

	if (nav?.brave) {
		return Browser.Brave
	}

	if (userAgent.includes('chrome')) {
		return Browser.Chrome
	}
	if (userAgent.includes('firefox')) {
		return Browser.Firefox
	}
	if (userAgent.includes('safari')) {
		return Browser.Safari
	}
	if (userAgent.includes('edg')) {
		return Browser.Edge
	}
	if (userAgent.includes('trident') || userAgent.includes('msie')) {
		return Browser.IE
	}
	return Browser.Unknown
}
