export default {
  id: 'ibisha-vs-sankenbisha--35hayashikake',
  title: '三間飛車への３五歩：左銀を使う早仕掛け',
  titleEn: '▲3五歩 against Third File Rook: An Early Attack with the Left Silver',
  myStrategy: 'ibisha',
  opponentStrategy: 'sankenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source: '三間飛車に対する３五歩早仕掛けの標準的な歩と左銀の配置から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '先手は左銀を６八・５七から４六へ運ぶ。３五歩で後手の３四歩に接触し、後手が銀４三を足す場合、歩を取る場合、別の筋を動かす場合を比べる。右銀４八は自陣に残る。',
  goalLabel: '３筋の応手と左銀の進路を読む',
  ideas: [
    {
      ja: '相手の角の前にその歩がいたら、歩を突いて角道を開け、あなたの銀の行き先も消す反撃があります。そのときは角を交換し、守りの減った筋で飛車を主役にします。',
      en: 'When the enemy bishop stands behind its own pawn, expect a push that opens the diagonal and takes away your silver’s square. Then trade bishops and let the rook lead, because its file has lost a guard.',
    },
    {
      ja: 'ぶつけた歩を取られたら、前へ出てきたその歩を銀で追います。守りから離れた歩は助けにくく、取り返したときには銀も前へ進んでいます。',
      en: 'When your pawn push is accepted, go after the capturing pawn with your silver. It has left its defenders behind, and by the time you win it back your silver has moved forward too.',
    },
    {
      ja: '歩をぶつけたのに相手が別の場所で動いたら、角に当たる取り込みをすぐ実行します。角が逃げる一手の間に、銀を攻めに加えられます。',
      en: 'When you make contact and the opponent plays somewhere else, carry out the capture that attacks the bishop. While the bishop runs, your silver gets a move to join the attack.',
    },
  ],
  goalSfen: 'ln1g3nl/1ks1g1r2/ppp2sbpp/3pppp2/6PP1/2P1PS3/PP1P1P2P/1BKGGS1R1/LN5NL w - 1',
  rootComment:
    '三間飛車が囲いを整える前に、３五の歩から早めに仕掛ける急戦です。左の銀を５七から４六へ出し、３筋で前へ進めるのが基本の攻めです。後手の応じ方は、守る、取る、角道を開く、放置するの四通りに分かれるので、それぞれで銀と角のどちらが主役になるかを見分けてください。',
  rootCommentEn:
    'Strike early against Third File Rook with a push to 3e, before Gote’s setup is complete. The basic attack brings the left silver through 5g to 4f and forward on the third file. Gote can defend, capture, open the diagonal or ignore the push; learn whether Sente’s silver or bishop takes the lead in each case.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b3b 5g5f 3a4b 5i6h 5a6b 6h7h 6b7b 4i5h 7b8b 7i6h 7a7b 6h5g 4a5b 6i6h 6c6d 3g3f 5c5d 3f3e',
    notes: {
      5: '△３三角で２四を守ります。角の頭にあたる３四の歩が、先手の攻める目標になります。',
      7: '△３二飛で三間飛車です。３四の歩を後ろから支える形になります。',
      8: '▲５六歩で５七を空け、左の銀が中央へ出る道を作ります。',
      12: '▲７八玉と、攻める右側から離れた位置に玉を置きます。',
      16: '▲６八銀で左の銀を攻めに向かわせます。右の銀は４八で守りに残ります。',
      18: '▲５七銀で４六へあと一歩になりました。歩を交換した直後に、すぐ応援へ行けます。',
      20: '▲６八金で玉の横を補強します。仕掛けたあとは守りに手を戻す余裕がなくなります。',
      22: '▲３六歩で３筋の歩を伸ばしました。',
      24: '▲３五歩と早めに仕掛けます。後手の銀が４三へ来る前なので、応じ方を選ばせながら攻めを始められます。',
    },
    notesEn: {
      5: '△3三角 guards 2d. The pawn on 3d in front of the bishop becomes Sente’s target.',
      7: '△3二飛 is Third File Rook, positioned behind the pawn on 3d.',
      8: '▲5六歩 frees 5g as the left silver’s route to the center.',
      12: '▲7八玉 places the king away from the side Sente will attack.',
      16: '▲6八銀 sends the left silver toward the attack. The right silver stays on 4h as a defender.',
      18: '▲5七銀 is one step from 4f, ready to help right after the pawns meet.',
      20: '▲6八金 reinforces the king’s side. After the attack starts there will be little time for defense.',
      22: '▲3六歩 advances the third-file pawn.',
      24: '▲3五歩 strikes early. Gote’s silver has not reached 4c, so Sente starts the attack and makes Gote choose a reply.',
    },
    asks: {
      18: '右の銀は守りに残します。３筋の攻めに間に合わせたい銀を、中央の出発点まで進めてください。',
      24: '後手の銀はまだ４二にいて、角の前の歩を守れません。後手が守りを足す前に、その歩に働きかけてください。',
    },
    asksEn: {
      18: 'The right silver stays home. Bring the silver that must reach the third file in time to its central starting point.',
      24: 'Gote’s silver is still on 4b and does not guard the pawn in front of the bishop. Challenge that pawn before help arrives.',
    },
    branches: [
      {
        kind: 'main',
        moves: '4b4c 5g4f',
        notes: {
          0: '△４三銀で３四の歩を守りました。後手は歩を取らず、形を整える応手です。',
          1: '▲４六銀で３五の歩を後ろから支えます。次に歩を取り合えば、銀が３五へ進む道が開きます。',
        },
        notesEn: {
          0: '△4三銀 protects the pawn on 3d and improves Gote’s shape instead of capturing.',
          1: '▲4六銀 supports the pawn on 3e. If the pawns are exchanged, the silver gets a path to that square.',
        },
        asks: {
          1: '後手は守りを一枚増やしました。こちらも、争点の後ろから支える駒を増やしてください。',
        },
        asksEn: {
          1: 'Gote has added a defender. Add a piece behind the point of contact on your side too.',
        },
        comment:
          '先手銀４六と歩３五、後手銀４三と歩３四が残っています。早仕掛けは、この接点から相手の応手を読んで続ける作戦です。銀が出ただけで攻めの成功が確定するわけではありません。',
        commentEn:
          'Sente has a silver on 4f and pawn on 3e; Gote has a silver on 4c and pawn on 3d. Continue reading from this contact. Developing the silver alone does not prove that the attack has succeeded.',
      },
      {
        kind: 'alt',
        moves: '3d3e 2e2d 2c2d 5g4f 4b4c 4f3e',
        notes: {
          0: '△同歩と取ると、後手の歩が３五に出て、銀の目標になります。',
          1: '▲２四歩を入れて２筋の形を乱します。後手に歩で取らせると、２三に隙ができます。',
          3: '▲４六銀で３五の歩に当てます。歩を渡した代わりに、銀が前へ出る速さを得ました。',
          4: '△４三銀と守りを足しましたが、３五の歩までは守れていません。',
          5: '▲３五銀で歩を取り返し、２四と４四の歩にも当たります。銀が五段目に出て、攻めの拠点になりました。',
        },
        notesEn: {
          0: '△同歩 leaves Gote’s pawn on 3e as a target for Sente’s silver.',
          1: '▲2四歩 disturbs the second file. If the pawn captures, 2c is left open.',
          3: '▲4六銀 attacks the pawn on 3e. Sente gave pawns to gain speed for the silver.',
          4: '△4三銀 adds a defender but does not protect the pawn on 3e.',
          5: '▲3五銀 regains the pawn and attacks the pawns on 2d and 4d. The silver now serves as a forward base.',
        },
        asks: {
          5: '後手の前へ出た歩には、守りが届いていません。渡した歩を取り返しながら、角の頭へ迫ってください。',
        },
        asksEn: {
          5: 'Gote’s defense does not reach the advanced pawn. Regain your pawn while closing in on the bishop’s head.',
        },
        comment:
          '３筋と２筋で歩を渡す順でも、手持ちの歩と盤上の銀を分けて数えます。銀３五の次の候補は、後手の角３三・銀４三・歩４四の配置を見て選びます。選んだ応手の一例であり、強制的な勝ち手順ではありません。',
        commentEn:
          'Count the pawns in hand separately from the developed silver after the two pawn contacts. Choose the next move with Gote’s bishop on 3c, silver on 4c and pawn on 4d in view. This is a selected continuation, not a forced winning sequence.',
      },
      {
        kind: 'alt',
        moves: '4d4e 8h3c+ 2a3c 2e2d 2c2d 2h2d',
        notes: {
          0: '△４五歩と突き、先手の仕掛けに角道を開いて応じました。４六へ銀が出る手も防いでいます。',
          1: '▲３三角成と交換します。２四を守っていた角が消え、銀の代わりに飛車で攻められるようになります。',
          3: '▲２四歩で飛車の道を開きます。角がいないので、歩を交換すれば飛車が前へ出られます。',
          5: '▲同飛で前線に出て、２三からの成り込みと３四の歩を狙います。',
        },
        notesEn: {
          0: '△4五歩 answers by opening the diagonal. It also stops Sente’s silver from using 4f.',
          1: '▲3三角成 trades bishops. The guard of 2d is gone, so the rook can attack in place of the silver.',
          3: '▲2四歩 opens the file. With the bishop gone, the rook can come forward after the pawn trade.',
          5: '▲同飛 reaches the front, eyeing promotion through 2c and the pawn on 3d.',
        },
        asks: {
          1: '銀の進む場所は押さえられましたが、代わりに斜線が開きました。攻めの主役を切り替えてください。',
          3: '角交換で、飛車先の守りが一枚減りました。その筋を開いてください。',
        },
        asksEn: {
          1: 'The silver’s square is now covered, but a diagonal has opened instead. Switch to a different attacker.',
          3: 'The bishop trade removed a guard on your rook’s file. Open that file.',
        },
        comment:
          '先手飛車２四と後手桂３三、双方の角の持ち駒を確認します。角道を開いた応手に合わせて角を交換した結果、２四を守っていた角３三が盤上から消えました。相手の次の角打ちも読む必要があります。',
        commentEn:
          'Locate Sente’s rook on 2d, Gote’s knight on 3c and both bishops in hand. The response opening the diagonal allowed the bishop exchange, removing the bishop that guarded 2d. Gote’s possible bishop drops still need to be read.',
      },
      {
        kind: 'deviation',
        moves: '6d6e 3e3d 3c2b 5g4f',
        notes: {
          0: '△６五歩は３筋を放置して反撃を急ぐ手です。',
          1: '▲３四歩と取り込み、３三の角に当てます。角を動かさせる間に、攻めの形を整えられます。',
          2: '△２二角と引き、角による２四の守りがなくなりました。',
          3: '▲４六銀で攻めに銀を加えます。３四の歩を支える３五へ進める位置です。',
        },
        notesEn: {
          0: '△6五歩 ignores the third file and hurries a counterattack.',
          1: '▲3四歩 captures and attacks the bishop on 3c, gaining time to build the attack.',
          2: '△2二角 retreats, and the bishop no longer guards 2d.',
          3: '▲4六銀 adds the silver, which can go to 3e to support the pawn on 3d.',
        },
        asks: {
          1: '後手は３筋の接触に応じませんでした。次に大きな駒へ当たる取り込みを実行してください。',
        },
        asksEn: {
          1: 'Gote did not respond to the contact on the third file. Carry out the capture that attacks a bigger piece next.',
        },
        comment:
          '後手が歩を取らない枝では、先手歩が３四まで進みました。歩を取る枝の銀３五と比べ、同じ３五歩の出発点でも盤上に残る駒が違うことを確かめてください。',
        commentEn:
          'When Gote leaves the pawn contact unresolved, Sente’s pawn reaches 3d. Compare it with the silver on 3e in the capture branch: the same initial push can leave different pieces on the board.',
      },
    ],
  },
}
