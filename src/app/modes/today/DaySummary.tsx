import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { Box, Flex, Grid, styled, Wrap } from 'styled-system/jsx'
import { stepsOf, streak } from '@/app/daily'
import { Icon } from '@/app/icons'
import { Button } from '@/app/ui/Button'
import { Dialog, DialogHeader } from '@/app/ui/Dialog'
import { Marks } from '@/app/ui/SideMark'
import { getSettings } from '@/appearance/settings'
import { spokenMove } from '@/features/board-keys/words'
import { DayEnd } from '@/features/path/DayEnd'
import type { PathGame } from '@/features/path/games'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { pieceWord } from '@/utils/coach/names'
import { pictureOfToday, type DayPicture } from './dayPicture'
import { suggestTomorrow, type Suggestion } from './tomorrow'
import type { Training } from './useTraining'

const Heading = styled('h3', { base: { m: '0', color: 'fg.muted', fontSize: 'sm', fontWeight: 'bold' } })

function Picture({ picture }: { picture: DayPicture }) {
  const { t, i18n } = useTranslation()
  const ja = i18n.language === 'ja'
  const lang = ja ? 'ja' : 'en'
  const title = picture.kind === 'idea' ? picture.idea.title[lang] : t('finish.day.mate', { mate: picture.mate })
  const text =
    picture.kind === 'idea'
      ? picture.idea.text?.[lang]
      : picture.drop
        ? t(picture.guard ? 'finish.day.protectedDrop' : 'finish.day.mateDrop', {
            piece: pieceWord(picture.drop),
            guard: picture.guard && pieceWord(picture.guard),
          })
        : t('finish.day.mateArrow')
  const label = picture.kind === 'mate' ? t('finish.day.firstCheck', { title, move: spokenMove(picture.board.sfen, picture.first) }) : title
  return (
    <Grid gridTemplateColumns={{ base: '1fr', md: '180px minmax(0, 1fr)' }} gap="3" alignItems="center">
      <Box w="min(220px, 100%)" mx="auto">
        <MiniBoard board={picture.board} label={label} showHand={picture.kind === 'idea'} />
      </Box>
      <Box>
        <styled.strong display="block" fontFamily="mincho" lineHeight="snug">
          <Marks>{title}</Marks>
        </styled.strong>
        {text && (
          <styled.p m="{spacing.1.5} 0 0" fontSize="sm" lineHeight="normal">
            <Marks>{text}</Marks>
          </styled.p>
        )}
      </Box>
    </Grid>
  )
}

type DaySummaryProps = { training: Training; game?: PathGame; onPlay: () => void; onClose: () => void }

export function DaySummary({ training, game, onPlay, onClose }: DaySummaryProps) {
  const { t, i18n } = useTranslation()
  const { log, level, history } = training
  const [picture, setPicture] = useState<DayPicture | null>(null)
  const [tomorrow, setTomorrow] = useState<Suggestion | null>(null)
  const days = streak()

  useEffect(() => {
    let live = true
    const failed = (error: unknown) => console.warn('day summary incomplete', error)
    pictureOfToday(history).then((found) => live && setPicture(found), failed)
    suggestTomorrow(level, getSettings().mainStrategy, history).then((found) => live && setTomorrow(found), failed)
    return () => {
      live = false
    }
  }, [history, level])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.stopImmediatePropagation()
      onClose()
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [onClose])

  const suggestion =
    tomorrow &&
    (tomorrow.kind === 'review'
      ? tomorrow.capture?.kind === 'recapture'
        ? t('finish.day.tomorrowGame', { count: tomorrow.count, piece: pieceWord(tomorrow.capture.taken) })
        : t(tomorrow.capture ? 'finish.day.tomorrowLoose' : 'finish.day.tomorrowReview', { count: tomorrow.count })
      : tomorrow.kind === 'choose'
        ? t('path.day.choose')
        : tomorrow.kind === 'lesson'
          ? t('finish.day.tomorrowLesson', { title: i18n.language === 'ja' ? tomorrow.title.ja : tomorrow.title.en })
          : t('finish.day.tomorrowTsume', { mate: tomorrow.mate }))

  return createPortal(
    <Dialog label={t('finish.day.title')} w="min(520px, 100%)" p="min(5vw, {spacing.5})" onBackdrop={onClose}>
      <Grid gap="4" onKeyDown={(event) => event.stopPropagation()}>
        <DialogHeader
          title={t('finish.day.title')}
          closeLabel={t('finish.day.close')}
          onClose={onClose}
          gap="min(2vw, {spacing.3})"
          css={{ '& > button': { w: '44px', minH: '44px', px: '0' } }}
        />
        <Flex justify="space-between" align="flex-end" gap="4" flexWrap="wrap">
          <styled.ul display="grid" gap="1.5" m="0" p="0" listStyle="none">
            {stepsOf(log.done).map((kind) => (
              <styled.li key={kind} display="flex" alignItems="center" gap="2">
                <styled.span display="inline-flex" color="success">
                  <Icon name="check" size={16} />
                </styled.span>
                {t(`finish.day.${kind}`, { count: log.done[kind] })}
              </styled.li>
            ))}
            {!!log.games && (
              <styled.li display="flex" alignItems="center" gap="2">
                <styled.span display="inline-flex" color="success">
                  <Icon name="check" size={16} />
                </styled.span>
                {t('finish.day.games', { count: log.games })}
              </styled.li>
            )}
          </styled.ul>
          <Box textAlign="right">
            <styled.strong display="block" fontFamily="mincho" fontSize="3xl" lineHeight="tight" color="highlight" fontVariantNumeric="tabular-nums">
              {days}
            </styled.strong>
            <styled.span color="fg.muted" fontSize="xs">
              {t('finish.day.streak', { count: days })}
            </styled.span>
          </Box>
        </Flex>
        {picture && (
          <Grid gap="2">
            <Heading>{t('finish.day.remember')}</Heading>
            <Picture picture={picture} />
          </Grid>
        )}
        <DayEnd training={training} game={game} onPlay={onPlay} onClose={onClose} />
        <Box minH="12" role="status">
          <Heading>{t('finish.day.tomorrow')}</Heading>
          {suggestion && (
            <styled.p m="{spacing.1} 0 0" lineHeight="normal">
              <Marks>{suggestion}</Marks>
            </styled.p>
          )}
        </Box>
        <Wrap gap="2" justify="flex-end">
          {!game && (
            <Button
              minH="11"
              onClick={() => {
                onClose()
                onPlay()
              }}
            >
              {t('today.play')}
            </Button>
          )}
          <Button minH="11" variant={game ? 'secondary' : 'primary'} onClick={onClose}>
            {t('finish.day.enough')}
          </Button>
        </Wrap>
      </Grid>
    </Dialog>,
    document.querySelector('.app-shell') ?? document.body,
  )
}
