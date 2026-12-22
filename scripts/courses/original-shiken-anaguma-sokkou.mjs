export default {
  id: 'shikenbisha-vs-anaguma--sokkou',
  title: '四間飛車の速攻：３九玉から４筋へ向かう',
  titleEn: 'Fourth File Rook Rapid Attack: From King 3i toward the Fourth File',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '玉３九で待機し右桂と角を使う四間飛車の標準的な速攻構想を、新ペタショック定跡（MIT）の候補手と照合。端の桂捨ての失敗、桂交換からの攻め、角への取り返しを独立した比較枝として新しく構成。',
  goalFormation: '先手は玉３九・銀３八、桂２五・角７七から飛車を４八へ移す。後手の穴熊準備に対し、４筋の歩交換と持ち駒の投入、桂と銀の応手を比較する。',
  goalLabel: '攻めの道と自玉への角道を同時に読む',
  ideas: [
    {
      ja: '桂で追われた相手の角は、端の近くへ逃げながら、こちらの玉の近くへ利きを通してきます。追い払って安心せず、新しい斜線の先を自陣までたどります。',
      en: 'When your knight chases their bishop to the side, its new line may run close to your king. Do not relax after driving it off; follow the diagonal all the way into your camp.',
    },
    {
      ja: '攻めの歩を突くと相手の角道が開くときは、成り込まれる升に先に銀を利かせます。その一手があれば、飛び込んできた角を取れるので、攻めを止めずに済みます。',
      en: 'When pushing your attacking pawn would open their bishop’s line, first put a silver on guard where it would promote. Then the bishop is lost if it jumps in, and your attack never has to stop.',
    },
    {
      ja: '前へ跳ねた桂に当てられたら、後ろへは戻れないので、王手で交換できないかを見ます。王手なら相手は攻めに手を回せず、手番を失わずに桂を持てます。',
      en: 'When your advanced knight is attacked, it cannot go back, so look for a trade with check. They have to answer the check, and you pocket a knight without losing the initiative.',
    },
    {
      ja: '飛車の筋と角の斜線が一つの升で交わっていたら、飛車を切る手を考えます。相手が角で取り返すとこちらの角も取り返せるので、交換の最後まで数えて決めます。',
      en: 'When your rook’s file and your bishop’s diagonal meet on one square, consider giving up the rook there. If their bishop recaptures, yours takes it, so count the exchange to its end before deciding.',
    },
  ],
  goalSfen: 'ln3gs2/1r2g2kl/p1pps1npp/4pppb1/1p1P3N1/2P2PP1P/PPB1P2P1/3S1RS2/LN1G1GK1L b - 1',
  rootComment:
    '後手が玉を隅へ運んで穴熊に囲う前に、右桂と４筋の飛車で先に攻める四間飛車の速攻です。自分の玉は３九で止め、囲いに使う手数を攻めに回します。その代わり守りは薄いので、後手の角が２四から５七や１七へ成り込む斜線を、攻める前に必ず確かめてください。',
  rootCommentEn:
    'This Fourth File Rook attacks with the right knight and a rook on the fourth file before Gote can finish an Anaguma in the corner. Sente’s king stops on 3i, and the saved moves go into the attack. The defense is thin in return, so before each attacking move check whether Gote’s bishop can break in from 2d toward 5g or 1g.',
  line: {
    moves: '7g7f 8c8d 6g6f 8d8e 8h7g 3c3d 2h6h 5a4b 5i4h 4b3b 3i3h 5c5d 4h3i 7a6b 1g1f 6b5c 4g4f 2b3c 3g3f 3b2b 2i3g 4c4d 6f6e 1a1b 3g2e 3c2d 6h4h 6a5b 7i6h',
    asks: {
      12: '囲いに手数をかけず、早く攻めたい戦型です。銀のそばへ玉を寄せたら攻めに移ります。どこへ動かしますか？',
      20: '４筋と３筋の歩を突いて場所が空きました。攻めの主役になる右の駒を使い始める手はどれですか？',
      22: '角はまだ自分の歩に止められています。４四の歩までにらみを届かせる手はどれですか？',
      24: '後手の角を直接攻めて、動かすことができます。どの手ですか？',
      26: '角が逃げながら、４六の歩を狙ってきました。その歩を守り、４筋の攻めに力を加える手はどれですか？',
      28: '▲４五歩と攻めれば、２四の角の前が開いて５七へ成り込まれます。まだ使っていない左の銀で、先に備えてください。',
    },
    asksEn: {
      12: 'You want to attack early instead of spending moves on a castle. Tuck the king in beside the silver and then switch to attack. Where does it go?',
      20: 'The pushes on the third and fourth files have made room. Which move brings your main attacking piece on the right into play?',
      22: 'Your bishop is still blocked by your own pawn. Which move lets it bear on the pawn on 4d?',
      24: 'You can attack Gote’s bishop directly and force it to move. Which move does that?',
      26: 'The bishop escaped and now attacks your pawn on 4f. Which move protects it and adds force on the fourth file?',
      28: 'Pushing ▲4五歩 would open the way for the bishop on 2d to promote on 5g. Prepare for that first with the unused silver on the left.',
    },
    notes: {
      2: '▲６六歩で角交換を避け、攻めの形を作る時間を得ます。',
      4: '▲７七角で８六を守ります。△８六歩の交換を気にせず、右側の攻めを進められます。',
      6: '▲６八飛で四間飛車を選びます。後で４筋へ回ることも見ています。',
      12: '▲３九玉で止め、２八まで入る一手を攻めに使います。３八の銀と４九の金がすぐ近くにいます。',
      14: '▲１六歩は玉の逃げ道を作り、端を攻めるときの足がかりにもなります。',
      16: '▲４六歩は、桂と飛車で攻める４筋の先頭になる歩です。',
      18: '▲３六歩で、桂が跳ねる３七を空けます。',
      20: '▲３七桂で、２五や４五へ跳ねる準備ができました。３三の角が次の目標です。',
      21: '△４四歩は角道を止めて受けに回る手ですが、この歩が先手の攻めの目標になります。',
      22: '▲６五歩で７七の角が４四の歩に当たります。４筋の攻めに、遠くから角が加わりました。',
      23: '△１二香は、玉を１一へ入れる穴熊の準備です。完成まではまだ手数がかかります。',
      24: '▲２五桂で３三の角に当てます。後手は囲いを進める前に、角の始末をしなければなりません。',
      25: '△２四角と逃げ、逆に４六の歩を狙います。３五、４六、５七と続く斜線が、先手陣への通り道です。',
      26: '▲４八飛で４六の歩を守り、次の▲４五歩を飛車で後押しします。',
      28: '▲６八銀で５七を守ります。▲４五歩と突いて斜線が開いても、角の成り込みを銀で取り返せます。',
    },
    notesEn: {
      2: '▲6六歩 avoids a bishop trade and gains time to set up the attack.',
      4: '▲7七角 guards 8f, so Sente can build the attack on the right without fearing △8六歩.',
      6: '▲6八飛 chooses the Fourth File Rook, with a later shift to the fourth file in mind.',
      12: '▲3九玉 stops here and saves the move to 2h for the attack. The silver on 3h and gold on 4i are close by.',
      14: '▲1六歩 gives the king an escape and a starting point for edge play.',
      16: '▲4六歩 leads the attack that the knight and rook will join on the fourth file.',
      18: '▲3六歩 clears 3g for the knight.',
      20: '▲3七桂 is ready to jump to 2e or 4e, with the bishop on 3c as the next target.',
      21: '△4四歩 blocks the diagonal for defense, but the pawn becomes a target.',
      22: '▲6五歩 lets the bishop on 7g attack the pawn on 4d, joining the fourth-file attack from a distance.',
      23: '△1二香 prepares to put the king on 1a. The castle still needs several moves.',
      24: '▲2五桂 attacks the bishop on 3c, so Gote must deal with it before continuing the castle.',
      25: '△2四角 escapes and attacks the pawn on 4f. The line through 3e, 4f and 5g leads into Sente’s camp.',
      26: '▲4八飛 protects the pawn on 4f and backs the coming ▲4五歩.',
      28: '▲6八銀 guards 5g. Even if ▲4五歩 opens the line, the silver can capture a bishop that promotes there.',
    },
    branches: [
      {
        kind: 'main',
        moves: '2a3c',
        notes: {
          0: '△３三桂は２五の桂に当て、交換を迫る受けです。',
        },
        notesEn: {
          0: '△3三桂 defends by attacking the knight on 2e and offering a trade.',
        },
        comment:
          '△３三桂は角７七の斜線上に新しい駒を置きます。先手は玉３九・銀３八、飛車４八・桂２五です。後手玉２二と香１二は穴熊の準備ですが、まだ玉１一・銀２二の配置ではありません。桂が加わった後は、４四歩を動かした場合の角道も読み直します。',
        commentEn:
          '△3三桂 adds a new blocker on bishop 7g’s diagonal. Sente has king 3i, silver 3h, rook 4h and knight 2e. Gote’s king on 2b and lance on 1b prepare Anaguma, but the king and silver have not reached 1a and 2b. Recalculate the diagonal if the pawn on 4d moves now that a knight has joined it.',
      },
      {
        kind: 'alt',
        moves: '9c9d',
        comment:
          '比較用に後手が△９四歩と別の筋を選ぶ局面です。ここからの枝は、この静かな応手を前提にした例で、同じ攻めがすべての受けに通るという意味ではありません。',
        commentEn:
          'For comparison, Gote selects the quiet △9四歩 on another file. The following examples start from that selected reply and do not claim the same attack succeeds against every defense.',
        branches: [
          {
            kind: 'deviation',
            moves: '2e1c+',
            notes: {
              0: '▲１三桂成は王手ですが、２四の角でただ取りされます。',
            },
            notesEn: {
              0: '▲1三桂成 gives check, but the bishop on 2d can take the knight for only a pawn.',
            },
            comment: '後手には取り方が二つありますが、どちらでも先手は桂を渡して歩を一枚得ただけです。端を破ったように見えても、続く攻めの駒がありません。',
            commentEn:
              'Gote can capture in two ways, and in both Sente has given a knight for one pawn. The edge looks broken, but there is no piece ready to follow up.',
            branches: [
              {
                kind: 'alt',
                moves: '2d1c',
                comment: '△１三角で成桂を取れます。先手には角を直ちに取り返す盤上の駒がなく、桂と歩の交換です。',
                commentEn: '△1三角 captures the promoted knight. Sente has no immediate board recapture of that bishop: this exchanges a knight for a pawn.',
              },
              {
                kind: 'alt',
                moves: '1b1c',
                comment: '△同香でも桂を取れます。続けて▲１五歩と突いても、△同香と進んだ香を２四の角が守っているので、端では駒を取り返せません。',
                commentEn:
                  '△同香 also takes the knight. If Sente continues with ▲1五歩, the lance advances with △同香 and the bishop on 2d protects it, so Sente cannot win the material back on the edge.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '4f4e 2a3c 2e3c+ 2d3c 4e4d 5c4d',
            asks: {
              2: '後手の桂が当たっています。取られる前に、王手で交換する手はどれですか？',
            },
            asksEn: {
              2: 'Gote’s knight attacks yours. Which move trades them with check before yours is taken?',
            },
            notes: {
              0: '▲４五歩で仕掛けます。７七の角が４四に当たり、飛車も後ろから押しています。',
              1: '△３三桂を選ぶ別の受けです。',
              2: '▲３三桂成は王手なので、後手はすぐ応じるしかありません。取られそうな桂を、相手の桂と交換できました。',
              3: '▲同桂成△同角で桂を交換します。後手角が３三へ戻りました。',
              4: '▲４四歩と取り込み、角と飛車の力を４筋に集めます。',
              5: '▲４四歩△同銀で、今度は銀を使う取り返しを選びます。',
            },
            notesEn: {
              0: '▲4五歩 starts the attack. The bishop on 7g hits 4d, and the rook pushes from behind.',
              1: 'Compare the defensive knight move △3三桂.',
              2: '▲3三桂成 is check, so Gote must respond at once. The threatened knight is traded for Gote’s knight.',
              3: '▲同桂成 △同角 exchanges knights and returns Gote’s bishop to 3c.',
              4: '▲4四歩 captures and concentrates the bishop and rook on the fourth file.',
              5: '▲4四歩 △同銀 selects a silver recapture.',
            },
            comment: '後手銀４四を飛車で取る手と、歩を打つ弱い比較を分けます。角３三の取り返しには先手角７七も利いています。',
            commentEn:
              'Compare capturing silver 4d with the rook against the weaker pawn drop. Sente’s bishop on 7g also controls the recapture square if bishop 3c takes the rook.',
            branches: [
              {
                kind: 'alt',
                moves: '4h4d 3c4d 7g4d',
                asks: {
                  2: '飛車と銀を交換しただけでは損です。角の利きを使って、取引を完成させてください。',
                },
                asksEn: {
                  2: 'A rook for a silver alone would be a loss. Use your bishop’s reach to complete the exchange.',
                },
                notes: {
                  0: '▲同飛と銀を取ります。飛車は取られますが、７七の角が４四に利いています。',
                  1: '△同角で飛車を取られました。角は先手の角の斜線上に出ています。',
                  2: '▲同角は王手です。飛車一枚で銀と角を手に入れ、角が後手玉をにらむ位置に出ました。',
                },
                notesEn: {
                  0: '▲同飛 takes the silver. The rook will be captured, but the bishop on 7g covers 4d.',
                  1: '△同角 takes the rook and puts the bishop on the diagonal of Sente’s bishop.',
                  2: '▲同角 is check. Sente has gained a silver and a bishop for the rook, and the bishop now points at Gote’s king.',
                },
                comment: '飛車で銀を取り、△同角▲同角まで数えます。先手は飛車を渡して銀と角を得ました。最初の銀取りだけで交換を止めず、角の取り返しも含めます。',
                commentEn:
                  'Count the rook capture of the silver through △同角 ▲同角. Sente gives a rook for a silver and bishop; include both bishop recaptures rather than stopping at the first capture.',
              },
              {
                kind: 'deviation',
                moves: 'P*4e 4d5e 4h5h',
                notes: {
                  0: '▲４五歩は銀を追うだけで、飛車で銀を取る機会を逃します。',
                  1: '△５五銀とかわされました。銀は３三の角と５四の歩に守られています。',
                },
                notesEn: {
                  0: '▲4五歩 only chases the silver and misses the chance to take it with the rook.',
                  1: '△5五銀 sidesteps, protected by the bishop on 3c and the pawn on 5d.',
                },
                comment:
                  '▲４五歩打は、飛車で銀を取る機会を見送る弱い比較です。△５五銀▲５八飛では銀は残り、飛車５八は金４九・６九に守られます。銀を捕まえた手順ではありません。',
                commentEn:
                  '▲4五歩打 is the weaker comparison, passing up the rook capture of the silver. After △5五銀 ▲5八飛, the silver remains and golds 4i and 6i guard rook 5h. This has not trapped the silver.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '4f4e 2d5g+ 6h5g',
            asks: {
              2: '角が成り込んできました。備えておいた駒で取ってください。',
            },
            asksEn: {
              2: 'The bishop has promoted in your camp. Capture it with the piece you prepared.',
            },
            notes: {
              0: '▲４五歩で攻めると、２四の角から５七までの斜線が開きます。',
              1: '△５七角成は歩を取って馬を作りますが、６八の銀が見張っている場所です。',
              2: '▲同銀で角を取りました。先に▲６八銀と備えておいたので、攻めを続けながら駒得になります。',
            },
            notesEn: {
              0: '▲4五歩 attacks but opens the line from the bishop on 2d to 5g.',
              1: '△5七角成 takes a pawn and makes a horse, but the silver on 6h guards that square.',
              2: '▲同銀 wins the bishop. Because ▲6八銀 came first, Sente gains material while continuing the attack.',
            },
            comment:
              '角を取れたのは銀６八が５七を守っていたからです。先手は角、後手は歩を持ちます。攻めの歩を動かすときも、自玉への途中の駒と、相手の成り込みへの取り返しを合わせて確かめます。',
            commentEn:
              'The recapture works because silver 6h guarded 5g. Sente holds a bishop and Gote a pawn. When advancing an attacking pawn, inspect both the blockers toward Sente’s king and the recapture available against an opposing promotion.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '9c9d 3f3e 2d3e',
        notes: {
          1: '▲３五歩は角を２四からおびき出す捨て歩です。',
          2: '△同角と取ると、角は１五への利きを失います。',
        },
        notesEn: {
          1: '▲3五歩 offers a pawn to lure the bishop away from 2d.',
          2: 'After △同角 the bishop no longer covers 1e.',
        },
        comment:
          '角は２四を離れ、１五には利かなくなりました。３六の先手の歩もなくなったので、角３五を歩で取る手はありません。おびき出した後に、端へ急ぐか、４筋から攻めるかを比べます。',
        commentEn:
          'The bishop has left 2d and no longer covers 1e. Sente’s pawn on 3f is gone, so no pawn can capture the bishop on 3e. After luring it out, compare rushing the edge with attacking on the fourth file.',
        branches: [
          {
            kind: 'alt',
            moves: '4f4e',
            notes: {
              0: '▲４五歩で、飛車と角の力が集まる４筋から攻めます。角道が開いて△５七角成と来られても、６八の銀で取れます。',
            },
            notesEn: {
              0: '▲4五歩 attacks on the fourth file, where the rook and bishop work together. The bishop’s line opens, but after △5七角成 the silver on 6h captures.',
            },
            comment: '攻める場所は、自分の駒が一番多く利いている筋から選びます。桂も２五に残ったままなので、次の攻めに使えます。',
            commentEn: 'Attack on the file where most of Sente’s pieces are working. The knight is still on 2e, ready for the next step of the attack.',
          },
          {
            kind: 'deviation',
            moves: '2e1c+',
            punishNote: '角が１五から離れても、１三にはまだ利いています。△同角や△同香で、桂を歩一枚と交換しただけになります。',
            punishNoteEn: 'The bishop no longer covers 1e, but it still reaches 1c. After △同角 or △同香, Sente has only traded a knight for a pawn.',
            notes: {
              0: '▲１三桂成。角をおびき出したので端が破れそうに見えますが、取り返す駒を数えていません。',
            },
            notesEn: {
              0: '▲1三桂成. With the bishop lured away the edge looks weak, but Sente has not counted the pieces that can recapture.',
            },
            branches: [
              {
                kind: 'alt',
                moves: '3e1c',
                comment: '△１三角で成桂を取れます。先手には角を直ちに取り返す盤上の駒がなく、桂と歩の交換です。',
                commentEn: '△1三角 captures the promoted knight. Sente has no immediate board recapture of that bishop: this exchanges a knight for a pawn.',
              },
            ],
          },
        ],
      },
    ],
  },
}
