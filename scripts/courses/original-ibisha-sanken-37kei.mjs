export default {
  id: 'ibisha-vs-sankenbisha--37kei',
  title: '三間飛車への３七桂：５筋と４筋の歩を比べる',
  titleEn: '▲3七桂 against Third File Rook: Compare the Fifth- and Fourth-File Pawns',
  myStrategy: 'ibisha',
  opponentStrategy: 'sankenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '三間飛車に対する３七桂早仕掛けの標準的な配置と歩交換の考え方から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '桂３七を用意し、５五歩と４五歩で接触する。後手５三銀と、４五で取り合って桂４五・左銀４六になる比較枝を区別する。５筋を動かさず角交換する枝では、桂が３七に残る違いを確認する。',
  goalLabel: '歩の交換後に残る桂と銀を数える',
  ideas: [
    {
      ja: '桂を跳ねるときは、一手で支えられる場所に銀を用意しておきます。桂は後ろに戻れないので、相手は次にその桂を取りにきます。',
      en: 'When your knight is about to jump, have a silver ready where it can support the knight in one move. A knight cannot go back, so the opponent will try to win it next.',
    },
    {
      ja: '筋を開くと相手の角が働きそうなら、先に隣の歩を突き捨て、相手の歩を角の斜線に誘い込みます。自分の歩にふさがれた角は、筋が開いても働きません。',
      en: 'When opening a file would wake up the enemy bishop, first give up the pawn next to it to draw an enemy pawn onto the diagonal. Blocked by its own pawn, the bishop does little when the file opens.',
    },
    {
      ja: '銀を前へ出す升は、相手の歩が利いていない所を選びます。その銀の後ろに自分の角がいるなら、次に銀が動くだけで角の道が開き、二つの狙いが同時に生まれます。',
      en: 'Advance your silver to a square no enemy pawn covers. If your bishop stands behind it on the same diagonal, the silver’s next move opens the bishop’s line and creates two threats together.',
    },
  ],
  goalSfen: 'ln1g3nl/1ks1g2r1/ppp1s1bpp/3p1pp2/4pP1P1/2P3P2/PP1PS1N1P/1BK1GS1R1/LN1G4L b p 1',
  rootComment:
    '三間飛車に対して、右の桂を３七へ跳ね、中央と４筋の歩を突いて攻める急戦です。桂が４五へ跳べば後手の角に当たるので、歩を交換する順番が攻めの速さを決めます。跳ねた桂は後ろに戻れません。前へ出た桂を何で守るかを、いつも用意しておいてください。',
  rootCommentEn:
    'Against Third File Rook, develop the right knight to 3g and attack with pawn pushes in the center and on the fourth file. A knight landing on 4e hits Gote’s bishop, so the order of pawn exchanges sets the pace. A knight cannot go back; always have a piece ready to protect it after it jumps.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b3b 5i6h 3a4b 6h7h 5a6b 5g5f 6b7b 3g3f 4a5b 4i5h 7b8b 4g4f 6c6d 2i3g 3b2b 7i6h 7a7b 6h5g 5c5d',
    notes: {
      5: '△３三角で２四を守ります。この角は、桂が４五へ跳んだときの目標にもなります。',
      7: '△３二飛で三間飛車です。',
      10: '▲７八玉で右側の戦いから離れました。',
      12: '▲５六歩で中央を伸ばし、５七を銀のために空けます。この歩は後で５五への突き出しにも使います。',
      14: '▲３六歩で桂が跳ねる３七を空けます。',
      18: '▲４六歩で、次の４五の歩突きを用意します。歩が交換されると、桂が４五へ跳べるようになります。',
      20: '▲３七桂で４五に利かせます。歩を取られても、桂が取り返しながら角に当たる狙いができました。',
      21: '△２二飛で先手の飛車先に飛車を合わせ、２筋の攻めに備えました。',
      22: '▲６八銀で左の銀も使います。桂だけでは攻めが続かないので、応援を送ります。',
      24: '▲５七銀で４六へ出られる位置に来ました。跳ねた桂を後で支える大切な駒です。',
    },
    notesEn: {
      5: '△3三角 guards 2d. It is also a target for a knight that reaches 4e.',
      7: '△3二飛 is Third File Rook.',
      10: '▲7八玉 keeps the king away from the fight on the right.',
      12: '▲5六歩 advances in the center, frees 5g for a silver, and later supplies the push to 5e.',
      14: '▲3六歩 vacates 3g for the knight.',
      18: '▲4六歩 prepares the push to 4e. Once pawns are traded there, the knight can jump in.',
      20: '▲3七桂 covers 4e. If the pawn is captured, the knight recaptures with an attack on the bishop.',
      21: '△2二飛 places the rook opposite Sente’s, prepared for play on the second file.',
      22: '▲6八銀 activates the left silver, since a knight alone cannot sustain an attack.',
      24: '▲5七銀 can reach 4f, where it will support the knight after its jump.',
    },
    asks: {
      18: '右の桂で攻めるには、跳んだ先で後手の角に迫れる筋を開く必要があります。その筋の歩を準備してください。',
      20: '仕掛けの筋に歩が進みました。その歩を支え、交換のあとに自分も前へ出られる駒を参加させてください。',
    },
    asksEn: {
      18: 'For the knight to threaten Gote’s bishop, one file must be opened for its landing. Prepare the pawn on that file.',
      20: 'The pawn for your attack has advanced. Bring in a piece that supports it and can jump forward after the exchange.',
    },
    branches: [
      {
        kind: 'main',
        moves: '5f5e 5d5e 4f4e 4b5c',
        notes: {
          0: '▲５五歩と先に中央を突きます。△同歩なら、その歩が３三の角の前方の斜線に入り、４筋が開いても角の働きが抑えられます。',
          1: '△同歩で一歩得しましたが、歩が５五へつり出されました。',
          2: '▲４五歩とぶつけます。△同歩なら▲同桂が３三の角に当たり、攻めに勢いがつきます。',
          3: '△５三銀と歩を取らずに守り、桂が跳ねる隙を与えませんでした。先手は４四の取り込みなどを考えます。',
        },
        notesEn: {
          0: '▲5五歩 comes first. After △同歩 Gote’s own pawn sits on the bishop’s forward diagonal and limits it when the fourth file opens.',
          1: '△同歩 wins a pawn, but it has been pulled out to 5e.',
          2: '▲4五歩 makes contact. If △同歩, ▲同桂 hits the bishop on 3c and the attack gains tempo.',
          3: '△5三銀 defends without capturing and gives the knight no opening. Sente can now consider capturing on 4d.',
        },
        asks: {
          0: '４筋を攻める前に、中央の形を乱しておきます。後手の歩を角の前方の斜線へ誘い出してください。',
          2: '後手の歩が中央へ出ました。桂が控えている筋で、二つ目の争点を作ってください。',
        },
        asksEn: {
          0: 'Before attacking the fourth file, disturb the center. Draw one of Gote’s pawns onto the diagonal in front of the bishop.',
          2: 'Gote’s pawn has come to the center. Make a second point of contact on the file your knight is watching.',
        },
        comment:
          '後手歩５五と先手歩４五が残り、先手桂は３七、後手銀は５三です。比較枝では後手が４五の歩を取り、桂が進む例を見ます。実際の相手の応手によって駒の残り方を読み分けます。',
        commentEn:
          'Gote has a pawn on 5e, Sente a pawn on 4e, Sente’s knight remains on 3g and Gote’s silver stands on 5c. Compare the branch where Gote captures on 4e and the knight advances. Track the pieces resulting from the actual reply.',
      },
      {
        kind: 'alt',
        moves: '5f5e 5d5e 4f4e 4d4e 3g4e 3c4d 5g4f',
        notes: {
          3: '△同歩と取り、後手の歩が前へ出てきました。',
          4: '▲同桂で歩を取り返し、３三の角に当てます。準備してきた桂が、一番働く場所へ出ました。',
          5: '△４四角と前へかわし、桂の目の前に立ちました。',
          6: '▲４六銀で４五の桂を守り、５五の歩にも当てます。左銀を５七に出しておいたので、すぐに間に合いました。',
        },
        notesEn: {
          3: '△同歩 captures, bringing Gote’s pawn forward.',
          4: '▲同桂 regains the pawn and attacks the bishop on 3c. The knight has reached its best square.',
          5: '△4四角 sidesteps forward, standing right in front of the knight.',
          6: '▲4六銀 protects the knight on 4e and attacks the pawn on 5e. Developing this silver to 5g made it possible.',
        },
        asks: {
          4: '４筋の歩を取られました。取り返す手がそのまま攻めになる駒を使ってください。',
          6: '前へ出た桂は後ろに戻れません。取られないように支え、中央の歩にも働きかけてください。',
        },
        asksEn: {
          4: 'Gote took the pawn on the fourth file. Recapture with the piece whose arrival also attacks something.',
          6: 'The advanced knight cannot retreat. Protect it and put pressure on the central pawn at the same time.',
        },
        comment:
          '桂４五・銀４六と、後手角４四・歩５五を確認します。先手は歩を一枚持ち、後手は二枚持っています。王手や駒取りが始まる前に、盤上の駒だけでなく合駒や打ち込みに使う持ち歩も数えます。',
        commentEn:
          'Locate the knight on 4e and silver on 4f, facing Gote’s bishop on 4d and pawn on 5e. Sente holds one pawn and Gote two. Count the pawns available for drops as well as the board pieces before reading further checks and captures.',
        branches: [
          {
            kind: 'alt',
            moves: '4d6b',
            notes: {
              0: '△６二角と引き、５三と４四を通して３五をにらんでいます。銀が３五へ出る手を見張る位置です。',
            },
            notesEn: {
              0: '△6二角 withdraws and watches 3e through 5c and 4d, guarding against a silver stepping there.',
            },
            comment: '△６二角で３五は見張られましたが、５五の歩を守る駒はなくなりました。同じ銀でも、進む升によって結果が変わります。',
            commentEn:
              '△6二角 watches 3e, but it leaves the pawn on 5e without a defender. The same silver gets a very different result depending on where it goes.',
            branches: [
              {
                kind: 'deviation',
                moves: '4f3e 3d3e 3f3e',
                notes: {
                  0: '▲３五銀は前へ出る手ですが、３四の歩がその場所に利いています。',
                },
                notesEn: {
                  0: '▲3五銀 advances into the reach of the pawn on 3d.',
                },
                comment:
                  '▲３五銀は△同歩で銀を取られる誤りです。▲同歩と取り返しても、銀を歩と交換したことに変わりはありません。後手角６二も５三・４四を通して３五へ利いています。',
                commentEn:
                  '▲3五銀 is a mistake because △同歩 takes it. ▲同歩 recaptures only a pawn, leaving a silver-for-pawn loss. Bishop 6b also controls 3e through 5c and 4d.',
              },
              {
                kind: 'main',
                moves: '4f5e 5b6c 5e6d',
                asks: {
                  0: '後手の角が下がり、守る相手のいなくなった駒が一枚あります。銀の行き先はどこですか？',
                  2: '後手は金で６筋を守りました。銀の後ろに控えている角と、その斜線の先にいる駒を見て、次の一手を決めてください。',
                },
                asksEn: {
                  0: 'Gote’s bishop has stepped back and left something undefended. Where should your silver go?',
                  2: 'Gote guards the sixth file with a gold. Look at the bishop behind your silver and at what stands at the far end of its diagonal, then choose your move.',
                },
                notes: {
                  0: '▲５五銀で歩を取ります。３五と違って、この升には後手の歩が利いていません。',
                  1: '△６三金。次に狙われる６四の歩を守りましたが、右側の２二の飛車には手が回っていません。',
                  2: '▲６四銀。歩を取って金に当てながら、８八の角の道を開けます。角は２二の飛車まで届きました。',
                },
                notesEn: {
                  0: '▲5五銀 takes the pawn. Unlike 3e, this square is not covered by any Gote pawn.',
                  1: '△6三金 guards the pawn on 6d, the next target, but does nothing for the rook on 2b.',
                  2: '▲6四銀 takes a pawn and attacks the gold while opening the line of the bishop on 8h, which now reaches the rook on 2b.',
                },
                comment: '銀が一歩動いただけで、金への当たりと飛車への当たりが同時に生まれました。後手は両方を一手で受けられません。',
                commentEn: 'One step by the silver attacks the gold and uncovers an attack on the rook. Gote cannot answer both with one move.',
                branches: [
                  {
                    kind: 'deviation',
                    moves: '6c6d 8h2b+',
                    punishNote: '△６四同金と銀を取ると、角の道が開いたままなので▲２二角成と飛車を取られます。',
                    punishNoteEn: 'After △6四同金 the bishop’s line is still open, and ▲2二角成 takes the rook.',
                    notes: {
                      0: '△同金と銀を取りましたが、飛車への当たりが残っています。',
                      1: '▲２二角成。銀を渡して飛車を取り、角は馬になりました。',
                    },
                    notesEn: {
                      0: '△同金 takes the silver but leaves the attack on the rook.',
                      1: '▲2二角成. Sente gives a silver for a rook, and the bishop becomes a horse.',
                    },
                    comment: '準備してきた銀と、最初から８八にいた角が力を合わせました。味方の駒を動かす前に、その後ろに何がいるかを見る習慣をつけます。',
                    commentEn:
                      'The silver Sente developed and the bishop that never left 8h worked together. Before moving a piece, it pays to look at what stands behind it.',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: 'alt',
        moves: '4f4e 4d4e',
        notes: {
          0: '▲４五歩と、中央を突かずに４筋から仕掛ける形です。後手の角の斜線は開いたままになります。',
          1: '△同歩で４四が空き、角どうしが向かい合いました。',
        },
        notesEn: {
          0: '▲4五歩 strikes on the fourth file without the central push, leaving the bishops’ diagonal clear.',
          1: '△同歩 vacates 4d, and the bishops face each other.',
        },
        comment:
          '５筋を突いていないので、角の斜線は双方に開いています。４五の歩はすぐに取り返せますが、角の交換が入ると桂の働きが変わります。先に斜線をどうするかを決めます。',
        commentEn:
          'Because the center was not pushed, the bishops’ diagonal is open for both sides. The pawn on 4e can be regained, but a bishop trade changes what the knight can do. Decide about the diagonal first.',
        branches: [
          {
            kind: 'alt',
            moves: '5g6f 4b4c',
            notes: {
              0: '▲６六銀で角の斜線を止めます。角交換を避けて３三の角を残しておけば、桂が４五へ跳んだときの目標になります。',
              1: '△４三銀と上がり、４筋の守りに銀を加えました。',
            },
            notesEn: {
              0: '▲6六銀 closes the diagonal. With no trade, the bishop stays on 3c as a target for the knight’s jump to 4e.',
              1: '△4三銀 adds the silver to the defense of the fourth file.',
            },
            comment:
              '４五の歩は取られたままですが、桂はまだ４五を見ています。本線の▲５五歩は後手の歩で斜線をふさがせ、この枝では自分の銀でふさぎます。どちらも、角を交換させずに桂を使うための準備です。',
            commentEn:
              'Gote still has the pawn on 4e, but the knight is watching that square. The main line’s ▲5五歩 makes a Gote pawn block the diagonal; here Sente’s own silver does it. Both prepare the knight’s jump without a bishop trade.',
          },
          {
            kind: 'deviation',
            moves: '8h3c+ 2a3c',
            punishNote: '▲３三角成と交換すると、△同桂で後手の桂が４五の歩を守ります。桂の目標だった角が消え、相手の桂だけが働く形になります。',
            punishNoteEn:
              'After ▲3三角成 △同桂, Gote’s knight protects the pawn on 4e. The bishop your knight was aiming at is gone, and only Gote’s knight has gained from the trade.',
            notes: {
              0: '▲３三角成は、２四を守る角を消す手に見えます。しかし、桂が狙うはずだった目標も自分から消しています。',
              1: '△同桂。取り返した桂が４五と２五に利き、遊んでいた駒が働き始めました。',
            },
            notesEn: {
              0: '▲3三角成 seems to remove the guard of 2d, but it also removes the target Sente’s knight was meant to attack.',
              1: '△同桂. The recapturing knight covers 4e and 2e, so an idle piece has come into play.',
            },
            comment:
              '双方が角を持ち、先手の桂は３七に残っています。▲４五桂と歩を取っても、３三の桂に取り返されます。歩の順だけでなく、交換でどちらの駒が前へ出るかも確かめます。',
            commentEn:
              'Both sides hold a bishop, and Sente’s knight is still on 3g. If it takes the pawn on 4e, the knight on 3c recaptures. Besides the pawn order, check whose piece comes forward in a trade.',
          },
        ],
      },
    ],
  },
}
