import ListWrapper from '@/app/components/list-wrapper'
import { DataTable } from '@/app/components/ui/data-table'
import { songsColumns } from '@/app/tables/songs-columns'
import { usePlayerActions } from '@/store/player.store'
import { ColumnFilter } from '@/types/columnFilter'
import { ISong } from '@/types/responses/song'

interface FolderTracksProps {
  folderId?: string
  folderName: string
  tracks: ISong[]
}

const columnsToShow: ColumnFilter[] = [
  'trackNumber',
  'title',
  'duration',
  'playCount',
  'played',
  'bitRate',
  'contentType',
  'rating',
  'select',
]

export function FolderTracks({
  folderId,
  folderName,
  tracks,
}: FolderTracksProps) {
  const { setSongList } = usePlayerActions()
  const columns = songsColumns()

  if (!tracks.length) return null

  return (
    <ListWrapper>
      <DataTable
        columns={columns}
        data={tracks}
        handlePlaySong={(row) =>
          setSongList(tracks, row.index, false, {
            id: folderId ?? 'folders',
            name: folderName,
            type: 'album',
          })
        }
        columnFilter={columnsToShow}
        showDiscNumber
        variant="modern"
        enableVirtualization
      />
    </ListWrapper>
  )
}
