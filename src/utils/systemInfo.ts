// function to get system info
export default async function systemInfo(): Promise<{
  deviceOs: string
  browserVersion: string
  browserName: string
  sourceType: string
}> {
  let browserVersion: string = 'Unknown Version',
    browserName: string = 'Unknown Browser'
  const userAgent = window.navigator.userAgent
  const sourceType = 'Web'
  let deviceOs: string = 'Unknown OS'
  if (userAgent.search('Windows') !== -1) {
    deviceOs = 'Windows'
  } else if (userAgent.search('Mac') !== -1) {
    deviceOs = 'MacOS'
  } else if (userAgent.search('X11') !== -1 && !(deviceOs.search('Linux') !== -1)) {
    deviceOs = 'UNIX'
  } else if (userAgent.search('Linux') !== -1 && deviceOs.search('X11') !== -1) {
    deviceOs = 'Linux'
  }

  if (userAgent.includes('Firefox/')) {
    browserName = 'Firefox'
    browserVersion = userAgent.split('Firefox/')[1]
  } else if (userAgent.includes('Edg/')) {
    browserName = 'Edge'
    browserVersion = userAgent.split('Edg/')[1]
  } else if (userAgent.includes('Chrome/')) {
    browserName = 'Chrome'
    browserVersion = userAgent.split('Chrome/')[1].slice(0, 14)
  } else if (userAgent.includes('Safari/')) {
    browserName = 'Safari'
    browserVersion = userAgent.split('Safari/')[1]
  }

  return {
    deviceOs,
    browserVersion,
    browserName,
    sourceType
  }
}
