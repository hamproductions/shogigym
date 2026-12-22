export default {
  id: 'ishida-vs-ibisha--honkumi',
  title: '石田流本組み対居飛車：桂と角の配置を８筋の攻めに結びつける',
  titleEn: 'Full Ishida Formation vs Static Rook: Coordinate Knight and Bishop',
  myStrategy: 'ishida',
  opponentStrategy: 'ibisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '石田流本組みと居飛車の基本配置をもとに、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。８筋と６筋の応酬は合法手とエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手は７五歩・７六飛・７七桂・９七角・６七銀を並べ、玉２八と３八銀で自陣を整えた。後手は８二飛と８五歩を保ち、６五歩で先手６六歩を取った。先手桂７七は６五の後手歩を取り返せる。角９七は自分の７五歩で斜線が止まるが、８六での取り返しには使える。',
  goalLabel: '浮き飛車・桂・角をそろえ、６筋と８筋を別々に数える',
  ideas: [
    {
      ja: '自分の歩が角の道をふさいでいたら、角を端へ出して別の斜線で使います。角のいた側に桂の跳ねる場所も残り、眠っていた二枚が続けて働き始めます。',
      en: 'When your own pawn shuts in your bishop, bring the bishop out to the edge and use another diagonal. The knight keeps a free square to jump to, so two sleeping pieces wake up one after the other.',
    },
    {
      ja: '相手の角が奥でじっとしているときは、斜線の途中にいるあなたの駒がどくのを待っています。桂を跳ねる前に、その後ろの香まで見通されないかを確かめます。',
      en: 'A quiet bishop deep in their camp is waiting for your piece on its diagonal to move. Before your knight jumps, check whether the line behind it runs all the way to your lance.',
    },
    {
      ja: '前へ跳ねた桂が銀に追われても、桂は後ろへ戻れません。取られるのを待たず、歩を取りながら飛車に当たる升へ成り捨てます。同じ一枚を渡すなら、相手にも一手使わせます。',
      en: 'A knight chased by a silver cannot go back. Do not wait to lose it: take a pawn with promotion on a square that hits their rook. If the piece must go, make it cost them a move.',
    },
  ],
  goalSfen: 'ln3ksnl/1r2g1g2/2ps1pbp1/p3p1p1p/1pPp5/P1R6/BPNSPPPPP/6SK1/L2G1G1NL b p 1',
  rootComment:
    '飛車・角・桂を７筋の周りに集める石田流本組みを作り、居飛車の８筋の攻めを受け止めながら仕掛けます。飛車は７六、角は９七、桂は７七が目標で、互いに支え合う形になると６筋や８筋で歩をぶつけられます。桂が前へ跳ねると角どうしの斜線や９九の香への道が開くことがあるので、仕掛ける前に後手の角の利きを確かめてください。',
  rootCommentEn:
    'Sente builds the full Ishida formation by gathering the rook, bishop and knight around the seventh file, and starts the fight while holding off Static Rook’s eighth-file attack. The targets are the rook on 7f, the bishop on 9g and the knight on 7g, where they support each other for pawn contact on the sixth or eighth file. When the knight jumps it can open a line for Gote’s bishop toward Sente’s lance on 9i, so check that diagonal before striking.',
  line: {
    moves:
      '7g7f 3c3d 7f7e 8c8d 2h7h 8d8e 7h7f 5a4b 6g6f 4a3b 5i4h 6a5b 4h3h 7a6b 3h2h 2b3c 3i3h 5c5d 7i6h 1c1d 6h6g 9c9d 9g9f 6c6d 8h9g 6b6c 8i7g 4b4a 6f6e 6d6e',
    notes: {
      2: '▲７五歩。７六に飛車を置く場所を作ります。石田流は、この歩を攻めの先頭にします。',
      4: '▲７八飛。伸ばした歩の後ろに飛車を置き、次に７六へ浮く準備をします。',
      5: '△８五歩。次に△８六歩と突き、飛車先の歩を交換する狙いです。',
      6: '▲７六飛。横の利きで８六を守り、８筋の歩交換に備えます。７五の歩も後ろから支えています。',
      8: '▲６六歩。角道を閉じて、囲いと石田流の形を作る時間を得ます。飛車が７八を離れて角の守りが減ったので、交換を避けました。',
      14: '▲２八玉。攻め合いになる６筋から８筋を離れ、美濃囲いの位置に入りました。',
      16: '▲３八銀。玉の横を守り、４九の金とつながりました。',
      18: '▲６八銀。６七へ上がり、飛車と６六の歩を支える準備です。８八の角を守る駒はなくなりますが、後手の６筋の歩はまだ６三です。△６五歩とぶつけるまでに二手かかるので、先に銀が６七へ届きます。その歩がもう６四にいるなら、▲７七桂を先に跳ねて角の道を止めます。',
      20: '▲６七銀。７六の飛車を守り、６六の歩も支えます。角が別の場所へ移っても、中央が崩れにくくなりました。',
      22: '▲９六歩。角が９七へ出るための場所を作ります。',
      24: '▲９七角。自分の歩で止まっていた斜線を離れ、８六に利かせます。７七が空いたままなので、桂もそこへ跳ねられます。',
      25: '△６三銀。６四の歩を支え、先手が６筋でぶつけたときに備えます。',
      26: '▲７七桂。６五と８五の両方に利かせ、石田流本組みが完成しました。どちらの筋で歩をぶつけても、桂が支えます。',
      27: '△４一玉。戦いが始まりそうな６筋から玉を離した手です。',
      28: '▲６五歩。桂の支えを頼りに仕掛けます。後手が取れば桂を前へ使えますが、角３三の斜線も７七まで通ります。',
      29: '△６五同歩。歩を取りましたが、この歩を守る後手の駒はありません。桂でも取り返せます。',
    },
    notesEn: {
      2: '▲7五歩 makes room for the rook on 7f. This pawn leads the attack in Ishida.',
      4: '▲7八飛 stands behind the advanced pawn and prepares to float to 7f.',
      5: '△8五歩 aims to exchange the rook pawn with △8六歩.',
      6: '▲7六飛 guards 8f sideways against the pawn exchange and supports the pawn on 7e from behind.',
      8: '▲6六歩 closes the diagonal to gain time for the castle and formation. With the rook gone from 7h, the bishop has fewer defenders, so an exchange is avoided.',
      14: '▲2八玉 leaves the sixth to eighth files, where the fight will be, and enters the Mino castle.',
      16: '▲3八銀 guards the king’s side and links with the gold on 4i.',
      18: '▲6八銀 prepares to rise to 6g to support the rook and the pawn on 6f. It leaves the bishop on 8h unguarded, but Gote’s sixth-file pawn is still on 6c and needs two moves to make contact with △6五歩, so the silver reaches 6g first. If that pawn already stood on 6d, jump with ▲7七桂 first to block the diagonal.',
      20: '▲6七銀 protects the rook on 7f and supports the pawn on 6f, so the center holds even when the bishop leaves.',
      22: '▲9六歩 makes room for the bishop on 9g.',
      24: '▲9七角 leaves the diagonal blocked by Sente’s own pawn and covers 8f. It also keeps 7g free for the knight.',
      25: '△6三銀 supports the pawn on 6d in case Sente opens the sixth file.',
      26: '▲7七桂 covers both 6e and 8e and completes the full Ishida formation. The knight can support contact on either file.',
      27: '△4一玉 moves the king away from the sixth file before the fight begins.',
      28: '▲6五歩 starts the fight with the knight’s support. If Gote captures, the knight can advance, but the bishop on 3c also gains a line to 7g.',
      29: '△6五同歩 takes the pawn, but no Gote piece protects it, and the knight can recapture.',
    },
    asks: {
      6: '後手は８筋の歩交換を狙っています。伸ばした歩を支えたまま、横の利きで受ける手はどれですか？',
      8: '角どうしが向かい合っています。石田流を組む時間を作るには、どう指しますか？',
      20: '飛車が前に出たので、支えがほしい場面です。中央の歩も一緒に守れる手はどれですか？',
      24: '角の前は自分の歩で止まり、桂もまだ使えていません。両方を生かすには、角をどこへ移しますか？',
      26: '６筋と８筋のどちらで戦いが起きても、攻めに加われる駒を用意しましょう。本組みを仕上げる手はどれですか？',
      28: '組み上がった形を攻めに使います。桂の支えがある升で、後手の６四の歩にぶつける手はどれですか？',
    },
    asksEn: {
      6: 'Gote wants to exchange pawns on the eighth file. Which move uses sideways control to stop that and still supports your advanced pawn?',
      8: 'The bishops are facing each other. How do you gain time to build your formation?',
      20: 'Your rook has moved forward and needs support. Which move protects it and the central pawn together?',
      24: 'Your own pawn blocks the bishop, and the knight is still idle. Where can the bishop go so both pieces become useful?',
      26: 'Prepare a piece that can join a fight on either the sixth or eighth file. Which move completes the formation?',
      28: 'Put the finished formation to work. Which move challenges Gote’s pawn on 6d with your knight’s support?',
    },
    comment:
      '６五の歩は桂７七で取れます。ただし桂が離れると、角３三から９九の香まで斜線が通ります。８筋では角と飛車が８六を守っているので、どちらの筋で駒を働かせるかを、この二つの条件を見て選んでください。',
    commentEn:
      'The knight on 7g can take the pawn on 6e. When it leaves, however, Gote’s bishop on 3c sees all the way to the lance on 9i. On the eighth file, Sente’s bishop and rook both guard 8f. Weigh these two facts when choosing which side to play on.',
    branches: [
      {
        kind: 'alt',
        moves: '7g6e 6c6d 6e7c+',
        notes: {
          0: '▲６五桂。歩を取り返し、７三と５三に利かせます。その代わり、７七が空いて９九の香が角３三に狙われます。',
          1: '△６四銀。香を取るより先に、桂を追う手を選びました。７五の歩にも当たります。',
          2: '▲７三桂成。追われた桂で歩を取り、８二の飛車に当てます。成桂は桂と銀に取られる升なので、歩二枚と飛車への当たりを得るための捨て駒です。',
        },
        notesEn: {
          0: '▲6五桂 regains the pawn and reaches toward 7c and 5c. In return, vacating 7g exposes the lance on 9i to the bishop on 3c.',
          1: '△6四銀 chases the knight before thinking about the lance. It also attacks the pawn on 7e.',
          2: '▲7三桂成 takes a pawn with the threatened knight and attacks the rook on 8b. A knight and a silver can capture it, so this is a sacrifice for two pawns and the attack on the rook.',
        },
        asks: {
          2: '桂が銀に追われました。ただ取られるのではなく、歩を取りながら後手の飛車に当てる行き先はどこですか？',
        },
        asksEn: {
          2: 'A silver is chasing your knight. Where can it go to win a pawn and attack Gote’s rook instead of simply being lost?',
        },
        comment:
          '先手は歩を二枚得ましたが、成桂はすぐに取られます。９九の香も後手の角に狙われたままなので、攻めを続けるか守りに戻るかを、次の応手を見て決めます。',
        commentEn:
          'Sente has two pawns, but the promoted knight can be captured at once. The lance on 9i is still in the bishop’s sight, so decide whether to keep attacking or defend after seeing Gote’s reply.',
      },
      {
        kind: 'alt',
        moves: '8g8f 8e8f 9g8f',
        notes: {
          0: '▲８六歩。角と飛車が利く８六を足場に、後手の飛車先の歩へぶつけます。６五の歩は残したままです。',
          1: '△８六同歩。取り込んできた歩は、後手の飛車が後ろから支えています。',
          2: '▲８六同角。飛車を守りに残して角で取ります。後手の飛車が角を取れば、７六の飛車で取り返せます。',
        },
        notesEn: {
          0: '▲8六歩 challenges Gote’s rook pawn from a square the bishop and rook both guard, leaving the pawn on 6e for now.',
          1: '△8六同歩 captures, with Gote’s rook supporting the pawn from behind.',
          2: '▲8六同角 takes with the bishop and keeps the rook as its defender. If Gote’s rook takes the bishop, the rook on 7f recaptures.',
        },
        asks: {
          2: '８六の歩は角でも飛車でも取れます。後手の飛車に取られたときの取り返しを残すには、どちらを使いますか？',
        },
        asksEn: {
          2: 'The bishop or the rook can take on 8f. Which one do you use so that a recapture remains if Gote’s rook takes?',
        },
        comment:
          '８筋の歩が消え、双方の飛車の間に角がいます。先手の角は飛車に守られていますが、角が動くと８筋が開くので、８七に後手の歩を打たれないかなども考えて次の置き場所を選びます。',
        commentEn:
          'The eighth-file pawns are gone, and Sente’s bishop stands in front of Gote’s rook. The rook on 7f protects it, but moving it away opens the file, so think about Gote’s drops and rook entry when choosing its next square.',
      },
    ],
  },
}
