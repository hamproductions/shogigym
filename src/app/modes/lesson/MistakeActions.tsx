import { useTranslation } from 'react-i18next'
import { Flex } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { Button } from '@/app/ui/Button'

export function MistakeActions({ onBack }: { onBack: () => void }) {
  const { t } = useTranslation()
  const { preview, playing, setPlaying, setPreview } = useSession()
  const replay = () => {
    if (playing) return setPlaying(false)
    if (preview && preview.step >= preview.moves.length) setPreview({ ...preview, step: 1 })
    setPlaying(true)
  }
  return (
    <Flex flexWrap="wrap" gap="2" mt="4">
      <Button variant="primary" minH="11" onClick={onBack}>
        {t('lesson.goBackAndTryAgain')}
      </Button>
      {preview && preview.moves.length > 1 && (
        <Button minH="11" onClick={replay}>
          {t(playing ? 'app.pause' : 'app.replay')}
        </Button>
      )}
    </Flex>
  )
}
