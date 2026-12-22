export default {
  id: 'yokofu-vs-45kaku',
  title: '横歩取り対△４五角：角打ちの時機を見分ける',
  titleEn: 'Side Pawn Picker vs B*4e: Timing the Bishop Drop',
  myStrategy: 'yokofudori',
  opponentStrategy: 'yoko-45kaku',
  mySide: 'sente',
  userSide: 'sente',
  source: '横歩取りと△４五角の基本配置をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '先手は３四の横歩を飛車で取り、角交換後に後手の飛車２二と２筋の歩打ちを受けた。先手は歩２八、金３八、銀２八で２筋を支え、後手の角２五が３四飛を狙った時は飛車を８四へ横移動した。後手は角を持たないので、次の取り合いは角２五と飛車８四の利きから読む。',
  goalLabel: '４五角を急ぐ順と、飛車２二の備え',
  ideas: [
    {
      ja: '飛車が前に出たまま角交換になったら、次は飛車と別の駒を同時に狙う角打ちが来ます。飛車で歩を取る前に、反撃もできる逃げ場所を見つけておきます。',
      en: 'When your rook is out in front and the bishops come off, expect a bishop drop that hits the rook and something else. Before your rook takes a pawn, find an escape square from which it can also strike back.',
    },
    {
      ja: '両取りをかけられて両方は助からないなら、大きいほうの駒を、敵陣に成り込める場所へ動かします。相手が一つ取る間に、こちらも駒を取りながら入れます。',
      en: 'When a fork hits two pieces and you cannot save both, move the bigger one to where it threatens to promote. While the opponent takes one piece, you go in with a capture of your own.',
    },
    {
      ja: '相手の飛車が別の筋へ回ったら、元いた筋を見ます。にらみが消えたその筋へ自分の飛車を移せば、逃げる手がそのまま攻めになります。',
      en: 'When the enemy rook swings to another file, look at the file it left. Nothing bears down it any more, so moving your own rook there turns an escape into an attack.',
    },
  ],
  goalSfen: 'lnsgkgsnl/7r1/p1pppp2p/1R7/7b1/2P6/P2PPPP1P/1SG3GS1/LN2K2NL w B3P2p 1',
  rootComment:
    '先手が飛車で３四の歩を取る横歩取りです。後手は角を交換して、２筋に飛車を回す攻めや、４五への角打ちで飛車を狙ってきます。飛車が当たりになったときに逃げられる横の道と、自陣の２筋の守りを、いつも同時に確かめてください。',
  rootCommentEn:
    'Sente captures the side pawn on 3d with the rook. Gote trades bishops and then swings the rook to the second file or drops a bishop on 4e to chase Sente’s. Keep checking two things at once: where Sente’s rook can escape sideways, and whether Sente’s second file is covered.',
  line: {
    moves: '7g7f 3c3d 2g2f 8c8d 2f2e 8d8e 6i7h 8e8f 8g8f 8b8f 2e2d 2c2d 2h2d 8f8b 2d3d 2b8h+ 7i8h',
    notes: {
      6: '▲７八金で８七と８八の角を守ります。攻め合いの前に必要な一手です。',
      9: '△同飛で後手も歩を交換し、飛車が前へ出ました。',
      10: '▲２四歩で先手も飛車先を交換します。互いに同じことをしているので、手番の使い方が差になります。',
      12: '▲同飛で飛車が四段目に出ました。２二の角のほかに、横の歩も狙えます。',
      13: '△８二飛と引き、後手は飛車を安全な位置へ戻しました。',
      14: '▲３四飛が横歩取りです。歩を一枚得しますが、飛車は角で狙われやすい場所に立ちます。',
      15: '△８八角成と交換し、後手は飛車を狙える角を手に入れました。',
      16: '▲同銀と取り、金を７八に残します。銀は８二の飛車の利きを受けていますが、金に守られています。',
    },
    notesEn: {
      6: '▲7八金 guards 8g and the bishop on 8h, a necessary move before the exchanges start.',
      9: '△同飛 completes Gote’s pawn trade and brings the rook forward.',
      10: '▲2四歩 trades on the second file too. Both sides do the same thing, so how each spends its moves makes the difference.',
      12: '▲同飛 puts the rook on the fourth rank, where it eyes the bishop on 2b and can also look sideways.',
      13: '△8二飛 returns Gote’s rook to safety.',
      14: '▲3四飛 takes the side pawn. Sente is a pawn up, but the rook now stands where bishops can harass it.',
      15: '△8八角成 trades and gives Gote a bishop to use against the rook.',
      16: '▲同銀 leaves the gold on 7h. Gote’s rook bears on the silver, but the gold protects it.',
    },
    asks: {
      6: '互いに飛車先の歩が伸び、８筋の歩交換が目前です。交換されたあとに飛車が成り込めないように備えてください。',
      14: '前へ出た飛車のすぐ近くに、誰にも守られていない駒があります。得をしながら飛車を使ってください。',
      16: '馬を取れる駒は二枚あります。８七を守っている駒を動かさずに取り返してください。',
    },
    asksEn: {
      6: 'Both rook pawns are advanced and a trade on the eighth file is next. Make sure Gote’s rook cannot break in afterwards.',
      14: 'There is an undefended piece close to your advanced rook. Use the rook to gain something.',
      16: 'Two pieces can take the horse. Recapture without moving the one that guards 8g.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8b2b P*2h P*2g 4i3h 2g2h+ 3i2h B*2e 3d8d',
        notes: {
          0: '△２二飛と回り、２九の桂まで縦に利かせました。飛車が２筋を離れた先手の弱点を突いています。',
          1: '▲２八歩で縦の利きを止めます。３九の銀が支えているので、すぐには取られません。',
          2: '△２七歩とたたき、２八の守りを崩しにきました。',
          3: '▲３八金で２八に金と銀の二枚が利きます。と金を作られても残しません。',
          5: '▲同銀でと金を取ります。金を３八に残し、２八の銀を支えさせる形です。',
          6: '△２五角は３四の飛車に当て、逆側では４七の歩を狙っています。',
          7: '▲８四飛と四段目を横に動き、８一の桂を狙います。後手の飛車が２筋へ移ったので、８筋が空いていました。',
        },
        notesEn: {
          0: '△2二飛 swings over and bears all the way down to the knight on 2i, the side Sente’s rook has left.',
          1: '▲2八歩 blocks the file, supported by the silver on 3i.',
          2: '△2七歩 strikes at the defense of 2h.',
          3: '▲3八金 puts both gold and silver on 2h, so a tokin there will not survive.',
          5: '▲同銀 removes the tokin and leaves the gold on 3h to support the silver.',
          6: '△2五角 attacks the rook on 3d and, in the other direction, the pawn on 4g.',
          7: '▲8四飛 slides along the fourth rank and eyes the knight on 8a. Gote’s rook moved to the second file, leaving the eighth open.',
        },
        asks: {
          1: '後手の飛車が自陣の下段まで直通しています。歩得した分の持ち駒を使って、その道を閉じてください。',
          3: '２八の歩を狙われています。成り込まれても二枚で取り返せるように、守りの駒を寄せてください。',
          7: '飛車が角に狙われました。後手の飛車がいなくなった側へ目を向け、攻めにも働く逃げ場所を選んでください。',
        },
        asksEn: {
          1: 'Gote’s rook has a clear line into your back rank. Spend one of your extra pawns to close it.',
          3: 'The pawn on 2h is under attack. Bring a defender closer so that two pieces can recapture if Gote promotes.',
          7: 'The bishop attacks your rook. Look toward the side Gote’s rook has left, and choose an escape square that also attacks.',
        },
        comment: '歩、金、銀の順で２筋を受け、飛車は８筋へ逃げて反撃の形になりました。受けの駒を２筋に残したまま飛車を攻めに使えることが、この順の良い点です。',
        commentEn:
          'Sente defended the second file with a pawn, gold and silver in turn, and the rook escaped to the eighth file with a threat. The defenders stay in place while the rook attacks.',
      },
      {
        kind: 'deviation',
        moves: 'B*4e 3d2d 4e6g+ 7h6g 8b8h+ 2d2a+',
        punishNote:
          '△４五角は飛車と６七の歩を同時に狙いますが、▲２四飛と戻られます。△６七角成には▲同金と取り、△８八飛成と銀を取る間に、▲２一飛成と桂を取られて竜を作られます。',
        punishNoteEn:
          '△4五角 aims at the rook and the pawn on 6g together, but the rook steps back to 2d. The gold takes the horse on 6g, and while Gote’s rook takes the silver on 8h, Sente’s rook takes the knight on 2a and becomes a dragon.',
        notes: {
          0: '△４五角は飛車と６七の歩を同時に狙う打ち込みです。',
          1: '▲２四飛で角をかわし、２一の桂へ成り込む反撃を用意します。両方を守るより、攻め返す方を選びました。',
          2: '△６七角成と歩を取って成りましたが、７八の金の利きに入っています。',
          3: '▲同金で馬を取ります。ただし金が７八を離れ、８八の銀の守りが外れました。',
          4: '△８八飛成で銀を取られ、龍を作られました。後手はこの手を当てにして角を捨てています。',
          5: '▲２一飛成で桂を取りながら先手も龍を作ります。３一の銀と１一の香にも当たり、角を二枚持っています。',
        },
        notesEn: {
          0: '△4五角 attacks the rook and the pawn on 6g at the same time.',
          1: '▲2四飛 avoids the bishop and threatens to promote on 2a, choosing counterattack over saving everything.',
          2: '△6七角成 takes the pawn and promotes, but within reach of the gold on 7h.',
          3: '▲同金 wins the horse. The gold leaves 7h, though, and the silver on 8h loses its protection.',
          4: '△8八飛成 takes the silver and makes a dragon. Gote gave up the bishop counting on this.',
          5: '▲2一飛成 takes the knight and makes a dragon for Sente. It attacks the silver on 3a and lance on 1a, and Sente holds two bishops.',
        },
        asks: {
          1: '飛車と６七の歩が同時に狙われています。角の利きから外れ、敵陣の桂にも利く場所へ飛車を移してください。',
          5: '後手に龍を作られました。守りに回らず、準備しておいた攻めで対抗してください。',
        },
        asksEn: {
          1: 'The rook and the pawn on 6g are both attacked. Move the rook out of the bishop’s reach to where it bears on a knight in Gote’s camp.',
          5: 'Gote has a dragon. Rather than defend, answer with the attack you prepared.',
        },
        comment:
          '双方が龍を作り、先手は角二枚と桂を手にしました。△４五角の両取りは怖く見えますが、飛車を２四へ戻せば反撃が間に合います。自玉の近くにも龍がいるので、受けも忘れないでください。',
        commentEn:
          'Both sides have a dragon, and Sente holds two bishops and a knight. The fork from 4e looks frightening, but the rook’s return to 2d brings counterplay in time. A dragon is near Sente’s king too, so do not forget defense.',
      },
    ],
  },
}
