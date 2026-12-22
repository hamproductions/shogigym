export default {
  id: 'shikenbisha-vs-ibisha--kakukoukan',
  title: '角交換四間飛車：交換後の守備と銀の通路',
  titleEn: 'Bishop-Exchange Fourth File Rook: Defenders and Silver Routes',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '角交換四間飛車の標準的な駒組みを題材に、候補手を新ペタショック定跡（MIT）と照合し、合法手・エンジンで検証した独自の比較教材。日々頓死の記事 https://hibitonshi.com/kakukoukan-shiken/ は戦法の概念を確認する参考資料で、記事の図・分岐構成・文章は使用していない。',
  goalFormation:
    '飛車６八、玉２八、銀３八、金５八の配置に左銀７七を加えた。双方が角を持つため、銀を動かす際は空く升への角打ちも調べる。６六歩だけでは６六に銀を出せない。歩がさらに動いた後の空き升を確認する。',
  goalLabel: '角を持ち合い、銀の進路を確認',
  ideas: [
    {
      ja: '角交換を自分からするなら、先に玉を中央から離します。角を打たれて王手になる心配が減ります。交換のあとは、角のいた升を自分の銀の通り道に使います。',
      en: 'If you are the one trading bishops, move your king off the center first, so drops with check are less of a worry. Then use the square your bishop left as a road for your silver.',
    },
    {
      ja: '角を持ち合うと、相手はあなたの駒ではなく、駒と駒の間の空いた升を見ています。銀を上げたら、その後ろを金で埋めて、打ち込める升を先に減らします。',
      en: 'With bishops in hand, they are studying the gaps between your pieces. When a silver goes up, fill the space behind it with a gold before they find a square to drop on.',
    },
    {
      ja: '銀の通り道を空けるために歩をぶつけたら、取った相手の歩が次にどこへ利くかを見ます。空いた升へ銀を急ぐと、その歩に取られます。先に歩を片づけてから銀を出します。',
      en: 'When you push a pawn to clear a road for your silver, look at what the capturing pawn now attacks. Often it is the very square you cleared, so deal with that pawn before the silver steps in.',
    },
  ],
  rootComment:
    '角道を閉じずに飛車を振り、自分から角を交換する四間飛車です。角を持ち合うと打ち込みの隙が大切になるので、左の銀と金で８筋と７筋を固め、相手に角を打たせない形を作ります。銀をさらに前へ出すときは、その升が相手の歩に狙われていないかを確かめてください。',
  rootCommentEn:
    'In this Fourth File Rook, Sente leaves the diagonal open and trades the bishops voluntarily. With bishops in hand, gaps matter, so the left silver and gold are used to cover the seventh and eighth files and deny drops. Before advancing the silver further, check that no enemy pawn attacks its destination.',
  line: {
    moves: '7g7f 3c3d 2h6h 8c8d 5i4h 8d8e 8h2b+ 3a2b 7i8h 5a4b 4h3h 7a6b 3h2h 4b3b 3i3h 2b3c 4i5h 6a5b 6i7h 4a4b 8h7g 1c1d 1g1f 5c5d 5g5f 6c6d',
    asks: {
      2: 'この戦法では▲６六歩と角道を閉じません。角交換を歓迎したまま、方針を決める手はどれですか？',
      6: '玉が動き、交換後に王手をかけられる心配が減りました。自分から局面を動かす手はどれですか？',
      8: '８七を守りながら、７八は後で金のために空けておきます。左の銀をどう使いますか？',
      14: '玉が右に収まりました。その横を守る手はどれですか？',
      18: '左側には、まだ角を打ち込まれる隙があります。銀を後ろから支えながら埋める手はどれですか？',
      20: '後手は△８六歩と飛車先を交換しようとしています。その地点に利きを増やす手はどれですか？',
    },
    asksEn: {
      2: 'This strategy does not close the diagonal with ▲6六歩. Which move commits to the plan while welcoming a bishop trade?',
      6: 'Your king has stepped aside, so a trade is less risky. Which move takes the initiative?',
      8: 'You want to guard 8g but keep 7h free for a gold. How do you use the left silver?',
      14: 'The king has settled on the right. Which move guards its side?',
      18: 'There are still gaps for a bishop drop on the left. Which move fills them while supporting the silver?',
      20: 'Gote wants to trade with △8六歩. Which move adds control of that square?',
    },
    notes: {
      2: '▲６八飛。角道を開けたまま飛車を振るので、いつでも角交換ができます。',
      4: '▲４八玉。角を交換すると打ち込みが増えるので、先に玉を中央から離します。',
      6: '▲２二角成と交換します。△同銀で後手の銀は２二へ動き、先手は左の銀を角のいた場所に使えるようになります。',
      8: '▲８八銀で８七を守り、次に▲７七銀と上がる道を作ります。７八は金のために残しました。',
      12: '▲２八玉で、飛車が抜けて広くなった右側に玉を収めます。',
      14: '▲３八銀で玉の横を守ります。左の銀は攻めと受けに、右の銀は囲いにと役割を分けました。',
      15: '△３三銀は２四と４四に利かせ、角の打ち込みにも備える手です。',
      16: '▲５八金で中央と玉の横をつなぎます。',
      18: '▲７八金で８七、７七、６七に利かせます。銀が７七へ上がっても後ろから支えられ、角を打つ隙も減りました。',
      20: '▲７七銀で８六に利かせ、飛車先の歩交換を受けます。銀は６六へ出ることもできますが、そこへ歩がいるときは進めません。',
      22: '▲１六歩で玉の逃げ道を作り、相手の動きを待ちます。',
      24: '▲５六歩で５五に利かせ、中央に銀を進められにくくします。',
      25: '△６四歩は６五に利かせ、先手の６筋からの動きを抑える手です。',
    },
    notesEn: {
      2: '▲6八飛 swings the rook with the diagonal open, so a bishop trade is available at any time.',
      4: '▲4八玉 leaves the center first, because drops become a danger after the trade.',
      6: '▲2二角成 trades. After △同銀 Gote’s silver stands on 2b, and Sente’s left silver gains the square the bishop left.',
      8: '▲8八銀 guards 8g and can step up to 7g next, leaving 7h for the gold.',
      12: '▲2八玉 settles the king on the side the rook vacated.',
      14: '▲3八銀 guards the king’s side. The left silver will fight while the right one stays in the castle.',
      15: '△3三銀 covers 2d and 4d and helps prevent a bishop drop.',
      16: '▲5八金 links the center with the king’s side.',
      18: '▲7八金 covers 8g, 7g and 6g. It will support a silver on 7g and leaves fewer gaps for a bishop.',
      20: '▲7七銀 covers 8f against the rook-pawn trade. It can also head for 6f, provided no friendly pawn is there.',
      22: '▲1六歩 gives the king an escape route and waits.',
      24: '▲5六歩 covers 5e and makes it harder for a silver to enter the center.',
      25: '△6四歩 covers 6e and restrains Sente’s play on the sixth file.',
    },
    comment: '７七の銀が６六へ出るには、６六を空ける必要があります。自分の駒が進路にいないかを先に確かめ、持ち角による反撃も頭に入れて判断します。',
    commentEn:
      'To bring the silver from 7g to 6f, that square must first be empty. Check whether Sente’s own pieces stand in the way, and keep the possibility of bishop drops in mind.',
    branches: [
      {
        kind: 'alt',
        moves: '6g6f 6b5c 6f6e 6d6e',
        asks: {
          2: '銀が出たい場所を自分の歩がふさいでいます。場所を空けながら、後手の歩にぶつける手はどれですか？',
        },
        asksEn: {
          2: 'Your own pawn blocks the square your silver wants. Which move clears it and makes contact with Gote’s pawn?',
        },
        notes: {
          0: '▲６六歩で飛車の前の歩を伸ばし、６筋で戦う準備をします。',
          1: '△５三銀で６四の歩を支えます。',
          2: '▲６五歩とぶつけ、銀のために６六を空けます。歩は飛車が後ろから支えています。',
          3: '△同歩と取られると、後手の歩が６六をにらみます。先に▲同飛や別の手を考える場面で、銀はまだ出られません。',
        },
        notesEn: {
          0: '▲6六歩 advances the pawn in front of the rook to prepare a fight on the sixth file.',
          1: '△5三銀 supports the pawn on 6d.',
          2: '▲6五歩 makes contact and clears 6f for the silver, with the rook behind the pawn.',
          3: 'After △同歩 Gote’s pawn covers 6f. Consider ▲同飛 or another move first, because the silver cannot go there yet.',
        },
        comment: '６六は空きましたが、後手歩６五がその升を狙っています。合法に進める升と、安全に進める升は同じではありません。',
        commentEn: 'Square 6f is empty, but Gote’s pawn on 6e attacks it. A legal destination is not necessarily a safe one.',
        branches: [
          {
            kind: 'deviation',
            moves: '7g6f 6e6f 6h6f',
            notes: {
              0: '▲６六銀は空いた升へ進む手ですが、６五の歩に取られます。',
            },
            notesEn: {
              0: '▲6六銀 enters the empty square, but the pawn on 6e can take it.',
            },
            comment:
              '▲６六銀は△同歩で銀を失います。▲同飛で取り返しても得るのは歩だけで、銀と歩の交換です。自歩が空けた升へ進めることだけを根拠に、銀を出してはいけません。',
            commentEn:
              '▲6六銀 loses the silver to △同歩. ▲同飛 recaptures only the pawn, leaving a silver-for-pawn loss. An empty square alone does not justify advancing the silver.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '9g9f 9c9d',
        notes: {
          0: '▲９六歩で一手待ちます。銀と歩の形を崩さず、後手から先に動いてもらう考え方です。',
        },
        notesEn: {
          0: '▲9六歩 waits a move, keeping the formation intact and inviting Gote to act first.',
        },
        comment: '７七の銀と６七の歩を残す比較です。端歩の突き合いは一例です。銀の進出を急がない場合も、角打ちと８筋の圧力を確かめます。',
        commentEn:
          'This comparison keeps the silver on 7g and the pawn on 6g. The edge moves are only an example. Even without rushing the silver forward, look at bishop drops and the pressure on the eighth file.',
      },
    ],
  },
}
