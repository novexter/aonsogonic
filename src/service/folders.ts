import { httpClient } from '@/api/httpClient'
import { ISong } from '@/types/responses/song'
import { SubsonicResponse } from '@/types/responses/subsonicResponse'

export interface FolderEntry {
  id: string
  name: string
  coverArt?: string
  albumCount?: number
  artist?: string
}

interface IndexesResponse
  extends SubsonicResponse<{
    indexes: { index: { artist: FolderEntry[] }[] }
  }> {}

interface DirectoryResponse
  extends SubsonicResponse<{
    directory: {
      id: string
      name: string
      parent?: string
      coverArt?: string
      child: ISong[]
    }
  }> {}

async function getRootFolders() {
  const response = await httpClient<IndexesResponse>('/getIndexes', {
    method: 'GET',
  })
  return response?.data.indexes.index.flatMap((index) => index.artist) ?? []
}

async function getDirectory(id: string) {
  const response = await httpClient<DirectoryResponse>('/getMusicDirectory', {
    method: 'GET',
    query: { id },
  })
  return response?.data.directory
}

export const folders = { getRootFolders, getDirectory }
