import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { Button } from '@/app/ui/Button'
import { Text } from '@/components/ui'
import { Header, Panel, Title } from './camera.styles'
import type { CameraSource } from './store'

export function CameraIntro({ docked, onBegin, onClose }: { docked?: boolean; onBegin: (source: CameraSource) => void; onClose: () => void }) {
  const { t } = useTranslation()
  return (
    <Panel aria-label={t('camera.title')} data-docked={docked || undefined}>
      <Header data-docked="">
        <Title>
          <Icon name="camera" size={18} />
          {t('camera.title')}
        </Title>
        <Button variant="icon" size="sm" minW="44px" minH="44px" onClick={onClose} aria-label={t('camera.close')}>
          <Icon name="close" size={18} />
        </Button>
      </Header>
      <styled.p m="0" fontSize="md" lineHeight="normal">
        {t('menus.camera.what')}
      </styled.p>
      <Button variant="primary" minH="11" onClick={() => onBegin('here')}>
        {t('menus.camera.here')}
      </Button>
      <Button minH="11" onClick={() => onBegin('phone')}>
        {t('menus.camera.phone')}
      </Button>
      <Text tone="muted" size="xs" m="0">
        {t('menus.camera.net')}
      </Text>
    </Panel>
  )
}
