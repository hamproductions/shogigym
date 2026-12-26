import { useTranslation } from 'react-i18next'
import { LABELS } from '@/utils/analysis'
import { moveText } from '@/utils/shogi'
import { useSession } from '@/app/hooks/session'
import { cx } from '@/app/ui/cx'
import { Icon } from '@/app/icons'
import { FlipMarks, Marks } from '@/app/ui/SideMark'
import { mistakeHeadline, mistakeIsBad, mistakeLabel, mistakeSeal, type ShownMistake } from '@/utils/mistake'
import { mainLine, promote } from '@/app/tree'
import { isGameMode, type Preview } from '@/app/types'
import { css } from 'styled-system/css'
import { styled } from 'styled-system/jsx'
import { BannerAction, banner, bannerSeal, bannerText } from './stage.styles'

const BranchTip = styled('strong', { base: { fontWeight: 'bold', color: 'highlight', _narrow: { display: 'none' } } })

const besideOpenPanel = css({ _compact: { '.app-shell[data-focus] &': { display: 'none' } } })

const endsSentence = (text: string) => /[.。!?！？]$/.test(text.trim())

type MistakeProps = { mistake: ShownMistake; preview: Preview; onBack: () => void; plainDrill: boolean; retry?: () => void }

function MistakeBanner({ mistake, preview, onBack, plainDrill, retry }: MistakeProps) {
  const { t } = useTranslation()
  const { mode, sfens, playing, setPlaying, setPreview, flipped, exitPreview } = useSession()
  const replay = () => {
    if (playing) return setPlaying(false)
    if (preview.step >= preview.moves.length) setPreview({ ...preview, step: 1 })
    setPlaying(true)
  }
  const more = preview.step < preview.moves.length
  const playLabel = playing ? t('app.pause') : mode === 'drill' && more ? t('cards.game.resume') : t('app.replay')
  const headline = mistakeHeadline(moveText(sfens[mistake.base], mistake.usi), mistake)
  const tactic = mode === 'tesuji'
  const rating = mistakeLabel(mistake)
  const label = rating && LABELS[rating].text
  return (
    <div className={cx(banner({ tone: mistakeIsBad(mistake) ? 'mistake' : 'ok' }), tactic && besideOpenPanel)} data-banner="" role="status">
      {mode !== 'drill' && <span className={bannerSeal({ tone: 'mistake' })}>{tactic ? t('tactics.notQuite') : mistakeSeal(mistake)}</span>}
      {plainDrill && <span className={bannerText({ fit: 'short' })}>{t('guide.notThatMove')}</span>}
      {retry && (
        <span className={bannerText({ fit: 'hide' })}>
          {t(['cards.game.start', 'cards.game.tried', 'cards.game.reply'][preview.step] ?? 'cards.game.line')}
        </span>
      )}
      {mode === 'drill' && !plainDrill && !retry && (
        <span className={bannerText({ fit: 'short' })}>
          <styled.span css={{ '@container replay (max-width: 15rem)': { display: 'block', lineHeight: 'tight' } }}>
            {mistakeIsBad(mistake) ? t('app.better') : t('app.lesson')}:{' '}
          </styled.span>
          <FlipMarks flipped={flipped}>{moveText(sfens[mistake.base], mistake.expected)}</FlipMarks>
        </span>
      )}
      {mode === 'tsume' && <span className={bannerText({ fit: 'short' })}>{t('app.notMate')}</span>}
      {mode === 'lesson' && label && label !== mistakeSeal(mistake) && <span className={bannerText({ fit: 'short' })}>{label}</span>}
      <span className={bannerText({ fit: 'hide' })}>
        {!plainDrill && !retry && (
          <>
            <FlipMarks flipped={flipped}>{headline}</FlipMarks>
            {endsSentence(headline) ? ' ' : t('app.headlineEnd')}
          </>
        )}
        {playing ? t('app.watchWhatFollows') : preview.step < preview.moves.length ? t('app.paused') : t('app.thatIsHowItContinues')}
      </span>
      {retry && (
        <BannerAction size="sm" bg="onFill.soft" color="inherit" onClick={exitPreview}>
          {t('cards.game.see')}
        </BannerAction>
      )}
      <BannerAction size="sm" bg="onFill.soft" color="inherit" onClick={replay} aria-label={playLabel} title={playLabel}>
        <styled.span css={{ '@container replay (max-width: 16rem)': { display: 'none' } }}>{playLabel}</styled.span>
        <styled.span display="none" css={{ '@container replay (max-width: 16rem)': { display: 'flex' } }}>
          <Icon name={playing ? 'pause' : more ? 'play' : 'reset'} size={18} />
        </styled.span>
      </BannerAction>
      {(mode !== 'drill' || retry) && (
        <BannerAction size="sm" variant="primary" bg="gofun" color="var(--banner)" fontWeight="bold" onClick={retry ?? onBack}>
          {retry ? t('cards.game.retry') : mode === 'tsume' ? t('tsume.tryAgain') : t('app.goBackAndTryAgain')}
        </BannerAction>
      )}
    </div>
  )
}

