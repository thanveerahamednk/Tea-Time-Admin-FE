import axios from 'axios'
import { message } from '@constants/message'
import { useTokenStore } from '@stores/useTokenStore'
import ApiUrl, { options } from './apiConfig'
import { urlPath } from './apiEndPoints'


interface ResultData {
    data: any
    id: number
    errorCode: string
}

interface RequestData {
  pathVar: string
  pathParams?: Record<string, string>
  queryParams?: Record<string, string | number | boolean>
}

interface ResponseData {
  resultData?: ResultData
  statusCode: number
  errorCode?: string
  accessToken?: string
  refreshToken?: string
  accessTokenFlg?: boolean
  message?: string
  errorDesc?: string
}
interface RequestData {
  pathVar: string
  values?: Record<string, string | number | boolean>
  pathParams?: Record<string, string>
}


export default async function ApiDeleteRequest({
  pathVar,
  values,
  pathParams
}: RequestData): Promise<ResponseData> {
  const setTokenData = useTokenStore.getState().setTokenData
  const tokenData = useTokenStore.getState().tokenData
  const accessToken = tokenData[0]
  const refreshToken = tokenData[1]

  if (!accessToken || !refreshToken) {
    return {
      statusCode: 401,
      errorDesc: 'access token or refresh token missing',
      message: message.warning
    }
  }

  // const ApiUrl = await getApiBaseUrl()
  let url = ApiUrl() + urlPath[pathVar]

  if (pathParams) {
    Object.entries(pathParams).forEach(([key, value]) => {
      url = url.replace(`:${key}`, encodeURIComponent(value))
    })
  }

  let queryString = ''
  if (values) {
    const params = new URLSearchParams()
    Object.entries(values).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(key, String(value))
      }
    })
    queryString = params.toString()
  }

  if (queryString) {
    url += `?${queryString}`
  }

  try {
    const response = await axios.delete<ResponseData>(url, {
      ...options(accessToken, refreshToken),
      data: {}
    })

    if (response.data?.accessTokenFlg === true) {
      setTokenData(
        response.data.accessToken || accessToken,
        response.data.refreshToken || refreshToken
      )
    }

    return response.data
  } catch (error: any) {
    console.log(error)
    return {
      statusCode: error.response?.data?.statusCode,
      errorDesc: error.response?.data?.errorDesc,
      message: error.response?.data?.message
    }
  }
}
