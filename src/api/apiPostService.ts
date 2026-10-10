import axios from 'axios'
import { message } from '@constants/message'
import { useTokenStore } from '@stores/useTokenStore'
import ApiUrl, { options } from './apiConfig'
import { urlPath } from './apiEndPoints'

interface RequestData {
  values: object
  pathVar: string
  signal?: AbortSignal
}

interface ResultData {
    data: any
    id: number
    errorCode: string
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

export default async function ApiPostRequest({
  values,
  pathVar,
  signal
}: RequestData): Promise<ResponseData> {
  const setTokenData = useTokenStore.getState().setTokenData
  const tokenData = useTokenStore.getState().tokenData

  let resData
  let inputData = values
  // const ApiUrl = await getApiBaseUrl()

  const accessToken = tokenData[0]
  const refreshToken = tokenData[1]
  inputData = { ...inputData, sourceType: 'Web', source_type: 'Web' }
  if (!accessToken || !refreshToken) {
    resData = {
      statusCode: 401,
      errorDesc: 'accesss token or refresh token missing',
      message: message.warning
    }
    return resData
  }


  try {
    const response = await axios.post(ApiUrl() + urlPath[pathVar], inputData, {
      ...options(accessToken, refreshToken),
      signal
    })

    if (response.data?.accessTokenFlg === true) {
      setTokenData(accessToken, refreshToken)
    }

    resData = {
      statusCode: response.data.statusCode,
      accessToken: response.data.accessToken,
      refreshToken: response.data.refreshToken,
      accessTokenFlg: response.data.accessTokenFlg,
      message: response.data.message,
      errorDesc: response.data.errorDesc,
      resultData: response.data.resultData
    }

    return resData
  } catch (error: any) {
    if (error.name === 'AbortError' || error.code === 'ERR_CANCELED' || axios.isCancel(error)) {
      return {
        statusCode: 499,
        errorDesc: 'Request cancelled',
        message: 'Upload cancelled by user',
        errorCode: 'CANCELLED'
      }
    }

    console.error('API Error:', error)

    resData = {
      statusCode: error.response?.data?.statusCode || 500,
      errorDesc: error.response?.data?.errorDesc || 'Internal server error',
      message: error.response?.data?.message || message.error,
      resultData: error.response?.data?.resultData
    }

    return resData
  }
}