function PreviewBanner({ preview }: { preview: Preview }) {
  const { t } = useTranslation()
  const { playing, setPlaying, keepPreview, exitPreview } = useSession()
  return (
    <div className={banner()} data-banner="" role="status">
      <span className={bannerSeal()}>{t('app.preview')}</span>
      <span className={bannerText({ fit: 'hide' })}>
        {t('app.preview2')}: <Marks>{preview.title}</Marks>,{' '}
        <styled.span whiteSpace="nowrap">{t('app.moveOf', { step: preview.step, movesCount: preview.moves.length })}</styled.span>
      </span>
      <BannerAction size="sm" onClick={() => setPlaying((v) => !v)}>
        {playing ? t('app.pause') : t('app.play')}
      </BannerAction>
      <BannerAction size="sm" onClick={keepPreview} disabled={preview.step === 0}>
        {t('app.keepTheseMoves')}
      </BannerAction>
      <BannerAction size="sm" onClick={exitPreview}>
        {t('app.exitPreview')}
      </BannerAction>
    </div>
  )
}

function BranchBanner() {
  const { t } = useTranslation()
  const { atEnd, cursor, game, tree, setGame, setCursor, setTree } = useSession()
  const backToMain = () => {
    let i = 0
    const main = mainLine(tree)
    while (i < game.moves.length && main[i] === game.moves[i]) i++
    setGame((g) => ({ ...g, moves: main }))
    setCursor(i)
  }
  return (
    <div className={banner({ tone: 'branch' })} data-banner="" role="status">
      <span className={bannerSeal({ tone: 'branch' })}>{t('app.branch')}</span>
      <span className={bannerText({ fit: atEnd ? 'wrap' : 'tip' })}>
        {atEnd ? (
          t('app.variation')
        ) : (
          <>
            {t('app.moveOf2', { cursor, movesCount: game.moves.length })} <BranchTip>{t('app.playADifferentMoveTo')}</BranchTip>
          </>
        )}
      </span>
      <BannerAction size="sm" title={t('app.goBackToTheMain')} onClick={backToMain}>
        {t('app.mainLine')}
      </BannerAction>
      <BannerAction size="sm" onClick={() => setTree((tr) => promote(tr, game.moves))} title={t('app.makeThisVariationTheMain')}>
        {t('app.makeItMain')}
      </BannerAction>
    </div>
  )
}

const inBand = css(banner.raw(), { _compact: { top: '0.5', py: '0' }, _narrow: { py: '0', overflowX: 'visible' } })

function EarlierMove({ playOn }: { playOn: boolean }) {
  const { t } = useTranslation()
  const { cursor, nav, userTurn } = useSession()
  const place = cursor ? 'move' : 'start'
  const text = playOn && userTurn ? place : playOn && cursor ? 'theirs' : `${place}Only`
  return (
    <div className={inBand} data-banner="" role="status">
      <styled.span className={bannerText()} pl="1.5" css={{ _narrow: { whiteSpace: 'normal', lineHeight: 'tight', fontSize: 'xs' } }}>
        {t(`playing.back.${text}`, { cursor })}
      </styled.span>
      <BannerAction size="sm" position="relative" _before={{ content: '""', position: 'absolute', inset: '-8px 0' }} onClick={nav.last}>
        {t('app.goToTheLastMove')}
      </BannerAction>
    </div>
  )
}

function ReviewBanner() {
  const { t } = useTranslation()
  const { mode, playing, setPlaying, cursor, game, setCursor } = useSession()
  return (
    <div className={banner()} data-banner="" role="status">
      <span className={bannerSeal()}>{playing ? t('app.play') : t('app.review2')}</span>
      <span className={bannerText({ fit: playing ? 'hide' : 'tip' })}>
        {playing ? (
          t('app.playingTheLine')
        ) : (
          <>
            {t('app.moveOf2', { cursor, movesCount: game.moves.length })}{' '}
            {mode !== 'tsume' && <BranchTip>{isGameMode(mode) || mode === 'view' ? t('app.playADifferentMoveTo') : t('app.aMoveHereReplacesWhat')}</BranchTip>}
          </>
        )}
      </span>
      <BannerAction size="sm" onClick={() => (playing ? setPlaying(false) : (setCursor(game.moves.length), setPlaying(false)))}>
        {playing ? t('app.pause') : t('app.goToTheLastMove')}
      </BannerAction>
    </div>
  )
}

type BannerProps = { mistake: ShownMistake | null; onBack: () => void; playOn: boolean; plainDrill: boolean; retry?: () => void }

export function BoardBanners({ mistake, onBack, playOn, plainDrill, retry }: BannerProps) {
  const { mode, preview, onVariation, playing, atEnd } = useSession()
  if (preview)
    return mistake ? (
      <MistakeBanner mistake={mistake} preview={preview} onBack={onBack} plainDrill={plainDrill} retry={retry} />
    ) : (
      <PreviewBanner preview={preview} />
    )
  if (mode === 'spar') return atEnd ? null : <EarlierMove playOn={playOn} />
  if (onVariation) return <BranchBanner />
  if (!atEnd || (playing && mode !== 'view')) return <ReviewBanner />
  return null
}
