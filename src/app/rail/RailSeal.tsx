import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { RailLabel } from './rail.styles'

export type RailTraining = { on: boolean; done: number; goal: number; start: () => void }

export function RailSeal({ training }: { training?: RailTraining }) {
  const { t } = useTranslation()
  return (
    <styled.button
      type="button"
      className="app-rail-seal"
      display="grid"
      justifyItems="center"
      gap="0.5"
      borderRadius="md"
      disabled={!training}
      aria-current={training?.on || undefined}
      aria-label={training && t('today.rail', { done: training.done, goal: training.goal })}
      onClick={training?.start}
      flex="none"
      w="64px"
      py="1"
      mb="1"
      color="fg.muted"
      _hover={{ bg: 'surface.2', color: 'fg.default' }}
      _disabled={{ bg: 'transparent' }}
      css={{
        '&[aria-current]': {
          color: 'accent.text',
          bg: 'accent.soft',
          _hover: { bg: 'accent.soft', color: 'accent.text' },
        },
      }}
      _compact={{
        flex: '1',
        w: 'auto',
        minW: '0',
        minH: '44px',
        p: '0',
        m: '0',
        borderRadius: 'lg',
        alignContent: 'center',
        '.app-shell[data-room] &': { minH: '40px' },
      }}
      _short={{ w: '44px', mb: '0' }}
      title={t(training ? 'today.title' : 'app.shogilab')}
    >
      <styled.svg
        w="38px"
        h="38px"
        _compact={{ w: '24px', h: '24px' }}
        _short={{ w: '30px', h: '30px' }}
        filter="drop-shadow({shadows.sm})"
        viewBox="0 0 64 64"
        aria-hidden="true"
      >
        <path d="M32 3 L50 11 L57 61 H7 L14 11 Z" fill="#e9c98f" stroke="#7a4a1c" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M32 7.5 L47.2 14.3 L53.4 57.5 H10.6 L16.8 14.3 Z" fill="none" stroke="#c8442f" strokeWidth="1.6" strokeLinejoin="round" opacity="0.55" />
        <text x="32" y="47" textAnchor="middle" fontFamily="'Shippori Mincho B1', serif" fontWeight="800" fontSize="30" fill="#1d140c">
          究
        </text>
      </styled.svg>
      {training && training.goal > 0 && (
        <RailLabel>
          {t('today.short')} {training.done < training.goal ? `${training.done}/${training.goal}` : '✓'}
        </RailLabel>
      )}
    </styled.button>
  )
}
