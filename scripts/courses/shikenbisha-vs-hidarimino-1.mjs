export default {
  id: 'shikenbisha-vs-hidarimino--1',
  title: '四間飛車対左美濃：４筋へ飛車を振り替える',
  titleEn: 'Fourth-File Rook vs Left Mino: Shift to the Fourth File',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'hidarimino',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '四間飛車と左美濃の基本形をもとに、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。４筋の歩交換と飛車の退路はエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '後手は２二玉・３二銀・４一金・５二金の左美濃を保つ。先手は６八飛から４八飛へ横移動し、４筋の歩を交換した後、４四への歩打ちに飛車を４八へ引く。歩は双方一枚ずつ交換し、角と金銀は盤上に残る。',
  goalLabel: '４筋の歩を交換し、飛車の退路を確保',
  ideas: [
    {
      ja: '相手が歩を突いて自分の角道を止めたら、飛車の持ち場を変える機会です。それまで角に狙われていた歩が安全になり、飛車が守りから離れられます。',
      en: 'When a pawn push blocks their own bishop, it is time to give your rook a new file. The pawn that bishop was aiming at is safe for now, so the rook is free to leave.',
    },
    {
      ja: '出た飛車が、守られた歩で追われたら、欲張らずに元の段まで引きます。盤上の歩を持ち駒に変えられたので、下がっても手損だけでは終わりません。',
      en: 'When a protected pawn chases your advanced rook, go back to the home rank without greed. You turned a pawn on the board into one in hand, so the trip was not wasted.',
    },
    {
      ja: '飛車を追ってきた歩がもう一歩進んだら、まだ守られているかを確かめます。角の利きから外れた歩は、ただで取れることがあります。',
      en: 'When the pawn that chased your rook takes another step, check whether it is still protected. Once it leaves the bishop’s line, it may be free to take.',
    },
    {
      ja: '戦いが一段落した後、相手が自分の角と同じ筋の歩を突いてきたら、次は角の頭が狙われます。その前に、眠っている銀を角の隣へ上げて受けておきます。',
      en: 'When things calm down and they push the pawn facing your bishop, the square in front of the bishop is their next target. Bring the sleeping silver up beside it before the pawns touch.',
    },
  ],
  goalSfen: 'ln3g1nl/1r1sg1sk1/p1ppp1bpp/5pp2/1p7/2PP5/PPB1P1PPP/2S2RSK1/LN1G1G1NL w P 1',
  rootComment:
    '後手が玉を２二に入れて左美濃に囲ったときの指し方です。先手四間飛車は、玉が先に収まった後で飛車を４筋へ移し、後手玉に近い側で歩を交換します。飛車が前へ出たときに歩で追われるので、安全に下がれる場所と、角に取られる場所を見分けてください。',
  rootCommentEn:
    'Gote castles in a Left Mino with the king on 2b. After settling the king, Sente’s Fourth File Rook shifts to the fourth file and trades pawns on the side near Gote’s king. When the rook comes forward it can be chased by a pawn, so learn which squares are safe retreats and which are covered by the bishop.',
  line: {
    moves: '7g7f 3c3d 6g6f 8c8d 7i7h 8d8e 8h7g 2b3c 2h6h 5a4b 5i4h 4b3b 4h3h 3b2b 3h2h 6a5b 3i3h 3a3b 4g4f 4c4d 6h4h 7a6b 4f4e 4d4e 4h4e P*4d 4e4h',
    asks: {
      6: '８筋の歩交換が迫っています。先に受けておく手はどれですか？',
      16: '玉が奥に入りました。攻めを始める前に、玉の横へ守りを足す手はどれですか？',
      20: '後手は歩で自分の角道を止めました。その歩を目標にして、大駒の持ち場を変える手はどれですか？',
      22: '大駒の後ろ盾ができました。後手の歩にぶつけて戦いを始めてください。',
      26: '飛車が歩に追われました。目の前の歩は角に守られています。にらみを残して安全に下がる場所はどこですか？',
    },
    asksEn: {
      6: 'A pawn trade on the eighth file is coming. Which move prepares for it?',
      16: 'The king is in place. Before attacking, which move adds a defender at its side?',
      20: 'Gote’s pawn has blocked its own bishop. Which move makes that pawn a target by giving a major piece a new post?',
      22: 'Your major piece is behind you now. Make contact with Gote’s pawn and start the fight.',
      26: 'A pawn chases your rook, and the bishop protects that pawn. Where can the rook retreat safely while keeping its aim?',
    },
    notes: {
      2: '▲６六歩で角交換を避け、囲い合いに進めます。',
      6: '▲７七角で８六に利かせ、飛車先の歩交換を受けます。',
      8: '▲６八飛で四間飛車に構え、玉を右側へ囲う場所を空けました。',
      13: '△２二玉。角が３三へ上がって空いた場所に玉が入り、左美濃の形が見えてきました。',
      14: '▲２八玉で、玉を８筋の飛車から遠ざけました。',
      16: '▲３八銀で玉の横を守ります。このあと飛車が動いて６筋が空いても、玉はすぐ危なくなりません。',
      17: '△３二銀で左美濃の骨格が完成しました。後手玉は２二、角は３三で、頭の上に角がいる形です。',
      18: '▲４六歩は、４筋から攻めるための最初の一歩です。後手玉に近い筋を選んでいます。',
      19: '△４四歩は▲４五歩に備える手ですが、３三の角の利きを自分で止めました。',
      20: '▲４八飛と回り、４四の歩を狙う位置に付けました。後手の角道が止まったので、６筋を離れても６六の歩は狙われません。',
      22: '▲４五歩で開戦です。△同歩なら▲同飛と、飛車が勢いよく前へ出ます。',
      23: '△同歩で３三の角道がまた開き、６六の歩に当たりました。６六は７七の角が守っています。',
      24: '▲同飛で歩を取り返しました。飛車は４一の金をにらみ、横では８五の歩にも当たっています。',
      25: '△４四歩は、角に守られた歩で飛車を追う手です。歩を交換した筋なので二歩にはなりません。',
      26: '▲４八飛と定位置まで引きます。▲４四飛と歩を取るのは△同角で飛車を失うので選べません。歩を一枚手に持てたのが成果です。',
    },
    notesEn: {
      2: '▲6六歩 avoids a bishop trade and leads to a slower game of castling.',
      6: '▲7七角 covers 8f and meets the pawn trade on the rook’s file.',
      8: '▲6八飛 takes up the Fourth File Rook and frees the right side for the king.',
      13: '△2二玉 enters the square the bishop left, and the Left Mino takes shape.',
      14: '▲2八玉 takes the king far from Gote’s rook on the eighth file.',
      16: '▲3八銀 guards the king’s side, so the king stays safe when the rook later leaves the sixth file.',
      17: '△3二銀 completes the Left Mino frame, with the king on 2b and the bishop just above it on 3c.',
      18: '▲4六歩 is the first step of an attack on the fourth file, close to Gote’s king.',
      19: '△4四歩 prepares for ▲4五歩 but blocks Gote’s own bishop on 3c.',
      20: '▲4八飛 takes aim at the pawn on 4d. With Gote’s bishop blocked, the rook can leave the sixth file without exposing the pawn on 6f.',
      22: '▲4五歩 opens the fight. After △同歩 ▲同飛 the rook comes forward with force.',
      23: '△同歩 reopens the bishop’s line to 6f, which the bishop on 7g protects.',
      24: '▲同飛 regains the pawn. The rook eyes the gold on 4a and also attacks the pawn on 8e along the rank.',
      25: '△4四歩 chases the rook with a pawn the bishop protects. The earlier exchange makes the drop legal.',
      26: '▲4八飛 returns to base. Taking with ▲4四飛 would lose the rook to △同角. Sente has gained a pawn in hand from the exchange.',
    },
    comment: '先手は４筋の歩を交換したが、後手の左美濃の金銀は減っていない。飛車４八の退路を残すことで、次に歩を使う場所と後手８筋の動きを改めて選べる。',
    commentEn:
      'Sente traded a pawn on the fourth file, but Gote’s castle has not lost any pieces. With the rook safely back on 4h, look for the next place to use the pawn in hand and watch for play on the eighth file.',
    branches: [
      {
        kind: 'alt',
        moves: '7c7d 7h6g',
        asks: {
          1: '後手は７筋の歩を伸ばしてきそうです。７六の歩に守りを足す手はどれですか？',
        },
        asksEn: {
          1: 'Gote is likely to push further on the seventh file. Which move adds protection to your pawn on 7f?',
        },
        notes: {
          0: '△７四歩は、次に△７五歩とぶつけて７七の角頭を攻める狙いです。',
          1: '▲６七銀で７六と６六を守ります。△７五歩には、歩で取っても銀で受けても対応できます。',
        },
        notesEn: {
          0: '△7四歩 aims for △7五歩, attacking the area in front of the bishop on 7g.',
          1: '▲6七銀 guards 7f and 6f, so Sente has a choice of replies to △7五歩.',
        },
        comment: '４筋の飛車を引いた後も後手は別の筋を選べる。左銀６七は一つの備えで、後手の次の手に応じて使い方を決める。',
        commentEn:
          'After Sente retreats the rook, Gote can still choose another file. The silver on 6g is one way to prepare, and its next job depends on Gote’s move.',
      },
      {
        kind: 'deviation',
        moves: '4d4e 4h4e',
        asks: {
          1: '後手は歩を守りから離して進めました。飛車で確かめてください。',
        },
        asksEn: {
          1: 'Gote has pushed the pawn away from its protection. Test it with your rook.',
        },
        notes: {
          0: '△４五歩と進めると、歩は角の守りから外れてしまいます。',
          1: '▲同飛で歩をただで取りました。４四に歩がいなくなり、飛車を追い返す手も減っています。',
        },
        notesEn: {
          0: '△4五歩 takes the pawn out of the bishop’s protection.',
          1: '▲同飛 wins the pawn for nothing. With the pawn gone from 4d, Gote also has fewer ways to chase the rook.',
        },
        punishNote: '支えのない△４五歩は、４八の飛車に取られます。歩を進める前に、後ろから支える駒を用意しましょう。',
        punishNoteEn: 'The rook on 4h takes the unsupported pawn on 4e. Prepare a piece behind the pawn before pushing it.',
        comment: 'この取り返しは後手が４五歩を単独で進めた場合の局所的な結果。左美濃全体の評価を決めるものではない。',
        commentEn: 'This result applies only when Gote pushes to 4e without support. It does not decide the value of the whole Left Mino.',
      },
    ],
  },
}
