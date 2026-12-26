import { BackLink } from '@/app/panels/panels.styles'
import type { Course } from '@/utils/model'
import { Box, Flex, Grid, styled } from 'styled-system/jsx'
import { checkpointsOf, type Entry } from './script'

type Props = {
  ja: boolean
  script: Entry[]
  at: number
  chapters: Course[]
  chapter: number
  ply: number
  below: boolean
  complete: boolean
  plain: boolean
  onBack: () => void
  onJump: (at: number) => void
}

export function GuideHeader({ ja, script, at, chapters, chapter, ply, below, complete, plain, onBack, onJump }: Props) {
  const checkpoints = checkpointsOf(script)
  const first = script.findIndex((entry) => entry.course === chapters[chapter]?.id)
  const last = script.findLastIndex((entry) => entry.course === chapters[chapter]?.id)
  const share = complete ? 1 : Math.max(0, at - first) / (last - first + 1)
  return (
    <Grid gridTemplateColumns="minmax(0, 1fr)" gap="2" _narrow={below ? { order: '1', mt: '4' } : undefined}>
      <Flex alignItems="center" justifyContent="space-between" flexWrap="wrap" columnGap="2">
        <BackLink minH="11" onClick={onBack}>
          ‹ {ja ? '目次' : 'Contents'}
        </BackLink>
        {plain ? (
          <styled.span color="fg.muted" fontSize="xs">
            {ja ? `第${chapter + 1}章 / ${chapters.length}` : `Chapter ${chapter + 1} of ${chapters.length}`}
          </styled.span>
        ) : (
          <styled.select
            aria-label={ja ? '解説の局面を選んで移動' : 'Jump to an explained position'}
            title={ja ? '初手から指し直さず、見たい局面へ移動します' : 'Choose a position without replaying the opening'}
            value={at}
            minW="0"
            maxW="70%"
            minH="11"
            px="2"
            border="1px solid {colors.border}"
            borderRadius="md"
            bg="panel"
            color="fg.default"
            fontSize="xs"
            fontVariantNumeric="tabular-nums"
            onChange={(event) => onJump(Number(event.target.value))}
          >
            <option value={at}>
              {ja ? `第${chapter + 1}章 / ${chapters.length}・${ply}手目` : `Chapter ${chapter + 1} of ${chapters.length} · move ${ply}`}
            </option>
            {chapters.map((entry, c) => (
              <optgroup key={entry.id} label={ja ? entry.title : (entry.titleEn ?? entry.title)}>
                {checkpoints
                  .filter((point) => point.course === entry.id)
                  .map((point, i) =>
                    point.at === at ? null : (
                      <option key={point.at} value={point.at}>
                        {ja
                          ? `第${c + 1}章・解説${i + 1}・${point.path.length}手目${point.variation ? '（別の手順）' : ''}`
                          : `Chapter ${c + 1} · position ${i + 1} · move ${point.path.length}${point.variation ? ' (variation)' : ''}`}
                      </option>
                    ),
                  )}
              </optgroup>
            ))}
          </styled.select>
        )}
      </Flex>
      <Box h="3px" borderRadius="2px" bg="surface.2" overflow="hidden" aria-hidden="true">
        <styled.i display="block" h="100%" bg="accent" transition="width {durations.normal}" style={{ width: `${share * 100}%` }} />
      </Box>
    </Grid>
  )
}
