

export default function ApiUrl(): string {
  if (import.meta.env.TEAM_TIME_API_URL === 'dev') {
    return 'http://localhost:3001'
  }
  switch (import.meta.env.TEAM_TIME_API_URL) {
    case 'test':
      return 'https://test.amazonaws.com/stg'
    case 'stg':
      return 'https://test.amazonaws.com/stg'
    case 'prd':
      return 'https://test.amazonaws.com/stg'

    default:
      return 'http://localhost:3001'
  }
}

export const options = (accessToken: string, RefreshToken: string): Record<string, unknown> => {
  const data = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    headers: {
      'access-token': accessToken,
      'refresh-token': RefreshToken
    }
  }

  return data
}
