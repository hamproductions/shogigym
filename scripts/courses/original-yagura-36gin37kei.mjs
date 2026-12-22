export default {
  id: 'yagura--36gin37kei',
  title: '矢倉の３六銀・３七桂：歩を使う前の準備',
  titleEn: 'Yagura Silver 3f and Knight 3g: Prepare Before Spending Pawns',
  myStrategy: 'yagura',
  opponentStrategy: 'yagura',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '矢倉の３筋交換、３六銀・３七桂という標準的な構想を新ペタショック定跡（MIT）の候補手と照合。２筋の歩の再投入、６筋での角交換と打ち直し、守備の金によると金の除去を独立した比較として新しく構成。',
  goalFormation:
    '矢倉から３筋の歩を角で取り返して持ち歩を得る。角４六が玉の道を空け、相手飛車への斜線は相手の桂７三で遮られる。玉８八・銀３六・桂３七を整え、２筋の継ぎ歩、角交換後の活用、反撃のと金への対応を比べる。',
  goalLabel: '歩の補充・駒の配置・反撃への対応',
  ideas: [
    {
      ja: '損をせずに歩を交換できる筋があれば、本格的に攻める前に済ませます。持ち歩が一枚あると、突いた歩を取られてももう一度ぶつけられ、攻めが続きます。',
      en: 'When a pawn trade costs you nothing, make it before the main attack. With a pawn in hand you can renew the contact after your first pawn is taken, so the attack keeps going.',
    },
    {
      ja: '相手の陣で駒を取っていると、相手は囲いの前に歩を打って成りを狙ってきます。先に金を引いて、成る升を二枚で守っておけば、と金はすぐ消せます。',
      en: 'When you are winning pieces in the enemy camp, expect a pawn dropped in front of your castle, aiming to promote. Pull a gold back first so that two pieces cover the promotion square, and the tokin will not survive.',
    },
    {
      ja: '当たりをかけた駒が逃げたら、その駒が何を守っていたかを見ます。守りを失った駒が残っていれば、逃げた駒を追うよりそちらを取るほうが得です。',
      en: 'When a piece you attacked runs away, look at what it had been guarding. If something is left unprotected, taking it is better than chasing the piece that ran.',
    },
  ],
  goalSfen: 'l6nl/1r3bgk1/2ns1gspp/pppppp3/9/P1PPPBSP1/1PSG1PN1P/1KG4R1/LN6L w Pp 1',
  rootComment:
    '矢倉に囲ったあと、右の銀を３六、桂を３七に並べて２筋と３筋から攻める戦い方です。攻めには持ち歩が欠かせないので、先に３筋で歩を交換しておきます。後手も桂や飛車で反撃してくるため、玉が８八へ入るまで攻めを急がないようにします。',
  rootCommentEn:
    'After castling in Yagura, line up the silver on 3f and the knight on 3g and attack on the second and third files. The attack needs a pawn in hand, so trade one on the third file first. Gote has counterplay with the knight and rook; do not rush before Sente’s king reaches 8h.',
  line: {
    moves:
      '7g7f 8c8d 6g6f 3c3d 7i6h 7a6b 5g5f 5c5d 6i7h 3a4b 3i4h 4a3b 4i5h 5a4a 5h6g 7c7d 6h7g 6a5b 8h7i 4b3c 5i6i 2b3a 3g3f 4c4d 4h3g 5b4c 3f3e 3d3e 7i3e 9c9d 3e4f 8a7c 6i7i 3a4b 7i8h 4a3a 2g2f 3a2b 3g3f 6c6d 2i3g 6b6c 9g9f',
    notes: {
      23: '駒組みの骨組みができました。ここから、攻めに必要な持ち歩と右側の銀桂を用意していきます。',
      24: '▲３七銀で３筋の歩を後押しします。後で３六へ出る銀です。',
      26: '▲３五歩とぶつけます。△同歩なら角で取り返せるので、駒損なしで持ち歩が手に入ります。',
      28: '▲同角で歩を取り返します。角が７九を離れたので、玉の通り道も開きました。',
      30: '▲４六角は５五・６四・７三を通して８二の飛車に当たります。同時に△３四歩と打たれる当たりも先に避けています。',
      31: '△７三桂で飛車への斜線を止めました。後手の桂も使える形になっています。',
      32: '▲７九玉と、角のいなくなった升を通ります。',
      34: '▲８八玉で入城しました。これで右側の駒を前へ出しても、玉が中央に取り残されません。',
      38: '▲３六銀で銀を前へ出し、桂に３七を譲ります。銀は２五と４五にも出られるようになりました。',
      39: '△６四歩は４六の角の道を止め、６三へ銀を上げる準備にもなります。',
      40: '▲３七桂で２五と４五に利きます。２五で歩を取り返せる駒が、飛車・銀・桂の三枚になりました。',
      42: '▲９六歩は端の逃げ道を作る手です。攻めの形ができたので、後手の動きを待つ余裕があります。',
    },
    notesEn: {
      23: 'The framework is ready. From here Sente needs a pawn in hand and an active silver and knight on the right.',
      24: '▲3七銀 backs up the third-file pawn. The silver will later step to 3f.',
      26: '▲3五歩 offers the trade. If △同歩, the bishop recaptures, so Sente gains a pawn in hand at no cost.',
      28: '▲同角 regains the pawn. With the bishop off 7i, the king’s path is open too.',
      30: '▲4六角 attacks the rook on 8b through 5e, 6d and 7c. It also sidesteps a pawn drop on 3d in advance.',
      31: '△7三桂 blocks the line to the rook and develops Gote’s knight at the same time.',
      32: '▲7九玉 goes through the square the bishop left.',
      34: '▲8八玉 completes the castle. Now the right-side pieces can advance without leaving the king in the center.',
      38: '▲3六銀 advances the silver and hands 3g to the knight. The silver can now step to 2e or 4e as well.',
      39: '△6四歩 blocks the bishop on 4f and makes room for a silver on 6c.',
      40: '▲3七桂 covers 2e and 4e. Rook, silver and knight can now all recapture on 2e.',
      42: '▲9六歩 gives the king air on the edge. With the formation complete, Sente can afford to wait for Gote’s move.',
    },
    asks: {
      26: '攻めに使う歩を一枚手に入れたいところです。７九の角の斜線が届いている場所で、交換を仕掛けてください。',
      30: '角は歩を打たれると追われる場所にいます。相手の飛車をにらめる、落ち着いた位置へ引いてください。',
      38: '右の銀と桂を両方とも攻めに使いたいのに、銀が桂の跳ねる場所をふさいでいます。銀はどこへ移しますか？',
      40: '２五での取り合いに参加できる駒を増やします。空いた場所を使って攻めの形を完成させてください。',
    },
    asksEn: {
      26: 'You want a pawn in hand for the attack. Offer a trade where your bishop on 7i already reaches.',
      30: 'Your bishop stands where a pawn drop could chase it. Pull it back to a steadier post that eyes the enemy rook.',
      38: 'You want both the silver and the knight in the attack, but the silver sits on the knight’s square. Where should the silver go?',
      40: 'Add a piece that can join a fight on 2e. Use the freed square to complete the attacking formation.',
    },
    comment:
      '玉８八・銀３六・桂３七を確認します。先手は歩一枚、後手も歩一枚を持ちます。後手は３筋へ歩を戻さず端歩と駒組みを選んだ例です。次は歩を使う２筋の比較と、６筋を開く別の比較を分けて読みます。',
    commentEn:
      'Locate king 8h, silver 3f and knight 3g. Each side holds one pawn. Here Gote selected an edge-pawn move and development instead of replacing the third-file pawn. Compare spending the pawn on the second file separately from opening the sixth file.',
    branches: [
      {
        kind: 'alt',
        moves: '8d8e 2f2e 7d7e 2e2d',
        notes: {
          1: '▲２五歩で飛車先を伸ばし、２四での接触を用意します。',
          2: '△７五歩で後手も７筋から攻めてきました。攻め合いなので、手を抜かれたときの速さが大切です。',
          3: '▲２四歩とぶつけます。２筋が開けば、飛車・角・銀・桂がまとめて働きます。',
        },
        notesEn: {
          1: '▲2五歩 extends the rook’s pawn toward contact on 2d.',
          2: '△7五歩 opens Gote’s own attack. In a mutual attack, the speed of each side’s threats matters.',
          3: '▲2四歩 makes contact. Opening the second file brings the rook, bishop, silver and knight into play together.',
        },
        comment:
          '後手が８筋・７筋の歩を進める間に、先手が２四へ接触する比較です。７五の歩も７六を狙っているため、相手の攻めが止まったわけではありません。次に後手が２四を取るかを分けます。',
        commentEn:
          'Compare Sente making contact on 2d while Gote advances on the eighth and seventh files. Pawn 7e also attacks 7f; the opponent’s attack has not stopped. Next distinguish accepting the pawn from declining it.',
        branches: [
          {
            kind: 'alt',
            moves: '2c2d P*2e',
            notes: {
              1: '▲２五歩の継ぎ歩です。△同歩なら桂が跳ね出し、取らなければ▲２四歩と取り込みます。最初の歩交換はこの一手のためでした。',
            },
            notesEn: {
              1: '▲2五歩 follows up with a dropped pawn. If △同歩, the knight jumps in; otherwise ▲2四歩 captures. This is what the earlier pawn trade was for.',
            },
            asks: {
              1: '２四の歩には守りの銀が利いていて、飛車や角で取ると取り返されます。ためておいた持ち歩で、もう一度争点を作ってください。',
            },
            asksEn: {
              1: 'The silver guards the pawn on 2d and would recapture your rook or bishop. Use the pawn you saved to create a second point of contact.',
            },
            comment: '△同歩で先手の２筋の歩が消えたので、▲２五歩打は二歩ではありません。３筋で取った持ち歩をここで使います。後手の持ち歩は二枚になりました。',
            commentEn:
              '△同歩 removes Sente’s original second-file pawn, so ▲2五歩打 is not nifu. Spend the pawn obtained on the third file. Gote now holds two pawns.',
            branches: [
              {
                kind: 'alt',
                moves: '2d2e 3g2e 3c2d P*3c P*2c 3c3b+ 2b3b',
                notes: {
                  1: '▲同桂と跳ねて３三の銀に当てます。飛車や銀で取るより、一手得をしながら攻めが続きます。',
                  2: '△２四銀とかわしながら桂に当てました。その代わり、銀が金のそばを離れました。',
                  3: '▲３三歩で３二の金に当てます。２五の桂が守っているので、取られても桂で取り返せます。',
                  5: '▲３二歩成で金を取り、王手にもなります。△同玉と取られても、歩一枚が金に換わりました。',
                },
                notesEn: {
                  1: '▲同桂 hits the silver on 3c. Capturing with the rook or silver would not carry that threat.',
                  2: '△2四銀 sidesteps and attacks the knight, but it weakens the defense around the gold.',
                  3: '▲3三歩 attacks the gold on 3b. The knight on 2e supports it and can recapture.',
                  5: '▲3二歩成 captures the gold with check. Even after △同玉, a pawn has been turned into a gold.',
                },
                asks: {
                  1: '三枚の駒で歩を取り返せます。守りの要である３三の銀に、そのまま当たる取り方はどれですか？',
                  3: '守りの銀が持ち場を離れました。２五の桂に支えられた場所へ、金取りになる一手を打ち込んでください。',
                },
                asksEn: {
                  1: 'Three pieces can recapture. Which one also attacks the silver on 3c, the key defender?',
                  3: 'The defending silver has left its post. Drop something, backed by your knight on 2e, that threatens the gold.',
                },
                comment:
                  '△同歩▲同桂で桂を２五へ進めます。△２四銀と守備銀が３三を離れる応手には、桂２五に守られた▲３三歩打を比較します。△２三歩打を選ぶ順では▲３二歩成で金を取り、△同玉まで数えます。先手は金一枚を得て、と金は残りません。後手は２三歩打以外の受けも選べます。７五歩による反撃も残っています。',
                commentEn:
                  '△同歩 ▲同桂 develops the knight to 2e. If △2四銀 vacates 3c, compare ▲3三歩打, guarded by knight 2e. In the selected △2三歩打 line, ▲3二歩成 captures the gold and △同玉 recaptures. Sente has gained a gold; no tokin remains. Gote can choose another defense instead of the pawn drop, and the seventh-file counterattack still exists.',
              },
              {
                kind: 'alt',
                moves: '8b8a 2e2d',
                comment:
                  '後手が△８一飛と歩を取らない例です。▲２四歩で相手歩を取り、先手に歩一枚が戻ります。取らない応手でも同じ継ぎ歩の図にはならず、後手銀３三はまだ動いていません。',
                commentEn:
                  'If Gote selects △8一飛 instead of taking the dropped pawn, ▲2四歩 captures the opposing pawn and returns one pawn to Sente’s hand. This differs from the knight-recapture line: silver 3c has not moved.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '4b5c 2d2c+ 3b2c',
            notes: {
              1: '▲２三歩成で歩を取り、王手になります。と金は取られますが、後手の金が２三へつり出されます。',
              2: '△同金で飛車の前に金が立ちました。金が３二を離れ、玉の横が空いています。',
            },
            notesEn: {
              1: '▲2三歩成 takes a pawn with check. The tokin will fall, but it drags Gote’s gold up to 2c.',
              2: '△同金 leaves the gold facing Sente’s rook. It has left 3b, so the king’s side is open.',
            },
            comment:
              '△５三角と歩を取らない応手には▲２三歩成で歩を取り、と金を作る比較です。△同金でそのと金を取ると、後手金は３二から２三へ動きます。金で取ることは強制ではなく、と金が必ず残るわけでもありません。',
            commentEn:
              'Against the selected △5三角 declining the pawn, ▲2三歩成 captures a pawn and promotes. If △同金 takes the tokin, the gold moves from 3b to 2c. The gold capture is not forced, and retaining the tokin is not guaranteed.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '1c1d 6f6e 4b5c 6e6d 5c6d 4f6d 6c6d B*4a 1d1e 4a6c+ 6d6e 6c7c 8b9b 6g6h P*6f 7c8d',
        notes: {
          1: '▲６五歩で６筋を開き、４六の角を働かせます。２筋だけでなく、角の通る側からも攻められます。',
          2: '△５三角は６四を守り、取り返せる形を作っています。',
          3: '▲６四歩と取り込み、６三の銀に当てます。後手が角で取り返せば、角交換へ進みます。',
          5: '▲同角と角を取ります。後手は銀で取り返すので、６三の守りがなくなります。',
          6: '△同角▲同角△同銀まで数え、双方が角を持ちます。',
          7: '▲４一角は３二の金に当たり、６三へ成る道も開いています。玉から離れた空き地を使った打ち込みです。',
          8: '△１五歩はこの比較で選んだ応手です。',
          9: '▲６三角成で馬を作り、６四の銀に当てます。今は銀が７三の桂を守っています。',
          10: '△６五銀は銀取りを避ける手ですが、桂の守りも外れました。△５三金と受ける手もあるところです。',
          11: '▲７三馬で桂を取り、８二の飛車にも当てます。守り駒が動いた直後に、何が浮いたかを見る習慣が役立ちます。',
          12: '△９二飛で馬の利きから逃げました。',
          13: '▲６八金と引き、６七に歩を成られたときに二枚で取れるようにします。▲６六歩と銀に当てる手も有力です。',
          14: '△６六歩で６七への成りを見せてきました。',
          15: '▲８四馬で歩を取りながら、馬を６六へ利かせます。攻めた駒を守りにも働かせる引き方です。後手には△６四角と打つ反撃が残ります。',
        },
        notesEn: {
          1: '▲6五歩 opens the sixth file for the bishop on 4f. The attack does not have to come only on the second file.',
          2: '△5三角 guards 6d so that Gote can recapture there.',
          3: '▲6四歩 captures and hits the silver on 6c. If the bishop recaptures, the bishops come off.',
          5: '▲同角 trades bishops. Gote recaptures with the silver, which then leaves 6c.',
          6: 'Count △同角 ▲同角 △同銀; each side holds a bishop.',
          7: '▲4一角 attacks the gold on 3b and has a clear path to promote on 6c.',
          8: '△1五歩 is the selected reply in this comparison.',
          9: '▲6三角成 makes a horse and attacks the silver on 6d, which is currently guarding the knight on 7c.',
          10: '△6五銀 saves the silver but leaves the knight unguarded. △5三金 was another defense.',
          11: '▲7三馬 takes the knight and attacks the rook on 8b. Whenever a defender moves, check what it was guarding.',
          12: '△9二飛 moves out of the horse’s range.',
          13: '▲6八金 retreats so that two golds guard 6g against a promotion. ▲6六歩, hitting the silver, is also possible.',
          14: '△6六歩 threatens to promote on 6g.',
          15: '▲8四馬 takes a pawn and covers 6f along the diagonal, so the horse defends as well. Gote can still counter with △6四角.',
        },
        asks: {
          7: '角を持ち合い、６三の守りが消えました。そこへの成り込みを見せながら、金にも当たる打ち場所を探してください。',
          11: '後手の銀が逃げたことで、守られなくなった駒があります。飛車にも当たる取り方で得をしてください。',
        },
        asksEn: {
          7: 'Bishops are in hand and nothing guards 6c any more. Find a drop that threatens to promote there and also attacks a gold.',
          11: 'When Gote’s silver ran, it left something undefended. Win it in a way that also attacks the rook.',
        },
        comment:
          '６筋を開く角交換、角の打ち直しと成り、守りを外した銀に対する桂取り、飛車の退避、歩打ちへの備えを順に比べました。馬８四と金６八が残ります。相手が銀を引く応手は一例で、金を使う別の守りも調べる必要があります。',
        commentEn:
          'Compare the sixth-file bishop exchange, redeployment and promotion, the knight capture after its silver guard leaves, the rook’s escape and preparation against a pawn drop. The horse remains on 8d and gold on 6h. The silver retreat is one selected reply; defenses using the gold must also be considered.',
        branches: [
          {
            kind: 'deviation',
            moves: '6f6g+ 6h6g',
            comment:
              '△６七歩成は金６八の利きへ進む弱い応手です。▲同金でと金を取り除きます。先手の持ち駒は桂一枚と歩四枚で、馬８四と金６七が残ります。相手の歩成を必ず許す必要はなく、守る升と取り返しを比較する例です。',
            commentEn:
              '△6七歩成 advances onto gold 6h’s control and is weak. ▲同金 removes the tokin. Sente holds a knight and four pawns, retaining horse 8d and gold 6g. This compares a guarded square and recapture; allowing promotion is not asserted to be necessary.',
          },
        ],
      },
    ],
  },
}
