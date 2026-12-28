import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { PIECE_FINISHES, pieceFinishOptions, selectedPieceFinish, setSettings, useSettings, type PieceFinish } from '@/appearance/settings'
import { finishProfile } from '@/rendering/board3d/relief'
import { Text } from '@/components/ui'
import { OptionGroup } from './OptionGroup'
import { pieceCard } from './pieceCard'

function FinishSection({ finish }: { finish: PieceFinish }) {
  const { t } = useTranslation()
  const spec = PIECE_FINISHES[finish]
  const surface = 25
  const profile = Array.from({ length: 41 }, (_, i) => {
    const x = 40 + i
    const distance = 1 - Math.abs(i - 20) / 20
    const height =
      finish === 'oshi'
        ? 5
        : finish === 'kaki'
          ? 10
          : finish === 'moriage'
            ? 16
            : finish === 'fukabori'
              ? -20
              : finish === 'hori' || finish === 'molded'
                ? -14
                : 0
    return `${x},${surface - finishProfile(finish, distance) * height}`
  }).join(' ')
  const filled = finish === 'horiume' || finish === 'moriage'
  return (
    <styled.svg flex="none" w="100%" h="50px" viewBox="0 0 120 60" role="img" aria-label={t('settings.finishCrossSection', { finish: spec.label })}>
      <rect width="120" height="60" fill="#f7f1df" />
      <path d="M4 25H116V56H4Z" fill="#ebc574" />
      {filled && <path d="M40 25H80L60 44Z" fill="#15110d" />}
      {finish === 'insatsu' || finish === 'horiume' ? (
        <path d="M40 25H80" stroke="#15110d" strokeWidth={finish === 'insatsu' ? 1 : 2} />
      ) : spec.relief < 0 ? (
        <>
          <polygon points={`40,25 ${profile} 80,25`} fill="#f7f1df" />
          <polyline points={profile} fill="none" stroke="#080604" strokeWidth="2" />
        </>
      ) : (
        <polygon points={`40,25 ${profile} 80,25`} fill="#15110d" />
      )}
    </styled.svg>
  )
}

export function FinishOptions({ compact }: { compact: boolean }) {
  const { t } = useTranslation()
  const st = useSettings()
  return (
    <div data-finish-options>
      <OptionGroup
        compact={compact}
        kind="finish"
        label={t('settings.finish')}
        options={pieceFinishOptions(st.pieceMaterial).map((key) => ({
          key,
          label: PIECE_FINISHES[key].label,
          preview: (
            <>
              <styled.img w="100%" h="140px" objectFit="cover" src={pieceCard('finish', key)} alt="" loading="lazy" />
              <FinishSection finish={key} />
              <styled.span fontSize="xs" color="fg.muted">
                {PIECE_FINISHES[key].coating === 'lacquer' ? t('settings.lacquer') : t('settings.paint')}
              </styled.span>
            </>
          ),
        }))}
        value={selectedPieceFinish()}
        onChange={(key) => setSettings({ pieceFinish: key as typeof st.pieceFinish })}
      >
        <Text tone="muted" size="2xs" mt="0" mb="2">
          {PIECE_FINISHES[selectedPieceFinish()].hint}
        </Text>
      </OptionGroup>
    </div>
  )
}
