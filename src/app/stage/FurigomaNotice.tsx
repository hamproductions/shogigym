import { useTranslation } from 'react-i18next'
import { dialog } from 'styled-system/recipes'
import { styled, Wrap } from 'styled-system/jsx'
import { useSettings } from '@/appearance/settings'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'

export function FurigomaNotice({ faces, spectator, onDone }: { faces: boolean[] | null; spectator: boolean; onDone: () => void }) {
  const { t } = useTranslation()
  const ja = useSettings().lang === 'ja'
  const pawns = faces?.filter(Boolean).length ?? 0
  const tokins = (faces?.length ?? 0) - pawns
  const sente = pawns >= 3
  const result = spectator
    ? t('watch.furigomaResult', { pawns, tokins, side: t(sente ? 'common.sente' : 'common.gote') })
    : ja
      ? `歩${pawns}枚・と金${tokins}枚：あなたは${sente ? '先手' : '後手'}`
      : `${pawns} pawns · ${tokins} tokins: you play ${sente ? 'Sente' : 'Gote'}`
  return (
    <styled.div position="fixed" inset="0" zIndex="100" pointerEvents="auto" cursor="pointer" onClick={onDone}>
      <div className={`${dialog().content} app-dialog`} style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)' }}>
        <styled.p mt="0" mx="0" mb="4" role="status">
          <Marks>{faces ? result : ja ? '振り駒を行います' : 'Tossing five pawns…'}</Marks>
        </styled.p>
        <Wrap gap="2" align="center" justify="flex-end" mt="4">
          <Button
            onClick={(event) => {
              event.stopPropagation()
              onDone()
            }}
          >
            {faces ? t('newGame.start') : ja ? 'スキップして対局開始' : 'Skip and start game'}
          </Button>
          {faces && <span>{spectator ? t('watch.starting') : ja ? 'どこかをクリックして対局開始' : 'Click anywhere to start'}</span>}
        </Wrap>
      </div>
    </styled.div>
  )
}
