export default {
  id: 'yagura-vs-akutsu-kyusen',
  title: '矢倉 vs 阿久津流急戦：中央の接点を数える',
  titleEn: 'Yagura vs Akutsu Rapid Attack: Count the Central Contact',
  myStrategy: 'yagura',
  opponentStrategy: 'kyusen-yagura',
  mySide: 'sente',
  userSide: 'sente',
  source: '手順は矢倉と急戦矢倉の基本形から組み立て、やねうら王の新ペタショック定跡（MIT）の候補手とエンジンで検証。解説と分岐はこのアプリのために書き下ろし。',
  goalFormation:
    '先手は８八玉・７八金・６七金・７七銀の矢倉を作った。後手は玉を４一に置いたまま、５三銀を４四へ進め、５五歩で中央に接点を作る。５五の歩と８筋の飛車を別々に数えて応じる。',
  goalLabel: '矢倉と中央の早い接点',
  ideas: [
    {
      ja: '相手の玉が途中で止まり、銀と桂が中央へ向かってきたら、次は中央の歩を突いてきます。囲いができたらすぐ右の銀を近づけ、中央で数負けしないようにします。',
      en: 'When the opponent’s king stops halfway and a silver and knight head for the center, a central pawn push comes next. As soon as your castle is ready, bring the right silver closer so that you are not outnumbered there.',
    },
    {
      ja: '飛車に王手をかけられたら、玉を逃がす前に、その飛車を取れる駒がないか見ます。囲いの銀が持ち場に残っていれば、怖い王手がただの飛車損になります。',
      en: 'When a rook gives check, see whether anything can take it before you move the king. If the silver of your castle is still at its post, a frightening check may be just a rook given away.',
    },
    {
      ja: '中央で歩を取ると相手の銀が出てくるときは、その銀の前に打つ歩が守られるかを先に見ます。守られるなら、手に入れた歩で銀を追い返せます。',
      en: 'When taking a central pawn lets the enemy silver come forward, first check whether a pawn dropped in front of it would be protected. If so, the pawn you gained can drive the silver back.',
    },
  ],
  goalSfen: 'l4k1nl/1r1sg1gb1/2n2p1p1/p1pp1sp1p/1p2p2P1/2PPP1P2/PPSG1PS1P/1KG4R1/LNB4NL b - 1',
  rootComment:
    '先手がじっくり矢倉に囲う間に、後手は玉を４一に置いたまま銀と桂を中央へ集めて早く攻めてきます。囲いの完成を急ぎすぎず、５五と８六で歩がぶつかったときに何で取り返せるかを意識してください。右の銀を早めに上げておくと反撃の形になります。',
  rootCommentEn:
    'While Sente builds Yagura, Gote leaves the king on 4a and rushes a silver and knight to the center. While castling, keep track of which piece recaptures when pawns meet on 5e or 8f. Developing the right silver in good time gives Sente counterplay.',
  line: {
    moves:
      '7g7f 8c8d 6g6f 3c3d 7i6h 8d8e 6h7g 6a5b 5g5f 3a4b 2g2f 5c5d 8h7i 4b5c 5i6h 4a3b 4i5h 5a4a 5h6g 7c7d 6h7h 8a7c 2f2e 6c6d 7h8h 9c9d 6i7h 1c1d 3g3f 7a6b 3i4h 5c4d 4h3g 5d5e',
    notes: {
      2: '▲６六歩で角道を止め、角交換のない矢倉を目指します。',
      4: '▲６八銀で７七への道を取ります。８筋の守りが間に合うように急ぎます。',
      5: '△８五歩で飛車先が伸びました。次に８六で歩を交換する狙いがあります。',
      6: '▲７七銀が８六を守ります。後で飛車が出てきたとき、この銀の利きが決め手になります。',
      8: '▲５六歩で５筋を伸ばし、５七を角の通り道として空けます。',
      10: '▲２六歩で飛車先を伸ばします。後手に攻めの準備だけをさせないための手です。',
      12: '▲７九角で角が２四や１三の方向へ利きます。８八も空き、玉の目的地になりました。',
      13: '△５三銀。４四へ出て５五の歩を後押しする、急戦の主役の銀です。',
      14: '▲６八玉と囲いへ向かいます。７八を通るため、左の金はまだ動かしません。',
      15: '△３二金で２三を守りました。ここに手をかける代わりに、玉は深く囲いません。',
      16: '▲５八金は６七へ上がる準備です。中央の戦いに備えて６六の歩を支えます。',
      17: '△４一玉で後手の囲いはほぼ終わりです。残りの手を攻めに使う方針です。',
      18: '▲６七金で６六の歩を支えます。中央に近い金なので、５六へのにらみも利きます。',
      19: '△７四歩で７三を空け、桂が跳ねる準備をします。',
      20: '▲７八玉。金を後回しにしたおかげで、この升を通れます。',
      21: '△７三桂で６五への跳躍を見せます。６六の歩が６五を守っています。',
      22: '▲２五歩で、次に２四での歩交換を狙えます。後手が中央に手を集めている間の牽制です。',
      23: '△６四歩で６五での歩のぶつかりを狙い、桂の跳躍を助けます。',
      24: '▲８八玉。中央で駒がぶつかる前に、戦場から離れた位置へ入りました。',
      26: '▲７八金で８七を守り、囲いが完成しました。',
      28: '▲３六歩で３七を空け、右の銀や桂が前へ出られるようにします。',
      30: '▲４八銀で右の銀を起こします。３七から４六へ出れば中央に利きます。',
      31: '△４四銀で５五に利かせ、次の歩突きを後押しします。２二の角道は自分の銀で止まりました。',
      32: '▲３七銀は次に４六へ出て５五に利く準備です。３六の歩も支えています。',
      33: '△５五歩で仕掛けました。▲同歩なら４四の銀が取り返して中央へ出てきます。',
    },
    notesEn: {
      2: '▲6六歩 closes the diagonal and heads for Yagura without a bishop trade.',
      4: '▲6八銀 heads for 7g so that the eighth file is defended in time.',
      5: '△8五歩 brings the rook’s pawn forward and threatens a trade on 8f.',
      6: '▲7七銀 covers 8f. This silver becomes decisive later if the rook comes out.',
      8: '▲5六歩 advances in the center and frees 5g for the bishop’s use.',
      10: '▲2六歩 extends the rook’s pawn so that Gote cannot prepare undisturbed.',
      12: '▲7九角 aims toward 2d and 1c and leaves 8h open as the king’s destination.',
      13: '△5三銀 is the main attacker: from 4d it will support a push to 5e.',
      14: '▲6八玉 heads for the castle. The left gold waits, because the king passes through 7h.',
      15: '△3二金 guards 2c. Gote will not spend moves on a deep castle.',
      16: '▲5八金 heads for 6g to support 6f before the center opens.',
      17: '△4一玉 is nearly all the castling Gote intends. The remaining moves go into the attack.',
      18: '▲6七金 supports the pawn on 6f and also covers 5f, close to the coming fight.',
      19: '△7四歩 frees 7c for the knight.',
      20: '▲7八玉 is possible because the gold was held back.',
      21: '△7三桂 eyes a jump to 6e, which the pawn on 6f guards.',
      22: '▲2五歩 threatens a trade on 2d, a distraction while Gote builds up in the center.',
      23: '△6四歩 prepares contact on 6e and supports the knight.',
      24: '▲8八玉 reaches safety before the pieces clash in the center.',
      26: '▲7八金 guards 8g and completes the castle.',
      28: '▲3六歩 vacates 3g so the right silver or knight can advance.',
      30: '▲4八銀 activates the right silver, which can reach the center through 3g and 4f.',
      31: '△4四銀 supports the coming push to 5e, though it blocks Gote’s own bishop.',
      32: '▲3七銀 is ready to go to 4f, where it bears on 5e. It also supports the pawn on 3f.',
      33: '△5五歩 opens the attack. If ▲同歩, the silver on 4d recaptures and reaches the center.',
    },
    asks: {
      6: '後手は次に８筋の歩を交換して、飛車を自由にしようとしています。８六で取り返せるように受けてください。',
      12: '７七の銀が角の斜線を止めています。角を右側へ向け、玉の入る場所も用意してください。',
      18: '後手の桂が６五へ跳んでくる将来に備えます。そこを守る６六の歩に、もう一枚の支えを加えてください。',
      20: '玉の旅はあと二手です。金に先を越されると道がふさがる場所を、今のうちに通ってください。',
      28: '囲いは終わりました。中央の攻めを受け止め、反撃にも使える右側の駒の出口を作ってください。',
      32: '後手は５五での歩のぶつかりを狙っています。右の銀を、そこへ応援に行ける位置まで進めてください。',
    },
    asksEn: {
      6: 'Gote wants to trade pawns on the eighth file and free the rook. Defend so that a piece can recapture on 8f.',
      12: 'Your silver on 7g blocks the bishop. Point the bishop toward the right side and free the king’s square.',
      18: 'Gote’s knight may later aim at 6e. Add another support to your pawn on 6f, which guards that square.',
      20: 'Your king needs two more moves. Pass through the square that a gold would otherwise block.',
      28: 'The castle is done. Open an exit on the right for a piece that can both meet the central attack and strike back.',
      32: 'Gote is preparing contact on 5e. Bring the right silver within reach of that fight.',
    },
    comment: '先手の囲いは完成しています。５五の歩を取れば後手の銀が中央へ出てきます。その銀をどう追い返すかまで考えて、中央の戦いを受け止めます。',
    commentEn:
      'Sente’s castle is complete. Taking on 5e brings Gote’s silver into the center; plan how to drive that silver back, and meet the fight in the center.',
    branches: [
      {
        kind: 'main',
        moves: '5f5e 4d5e P*5f 5e4d 3g4f',
        asks: {
          2: '後手の銀が中央へ出て、６六の歩に当たっています。手に入れたばかりの駒を使って、銀を追い返す手はどれですか？',
        },
        asksEn: {
          2: 'Gote’s silver has reached the center and attacks your pawn on 6f. How do you drive it back with the piece you have just gained?',
        },
        notes: {
          0: '▲同歩で歩を手に入れます。４四の銀の取り返しは避けられません。',
          1: '△同銀で後手の銀が中央に出て、６六の歩に当たりました。',
          2: '▲５六歩打。６七の金が支えている升なので、銀はこの歩を取れません。安い歩一枚で、攻めの主役を追い返します。',
          3: '△４四銀と元の場所へ戻りました。後手は攻めの銀を二度動かしたことになります。',
          4: '▲４六銀。浮いた手で右の銀を前へ出し、５五に利かせます。これで中央の守りの数が足りました。',
        },
        notesEn: {
          0: '▲同歩 wins a pawn, but the silver on 4d can recapture.',
          1: '△同銀 centralizes the silver and hits the pawn on 6f.',
          2: '▲5六歩打. The gold on 6g supports this square, so the silver cannot take the pawn. One cheap pawn drives back the leader of the attack.',
          3: '△4四銀 returns to where it came from, so Gote has spent extra moves on the attacking silver.',
          4: '▲4六銀 uses the time gained to bring the right silver forward, where it covers 5e. Sente now has enough defenders in the center.',
        },
        comment:
          '取った歩をすぐに打って銀を追い、その間に右の銀を中央へ近づけました。後手は歩を一枚持っているので、次は△６五歩や△８六歩といった別の筋の攻めに備えます。',
        commentEn:
          'Sente used the captured pawn at once to chase the silver and brought the right silver closer in the meantime. Gote holds a pawn, so be ready for play on another file next, such as △6五歩 or △8六歩.',
        branches: [
          {
            kind: 'alt',
            moves: '8e8f 8g8f 8b8f 7g8f',
            notes: {
              0: '△８六歩で、後手は飛車先からも攻めてきました。',
              1: '▲同歩と歩で取り、７七の銀を残します。飛車が８六へ来れば、その銀で取れます。',
              2: '△同飛は王手ですが、８六は７七の銀が利いている場所です。',
              3: '▲同銀で飛車を取りました。早めに７七へ上がった銀が、飛車先の攻めを止めています。',
            },
            notesEn: {
              0: '△8六歩 opens a second front on the rook’s file.',
              1: '▲同歩 takes with the pawn and keeps the silver on 7g. If the rook comes to 8f, the silver captures it.',
              2: '△同飛 gives check, but 8f is covered by the silver on 7g.',
              3: '▲同銀 wins the rook. The silver Sente placed on 7g early has stopped the attack on this file.',
            },
            asks: {
              1: '取り込んできた歩を取れる駒は二枚あります。飛車が取り返しに来た場合を考えて、守りの銀を残す取り方を選んでください。',
              3: '王手をかけている飛車は、守られているでしょうか？一番得をする受け方を選んでください。',
            },
            asksEn: {
              1: 'Two pieces can capture the advanced pawn. Think ahead to the rook recapturing, and choose the way that keeps your silver in place.',
              3: 'Is the checking rook protected? Choose the most profitable way to answer the check.',
            },
            comment:
              '後手が飛車で取り返したために、銀に取られました。後手が歩を突いただけなら飛車は失われないので、実戦では飛車が出てくる前の利きを確かめます。',
            commentEn:
              'Gote lost the rook because it recaptured on a square the silver covers. The pawn push alone does not lose it, so in a game check who controls 8f before the rook moves.',
          },
        ],
      },
      {
        kind: 'deviation',
        moves: '4g4f 5e5f',
        punishNote: '▲４六歩は５五の歩を放っておく手です。△５六歩と取り込まれ、金で取り返すと囲いから引き離されます。続く△８六歩で８筋も攻められます。',
        punishNoteEn:
          '▲4六歩 leaves the pawn on 5e alone. After △5六歩 the gold must leave the castle to recapture, and △8六歩 opens a second front on the eighth file.',
        notes: {
          0: '▲４六歩。右の銀の前をふさぎ、中央の応援も遅らせています。',
          1: '△５六歩と取り込みました。６七の金で取り返すと金が前へつり出され、囲いから離れます。',
        },
        notesEn: {
          0: '▲4六歩 blocks the right silver’s path and delays help for the center.',
          1: '△5六歩 captures. If the gold on 6g takes back, it is pulled forward and away from the castle.',
        },
        comment: '歩がぶつかったら、別の手を指す前に、取り込まれた後の形を確かめます。ここでは先に取って銀を呼び、歩で追うほうが受けやすくなります。',
        commentEn:
          'When pawns meet, look at the position after a capture before playing elsewhere. Here it is easier to take first, let the silver come, and chase it with a pawn.',
      },
    ],
  },
}
