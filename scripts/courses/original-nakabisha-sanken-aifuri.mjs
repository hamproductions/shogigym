export default {
  id: 'nakabisha-vs-sankenbisha--aifuri',
  title: '相振り中飛車：美濃と金無双、前へ出た銀',
  titleEn: 'Double Ranging Rook: Mino, Kinmusou and an Advanced Silver',
  myStrategy: 'nakabisha',
  opponentStrategy: 'sankenbisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '後手中飛車と先手三間飛車の相振りにおける５五歩・中央銀・美濃と金無双の標準的な配置から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '後手は飛車５二、歩５五、銀４五、美濃の玉８二と銀７二。先手は石田流の飛車７六と歩７五、金無双の玉３八・金４八５八・銀２八。歩を当てられた銀の引き場所を比べる。',
  goalLabel: '相手の飛車と自玉の位置を確認する',
  ideas: [
    {
      ja: '相手の飛車が玉の隣の筋で浮き、前の歩も伸びていたら、次はそこで歩をぶつけてきます。先に銀と金を玉の横へそろえておくと、始まった時に受けだけで手一杯になりません。',
      en: 'When their rook floats on the file beside your king with its pawn pushed ahead, the clash comes there next. Get a silver and a gold next to the king early, so you are free to do more than defend when it starts.',
    },
    {
      ja: '玉の近くで相手の飛車が前へ出てきたら、そこを受け続けず、飛車と銀が集まる中央で歩を突きます。相手が片側へ力を使った分、中央の取り合いはあなたの駒が働きやすくなります。',
      en: 'When their rook comes forward near your king, do not keep defending there. Push in the center, where your rook and silver already work together: they have spent their effort on one side, and your pieces are ready on the other.',
    },
    {
      ja: '相手の桂が自分の角の前へ跳ねたら、その角はしばらく眠ります。あなたの角の道だけが開けられる間に、中央の歩を動かして戦いを始めます。',
      en: 'When their knight jumps in front of their own bishop, that bishop is asleep for a while. Move your central pawn and open your own diagonal during that time, because only your bishop joins the fight.',
    },
  ],
  goalSfen: 'ln3g1nl/1ksgr2b1/1ppp1p1p1/p5p1p/2P1ps3/P1RP4P/1PNSPPPP1/1B2GGKS1/L6NL b - 1',
  rootComment:
    '先手が三間飛車に振ったのに対し、後手も中飛車で対抗する相振り飛車です。中央の歩を５五まで伸ばし、その歩を支えに３一の銀を前線へ出して攻めの形を作ります。先手の飛車は７筋から自分の玉の近くを狙うので、美濃囲いを急ぎ、歩がぶつかったら５筋で反撃する機会を探してください。',
  rootCommentEn:
    'Sente chooses Third File Rook and Gote answers with Central Rook, so both rooks are ranged. Gote pushes the central pawn to 5e and uses it to bring the silver from 3a to the front. Sente’s rook aims down the seventh file near Gote’s king, so Gote should finish the Mino quickly and look for a counterattack on the fifth file when pawns meet.',
  line: {
    moves:
      '7g7f 3c3d 6g6f 5c5d 2h7h 8b5b 7i6h 5d5e 6h6g 3a4b 7f7e 4b5c 7h7f 5a6b 5i4h 6b7b 4h3h 7b8b 4i4h 7a7b 6i5h 6a6b 3i2h 5c4d 8i7g 9c9d 9g9f 1c1d 1g1f 4d4e',
    notes: {
      4: '▲７八飛。先手も飛車を振りました。７筋の歩を伸ばして、後手玉の近くを攻める構想です。',
      5: '△５二飛。先に突いた５四の歩を支えます。先手の三間飛車とは別の筋で主導権を争います。',
      7: '△５五歩。先手が５筋を受ける前に、中央の広い場所を取りました。後で銀が出るための足場になります。',
      9: '△４二銀。５三から４四へ進み、中央の攻めに加わる準備です。',
      12: '▲７六飛。７五の歩を後ろから支え、横にも動ける石田流の飛車です。',
      17: '△８二玉。中央の飛車から離れた囲いに入りますが、先手の飛車がいる７筋の隣なので守りを急ぎます。',
      19: '△７二銀。７三に利かせ、先手が７筋の歩を進めてきたときに備えます。',
      21: '△６二金。７二の銀とつながり、７三と５三にも利きます。',
      22: '▲２八銀。玉３八の横に銀、下に金二枚が並ぶ金無双です。上からの攻めに備えた形です。',
      23: '△４四銀。５三を空けて飛車の利きを通し、５五の歩を銀と飛車の両方で支えます。',
      24: '▲７七桂。８五や６五へ跳ねる準備です。その代わり、角８八の斜線は自分の桂で止まります。',
      29: '△４五銀。５六と３六に利かせ、次の△５六歩に銀の力を加えます。',
    },
    notesEn: {
      4: '▲7八飛 ranges Sente’s rook too. The plan is to push the seventh-file pawn toward Gote’s king.',
      5: '△5二飛 supports the pawn already on 5d and contests the initiative on a different file from Sente’s rook.',
      7: '△5五歩 takes central space before Sente contests the file. The pawn will be a foothold for the silver.',
      9: '△4二銀 heads through 5c to 4d to join the central attack.',
      12: '▲7六飛 supports the pawn on 7e and can also swing sideways, the rook placement of Ishida style.',
      17: '△8二玉 reaches the castle side, but it is next to Sente’s rook file, so the defenders must follow quickly.',
      19: '△7二銀 covers 7c against a pawn advance on the seventh file.',
      21: '△6二金 links with the silver on 7b and also covers 7c and 5c.',
      22: '▲2八銀 completes Kinmusou, with a silver beside the king on 3h and two golds in a row.',
      23: '△4四銀 clears 5c for the rook, so both the silver and rook support the pawn on 5e.',
      24: '▲7七桂 prepares jumps to 8e or 6e, but it blocks Sente’s own bishop on 8h.',
      29: '△4五銀 covers 5f and 3f, adding the silver’s weight to a future △5六歩.',
    },
    asks: {
      5: '先手は飛車を７筋へ振りました。突いてある中央の歩を生かして、別の筋で戦う手はどれですか？',
      7: '先手はまだ５筋を受けていません。後で銀を前に出す足場を、今のうちに作るにはどうしますか？',
      19: '先手の飛車と歩は、玉のすぐ隣の筋を向いています。突進に備えて玉の横を固める手はどれですか？',
      29: '５五の歩がしっかり支えられています。次の中央突破に向けて、５六への利きを増やす手はどれですか？',
    },
    asksEn: {
      5: 'Sente has moved the rook to the seventh file. Which move uses your advanced central pawn to fight on a different file?',
      7: 'Sente has not contested the fifth file yet. How do you create a foothold now for a silver to advance later?',
      19: 'Sente’s rook and pawn point down the file next to your king. Which move strengthens that side before they advance?',
      29: 'Your pawn on 5e is well supported. Which move adds control of 5f for a later central break?',
    },
    comment:
      '後手銀４五は前へ出ていますが、先手の４六歩で当てられる候補があります。相振りだから常に攻め続けるという判断はせず、銀を引いたあとも５五歩を支えられるか、玉側の駒はどこにあるかを確かめます。',
    commentEn:
      'Gote’s silver on 4e is advanced, but Sente can consider ▲4六歩 to attack it. Double Ranging Rook does not require continuous attack. Read the silver’s retreat, its support of the central pawn and the actual king-side defenders.',
    branches: [
      {
        kind: 'alt',
        moves: '7e7d 7c7d 7f7d 5e5f 5g5f 4e5f 6g5f 5b5f',
        notes: {
          0: '▲７四歩。７六の飛車の力で、玉に近い筋から歩をぶつけてきました。',
          1: '△７四同歩。取り込まれる前に取ります。飛車に取り返されますが、歩が持ち駒になります。',
          2: '▲７四同飛。７二の銀と３四の歩に当たりますが、どちらも守られています。',
          3: '△５六歩。飛車と銀の利きが集まる升で反撃します。５五が空いて、角２二の斜線も６六の歩まで通りました。',
          4: '▲５六同歩。食い込んできた歩を取り除き、５七を攻められるのを防ぎます。',
          5: '△５六同銀。取り返しながら６七の銀に当てます。３四の歩の守りは離れますが、中央の交換を優先しました。',
          6: '▲５六同銀。銀で取りましたが、この銀を守る先手の駒はありません。６六の歩の守りも外れました。',
          7: '△５六同飛。銀を取り返し、６六の歩と５八の金をにらみます。飛車が敵陣のすぐ前まで進みました。',
        },
        notesEn: {
          0: '▲7四歩 opens contact near Gote’s king, backed by the rook on 7f.',
          1: '△7四同歩 captures before Sente can. The rook will recapture, but Gote gains a pawn in hand.',
          2: '▲7四同飛 attacks the silver on 7b and the pawn on 3d, both of which are protected.',
          3: '△5六歩 counterattacks where the rook and silver both bear. Clearing 5e also opens the bishop on 2b toward the pawn on 6f.',
          4: '▲5六同歩 removes the wedge before it can put pressure on 5g.',
          5: '△5六同銀 recaptures and attacks the silver on 6g. It leaves the pawn on 3d unguarded, putting the central exchange first.',
          6: '▲5六同銀 takes with the silver, but no Sente piece protects it there. It also stops guarding the pawn on 6f.',
          7: '△5六同飛 regains the silver and eyes the pawn on 6f and the gold on 5h. The rook now stands just outside Sente’s camp.',
        },
        asks: {
          3: '先手は飛車を前線へ出しました。７筋を受け続けるのではなく、自分の駒の利きが集まる場所で反撃するにはどうしますか？',
          5: '飛車でも取り返せますが、先手の６七の銀にも当てたい場面です。どの駒で取りますか？',
          7: '銀を取られましたが、前に出てきた先手の銀には守りがありません。攻めを中央につなげる手はどれですか？',
        },
        asksEn: {
          3: 'Sente’s rook has moved to the front. Instead of only defending the seventh file, how do you strike where your own pieces are concentrated?',
          5: 'The rook could recapture, but you also want to attack the silver on 6g. Which piece takes?',
          7: 'You lost a silver, but the Sente silver that came forward is unprotected. Which move continues your central attack?',
        },
        comment:
          '先手飛車７四と後手飛車５六が別の筋へ出ました。双方は銀と歩二枚ずつを持ちます。相手の歩交換に応じたあと、中央の歩と銀を使って飛車を働かせる比較であり、この交換が常に最善という主張ではありません。',
        commentEn:
          'Sente’s rook on 7d and Gote’s on 5f are active on different files. Each side holds a silver and two pawns. This comparison answers a pawn exchange and then activates the central rook through pawn and silver exchanges; it does not claim that the sequence is always best.',
      },
      {
        kind: 'alt',
        moves: '4g4f 4e5d 8h9g 2b4d',
        notes: {
          0: '▲４六歩。４五の銀を追い返しに来ました。この歩自体には守りがありません。',
          1: '△５四銀。５五の歩を後ろから支えます。守りのない４六の歩を銀で取る手も合法で、これは拠点を優先した例です。',
          2: '▲９七角。自分の桂で止まっていた斜線を離れ、別の斜線で働かせます。',
          3: '△４四角。２六や１七の方向へも利かせ、先手玉の近くの端をにらみます。５五の側は自分の歩で止まっています。',
        },
        notesEn: {
          0: '▲4六歩 tries to drive back the silver on 4e. The pawn itself is unprotected.',
          1: '△5四銀 backs up the pawn on 5e. Capturing the unprotected pawn on 4f is also possible; this example puts the foothold first.',
          2: '▲9七角 leaves the diagonal blocked by Sente’s own knight and uses another one.',
          3: '△4四角 also reaches toward 2f and 1g, the edge near Sente’s king. In the other direction, Gote’s own pawn on 5e blocks it.',
        },
        comment:
          '銀５四と角４四を置き直しました。角４四から７七への道は５五歩が止めているので、桂７七へ直接当たってはいません。自分の歩を含めて道を確認すると、見かけだけの駒取りを避けられます。',
        commentEn:
          'The silver is now on 5d and bishop on 4d. The pawn on 5e blocks the bishop’s path toward knight 7g, so it is not a direct attack on that knight. Include friendly blockers when checking apparent captures.',
      },
    ],
  },
}
