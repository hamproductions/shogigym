export default {
  id: 'gokigen-vs-maruyama',
  title: 'ゴキゲン中飛車 vs 丸山ワクチン：角交換後の中央を整える',
  titleEn: 'Gokigen Central Rook vs Maruyama Vaccine: Organise the Centre after Bishop Exchange',
  myStrategy: 'gokigen',
  opponentStrategy: 'maruyama',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '手順はゴキゲン中飛車と丸山ワクチンの基本形を出発点に、やねうら王の新ペタショック定跡（MIT）の候補手とエンジンで検討。解説と分岐はこのアプリのために書き下ろし。',
  goalFormation:
    '後手は５二飛と５四歩を軸に、３三銀で２筋を見張りながら４四銀を中央へ出した。６四角が先手の飛車と銀の動きを制約する一方、５筋の歩交換は両者の取り返しを確かめてから選ぶ。',
  goalLabel: '角交換後の中央を数える',
  ideas: [
    {
      ja: '角を持ち駒にしたら、守りの薄い駒を二つ同時ににらむ升を探します。すぐに取れなくても、相手の飛車が守りに回れば、その飛車がいた筋の攻めは止まります。',
      en: 'With a bishop in hand, look for a square that eyes two thinly guarded targets. Even if it wins nothing at once, their rook may have to come and defend, and its own attack stops.',
    },
    {
      ja: '中央で歩がぶつかりそうなら、急いで自分から突かず、その升に利く駒を増やして待ちます。相手が突いてきたら、後ろに支えを残して前の銀で取れます。',
      en: 'When a clash in the center is near, you do not have to start it. Add pieces that cover the square and wait: if they push, your front silver takes the pawn with support still behind it.',
    },
    {
      ja: '角交換のあとに相手の飛車の前の歩が伸びていたら、次はその歩をぶつけてきます。角が守っていた升には、銀を早めに出して代わりをさせます。',
      en: 'After a bishop trade, an advanced pawn in front of their rook means the next push is coming. The bishop was guarding that square, so bring a silver out early to take over the job.',
    },
  ],
  goalSfen: 'ln1g3nl/1k2r1g2/1ppp1pspp/p2bpsp2/7P1/P1PPP4/1P2SPP1P/1SKGG1R2/LN5NL b B 1',
  rootComment:
    '後手のゴキゲン中飛車に、先手が早い角交換で応じる丸山ワクチンです。双方が角を持つので、打ち込みの隙を作らずに、銀で２筋を守りながら中央を整えます。後手は角を好位置に打って先手の駒を縛り、もう一枚の銀を中央へ出して、５筋で歩がぶつかる瞬間に備えます。',
  rootCommentEn:
    'Sente meets Gote’s Gokigen Central Rook with the Maruyama Vaccine, an early bishop exchange. With bishops in hand on both sides, Gote must avoid leaving holes for drops, guard the second file with a silver and organize the center. Gote’s plan is to place the bishop where it restricts Sente, bring the other silver to the center and be ready when pawns meet on the fifth file.',
  line: {
    moves:
      '7g7f 3c3d 2g2f 5c5d 2f2e 8b5b 8h2b+ 3a2b 3i4h 2b3c 5i6h 5a6b 6h7h 6b7b 7i8h B*5e 5g5f 5e6d 4h5g 9c9d 9g9f 7a6b 6i6h 6b5c 4i5h 4a3b 2h3h 5c4d 6g6f 7b8b',
    notes: {
      1: '△３四歩。角道を開けます。先手からも角を交換できる状態になります。',
      3: '△５四歩。中飛車で支える歩を先に進めます。',
      5: '△５二飛。５四の歩を支え、角道を開けたまま中央で戦う構えです。角を取られても、２二は銀と飛車で取り返せます。',
      6: '▲２二角成。後手が中央で動く前に角を持ち駒にし、角道を使った攻めをなくしました。',
      7: '△２二同銀。飛車を中央に残したまま取り返します。この銀は次に３三へ出て、２筋を守ります。',
      9: '△３三銀。２四に利かせます。角がいなくなったので、先手の飛車先の歩は銀で止めます。',
      11: '△６二玉。戦いの起きやすい５筋から玉を外します。',
      13: '△７二玉。中央からさらに離れ、囲いの場所へ近づきます。',
      14: '▲８八銀。玉の横に銀を上げましたが、守っているのは玉だけです。',
      15: '△５五角打。８八の銀と３七の歩を両方の斜線でにらみます。どちらも今は守られていますが、先手の駒組みを制限できます。',
      16: '▲５六歩。角を追いながら、５七に銀を上げる場所を作りました。',
      17: '△６四角。歩の当たりを避け、３七の歩から２八、１九へ続く斜線を残します。６三の歩がこの角を守ります。',
      18: '▲５七銀。５六の歩を支えました。その代わり、３七の歩の守りは桂だけに減りました。',
      19: '△９四歩。玉が端へ逃げる道を広げます。',
      21: '△６二銀。５三へ進み、中央を支える準備です。',
      23: '△５三銀。５四の歩と６四の角を両方支えます。今は自分の飛車の前をふさいでいるので、もう一度動かす予定です。',
      25: '△３二金。３三の銀と２三の歩を支え、２筋を突破されにくくします。',
      26: '▲３八飛。角に狙われている３七の歩を、飛車で支えました。２筋への攻めは一度弱まります。',
      27: '△４四銀。飛車の縦の道を開け、５五に利かせます。先手が中央の歩を進めれば、銀でも取れます。',
      28: '▲６六歩。３七の歩を動かさずに待ちました。この歩が動くと、６四の角の斜線が１九の香まで通ってしまいます。',
      29: '△８二玉。中央の戦いに備えて、玉をもう一つ遠ざけました。',
    },
    notesEn: {
      1: '△3四歩 opens the diagonal, which also lets Sente choose to trade bishops.',
      3: '△5四歩 advances the pawn the central rook will support.',
      5: '△5二飛 supports the pawn on 5d and keeps the diagonal open. If Sente takes the bishop, the silver or the rook can recapture on 2b.',
      6: '▲2二角成 puts the bishops in hand before Gote acts in the center, removing attacks along the open diagonal.',
      7: '△2二同銀 recaptures while leaving the rook in the center. The silver can go to 3c next to guard the second file.',
      9: '△3三銀 covers 2d. With the bishop gone, the silver is what holds back Sente’s rook pawn.',
      11: '△6二玉 moves the king off the fifth file, where fighting is likely.',
      13: '△7二玉 goes farther from the center and closer to its castle.',
      14: '▲8八銀 places a silver beside the king, which is its only protector.',
      15: '△5五角打 looks at the silver on 8h and the pawn on 3g along two diagonals. Both are protected for now, but Sente’s development is restricted.',
      16: '▲5六歩 attacks the bishop and clears 5g for a silver.',
      17: '△6四角 avoids the pawn and stays on the diagonal that runs through 3g toward 2h and 1i. The pawn on 6c protects it.',
      18: '▲5七銀 supports the pawn on 5f, but leaves the pawn on 3g guarded only by the knight.',
      19: '△9四歩 gives the king more room on the edge.',
      21: '△6二銀 prepares to support the center from 5c.',
      23: '△5三銀 supports both the pawn on 5d and the bishop on 6d. It blocks Gote’s rook for now, so it will move again.',
      25: '△3二金 supports the silver on 3c and the pawn on 2c, making the second file harder to break.',
      26: '▲3八飛 protects the pawn on 3g, which the bishop attacks. Sente’s pressure on the second file eases.',
      27: '△4四銀 opens the rook’s file and covers 5e. If Sente advances the central pawn, the silver can capture it.',
      28: '▲6六歩 waits without touching the pawn on 3g. Moving that pawn would open the bishop’s line from 6d all the way to the lance on 1i.',
      29: '△8二玉 moves the king one more file away before the central fight.',
    },
    asks: {
      5: '先手は飛車先を伸ばしています。角道を閉じずに、中央の歩を支えて戦う構えはどれですか？',
      7: '角を取り返せる駒は二つあります。中央の構えを崩さず、２筋の守りにもつながる取り方はどちらですか？',
      9: '角が盤上から消え、先手の飛車先を止める駒が必要です。２四に利きを作る手はどれですか？',
      15: '先手の８八の銀は玉だけが守っています。その銀と３七の歩を同時ににらむ、持ち駒の使い方を考えてください。',
      17: '歩で追われましたが、３七への斜線は手放したくありません。安全で、守りもある引き場所はどこですか？',
      27: '５三の銀が、自分の飛車の前をふさいでいます。飛車の道を開け、５五の守りも増やす手はどれですか？',
    },
    asksEn: {
      5: 'Sente has advanced the rook pawn. Which move supports your central pawn and keeps the diagonal open?',
      7: 'Two pieces can recapture. Which one keeps your central setup and also helps defend the second file?',
      9: 'With the bishops gone, something must hold back Sente’s rook pawn. Which move creates control of 2d?',
      15: 'Only the king protects Sente’s silver on 8h. Use your piece in hand to look at that silver and the pawn on 3g together.',
      17: 'A pawn is chasing your bishop, but you want to keep the diagonal toward 3g. Where is a safe, protected square?',
      27: 'Your silver on 5c blocks your own rook. Which move opens the file and also adds control of 5e?',
    },
    comment:
      '後手は２筋を銀と金で守り、６四の角で３七の歩を動きにくくしました。中央は４四の銀と５二の飛車が見ています。すぐに歩をぶつける必要はなく、先手が動いたときに取れる駒を用意して待てる形です。',
    commentEn:
      'Gote guards the second file with a silver and gold, while the bishop on 6d makes the pawn on 3g awkward to move. The silver on 4d and the rook on 5b watch the center. There is no need to force contact: the pieces are ready to capture if Sente acts.',
    branches: [
      {
        kind: 'alt',
        moves: '5f5e 4d5e',
        notes: {
          0: '▲５五歩。中央の歩を交換しに来ましたが、後手はこの升に銀・角・歩の三枚を利かせています。',
          1: '△５五同銀。歩を取って前に進み、６六の歩に当てます。角は６四に残り、この銀を支えます。',
        },
        notesEn: {
          0: '▲5五歩 offers a central pawn exchange, but a silver, a bishop and a pawn of Gote’s all cover that square.',
          1: '△5五同銀 takes the pawn, moves forward and attacks the pawn on 6f. The bishop stays on 6d to support the silver.',
        },
        asks: {
          1: '５五の歩を取れる駒は三つあります。角と５四の歩を支えに残し、前へ出て６六にも当てる取り方はどれですか？',
        },
        asksEn: {
          1: 'Three pieces can take on 5e. Which capture leaves the bishop and the pawn on 5d as support and also attacks 6f?',
        },
        comment: '後手は歩を一枚得て、銀が５五で角と５四の歩に守られています。中央に利きを集めておいたので、先手の歩の突進をそのまま取れました。',
        commentEn:
          'Gote has won a pawn, and the silver on 5e is protected by the bishop and the pawn on 5d. Because the pieces were already aimed at the center, Sente’s advance could simply be captured.',
      },
      {
        kind: 'alt',
        moves: '2e2d 2c2d',
        notes: {
          0: '▲２四歩。飛車が３八へ移ったあとなので、この歩を後ろから支える駒がありません。',
          1: '△２四同歩。３三の銀を守りに残して、歩を得ました。飛車が２筋へ戻っても、２四は銀が守っています。',
        },
        notesEn: {
          0: '▲2四歩 comes after the rook has moved to 3h, so nothing supports the pawn from behind.',
          1: '△2四同歩 wins a pawn and leaves the silver on 3c in place. Even if the rook returns to the second file, the silver guards 2d.',
        },
        comment:
          '後手は歩を一枚持ちました。３三の銀と３二の金が残っているので、２筋の守りは崩れていません。先手の飛車が戻ってくるかを見ながら、中央の手を選べます。',
        commentEn:
          'Gote now holds a pawn. The silver on 3c and gold on 3b are still in place, so the second file remains guarded. Gote can choose a central move while watching for the rook’s return.',
      },
    ],
  },
}
