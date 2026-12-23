import { useCallback, useEffect } from 'react'
import {
  usePlayerIsPlaying,
  usePlayerMediaType,
  usePlayerSonglist,
} from '@/store/player.store'
import { appName } from '@/utils/appName'
import { manageMediaSession } from '@/utils/setMediaSession'

export function MediaSessionObserver() {
  const isPlaying = usePlayerIsPlaying()
  const { isSong, isPodcast } = usePlayerMediaType()
  const { currentList, currentSongIndex, podcastList } = usePlayerSonglist()

  const song = currentList[currentSongIndex] ?? null
  const episode = podcastList[currentSongIndex] ?? null

  const hasNothingPlaying = currentList.length === 0 && podcastList.length === 0

  const resetAppTitle = useCallback(() => {
    document.title = appName
  }, [])

  useEffect(() => {
    manageMediaSession.setPlaybackState(isPlaying)

    if (hasNothingPlaying) {
      manageMediaSession.removeMediaSession()
    }

    if (hasNothingPlaying || !isPlaying) {
      resetAppTitle()
      return
    }

    let title = ''

    if (isSong && song) {
      title = `${song.artist} - ${song.title}`
      manageMediaSession.setMediaSession(song)
    }
    if (isPodcast && episode) {
      title = `${episode.title} - ${episode.podcast.title}`
      manageMediaSession.setPodcastMediaSession(episode)
    }

    document.title = title
  }, [
    episode,
    hasNothingPlaying,
    isPlaying,
    isPodcast,
    isSong,
    song,
    resetAppTitle,
  ])

  return null
}
