import type { FormationTag } from '@/utils/formationTags'

const PLAIN = new Set([
  '四間飛車',
  '三間飛車',
  '中飛車',
  '向かい飛車',
  '右四間飛車',
  '袖飛車',
  'ノーマル四間飛車',
  'ノーマル三間飛車',
  '矢倉',
  '角換わり',
  '相掛かり',
  '棒銀',
  '原始棒銀',
  '早繰り銀',
  '腰掛け銀',
  '右玉',
  '穴熊',
  '一枚穴熊',
  '二枚穴熊',
  '三枚穴熊',
  '四枚穴熊',
  '左美濃',
])
const COMMON = new Set(['居飛車穴熊', '振り飛車穴熊', '5筋位取り中飛車'])

const tells = ({ name, kind }: FormationTag) => (name === '振り飛車' ? 0 : PLAIN.has(name) ? 1 : COMMON.has(name) ? 2 : 3) + (kind === 'castle' ? 0.5 : 0)

export const tellingName = (tags: FormationTag[]) =>
  tags.reduce<FormationTag | undefined>((best, tag) => (best && tells(best) > tells(tag) ? best : tag), undefined)
