import { useTranslation } from 'react-i18next'
import { Flex } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { Stars } from '@/app/modes/lesson/finish/Stars'
import { openCastle } from '@/app/modes/lesson/learnView'
import { Button } from '@/app/ui/Button'
import { useText } from '@/features/sheets/useSheets'
import { castleOfSheet, castlesAfterUnit, type Castle } from './castles'
import { castleStars, nextCastle } from './stars'

function BuildButton({ castle, label, onPress }: { castle: Castle; label: string; onPress: () => void }) {
  const { t } = useTranslation()
  const stars = castleStars(castle)
  return (
    <Flex align="center" flexWrap="wrap" gap="3" my="3">
      <Button variant="primary" minH="11" h="auto" whiteSpace="normal" onClick={onPress}>
        {label}
      </Button>
      <Stars count={stars} size="sm" still label={t('castles.stars', { value: stars })} />
    </Flex>
  )
}

export function BuildFromSheet({ sheet }: { sheet: string }) {
  const { t } = useTranslation()
  const { mode, course } = useSession()
  const castle = castleOfSheet(sheet)
  if (!castle || mode !== 'lesson' || course) return null
  return <BuildButton castle={castle} label={t('castles.buildIt')} onPress={() => openCastle(castle.id)} />
}

export function BuildAfterLesson({ setupId, leave }: { setupId: string; leave: () => void }) {
  const { t } = useTranslation()
  const words = useText()
  const castles = castlesAfterUnit(setupId.replace(/^lesson-/, ''))
  const castle = nextCastle(undefined, castles) ?? castles[0]
  if (!castle) return null
  return (
    <BuildButton
      castle={castle}
      label={t('castles.buildName', { name: words(castle.name) })}
      onPress={() => {
        openCastle(castle.id)
        leave()
      }}
    />
  )
}
