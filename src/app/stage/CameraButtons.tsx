import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import type { View } from '@/app/hooks/useView'
import { Icon } from '@/app/icons'
import { ANGLE_ICONS } from '@/app/rail/useRailTools'
import { lookHome } from '@/utils/events'

const Group = styled('div', {
  base: {
    position: 'absolute',
    top: '1.5',
    right: '2',
    zIndex: 'plate',
    display: 'flex',
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: '1.5',
    '.app-shell[data-fs] &': {
      position: 'fixed',
      top: 'max(10px, env(safe-area-inset-top))',
      right: 'max(10px, env(safe-area-inset-right))',
      zIndex: 'promote',
    },
    _compact: {
      top: '0',
      gap: '1',
      '.app-shell[data-drawer-open]:not([data-fs]) &': { display: 'none' },
      '.app-shell:not([data-fs]) .app-board-wrap[data-seated] &': { top: '10', flexDirection: 'column' },
    },
    _short: { top: '1', right: '1', flexDirection: 'column' },
  },
})

const Round = styled('button', {
  base: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1.5',
    minW: '30px',
    h: '30px',
    px: '1.5',
    borderRadius: 'full',
    bg: 'overlay',
    color: 'fg.default',
    fontSize: 'sm',
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
    boxShadow: 'inset 0 0 0 1px {colors.border}, {shadows.sm}',
    _hover: { bg: 'panel' },
    _compact: { w: '40px', h: '9', px: '0', _before: { content: '""', position: 'absolute', inset: '-4px -2px' } },
    _short: { w: '9', h: '9', px: '0' },
  },
})

const Name = styled('span', { base: { pr: '1.5', _compact: { display: 'none' }, _short: { display: 'none' } } })

export function CameraButtons({ view: { angle, turnable, nextAngle, flatView, moved, hideUi, setHideUi } }: { view: View }) {
  const { t } = useTranslation()
  const bars = t(hideUi ? 'shell.look.show' : 'shell.look.hide')
  return (
    <Group className="app-camera-buttons" role="group" aria-label={t('shell.look.title')}>
      <Round type="button" onClick={() => setHideUi(!hideUi)} title={bars} aria-label={bars} aria-pressed={hideUi}>
        <Icon name="bars" size={18} />
      </Round>
      {turnable && !hideUi && (
        <Round type="button" onClick={nextAngle} title={t('shell.view.next')} aria-label={t(`shell.view.${angle}`)} data-angle={angle}>
          <Icon name={ANGLE_ICONS[angle]} size={18} />
          <Name>{t(`shell.view.${angle}`)}</Name>
        </Round>
      )}
      {!flatView && moved && (
        <Round type="button" onClick={lookHome} title={t('shell.look.backHint')} aria-label={t('shell.look.backHint')}>
          <Icon name="reset" size={18} />
          <Name>{t('shell.look.back')}</Name>
        </Round>
      )}
    </Group>
  )
}
