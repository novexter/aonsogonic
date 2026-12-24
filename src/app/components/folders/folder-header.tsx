import { ArrowLeft, Play } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Actions } from '@/app/components/actions'
import ImageHeader from '@/app/components/album/image-header'
import { ShadowHeader } from '@/app/components/album/shadow-header'
import { BadgesData } from '@/app/components/header-info'
import { HeaderTitle } from '@/app/components/header-title'
import ListWrapper from '@/app/components/list-wrapper'
import { Button } from '@/app/components/ui/button'
import { ROUTES } from '@/routes/routesList'
import { useIsAlbumPlaying, usePlayerActions } from '@/store/player.store'
import { ISong } from '@/types/responses/song'
import { convertSecondsToHumanRead } from '@/utils/convertSecondsToTime'

interface FolderHeaderProps {
  folderId?: string
  title: string
  parentId?: string
  tracks: ISong[]
  loading: boolean
}

export function FolderHeader({
  folderId,
  title,
  parentId,
  tracks,
  loading,
}: FolderHeaderProps) {
  const { t } = useTranslation()
  const { setSongList, togglePlayPause } = usePlayerActions()
  const { isAlbumActive, isAlbumPlaying } = useIsAlbumPlaying(folderId ?? '')
  const isAlbumView = !!folderId && tracks.length > 0
  const artist = tracks[0]?.artist
  const duration = tracks.reduce((total, track) => total + track.duration, 0)
  const badges: BadgesData = [
    { content: tracks[0]?.year ? String(tracks[0].year) : null, type: 'text' },
    { content: tracks[0]?.genre ?? null, type: 'text' },
    {
      content: tracks.length
        ? t('playlist.songCount', { count: tracks.length })
        : null,
      type: 'text',
    },
    {
      content: duration
        ? t('playlist.duration', {
            duration: convertSecondsToHumanRead(duration),
          })
        : null,
      type: 'text',
    },
  ]

  function playTracks(shuffle = false) {
    if (!tracks.length || !folderId) return
    setSongList(tracks, 0, shuffle, {
      id: folderId,
      name: title,
      type: 'album',
    })
  }

  const backLink = parentId
    ? ROUTES.FOLDER.PAGE(parentId)
    : ROUTES.LIBRARY.FOLDERS

  if (!isAlbumView) {
    return (
      <ShadowHeader>
        <div className="flex w-full items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {folderId && (
              <Button variant="ghost" size="icon" asChild>
                <Link to={backLink} aria-label={t('folders.back')}>
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </Button>
            )}
            <HeaderTitle
              title={title}
              count={tracks.length}
              loading={loading}
            />
          </div>
          {tracks.length > 0 && (
            <Button onClick={() => playTracks()}>
              <Play className="mr-2 h-4 w-4" />
              {t('player.play')}
            </Button>
          )}
        </div>
      </ShadowHeader>
    )
  }

  return (
    <>
      <ImageHeader
        type={t('sidebar.folders')}
        title={title}
        subtitle={artist}
        coverArtId={tracks[0]?.coverArt}
        coverArtType="album"
        coverArtSize="700"
        coverArtAlt={title}
        animatedArtworkArtist={artist}
        animatedArtworkAlbum={title}
        badges={badges}
      />
      <ListWrapper>
        <Actions.Container>
          <Button
            variant="ghost"
            size="icon"
            asChild
            className="mr-2 h-12 w-12 rounded-full"
          >
            <Link to={backLink} aria-label={t('folders.back')}>
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <Actions.Button
            buttonStyle="primary"
            onClick={() => (isAlbumActive ? togglePlayPause() : playTracks())}
          >
            {isAlbumPlaying ? <Actions.PauseIcon /> : <Actions.PlayIcon />}
          </Actions.Button>
          {tracks.length > 1 && (
            <Actions.Button onClick={() => playTracks(true)}>
              <Actions.ShuffleIcon />
            </Actions.Button>
          )}
        </Actions.Container>
      </ListWrapper>
    </>
  )
}
