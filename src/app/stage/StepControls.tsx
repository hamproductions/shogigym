import { useTranslation } from 'react-i18next'
import { useSession } from '@/app/hooks/session'
import { Icon } from '@/app/icons'
import type { Spar } from '@/app/modes/spar/useSpar'
import { MiniNav, MiniNavButton, MiniStep, MiniWideLabel, PanelToggle, barIcon } from './mode-bar.styles'

export function StepControls({ spar, panelHidden, onPanel }: { spar: Spar; panelHidden: boolean; onPanel: (hidden: boolean) => void }) {
  const { t } = useTranslation()
  const { mode, preview, cursor, game, nav } = useSession()
  return (
    <MiniNav data-panel-open={!panelHidden || undefined}>
      <MiniStep size="sm" onClick={nav.back} disabled={!nav.canBack} title={t('app.back')} aria-label={t('app.back2')}>
        <Icon name="prev" size={16} className={barIcon} />
      </MiniStep>
      <MiniStep size="sm" onClick={nav.forward} disabled={!nav.canForward} title={t('app.forward')} aria-label={t('app.forward2')}>
        <Icon name="next" size={16} className={barIcon} />
      </MiniStep>
      {mode === 'spar' && !preview && cursor < game.moves.length && !spar.over && (
        <MiniNavButton
          size="sm"
          variant="primary"
          _compact={{ display: 'none' }}
          onClick={nav.last}
          title={t('app.toLivePosition')}
          aria-label={t('app.toLivePosition')}
        >
          <Icon name="last" size={16} className={barIcon} />
        </MiniNavButton>
      )}
      <PanelToggle
        size="sm"
        onClick={() => onPanel(!panelHidden)}
        title={t(panelHidden ? 'app.showThePanelP' : 'app.boardOnlyHideThePanel')}
        aria-label={t(panelHidden ? 'app.showThePanel' : 'app.hideThePanel')}
      >
        <Icon name="panel" size={16} className={barIcon} />
        <MiniWideLabel>{t(panelHidden ? 'app.panel' : 'app.hidePanel')}</MiniWideLabel>
      </PanelToggle>
    </MiniNav>
  )
}
