export default {
  id: 'shikenbisha-vs-hidarimino--24fu',
  title: '四間飛車対左美濃：角の守りと銀の通路を数える',
  titleEn: 'Fourth File Rook vs Left Mino: Count Bishop Defense and the Silver Blocker',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '四間飛車と左美濃の標準的な配置から独自に構成。序盤の候補手はやねうら王の新ペタショック定跡（MIT、https://github.com/yaneurao/YaneuraOu）を参照し、以後の応酬は合法手とエンジンで検証。解説は書き下ろし。',
  goalFormation:
    '先手は玉８八・銀７八・金６九と５八の左美濃を築き、角７七を残した。後手は飛車４二・銀４三・歩４五で４筋の接点を作ったが、玉５一はまだ囲えていない。後手角３三は２四を守る一方、銀４三は飛車４二の縦利きを塞ぐ。取り返しを駒ごとに数える。',
  goalLabel: '左美濃の２筋を角で受け、４筋の銀を確認',
  ideas: [
    {
      ja: '相手の玉が自分の角の真後ろに入ったら、閉じていた角道を開きます。角の交換がいつも玉のすぐそばで起こるので、相手は気軽に駒を動かせなくなります。',
      en: 'When their king settles right behind its own bishop, open your closed bishop line. Any bishop trade now happens next to the king, so they can no longer move freely.',
    },
    {
      ja: '飛車と伸ばした歩の間に自分の銀がいたら、その歩は守られていないと考えます。相手がぶつけてきたら先に取り、取られるのを待たずに歩の交換にします。',
      en: 'When your own silver stands between your rook and an advanced pawn, treat that pawn as undefended. If they make contact, capture first and turn it into an even trade.',
    },
    {
      ja: '相手の右の銀が中央の歩の後ろに並んだら、次はその隣の筋で歩がぶつかります。取り返した銀がどこまで進めるかを読み、行き先に利く銀を用意しておきます。',
      en: 'When their right silver lines up behind the center pawns, a pawn clash on the next file is coming. Work out how far it can go after recapturing, and have your silver ready to cover those squares.',
    },
  ],
  goalSfen: 'lns1k2nl/4grg2/5sbp1/ppppp1p1p/5p1P1/P1PPP3P/1PB1SPP2/1KS1G2R1/LN1G3NL b - 1',
  rootComment:
    '先手が左美濃に囲うときの、後手四間飛車の構え方です。後手は玉の囲いを後回しにして、４五まで歩を伸ばし、角で先手玉のある側と２筋の両方をにらみます。玉がまだ中央にいるので、２筋の歩交換や４筋の歩のぶつかりを、角と銀で正確に受けることが大切です。',
  rootCommentEn:
    'This is a Gote Fourth File Rook setup against Sente’s Left Mino. Gote postpones castling, pushes the pawn to 4e and uses the bishop both toward Sente’s king and over the second file. Because the king is still in the center, the bishop and silver must meet pawn contacts on the second and fourth files accurately.',
  line: {
    moves:
      '7g7f 3c3d 8h7g 8b4b 2g2f 4c4d 5i6h 3a3b 2f2e 2b3c 6h7h 4d4e 7h8h 3b4c 7i7h 4a3b 4i5h 6a5b 6g6f 7c7d 3i4h 6c6d 5g5f 9c9d 4h5g 5c5d 9g9f 1c1d 1g1f 8c8d',
    asks: {
      5: '二枚の角が向かい合ったままです。飛車を置いた筋で角道を閉じ、交換を避ける手はどれですか？',
      9: '先手は▲２四歩からの交換を狙っています。どう受けますか？',
      11: '先手の玉が角の後ろまで近づきました。閉じていた斜線を開いて、圧力をかける手はどれですか？',
      15: '先手は▲３三角成△同桂の後、▲２四歩から飛車を使う攻めを狙っています。銀が中央へ出て薄くなった２三と３三を、一手で守る手はどれですか？',
    },
    asksEn: {
      5: 'The bishops still face each other. Which move closes the line on your rook’s file and avoids the trade?',
      9: 'Sente wants to trade with ▲2四歩. How do you defend?',
      11: 'Sente’s king has moved close behind the bishop. Which move reopens the diagonal and applies pressure?',
      15: 'Sente is planning ▲3三角成 △同桂 and then ▲2四歩 to bring the rook into play. Your silver has gone to the center, so which single move guards both 2c and 3c?',
    },
    notes: {
      2: '▲７七角は８八を空け、玉が入る場所を作る左美濃の準備です。',
      3: '△４二飛で四間飛車を決めます。角は互いに守られているので、交換は急ぎません。',
      5: '△４四歩で斜線を閉じます。後ろに飛車がいるので、この歩は後で力強く伸ばせます。',
      9: '△３三角で２四に利かせます。先手が飛車まで出てくれば、角で取れる位置です。',
      11: '△４五歩で３三の角が７七の角に当たります。先手は角の後ろに玉を入れるので、角交換をいつも気にしなければなりません。',
      12: '▲８八玉で左美濃の玉の位置に入り、７七の角も玉が守ります。',
      13: '△４三銀は中央へ使う準備です。飛車の縦の利きは銀に止められるので、銀がもう一歩出るまで４五の歩は自力では守れません。',
      15: '△３二金で３三の角と２三を守ります。囲いの手を先に指すと、▲３三角成△同桂▲２四歩と攻められて２筋を破られます。相手の狙いを止めてから囲います。',
      17: '△５二金。右側の守りが間に合ったので、もう一枚の金も中央に寄せます。',
      20: '▲４八銀は、右の銀も中央へ使う準備です。',
      21: '△６四歩。まだ玉を動かさず、７筋と６筋の歩を並べて中央を広く取ります。',
      23: '△９四歩と端で様子を見ます。５筋の歩は、先手の右の銀の行き先を見てから突きます。',
      24: '▲５七銀で６六と４六を支え、▲４六歩とぶつける準備ができました。',
      25: '△５四歩。先手の銀が５七に決まり、中央の歩をそろえました。５五へ出る銀や歩にも備えています。',
      29: '△８四歩で、８八にいる先手玉の頭へ歩を近づけます。すぐの攻めではなく、将来の圧力です。',
    },
    notesEn: {
      2: '▲7七角 clears 8h for the king, preparing the Left Mino.',
      3: '△4二飛 settles on Fourth File Rook. Both bishops are protected, so there is no rush to trade.',
      5: '△4四歩 closes the diagonal. With the rook behind it, this pawn can advance strongly later.',
      9: '△3三角 covers 2d. If the rook itself comes there, the bishop can take it.',
      11: '△4五歩 lets the bishop on 3c attack the one on 7g. With the king behind that bishop, Sente must always consider a trade.',
      12: '▲8八玉 reaches the Left Mino square, and the king also protects the bishop on 7g.',
      13: '△4三銀 prepares to use the silver in the center. It blocks the rook for now, so the pawn on 4e has no backing until the silver advances again.',
      15: '△3二金 protects the bishop on 3c and the square 2c. A castle move first would allow ▲3三角成 △同桂 ▲2四歩, and the second file breaks. Stop the opponent’s plan, then castle.',
      17: '△5二金. With the right side defended in time, the other gold comes to the center.',
      20: '▲4八銀 begins bringing the right silver toward the center.',
      21: '△6四歩 keeps the king at home and lines up the seventh- and sixth-file pawns for space.',
      23: '△9四歩 waits on the edge. Gote pushes the center pawn only after seeing where Sente’s right silver goes.',
      24: '▲5七銀 supports 6f and 4f and prepares contact with ▲4六歩.',
      25: '△5四歩 lines up the center pawns now that Sente’s silver has settled on 5g, and it guards 5e against a silver or pawn.',
      29: '△8四歩 brings a pawn toward the king on 8h. It is long-term pressure, not an immediate attack.',
    },
    comment:
      '左美濃は玉８八・銀７八・金６九と５八です。後手角３三は２四へ届きますが、飛車４二と４筋の接点の間には銀４三があります。局所の取り返しと、居玉５一の安全を別々に考えます。',
    commentEn:
      'Sente’s Left Mino has the king on 8h, silver on 7h and golds on 6i and 5h. Gote’s bishop on 3c reaches 2d, but the silver on 4c stands between the rook and the contact point on the fourth file. Consider local recaptures and the safety of the uncastled king on 5a separately.',
    branches: [
      {
        kind: 'deviation',
        moves: '2e2d 2c2d 2h2d 3c2d',
        asks: {
          1: '角でも歩でも取れます。飛車が出てきたときに備えて、角を残しておく取り方はどちらですか？',
          3: '先手の飛車が歩を取り、成り込みも狙っています。角の斜めの利きを確かめて応じてください。',
        },
        asksEn: {
          1: 'The bishop or a pawn can take. Which capture keeps the bishop ready in case the rook comes forward?',
          3: 'The rook has taken a pawn and wants to promote. Check your bishop’s diagonal and respond.',
        },
        notes: {
          0: '▲２四歩は、飛車先の歩を交換しに来た手です。',
          1: '△同歩で角は３三に残り、２四の歩を後ろから守っています。',
          2: '▲同飛は歩を取り返す自然な手に見えますが、角の利きに入っています。',
          3: '△同角で飛車を取りました。△３三角と受けておいた手が、歩だけでなく飛車の侵入も防いでいます。',
        },
        notesEn: {
          0: '▲2四歩 tries to trade the pawn in front of the rook.',
          1: '△同歩 leaves the bishop on 3c, where it protects the pawn on 2d.',
          2: '▲同飛 looks like a natural recapture, but it steps into the bishop’s range.',
          3: '△同角 wins the rook. The defensive △3三角 stopped the rook as well as the pawn.',
        },
        punishNote: '歩の交換だけを見て飛車を２四へ進めると、３三の角に飛車を取られます。角の斜めの利きを先に確認しましょう。',
        punishNoteEn: 'Looking only at the pawn trade, the rook lands on 2d and the bishop on 3c takes it. Check the bishop’s diagonal first.',
        comment:
          '先手は歩を一枚取りましたが、後手は飛車を取りました。後手角が２四へ届くのはこの局面固有の防御で、後手が常に２筋で得をするという結論ではありません。',
        commentEn:
          'Sente took a pawn, but Gote took a rook. The bishop’s reach to 2d is specific to this position, so do not assume Gote always gains on the second file.',
      },
      {
        kind: 'alt',
        moves: '4g4f 4e4f 5g4f 4c4d',
        asks: {
          1: '先手が４筋の歩をぶつけてきました。４五の歩を取られる前に、どう応じますか？',
          3: '先手の銀が中央へ出てきました。その銀が４五や３五へ進むのを抑える手はどれですか？',
        },
        asksEn: {
          1: 'Sente makes contact on the fourth file. How do you respond before your pawn on 4e is taken?',
          3: 'Sente’s silver has reached the center. Which move stops it from advancing to 4e or 3e?',
        },
        notes: {
          0: '▲４六歩は、支えの薄い４五の歩を狙う手です。',
          1: '△同歩と先に取り、歩の交換にします。',
          2: '▲同銀で銀が前に出ました。５七から離れたので、６六の歩を守る駒は一枚減っています。',
          3: '△４四銀で４五、３五、５五に利かせ、先手の銀を止めます。自分の角道はふさぎますが、前線の銀どうしで釣り合いを取りました。',
        },
        notesEn: {
          0: '▲4六歩 targets the thinly supported pawn on 4e.',
          1: '△同歩 captures first and turns it into an even pawn trade.',
          2: '▲同銀 brings the silver forward. Having left 5g, it no longer helps protect the pawn on 6f.',
          3: '△4四銀 covers 4e, 3e and 5e and holds back Sente’s silver. It blocks Gote’s bishop but balances the silvers at the front.',
        },
        comment:
          '先手銀は４六で歩を取りましたが、後手は銀を４三から４四へ進めました。後手飛車４二は４三を通れますが、４四の自分の銀が４六への道を遮っています。飛車道と銀の行き先を同時に見直します。ここですぐに銀が取れると誤算しないでください。',
        commentEn:
          'Sente’s silver has taken a pawn on 4f, and Gote’s silver has moved from 4c to 4d. The rook on 4b can pass 4c, but its own silver on 4d blocks the way to 4f, so the silver on 4f cannot be captured at once.',
      },
    ],
  },
}
