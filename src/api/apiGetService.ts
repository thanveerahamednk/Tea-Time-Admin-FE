
import axios from 'axios'
import { message } from '@constants/message'
import { useTokenStore } from '@stores/useTokenStore'
import ApiUrl, { options } from './apiConfig'
import systemInfo from '@utils/systemInfo'
import { urlPath } from './apiEndPoints'
import { OutletType } from '../features/outlets/OutletType'

type perms = {
  P_ADVANCED: number
  P_DELETE: number
  P_EDIT: number
  P_VIEW: number
}
export type permission = {
  name: string
  permission: perms
}

interface RequestData {
  values: object
  pathVar: string
}

export interface IResponseData<T> {
  statusCode: number
  accessToken?: string
  recordCount?: number
  totalCount?: number
  refreshToken?: string
  workingDirectory?: any
  accessTokenFlg?: boolean
  perms?: permission[]
  message?: string
  resultData?: T
  errorDesc?: string
  maxUtility?: number[]
}

export type ResultData = OutletType[] &
  OutletType[] 



export async function ApiGetRequestNew({
  values,
  pathVar
}: RequestData): Promise<IResponseData<ResultData>> {
  const tokenData = useTokenStore.getState().tokenData
  const setTokenData = useTokenStore.getState().setTokenData
  // const ApiUrl = await getApiBaseUrl()
  // console.log('API URL:', ApiUrl())
  let resData
  let inputData = values

  const accessToken = tokenData[0]
  const refreshToken = tokenData[1]

  if (pathVar === 'login') {
    const { deviceOs, browserName, browserVersion, sourceType } = await systemInfo()
    inputData = { ...inputData, deviceOs, browserName, browserVersion, sourceType }
  } else {
    inputData = { ...inputData, sourceType: 'Web', source_type: 'Web' }
  }

  if (
    (!accessToken || !refreshToken) &&
    !['login', 'forgotPasswd', 'getCountryList'].includes(pathVar)
  ) {
    resData = {
      statusCode: 401,
      errorDesc: 'accesss token or refresh token missing',
      message: message.warning
    }
    return resData
  }

  // console.log(inputData)
  // console.log(ApiUrl() + urlPath[pathVar])

  // Convert the input data to query parameters for GET request
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(inputData)) {
    if (value !== undefined && value !== null) {
      params.append(key, String(value))
    }
  }

  resData = await axios
    .get(ApiUrl() + urlPath[pathVar], {
      ...options(accessToken, refreshToken),
      params
    })
    .then((res) => {
      if (res.data?.accessTokenFlg === true) {
        setTokenData(accessToken, refreshToken)
      }
      // console.log('response from api', res.data)
      return res.data
    })
    .catch((error) => {
      console.log(error)
      return {
        statusCode: error.response?.data?.statusCode || 500,
        errorDesc: error.response?.data?.errorDesc || 'Unknown error',
        message: error.response?.data?.message || 'Request failed'
      }
    })

  return resData
}
