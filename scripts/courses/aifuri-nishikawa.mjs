export default {
  id: 'shikenbisha-vs-aifuri--nishikawa',
  title: '相振り飛車：西川流で飛車の行き先を見極める',
  titleEn: 'Double Ranging Rook: Nishikawa-Style Delayed Rook Choice',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'sankenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '相振り飛車の標準的な駒組みを踏まえ、手順・分岐・解説をアプリ用に独自に作成。初形付近の候補は同梱のMITライセンスPetaShogi定跡、合法手と局面評価はやねうら王（https://github.com/yaneurao/YaneuraOu）で確認した。',
  startSfen: 'lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1',
  goalFormation:
    '先手は八筋歩を８五まで進め、角を７七へ出す間、飛車を２八に残す。後手が三筋歩を３五へ進めた例では、先手は６八へ振って六筋の歩の後ろに飛車を置く。後手飛車も３四へ浮き、銀６三が六筋に加わるため、歩交換の前に守りを数える。',
  goalLabel: '後手の三筋を見て六筋飛車を選ぶ',
  ideas: [
    {
      ja: '相手が先に飛車の筋を決めたら、あなたの飛車はまだ動かさず、どの筋で戦っても役に立つ歩と角を動かします。相手の狙いを見てから、それに合う筋を選べます。',
      en: 'When they commit their rook first, keep yours at home and make pawn and bishop moves that help on any file. You then choose your file already knowing their plan.',
    },
    {
      ja: '飛車を大きく横へ振る予定があるなら、早いうちに終点までの段を目でたどります。途中や終点にいる角を先に上げておけば、必要になった時に一手で回れます。',
      en: 'If you plan a long sideways swing, trace the whole rank early. Move the bishop off it in advance, and the rook can reach any file in one move when the time comes.',
    },
    {
      ja: '相手の飛車の前の歩が五段目まで伸びたら、次は飛車がその後ろに浮き、あなたの玉の前で歩をぶつけてきます。その前に玉の横へ銀を上げ、狙われる歩を支えます。',
      en: 'When the pawn in front of their rook reaches the middle rank, the rook will float up behind it and the next clash is in front of your king. Put a silver beside the king first, so the pawn under attack has support.',
    },
    {
      ja: '突きたい歩の先に相手の銀が加わったら、すぐにはぶつけず、囲いを一手進めます。攻めの数が足りない間に始めるより、玉を固めてから始めるほうが、同じ交換でも楽になります。',
      en: 'When a silver joins the defense where you want to break, hold the break and finish your castle. A fight you cannot win by numbers yet is easier to start later, with a safer king.',
    },
  ],
  goalSfen: 'lng4nl/3kgs1b1/ppps3pp/3pppr2/1P4p2/P1PPP3P/2B2PPP1/3RG1SK1/LNSG3NL w - 1',
  rootComment:
    '相振り飛車で、飛車の行き先をすぐに決めず、歩と角を先に動かす西川流の考え方を学びます。６筋と８筋のどちらでも戦える形を作り、後手の動きを見てから飛車を振ります。飛車が横へ動く道をふさがないことと、後手の３筋の歩が伸びてきた時期に注意してください。',
  rootCommentEn:
    'Learn the Nishikawa approach to Double Ranging Rook: move pawns and the bishop first and delay the choice of rook file. Sente builds a position that can fight on either the sixth or the eighth file and swings the rook after seeing Gote’s plan. Keep the rook’s sideways path clear, and watch for the moment Gote advances on the third file.',
  line: {
    moves: '7g7f 3c3d 8g8f 8b3b 8f8e 4c4d 8h7g 6c6d 6g6f 7a7b 5g5f 5c5d 9g9f 5a6b 1g1f',
    asks: {
      2: '飛車をどこへ振るかはまだ見せません。向かい飛車にしたとき攻めの先頭になる歩を、先に突いてください。',
      6: '飛車が横へ大きく動く道を、終点まで空けておきたいところです。どの駒をどう使いますか？',
      8: 'もう一つの筋でも戦えるようにしながら、将来の角交換も防ぐ手はどれですか？',
    },
    asksEn: {
      2: 'Do not reveal your rook’s file yet. First advance the pawn that would lead the attack if you chose an Opposing Rook.',
      6: 'You want the rook’s sideways path clear all the way to its farthest file. Which piece moves, and where?',
      8: 'Which move prepares play on a second file and also prevents a later bishop trade?',
    },
    notes: {
      2: '▲８六歩で８筋の攻めを用意します。飛車は２八のままなので、後手には行き先がまだ分かりません。',
      3: '△３二飛と、後手が先に飛車の筋を決めました。先手はそれを見てから構えを選べます。',
      4: '▲８五歩で位を取り、後手が８筋から玉を囲いにくくします。',
      5: '△４四歩で角道が閉じました。角がぶつかる心配が減り、先手は駒組みを続けられます。',
      6: '▲７七角で８八が空き、飛車は６八にも８八にも回れます。８五の歩を後ろから支える準備にもなりました。',
      8: '▲６六歩で６筋にも争点を作れるようにします。後手が△４五歩と角道を開いても、この歩が角の利きを止めます。',
      10: '▲５六歩で中央にも利かせ、後手の歩が５五へ伸びるのを防ぎます。',
      14: '▲１六歩で、玉を右へ囲ったときの逃げ道を先に作りました。飛車はまだ待っています。',
    },
    notesEn: {
      2: '▲8六歩 prepares play on the eighth file. With the rook still on 2h, Gote cannot tell where it will go.',
      3: '△3二飛 commits Gote’s rook first, so Sente can choose a setup in response.',
      4: '▲8五歩 gains space on the eighth file and makes that side less comfortable for Gote’s king.',
      5: '△4四歩 closes the diagonal, so Sente can keep building without an immediate trade.',
      6: '▲7七角 clears 8h, so the rook can go to either 6h or 8h and support the advanced pawn from behind.',
      8: '▲6六歩 allows play on the sixth file too. If Gote reopens the diagonal with △4五歩, this pawn blocks the bishop.',
      10: '▲5六歩 covers the center and stops a pawn from advancing to 5e.',
      14: '▲1六歩 prepares an escape for a king castled on the right, while the rook keeps waiting.',
    },
    comment: '先手の飛車は２八のままです。８五の歩と７七の角だけでは攻めが成立したとは言えないので、後手の３筋と６筋の配置を続けて見ていきます。',
    commentEn:
      'The rook is still on 2h. A pawn on 8e and bishop on 7g do not make an attack by themselves, so keep watching Gote’s setup on the third and sixth files.',
    branches: [
      {
        kind: 'main',
        moves: '3d3e 2h6h 3b3d 5i4h 3a4b 4h3h 4a5b 3h2h 6a7a 3i3h 7b6c 4i5h',
        asks: {
          1: '後手が３筋で動き始めました。６四の歩とにらみ合う自分の歩を支え、玉も右へ囲える飛車の振り方はどれですか？',
          9: '後手の飛車が３筋から玉をにらんでいます。その筋の受けになり、玉の横も守る手はどれですか？',
          11: '後手は６筋に銀を足しました。戦いの前に、中央と玉をつないで囲いを仕上げてください。',
        },
        asksEn: {
          1: 'Gote is moving on the third file. Which rook swing supports your pawn facing the one on 6d and frees the right side for your king?',
          9: 'Gote’s rook looks toward your king from the third file. Which move defends that file and guards the king’s side?',
          11: 'Gote has added a silver on the sixth file. Before the fight, complete the castle by linking the center with the king.',
        },
        notes: {
          0: '△３五歩で３筋の攻めがはっきりしました。飛車が３四へ浮く場所も空いています。',
          1: '▲６八飛で６筋を選びました。２八が空くので、玉を右側へ囲えます。',
          2: '△３四飛と浮き、３五の歩を後ろから支えます。横へも動ける位置です。',
          7: '▲２八玉で、飛車がいた場所に玉が収まりました。３筋から攻められる側なので、銀と金の守りが必要です。',
          9: '▲３八銀で３七に利かせます。△３六歩とぶつけられても、玉のそばの銀が受けに働きます。',
          10: '△６三銀で６四の歩を支えました。先手が▲６五歩と仕掛けても、すぐには突破できません。',
          11: '▲５八金で美濃囲いが完成しました。攻めは６筋、守りは右側と、駒の役割がはっきりした形です。',
        },
        notesEn: {
          0: '△3五歩 reveals Gote’s attack on the third file and clears 3d for the rook.',
          1: '▲6八飛 chooses the sixth file. It also leaves 2h, so the king can castle on the right.',
          2: '△3四飛 floats up behind the pawn on 3e and can also move sideways.',
          7: '▲2八玉 settles the king where the rook used to be. Gote attacks on this side, so the king needs a silver and gold nearby.',
          9: '▲3八銀 covers 3g, so the silver beside the king helps if Gote makes contact with △3六歩.',
          10: '△6三銀 supports the pawn on 6d, so ▲6五歩 will not break through at once.',
          11: '▲5八金 completes the Mino. The sixth file is for attack and the right side for defense.',
        },
        comment:
          '先手の飛車は６八、後手の飛車は３四にいて、別々の筋で働いています。先手の６筋の歩は６六、後手の銀は６三で、まだ歩交換はありません。先手が飛車を振った時点で優劣が決まったわけではありません。',
        commentEn:
          'Sente’s rook is on 6h and Gote’s on 3d, each active on its own file. The sixth-file pawns have not been traded yet. Choosing the rook’s file does not decide who is better.',
      },
      {
        kind: 'alt',
        moves: '4a5b 2h8h',
        asks: {
          1: '後手は静かに玉を固めました。一番遠くまで伸ばした歩を、後ろから生かす飛車の振り方はどれですか？',
        },
        asksEn: {
          1: 'Gote quietly strengthened the king. Which rook swing makes the most of your farthest advanced pawn?',
        },
        notes: {
          0: '△５二金は囲いを優先する手です。３筋からの攻めは、まだ急ではありません。',
          1: '▲８八飛で、８五まで伸ばした歩の後ろに飛車が付きました。次に▲８四歩と交換を迫れます。角を７七へ出しておいたので回れました。',
        },
        notesEn: {
          0: '△5二金 puts the castle first, so the third-file attack is not yet urgent.',
          1: '▲8八飛 puts the rook behind the pawn on 8e, and ▲8四歩 can force a trade next. The earlier bishop move to 7g made this possible.',
        },
        comment:
          '後手が静かな手を指したときは、飛車を８筋へ振る手もあります。これはこの局面での選択肢です。後手が３筋を動かしたら必ず６筋、動かさなければ必ず８筋という規則ではありません。',
        commentEn:
          'After a quiet move, the eighth file is also available. This is one choice in this position, not a rule that the third-file push always means a rook on 6h and anything else means a rook on 8h.',
      },
    ],
  },
}
