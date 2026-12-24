import { Folder } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { ImageLoader } from '@/app/components/image-loader'
import { PreviewCard } from '@/app/components/preview-card/card'
import { ROUTES } from '@/routes/routesList'
import { FolderEntry } from '@/service/folders'
import { subsonic } from '@/service/subsonic'
import { usePlayerActions } from '@/store/player.store'
import { ISong } from '@/types/responses/song'

interface FolderCardProps {
  folder: FolderEntry | ISong
}

export function FolderCard({ folder }: FolderCardProps) {
  const { t } = useTranslation()
  const { setSongList } = usePlayerActions()
  const name = 'name' in folder ? folder.name : folder.title
  const artist = 'artist' in folder ? folder.artist : undefined

  async function playFolder() {
    const directory = await subsonic.folders.getDirectory(folder.id)
    const songs = directory?.child.filter((item) => !item.isDir) ?? []
    if (!songs.length) return

    setSongList(songs, 0, false, {
      type: 'album',
      id: folder.id,
      name,
    })
  }

  return (
    <PreviewCard.Root>
      <PreviewCard.ImageWrapper link={ROUTES.FOLDER.PAGE(folder.id)}>
        {folder.coverArt ? (
          <ImageLoader id={folder.coverArt} type="album" size={300}>
            {(src) => <PreviewCard.Image src={src} alt={name} />}
          </ImageLoader>
        ) : (
          <div className="flex aspect-square items-center justify-center rounded-md bg-muted">
            <Folder className="h-14 w-14 text-muted-foreground" />
          </div>
        )}
        <PreviewCard.PlayButton onClick={playFolder} />
      </PreviewCard.ImageWrapper>
      <PreviewCard.InfoWrapper>
        <PreviewCard.Title link={ROUTES.FOLDER.PAGE(folder.id)}>
          {name}
        </PreviewCard.Title>
        <PreviewCard.Subtitle>
          {artist || t('sidebar.folders')}
        </PreviewCard.Subtitle>
      </PreviewCard.InfoWrapper>
    </PreviewCard.Root>
  )
}
