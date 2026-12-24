import { useTranslation } from 'react-i18next'
import { styled, Wrap } from 'styled-system/jsx'
import type { PieceType } from 'tsshogi'
import { PIECE_INFO } from '@/app/pieces'
import { Button } from '@/app/ui/Button'
import { Text } from '@/components/ui'
import { FIX_ROUTE, LESSONS, topicSetup, type FixRoute } from '@/utils/coach/topics'
import type { Suggestion, SuggestionKind } from '@/utils/insights'
import type { Phase } from '@/utils/learning'
import { PIECE_CHAR } from '@/utils/shogi'

const SHOWN = 4
const KIND_LESSON: Partial<Record<SuggestionKind, string>> = { convert: 'endgame-yose', tenacity: 'basics-attack-defense', steady: 'basics-opening' }
const PHASE_ROUTE: Partial<Record<Phase, FixRoute>> = { middle: 'tesuji', endgame: 'tsume' }

const lessonsOf = ({ kind, phase, tag }: Suggestion) => {
  if (kind === 'weakness' && tag) return LESSONS[tag]
  const id = kind === 'phase' && phase === 'opening' ? 'basics-opening' : KIND_LESSON[kind]
  return id ? [id] : []
}

const routeOf = ({ kind, phase, tag }: Suggestion) => {
  if (kind === 'punish') return 'tesuji'
  return kind === 'phase' ? phase && PHASE_ROUTE[phase] : kind === 'weakness' ? tag && FIX_ROUTE[tag] : undefined
}

export const usePieceName = () => {
  const ja = useTranslation().i18n.language === 'ja'
  return (type: string) => (ja ? PIECE_CHAR[type as PieceType] : PIECE_INFO[type as PieceType].en)
}

type Actions = { repeated: number; onPractice: () => void; onRoute: (route: FixRoute) => void; onLesson: (topicId: string) => void }

function Tip({ tip, big, repeated, onPractice, onRoute, onLesson }: Actions & { tip: Suggestion; big?: boolean }) {
  const { t, i18n } = useTranslation()
  const pieceName = usePieceName()
  const params: Record<string, string | number> = { ...tip.params }
  if (tip.phase) params.phase = t(`insights.phaseName.${tip.phase}`)
  if (tip.tag) params.name = t(`report.weak.${tip.tag}.name`)
  if (tip.kind === 'piece') params.piece = pieceName(String(tip.params.piece))
  const route = routeOf(tip)
  return (
    <styled.li py="3" borderBottom="1px solid {colors.border}" _first={{ pt: '0' }}>
      <Text mb="2" fontFamily={big ? 'mincho' : undefined} fontSize={big ? 'lg' : undefined} fontWeight={big ? 'heavy' : undefined}>
        {t(`insights.suggest.${tip.kind}`, params)}
      </Text>
      <Wrap gap="2" align="center">
        {tip.kind === 'recurring' && (
          <Button minH="11" variant="primary" onClick={onPractice}>
            {t('insights.practice', { count: repeated })}
          </Button>
        )}
        {lessonsOf(tip).map((id) => {
          const topic = topicSetup(id)
          return (
            topic && (
              <Button key={id} minH="11" onClick={() => onLesson(id)}>
                {t('report.lesson', { title: i18n.language === 'ja' ? topic.ja : topic.name })}
              </Button>
            )
          )
        })}
        {route && (
          <Button minH="11" onClick={() => onRoute(route)}>
            {t(`report.fixWith.${route}`)}
          </Button>
        )}
      </Wrap>
    </styled.li>
  )
}

const List = styled('ol', { base: { display: 'grid', m: '0', p: '0', listStyle: 'none' } })

/** One thing to work on in large letters, the others behind a fold. */
export function Suggestions({ tips, ...actions }: Actions & { tips: Suggestion[] }) {
  const { t } = useTranslation()
  const [first, ...others] = tips.slice(0, SHOWN)
  if (!first)
    return (
      <Text tone="muted" size="sm" my="1em">
        {t('insights.fixEmpty')}
      </Text>
    )
  return (
    <>
      <List>
        <Tip tip={first} big {...actions} />
      </List>
      {others.length > 0 && (
        <details>
          <styled.summary cursor="pointer" py="3" fontWeight="bold">
            {t('myGames.moreTips', { count: others.length })}
          </styled.summary>
          <List>
            {others.map((tip) => (
              <Tip key={tip.kind} tip={tip} {...actions} />
            ))}
          </List>
        </details>
      )}
    </>
  )
}
