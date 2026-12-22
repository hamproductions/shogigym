export default {
  id: 'sankenbisha-vs-nakabisha--aifuri',
  title: '石田流と中飛車：７筋の歩と中央の銀',
  titleEn: 'Ishida versus Central Rook: Seventh-File Pawns and a Central Silver',
  myStrategy: 'sankenbisha',
  opponentStrategy: 'nakabisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '先手石田流と後手ゴキゲン中飛車の標準的な相振り配置を新ペタショック定跡（MIT）の候補手と照合。歩の打ち直しと、端へ出した角の活用を、独立した短い比較枝として新しく構成。',
  goalFormation:
    '先手は飛車７六・歩７五・桂７七の石田流、玉３八・金４八５八・銀２八の金無双。銀６七は中央の５六を守り、比較枝で７筋の歩成りと打ち直し、角を９七へ出して飛車と一緒に使う形を読む。',
  goalLabel: '飛車の筋と銀の守備範囲を合わせる',
  ideas: [
    {
      ja: '玉の近くでぶつけた歩を相手が放っておいたら、取られるとわかっていても成ります。守りの銀が前へ引き出されるので、飛車が利く升へ歩を打ち直し、戻る前に攻めます。',
      en: 'When they ignore your pawn contact near their king, promote even though it will be captured. A defending silver is dragged forward, and you drop another pawn against it, backed by your rook, before it can go home.',
    },
    {
      ja: '桂を跳ねて自分の角の道がふさがったら、桂をまた動かすより、端の歩を突いて角の新しい出口を作ります。飛車の前の歩を交換したとき、角の道も一緒に開く位置を選びます。',
      en: 'When your knight has blocked your bishop, do not rush the knight forward again. Push the edge pawn and give the bishop a new way out, on a diagonal that opens together with your rook when you trade the pawn in front of it.',
    },
    {
      ja: '相手の銀が中央の歩の横に並んだら、次はその歩を突いて破ってきます。突かれる升に自分の銀を利かせておき、もっと早い攻めが見つかるまで持ち場を離れません。',
      en: 'When their silver draws level with the central pawn, pushing that pawn is their next break. Keep your own silver covering the square in front of it, and leave that post only when you have a faster attack.',
    },
  ],
  goalSfen: 'ln3g1nl/1ksgr2b1/1ppp1p1p1/p5p1p/2PPps3/2R5P/PPNSPPPP1/1B2GGKS1/L6NL b - 1',
  rootComment:
    '先手の石田流と後手の中飛車が向き合う相振り飛車です。飛車を７六に浮かせ、７五の歩と桂を合わせて、後手玉に近い７筋から攻めます。後手は５五の歩を足場に中央を攻めてくるので、６七の銀で５六を守りながら、７筋をすぐ破るか、角も加えてから攻めるかを選んでください。',
  rootCommentEn:
    'Sente’s Ishida formation faces Gote’s Central Rook, with both rooks ranged. Float the rook to 7f and combine it with the pawn on 7e and a knight to attack the seventh file near Gote’s king. Gote uses the pawn on 5e as a central base, so keep 5f covered with the silver on 6g and choose between breaking the seventh file at once and bringing the bishop into the attack first.',
  line: {
    moves:
      '7g7f 3c3d 6g6f 5c5d 2h7h 8b5b 7i6h 5d5e 6h6g 3a4b 7f7e 4b5c 7h7f 5a6b 5i4h 6b7b 4h3h 7b8b 4i4h 7a7b 6i5h 6a6b 3i2h 5c4d 8i7g 9c9d 6f6e 4d4e 1g1f 1c1d',
    notes: {
      2: '▲６六歩。角交換を避け、駒組みの時間を作ります。６七に銀を置く場所もできました。',
      4: '▲７八飛。７筋の歩を伸ばし、後手玉に近い筋から攻める準備です。',
      5: '△５二飛。後手も飛車を振り、中央の歩を攻めに使います。',
      7: '△５五歩。中央に足場を作り、後で銀を出す狙いです。',
      8: '▲６七銀。５六に利かせて、△５六歩からの中央突破に備えます。６六の歩も支え、後で浮く飛車の守りにもなります。',
      10: '▲７五歩。７六を空け、飛車がその歩の後ろに立てるようにします。',
      12: '▲７六飛。石田流の要の位置です。７四での歩交換を支え、六段目を横にも動けます。６七の銀がこの飛車を守っています。',
      16: '▲３八玉。攻める７筋と戦いになる中央から、玉を離しました。',
      18: '▲４八金。玉の横に金を寄せ、中央からの攻めに備えます。',
      20: '▲５八金。金を二枚並べ、後手の飛車が攻めてくる５七も守りました。',
      22: '▲２八銀。玉の反対側もふさぎ、金無双を完成させます。',
      23: '△４四銀。飛車の縦の道を開け、５五の歩を銀でも支えました。',
      24: '▲７七桂。８五から７三を狙う手と、６五の歩を支える手の両方に備えます。その代わり、角８八の斜線は桂で止まります。',
      26: '▲６五歩。銀が６六へ出る場所を作りました。桂が７七にいる間、角道はまだ閉じています。',
      27: '△４五銀。５六に利かせ、中央突破の力を強めました。',
      28: '▲１六歩。玉の逃げ道を広げてから、攻める場所を選びます。',
    },
    notesEn: {
      2: '▲6六歩 avoids a bishop exchange, buys time to develop and makes a place for a silver on 6g.',
      4: '▲7八飛 prepares to push the seventh-file pawn and attack near Gote’s king.',
      5: '△5二飛 ranges Gote’s rook too, planning to use the central pawn.',
      7: '△5五歩 creates a central foothold for a silver to follow.',
      8: '▲6七銀 covers 5f against a break with △5六歩. It also supports the pawn on 6f and will protect the rook when it floats.',
      10: '▲7五歩 clears 7f so the rook can stand right behind the pawn.',
      12: '▲7六飛 is the key square of Ishida. It backs an exchange on 7d, can move sideways and is protected by the silver on 6g.',
      16: '▲3八玉 takes the king away from the seventh file and the center.',
      18: '▲4八金 brings a gold beside the king against an attack from the center.',
      20: '▲5八金 lines up the two golds and guards 5g, where Gote’s rook is pointing.',
      22: '▲2八銀 closes the other side of the king and completes Kinmusou.',
      23: '△4四銀 opens the rook’s file and gives the pawn on 5e another supporter.',
      24: '▲7七桂 can jump to 8e against 7c or support a pawn on 6e. In return, it blocks the bishop on 8h.',
      26: '▲6五歩 makes room for the silver on 6f. The bishop stays blocked while the knight is on 7g.',
      27: '△4五銀 covers 5f and adds force to a central break.',
      28: '▲1六歩 gives the king some room before choosing where to attack.',
    },
    asks: {
      8: '後手は中央の歩を伸ばし、次の前進も狙っています。５六を守りながら、後の飛車も支えられる駒の置き方は？',
      12: '７筋の歩の後ろが空きました。歩を支え、横にも動ける石田流の形にする手はどれですか？',
      24: '７筋の攻めにもう一枚加えたい場面です。後手玉のそばの７三を、次の一歩で狙える駒はどれですか？',
    },
    asksEn: {
      8: 'Gote’s central pawn may advance again. How do you guard 5f with a piece that can also support your rook later?',
      12: 'The square behind your seventh-file pawn is free. Which move gives the Ishida setup, supporting the pawn with sideways mobility?',
      24: 'You want another piece in the seventh-file attack. Which one can be made ready to aim at 7c, close to Gote’s king?',
    },
    comment:
      '飛車７六の前に歩７五、中央に銀６七があります。すぐに歩を成って攻める手と、角を９七へ出してから攻める手を別の枝で比較します。銀が中央を守っている間に攻めるので、銀は動かしません。',
    commentEn:
      'Pawn 7e stands ahead of rook 7f, with silver 6g in the center. Compare promoting the pawn at once with bringing the bishop to 9g first. The silver keeps guarding the center during the attack, so it stays where it is.',
    branches: [
      {
        kind: 'alt',
        moves: '7e7d 9d9e 7d7c+ 7b7c P*7d',
        notes: {
          0: '▲７四歩。飛車の力を使い、玉のすぐ隣の筋で歩をぶつけます。',
          1: '△９五歩。端を進め、７筋の接触を放置した例です。',
          2: '▲７三歩成。玉に王手をかけ、守りの銀か金か桂に取らせます。取られても渡すのは歩一枚で、後ろには飛車がいます。',
          3: '△７三同銀。王手は防ぎましたが、銀が玉の横から前へ引き出されました。',
          4: '▲７四歩打。飛車が守る升に歩を打ち直し、前へ出た銀を攻めます。銀が歩を取れば、飛車で取り返せます。',
        },
        notesEn: {
          0: '▲7四歩 uses the rook’s power to open contact on the file beside the king.',
          1: '△9五歩 plays on the edge and leaves the seventh-file contact alone.',
          2: '▲7三歩成 checks the king and makes a defender capture. It costs only a pawn, with the rook standing behind.',
          3: '△7三同銀 answers the check, but the silver is pulled away from the king’s side.',
          4: '▲7四歩打 attacks the displaced silver from a square the rook protects. If the silver takes the pawn, the rook recaptures.',
        },
        asks: {
          2: '後手は歩の接触に応じませんでした。歩一枚を渡すだけで玉に迫り、守りの形を崩す手はどれですか？',
          4: '守りの銀が前に引き出されました。飛車の利きを生かして、その銀をすぐに攻める手はどれですか？',
        },
        asksEn: {
          2: 'Gote ignored the contact. Which move costs only a pawn, bothers the king and disturbs its defenders?',
          4: 'A defending silver has been pulled forward. How do you attack it at once with your rook’s support?',
        },
        comment: '打ち直した歩７四は飛車７六に守られています。銀で取る手には、その飛車の取り返しがあります。',
        commentEn: 'The redropped pawn on 7d is protected by rook 7f. Capturing it with the silver permits the rook’s recapture.',
        branches: [
          {
            kind: 'deviation',
            moves: '7c7d 7f7d',
            notes: {
              0: '△７四同銀。歩は取れますが、飛車の利きに入る誤りです。銀を守る駒もありません。',
              1: '▲７四同飛。歩二枚の代わりに銀を得て、飛車が玉の近くまで進みました。',
            },
            notesEn: {
              0: '△7四同銀 takes the pawn but is a mistake: it steps onto the rook’s line with nothing protecting the silver.',
              1: '▲7四同飛 wins a silver for two pawns and brings the rook close to the king.',
            },
            asks: {
              1: '後手は打った歩を銀で取りました。その銀を守っている駒があるか確かめて、続きを指してください。',
            },
            asksEn: {
              1: 'Gote took the dropped pawn with the silver. See whether anything protects that silver, then continue.',
            },
            comment:
              '先手飛車は７四に進み、先手は銀、後手は歩二枚を持ちます。先手が取った歩は７四へ打ったため、もう手持ちにはありません。歩成りが取られても、打ち直した歩と飛車を組み合わせられる例です。後手が７四歩を取らない応手まで否定した手順ではありません。',
            commentEn:
              'Sente’s rook reaches 7d. Sente holds a silver; Gote holds two pawns. Sente spent the captured pawn on the drop to 7d and no longer holds it. Even after the promoted pawn is captured, a pawn redrop can coordinate with the rook. This example does not exclude Gote declining the pawn on 7d.',
          },
        ],
      },
      {
        kind: 'main',
        moves: '9g9f 2a3c 8h9g 2c2d 7e7d 7c7d 7f7d P*7c 7d7f',
        notes: {
          0: '▲９六歩で９七を空けます。桂に道をふさがれた角の、新しい出口です。',
          1: '△３三桂。後手も桂を使いますが、２二の角の道を自分で止めました。',
          2: '▲９七角。この斜線をふさいでいるのは自分の７五の歩だけなので、その歩を交換すれば５三まで利きが通ります。',
          3: '△２四歩。後手は角の新しい使い道を作ろうとしています。',
          4: '▲７四歩とぶつけます。歩が動くので、飛車と角の道が同時に開きます。',
          6: '▲同飛で歩を取り返し、一歩を手に入れました。角は５三の升までにらんでいます。',
          7: '△７三歩打と、歩で飛車を追い返しました。',
          8: '▲７六飛と元の位置へ戻ります。飛車の前の歩を持ち駒に変え、角も働く形になりました。',
        },
        notesEn: {
          0: '▲9六歩 frees 9g, a new way out for the bishop that the knight has blocked.',
          1: '△3三桂 develops Gote’s knight but shuts in the bishop on 2b.',
          2: '▲9七角. Only Sente’s own pawn on 7e stands on this diagonal, so trading that pawn will open the line to 5c.',
          3: '△2四歩 looks for a new use for Gote’s bishop.',
          4: '▲7四歩 makes contact. As the pawn moves, the lines of the rook and the bishop open together.',
          6: '▲同飛 regains the pawn and puts one in hand. The bishop now looks all the way to 5c.',
          7: '△7三歩打 drives the rook back with a pawn.',
          8: '▲7六飛 returns to its post. The pawn in front of the rook has become a pawn in hand, and the bishop is working too.',
        },
        asks: {
          2: '端の歩を突いて、角の新しい出口ができました。７筋の歩を交換したときに、飛車と一緒に働ける場所はどこですか？',
          4: '飛車と角の両方の前に、自分の歩が一枚だけ残っています。二枚を同時に働かせる手はどれですか？',
        },
        asksEn: {
          2: 'The edge pawn has opened a new way out for your bishop. Where will it work together with the rook once the seventh-file pawn is traded?',
          4: 'A single pawn of your own stands in front of both your rook and your bishop. Which move wakes up the two of them together?',
        },
        comment:
          '桂７七を動かさずに、角を戦いへ参加させました。▲８五桂と急ぐと、△８四歩と突かれ、桂は歩と交換するしかなくなります。後ろに戻れない駒は、応援がそろってから使います。',
        commentEn:
          'Sente brought the bishop into the game without moving the knight on 7g. If the knight hurries with ▲8五桂, △8四歩 attacks it, and all it can do is trade itself for a pawn. Use a piece that cannot retreat only when its support is ready.',
      },
    ],
  },
}
