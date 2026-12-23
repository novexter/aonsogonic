import { Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'react-toastify'
import { Button } from '@/app/components/ui/button'
import { SimpleTooltip } from '@/app/components/ui/simple-tooltip'
import { subsonic } from '@/service/subsonic'

interface SongRatingProps {
  songId: string
  rating?: number
}

export function SongRating({ songId, rating = 0 }: SongRatingProps) {
  const { t } = useTranslation()
  const [value, setValue] = useState(rating)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setValue(rating)
  }, [rating])

  async function setSongRating(nextRating: number) {
    if (saving) return
    const updatedRating = value === nextRating ? 0 : nextRating
    setSaving(true)
    try {
      const result = await subsonic.rating.setRating(songId, updatedRating)
      if (result.ok) {
        setValue(updatedRating)
      } else {
        toast.error(result.message ?? t('table.rating.saveError'))
      }
    } catch (error) {
      console.error('Unable to save song rating', error)
      toast.error(t('table.rating.saveError'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div
      className="flex items-center"
      role="group"
      aria-label={t('table.rating.current', { rating: value })}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <SimpleTooltip
          key={star}
          text={t('table.rating.set', { rating: star })}
        >
          <Button
            type="button"
            variant="ghost"
            disabled={saving}
            aria-label={t('table.rating.set', { rating: star })}
            className="h-7 w-5 p-0 hover:bg-background/80"
            onClick={(event) => {
              event.stopPropagation()
              setSongRating(star)
            }}
          >
            <Star
              className={`h-3.5 w-3.5 ${star <= value ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground'}`}
            />
          </Button>
        </SimpleTooltip>
      ))}
    </div>
  )
}
