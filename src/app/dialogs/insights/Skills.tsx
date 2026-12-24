import { useTranslation } from 'react-i18next'
import { Box, styled } from 'styled-system/jsx'
import { Text } from '@/components/ui'
import type { Insights, Skill } from '@/utils/insights'
import { Radar, Trend } from './charts'
import { Subheading } from './insights.styles'

const RATIOS: Skill['key'][] = ['convert', 'tenacity', 'punish', 'steady']

function SkillRow({ skill }: { skill: Skill }) {
  const { t } = useTranslation()
  const { key, value, hits, total, mistakeRate } = skill
  const ratio = RATIOS.includes(key)
  const detail = () => {
    if (value === null) return t(ratio ? 'myGames.fewGames' : 'insights.few')
    return ratio ? t('insights.nOfN', { hits, total }) : t('myGames.mistakeShare', { percent: mistakeRate ?? 0 })
  }
  return (
    <styled.li display="grid" gridTemplateColumns="7em 1fr" columnGap="2" alignItems="center" title={ratio ? t(`insights.skillHint.${key}`) : undefined}>
      <styled.span fontSize="sm">{t(`insights.skill.${key}`)}</styled.span>
      <styled.i display="block" h="6px" borderRadius="full" bg="border" overflow="hidden">
        <styled.u
          display="block"
          h="100%"
          w="var(--score)"
          borderRadius="inherit"
          bg="accent"
          textDecoration="none"
          style={{ ['--score' as string]: `${value ?? 0}%` }}
        />
      </styled.i>
      <styled.small gridColumn="2" color="fg.muted" fontSize="2xs">
        {detail()}
      </styled.small>
    </styled.li>
  )
}

export function Skills({ insights }: { insights: Insights }) {
  const { t } = useTranslation()
  const trend = insights.games.map((game) => game.accuracy)
  return (
    <Box display="grid" gridTemplateColumns="minmax(200px, 300px) 1fr" alignItems="start" gap="4" _phone={{ gridTemplateColumns: '1fr' }}>
      <Radar skills={insights.skills} label={(key) => t(`insights.skill.${key}`)} />
      <div>
        <styled.ul display="grid" gap="2" m="0" p="0" listStyle="none">
          {insights.skills.map((skill) => (
            <SkillRow key={skill.key} skill={skill} />
          ))}
        </styled.ul>
        {trend.filter((value) => value !== null).length >= 2 && (
          <>
            <Subheading>
              {t('insights.trend')}{' '}
              <Text as="span" tone="muted" size="sm">
                {t('insights.trendHint')}
              </Text>
            </Subheading>
            <Trend points={trend} />
          </>
        )}
      </div>
    </Box>
  )
}
