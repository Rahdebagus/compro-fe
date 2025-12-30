import axios from 'axios'

import { CODEBAYU_SERVICE, MOCK_CODEBAYU_DATA } from '@/common/constant'
import { getRequestHeader } from '@/common/helpers'
import { learnDto } from '@/common/helpers/dto'
import { ICodeBayuData, IResponseCodeBayuService } from '@/common/types'
import { IAdsBanner } from '@/common/types/ads'
import { ICareer } from '@/common/types/careers'
import { ILearn, ILearnCMS } from '@/common/types/learn'
import { IServices } from '@/common/types/services'
import { IProjectItem } from '@/common/types/projects'

// export async function getCodeBayuData(): Promise<ICodeBayuData> {
//   // Return mock data for development/testing
//   return MOCK_CODEBAYU_DATA

//   // Uncomment below to use actual API call
//   // const URL = process.env.CODEBAYU_DATA
//   // try {
//   //   const response = await axios.get(String(URL))
//   //
//   //   if (response?.status !== 200) return {} as ICodeBayuData
//   //   return response.data
//   // } catch (error) {
//   //   if (error instanceof Error) throw new Error(error.message)
//   //   return {} as ICodeBayuData
//   // }
// }

export async function getProjects(): Promise<IProjectItem[]> {
  const headers = getRequestHeader()
  const response = await axios.get(`${CODEBAYU_SERVICE}/project`, { headers })
  const data = response.data as IResponseCodeBayuService<IProjectItem[]>
  if (data.statusCode !== 200) return []
  return data.data
}


export async function getPromotions(): Promise<IAdsBanner[]> {
  const headers = getRequestHeader()
  const response = await axios.get(`${CODEBAYU_SERVICE}/promotion`, { headers })
  const data = response.data as IResponseCodeBayuService<IAdsBanner[]>
  if (data.statusCode !== 200) return []
  return data.data
}

export async function getLearns(): Promise<ILearn[]> {
  const headers = getRequestHeader()
  const response = await axios.get(`${CODEBAYU_SERVICE}/learn`, { headers })
  const data = response.data as IResponseCodeBayuService<ILearnCMS[]>
  if (data.statusCode !== 200) return []
  return data.data.map(learnDto)
}

export async function getServices(): Promise<IServices[]> {
  const headers = getRequestHeader()
  const response = await axios.get(`${CODEBAYU_SERVICE}/service`, { headers })
  const data = response.data as IResponseCodeBayuService<IServices[]>
  if (data.statusCode !== 200) return []
  return data.data
}

export async function getCareers(): Promise<ICareer[]> {
  const headers = getRequestHeader()
  const response = await axios.get(`${CODEBAYU_SERVICE}/career`, { headers })
  const data = response.data as IResponseCodeBayuService<ICareer[]>
  if (data.statusCode !== 200) return []
  return data.data
}
