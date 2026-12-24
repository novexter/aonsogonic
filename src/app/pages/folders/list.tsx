import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router-dom'
import { FolderGrid } from '@/app/components/folders/folder-grid'
import { FolderHeader } from '@/app/components/folders/folder-header'
import { FolderTracks } from '@/app/components/folders/folder-tracks'
import { subsonic } from '@/service/subsonic'
import { queryKeys } from '@/utils/queryKeys'

export default function FoldersList() {
  const { t } = useTranslation()
  const { folderId } = useParams()

  const rootQuery = useQuery({
    queryKey: [queryKeys.folder.root],
    queryFn: subsonic.folders.getRootFolders,
    enabled: !folderId,
  })
  const directoryQuery = useQuery({
    queryKey: [queryKeys.folder.directory, folderId],
    queryFn: () => subsonic.folders.getDirectory(folderId!),
    enabled: !!folderId,
  })

  const directory = directoryQuery.data
  const tracks = directory?.child.filter((item) => !item.isDir) ?? []
  const folders = folderId
    ? (directory?.child.filter((item) => item.isDir) ?? [])
    : (rootQuery.data ?? [])
  const title = directory?.name ?? t('sidebar.folders')
  const loading = rootQuery.isLoading || directoryQuery.isLoading

  return (
    <div className="w-full h-content">
      <FolderHeader
        folderId={folderId}
        title={title}
        parentId={directory?.parent}
        tracks={tracks}
        loading={loading}
      />
      <FolderGrid folders={folders} />
      <FolderTracks folderId={folderId} folderName={title} tracks={tracks} />
      {!loading && !folders.length && !tracks.length && (
        <p className="py-10 text-center text-muted-foreground">
          {t('folders.empty')}
        </p>
      )}
    </div>
  )
}
