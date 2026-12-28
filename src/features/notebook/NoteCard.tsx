import type { ReactNode, Ref } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon } from '@/app/icons'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import type { Picture } from './picture'
import { Hint, Item, More, PictureFrame, Tap, Words } from './notebook.styles'

type Props = {
  picture?: Picture
  label: string
  open: boolean
  bigBoard: boolean
  onToggle: () => void
  words: ReactNode
  children?: ReactNode
  ref?: Ref<HTMLLIElement>
}

export function NoteCard({ picture, label, open, bigBoard, onToggle, words, children, ref }: Props) {
  const { t } = useTranslation()
  const enlarged = open && !bigBoard
  return (
    <Item ref={ref} data-open={open || undefined}>
      <Tap layout={open ? 'stack' : 'row'} aria-expanded={open} disabled={!picture} onClick={onToggle}>
        {(!open || enlarged) && (
          <PictureFrame blank={!picture}>{picture && <MiniBoard board={enlarged ? picture.whole : picture.small} label={label} />}</PictureFrame>
        )}
        <Words>
          {words}
          <Hint>
            <Icon name={open ? 'check' : 'analyze'} size={14} />
            {t(bigBoard ? (open ? 'notebook.closeBoard' : 'notebook.showOnBoard') : open ? 'notebook.makeSmaller' : 'notebook.enlarge')}
          </Hint>
        </Words>
      </Tap>
      {open && children && <More>{children}</More>}
    </Item>
  )
}
