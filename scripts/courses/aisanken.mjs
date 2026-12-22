export default {
  id: 'aisanken',
  title: '相三間飛車：角を引いて７筋を交換する',
  titleEn: 'Double Third-File Rook: Clear the Bishop Before the Pawn Trade',
  myStrategy: 'sankenbisha',
  opponentStrategy: 'sankenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source: '相三間飛車の基本配置をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '先手は飛車７四・角６八・玉２八、後手は飛車３二・角３三・玉８二。先手の７筋の歩交換では角を７七から退かして飛車の縦の道を作り、後手の７四歩を飛車で取った。互いに歩を持ち、後手も３筋の歩を３五まで進めている。',
  goalLabel: '角の位置と７筋の飛車の通り道',
  ideas: [
    {
      ja: '歩をぶつける前に、取られたら何で取り返すかを確かめます。自分の角が飛車の道をふさいでいるなら、角を引くのが先です。順番が逆だと、取った歩に逃げる一手を与えます。',
      en: 'Before you offer a pawn trade, ask what will recapture. If your own bishop blocks your rook, move the bishop first: in the wrong order, their pawn gets a free move to run.',
    },
    {
      ja: '後で角を引くつもりなら、引く場所を早めに空けておきます。そこにいる銀を一つ前へ進めると、中央の守りと角の居場所が同時にできます。',
      en: 'If a bishop will need to step back later, clear its square early. Moving the silver on through that square builds your center and the bishop’s new home at the same time.',
    },
    {
      ja: '相手があなたと同じ形に組んでいたら、相手の次の狙いも同じです。飛車の前に立っている相手の角が動いたら、その筋の歩交換が近い合図です。',
      en: 'When their setup mirrors yours, so does their plan. The moment the bishop standing in front of their rook steps away, expect the pawn trade on that file.',
    },
  ],
  goalSfen: 'ln3g1nl/1k1sg1r2/pp2s1bpp/2Rppp3/6p2/3PP4/PP2SPPPP/3B2SK1/LN1G1G1NL b Pp 1',
  rootComment:
    '双方が三間飛車に振り、先手は７筋、後手は３筋から攻め合う形です。先手の狙いは、７筋の歩を交換して飛車を前線に出し、持ち歩を手に入れることです。守りに使った７七の角が自分の飛車の道をふさぐので、いつ角を引いてから歩をぶつけるか、その順番に注意してください。',
  rootCommentEn:
    'Both players use Third File Rook, so Sente attacks on the seventh file while Gote attacks on the third. Sente’s aim is to exchange the seventh-file pawn, activate the rook and gain a pawn in hand. The bishop on 7g, useful in defense, blocks Sente’s own rook, so pay attention to when it steps back and when the pawns make contact.',
  line: {
    moves: '7g7f 3c3d 6g6f 4c4d 2h7h 8b3b 8h7g 2b3c 5i4h 5a6b 4h3h 6b7b 3h2h 7b8b 3i3h 3a4b 7f7e 3d3e 7i6h 7a6b 5g5f 5c5d 6h5g 4b5c',
    notes: {
      2: '▲６六歩。角交換を避け、双方が囲う時間のある戦いにします。',
      4: '▲７八飛。７筋の歩を攻めに使う構えです。後手玉が８筋側に囲えば、その近くを攻められます。',
      5: '△３二飛。後手も３筋から、先手玉の側を攻める構えです。',
      6: '▲７七角。８六を守り、飛車が後ろから支えています。ただし、今は飛車の前をふさいでいます。',
      7: '△３三角。後手の角も、自分の飛車の前に立ちました。',
      12: '▲２八玉。飛車と反対側の囲いに入ります。後手の飛車がいる３筋に近いので、銀と金の守りも必要です。',
      14: '▲３八銀。後手の飛車が向かう３筋に銀を置き、玉の横と３七を守ります。',
      16: '▲７五歩。次の７四での歩交換を準備します。角が飛車の前にいる間は、まだ飛車の力が届きません。',
      17: '△３五歩。後手も同じように、３筋の歩を攻めの位置まで進めました。',
      18: '▲６八銀。５七へ進み、中央を守る準備です。',
      19: '△６二銀。７三に利かせ、７筋の歩交換に備えました。',
      22: '▲５七銀。６八を空け、角が後ろへ引ける場所を作りました。５六と６六の歩も支えます。',
      23: '△５三銀。４四と６四に利かせ、中央の歩を支えます。',
    },
    notesEn: {
      2: '▲6六歩 avoids a bishop exchange and leads to a game with time to castle.',
      4: '▲7八飛 prepares to attack with the seventh-file pawn, close to Gote’s king if it castles on that side.',
      5: '△3二飛 prepares Gote’s own attack on the third file, toward Sente’s side.',
      6: '▲7七角 guards 8f with the rook supporting it, but for now it blocks that rook.',
      7: '△3三角 leaves Gote’s bishop standing in front of its own rook too.',
      12: '▲2八玉 castles opposite the rook. It is close to Gote’s rook file, so a silver and gold must help.',
      14: '▲3八銀 stands on the file Gote’s rook is aiming down, guarding 3g and the king’s side.',
      16: '▲7五歩 prepares an exchange on 7d. The rook’s power does not reach there yet while the bishop is in the way.',
      17: '△3五歩 brings Gote’s third-file pawn to its own attacking post.',
      18: '▲6八銀 heads for 5g to guard the center.',
      19: '△6二銀 covers 7c in preparation for the seventh-file exchange.',
      22: '▲5七銀 vacates 6h, giving the bishop a square to retreat to, and supports the pawns on 5f and 6f.',
      23: '△5三銀 covers 4d and 6d and supports the central pawns.',
    },
    asks: {
      4: '７筋から攻める三間飛車を選びます。歩の後ろに力を加える手はどれですか？',
      14: '後手の飛車は３筋を向いています。玉の横と、狙われる筋を一緒に守る手はどれですか？',
      16: '玉の守りが一段落しました。７四での歩交換に向けて、攻めの準備を進める手はどれですか？',
    },
    asksEn: {
      4: 'You choose Third File Rook and will attack on the seventh file. Which move puts power behind that pawn?',
      14: 'Gote’s rook points down the third file. Which move guards that file and the side of your king together?',
      16: 'Your king is reasonably safe. Which move prepares a pawn exchange on 7d?',
    },
    branches: [
      {
        kind: 'main',
        moves: '7g6h 6c6d 7e7d 7c7d 7h7d 6a5b',
        notes: {
          0: '▲６八角。自分の飛車の前を空けます。先に道を通すので、次に歩をぶつければ飛車ですぐ取り返せます。',
          1: '△６四歩。中央を進めた手で、７筋の歩交換は止めていません。',
          2: '▲７四歩。飛車の利きが７四まで届いたので、歩交換を始めます。',
          3: '△７四同歩。歩を得ましたが、前へ出た歩を守る駒はありません。',
          4: '▲７四同飛。持ち歩を手に入れ、飛車が前線に出ました。６四の歩にも横から当たります。',
          5: '△５二金。中央を固めました。後手も歩を持ったので、次は△７三歩打と飛車を追う手に備えます。',
        },
        notesEn: {
          0: '▲6八角 clears the way for the rook. With the file open first, the rook can recapture as soon as pawns meet.',
          1: '△6四歩 advances in the center and does not prevent the seventh-file exchange.',
          2: '▲7四歩 starts the exchange now that the rook’s power reaches 7d.',
          3: '△7四同歩 wins a pawn, but nothing protects the pawn that moved forward.',
          4: '▲7四同飛 gains a pawn in hand, activates the rook and attacks the pawn on 6d sideways.',
          5: '△5二金 strengthens the center. Gote has a pawn in hand too, so be ready for △7三歩打 attacking the rook.',
        },
        asks: {
          0: '７四で歩を交換したいのですが、飛車の力が前に届いていません。先に直しておくことは何ですか？',
          2: '飛車の道が通りました。準備していた７筋の攻めを始める手はどれですか？',
          4: '後手は歩で取りました。角を先に引いておいた効果を生かす手はどれですか？',
        },
        asksEn: {
          0: 'You want to exchange pawns on 7d, but your rook’s power does not reach that far. What needs fixing first?',
          2: 'The rook’s file is open. Which move starts the attack you prepared?',
          4: 'Gote captured with the pawn. Which move shows why you moved the bishop first?',
        },
        comment:
          '先手は持ち歩を手に入れ、飛車を７四まで進めました。後手も歩を持ち、３筋の攻めを残しています。７三に歩を打たれたときに飛車を引く場所を考えながら、持ち歩を使う場所を探します。',
        commentEn:
          'Sente has a pawn in hand and a rook on 7d. Gote also holds a pawn and still has the third-file attack. Think about where Sente’s rook will retreat if a pawn is dropped on 7c, and look for a useful place for Sente’s own pawn.',
      },
      {
        kind: 'alt',
        moves: '7e7d 7c7d 7g6h 7d7e 7h7e',
        notes: {
          0: '▲７四歩。角を引く前にぶつけました。飛車の道は、まだ角でふさがっています。',
          1: '△７四同歩。先手は飛車ですぐには取り返せないので、後手に一手の余裕ができました。',
          2: '▲６八角。ここで飛車の道を開け、７四の歩に当てます。',
          3: '△７五歩。もらった一手で歩を前へ逃がしました。先手の飛車に取られますが、７四には出させません。',
          4: '▲７五同飛。歩は取り返せましたが、本線より一段低い位置です。その代わり、横の利きで３五の歩に当たります。',
        },
        notesEn: {
          0: '▲7四歩 makes contact before moving the bishop, which still blocks the rook.',
          1: '△7四同歩 captures. The rook cannot recapture at once, so Gote gains a move.',
          2: '▲6八角 now opens the file and attacks the pawn on 7d.',
          3: '△7五歩 uses the extra move to push the pawn on. The rook can take it, but it does not get to 7d.',
          4: '▲7五同飛 regains the pawn one rank short of the main line. In return, the rook attacks the pawn on 3e along the rank.',
        },
        asks: {
          2: '歩を取られましたが、飛車ではまだ取り返せません。邪魔な駒を外して、その歩に当てる手はどれですか？',
        },
        asksEn: {
          2: 'Your pawn was taken, but the rook cannot recapture yet. Which move removes the obstacle and attacks that pawn?',
        },
        comment:
          '先に歩をぶつけると、後手は飛車が届くまでの一手を使えます。この例では飛車が７五で止まりましたが、守りのない３五の歩に横から当たりました。角を引く順番で、飛車の位置と狙いが変わることを比べてください。',
        commentEn:
          'If Sente makes contact first, Gote gets a free move before the rook arrives. Here the rook stopped on 7e but attacks the unprotected pawn on 3e sideways. Compare how the timing of the bishop’s retreat changes the rook’s square and targets.',
      },
    ],
  },
}
