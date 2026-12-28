import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { HELP_CODES, plainCodes, withPlain, type HelpCode } from '@/appearance/pieceHelp'
import { setSettings, useChosenSettings } from '@/appearance/settings'
import { SegmentedField } from '@/app/ui/Segmented'
import { Disclosure } from '@/app/ui/Disclosure'
import { HelpKoma } from '@/features/piece-help/HelpKoma'
import { helpName } from '@/features/piece-help/names'

const Toggle = styled('button', {
  base: {
    display: 'grid',
    justifyItems: 'center',
    gap: '1',
    minW: '0',
    minH: '44px',
    p: '1.5',
    borderRadius: 'md',
    bg: 'card',
    fontSize: '2xs',
    lineHeight: 'tight',
    boxShadow: 'inset 0 0 0 1px {colors.border}',
    _pressed: { boxShadow: 'inset 0 0 0 2px {colors.accent}' },
  },
})

export function HelpPieces() {
  const { t } = useTranslation()
  const st = useChosenSettings()
  const plain = plainCodes(st)
  const toggle = (code: HelpCode) => setSettings({ plainPieces: withPlain(plain.includes(code) ? plain.filter((other) => other !== code) : [...plain, code]) })
  return (
    <Disclosure title={t('menus.linesOn')} value={`${HELP_CODES.length - plain.length} / ${HELP_CODES.length}`}>
      <styled.div display="grid" gridTemplateColumns="repeat(auto-fill, minmax(64px, 1fr))" gap="2" mb="2">
        {HELP_CODES.map((code) => (
          <Toggle key={code} type="button" aria-pressed={!plain.includes(code)} onClick={() => toggle(code)}>
            <HelpKoma code={code} lines={!plain.includes(code)} />
            <span>{helpName(code)}</span>
          </Toggle>
        ))}
      </styled.div>
      <SegmentedField
        label={t('menus.askToHide')}
        value={st.moveHelp !== 'never'}
        options={[
          { v: true, t: t('settings.on') },
          { v: false, t: t('settings.off') },
        ]}
        onChange={(ask) => setSettings({ moveHelp: ask ? 'on' : 'never' })}
      />
    </Disclosure>
  )
}
