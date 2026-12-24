import { FolderCard } from '@/app/components/folders/folder-card'
import { GridViewWrapper } from '@/app/components/grid-view-wrapper'
import ListWrapper from '@/app/components/list-wrapper'
import { FolderEntry } from '@/service/folders'
import { ISong } from '@/types/responses/song'

interface FolderGridProps {
  folders: Array<FolderEntry | ISong>
}

export function FolderGrid({ folders }: FolderGridProps) {
  if (!folders.length) return null

  return (
    <ListWrapper className="px-0">
      <GridViewWrapper list={folders} type="albums">
        {(folder) => <FolderCard folder={folder} />}
      </GridViewWrapper>
    </ListWrapper>
  )
}
