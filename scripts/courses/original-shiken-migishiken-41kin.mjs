export default {
  id: 'shikenbisha-vs-migishiken--41kin',
  title: '右四間への４一金型：守る駒のつながりを読む',
  titleEn: 'Gold on 4a against Right Fourth File Rook: Trace the Defenders',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '右四間飛車に対する四間飛車の４一金待機・５四銀・１二香という標準的な守備構想を、新ペタショック定跡（MIT）の候補手と照合。馬の移動と角４六の選択を独立した比較枝に構成し、説明を新しく執筆。',
  goalFormation:
    '後手は飛車４二・銀５四・金４一・香１二で、先手の右四間飛車へ向き合う。角２四と金３一の守備関係、角４六に飛車で取る場合と逃げる場合を比較する。',
  goalLabel: '駒ごとの守りを一つずつ確認する',
  ideas: [
    {
      ja: '相手の攻めがどこに着くか分からないうちは、金を一枚決めずに残します。大駒が入ってきた場所を見てから動かせば、一手で二つの駒を守れます。',
      en: 'While you cannot see where their attack will land, leave one gold uncommitted. Move it after a major piece has come in, and one step can protect two things.',
    },
    {
      ja: '角道が開けば隅まで成り込まれると分かったら、その前に香を一つ上げます。入られることは防げなくても、取られる駒がなければ損をしません。',
      en: 'When you can see that an open diagonal will let their bishop into your corner, lift the lance beforehand. You cannot keep the bishop out, but with nothing there to take you lose no material.',
    },
    {
      ja: '飛車、銀、桂が一つの筋へ集まってきたら、次は桂が角に当たってきます。攻めの根元の歩をにらめる升へ逃げれば、受けながら反撃の足がかりになります。',
      en: 'When their rook, silver and knight gather around one file, the knight will hit your bishop next. Retreat to where the bishop looks at the pawn leading the attack, and your defense becomes a threat.',
    },
    {
      ja: '相手の角が馬になって隅に残っている間は、相手の飛車の周りが薄くなっています。歩に支えられた角をそこへ進めれば、飛車で取られても交換で得をします。',
      en: 'While their bishop sits in your corner as a horse, the area around their rook is thinner. Send your bishop in on a square a pawn supports: if the rook takes it, you win the exchange.',
    },
  ],
  goalSfen: 'ln1g1g1n1/1ks2r2l/ppppp2pp/4sppb1/7N1/2P1SPPP1/PP1PP3P/1BK1GR3/LNSG4L b - 1',
  rootComment:
    '先手は飛車を４八、銀を５六に置き、右桂も跳ねて４筋を一気に攻めてきます。後手四間飛車は、美濃に囲いながら左の金を４一に残し、飛車と桂を後で守れるようにして受けます。先手の角が通る斜線と、隅にいる香や桂が取られないかに注意してください。',
  rootCommentEn:
    'Sente places the rook on 4h and a silver on 5f, adds the right knight and storms the fourth file. Gote’s Fourth File Rook builds a Mino but keeps the left gold on 4a, where it can later protect the rook and knight. Watch the diagonal of Sente’s bishop and the lance and knight in the corner it points at.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 3i4h 8b4b 4g4f 5a6b 4h4g 6b7b 4g5f 3a3b 2h4h 7b8b 5i6h 7a7b 6h7h 3b4c 3g3f 2b3c 4i5h 4c5d 2i3g 1a1b 3g2e 3c2d',
    asks: {
      17: '先手の攻めは４筋に集まってきます。突いてある歩の守りを一枚増やす手はどれですか？',
      21: '先手は▲４五歩からの仕掛けを見せています。その地点に利きを増やし、中央の銀にも対抗する手はどれですか？',
      23: '角道が開くと、先手の角が隅まで成り込んできます。駒を取られないように、先に備える手はどれですか？',
      25: '桂が角に当たってきました。角を逃がしながら、４六の歩を狙える場所はどこですか？',
    },
    asksEn: {
      17: 'Sente’s attack is gathering on the fourth file. Which move adds another defender to your pawn there?',
      21: 'Sente is preparing ▲4五歩. Which move adds control of that square and stands up to the central silver?',
      23: 'If the diagonal opens, Sente’s bishop can promote in the corner. Which move makes sure it wins nothing there?',
      25: 'The knight attacks your bishop. Where can the bishop go so that it also aims at the pawn on 4f?',
    },
    notes: {
      3: '△４四歩で角交換を避けます。この歩が右四間飛車の攻めの目標になります。',
      5: '△４二飛で、狙われる４筋へ先に飛車を置きます。',
      10: '▲５六銀と腰掛け、４五の地点に力を足します。',
      12: '▲４八飛で右四間飛車です。歩、銀、飛車の力が４五に集まりました。',
      15: '△７二銀で玉の横を守ります。左の金は４一に残し、使い道を後で決めます。',
      17: '△４三銀で４四の歩を守り、中央へ出る準備もします。金が４一にいるため、飛車の下にも守りが残っています。',
      19: '△３三角は４四の歩をもう一枚で守り、２四へ逃げる道も用意した形です。',
      21: '△５四銀で４五と６五に利かせます。▲４五歩に△同歩と取った後も、銀がその歩を支えられます。',
      22: '▲３七桂は、次に▲２五桂や▲４五歩で一気に攻める準備です。',
      23: '△１二香で１一を空けます。角に▲１一角成と入られても、香をただで取られません。',
      24: '▲２五桂は角に当て、１三への成り込みも見る手です。',
      25: '△２四角で当たりを外し、４六の歩をにらみます。２三の歩に守られ、１三にも利いています。',
    },
    notesEn: {
      3: '△4四歩 avoids the bishop trade. This pawn becomes the target of the Right Fourth File Rook.',
      5: '△4二飛 places the rook in advance on the file Sente will attack.',
      10: '▲5六銀 adds pressure on 4e.',
      12: '▲4八飛 completes the Right Fourth File Rook. The pawn, silver and rook all work toward 4e.',
      15: '△7二銀 guards the king’s side. The left gold stays on 4a so that its job can be decided later.',
      17: '△4三銀 guards the pawn on 4d and prepares to enter the center. The gold on 4a still protects the rook from below.',
      19: '△3三角 gives the pawn on 4d another defender and can later step to 2d.',
      21: '△5四銀 covers 4e and 6e. After ▲4五歩 △同歩 the silver can support the new pawn.',
      22: '▲3七桂 prepares a quick attack with ▲2五桂 or ▲4五歩.',
      23: '△1二香 clears 1a, so ▲1一角成 will not win the lance.',
      24: '▲2五桂 attacks the bishop and also eyes a promotion on 1c.',
      25: '△2四角 escapes and aims at the pawn on 4f. The pawn on 2c protects the bishop, which also covers 1c.',
    },
    comment:
      '後手は銀５四・金４一・香１二、先手は銀５六・桂２五・飛車４八です。４筋の歩交換で角道が開いたら、馬の位置と守る駒を読み直します。金が元の升にいることだけで、相手の攻めを全部防いだとはしません。',
    commentEn:
      'Gote has silver 5d, gold 4a and lance 1b against Sente’s silver 5f, knight 2e and rook 4h. If a fourth-file exchange opens the bishop diagonal, recalculate the horse’s location and the actual defenders. Keeping the gold on its starting square is not a claim that every attack has been stopped.',
    branches: [
      {
        kind: 'alt',
        moves: '4f4e 4d4e 8h1a+ 4a3a 9g9f',
        asks: {
          1: '取れば先手の角道が開きます。隅の備えができていることを踏まえて、どう応じますか？',
          3: '馬が２一の桂を狙っています。残しておいた駒で、桂と飛車を一緒に守る手はどれですか？',
        },
        asksEn: {
          1: 'Capturing opens Sente’s bishop line. Given your preparation in the corner, how do you respond?',
          3: 'The horse is attacking the knight on 2a. Which reserved piece can protect both the knight and the rook?',
        },
        notes: {
          0: '▲４五歩が右四間飛車の仕掛けです。４四の歩が動けば、８八の角が隅まで届きます。',
          1: '△同歩で歩を得ます。４四が空いて角に入られますが、香は１二へ逃がしてあります。',
          2: '▲１一角成と馬を作り、２一の桂に当てました。香は取れていません。',
          3: '△３一金で桂と飛車を守ります。金を４一に残していたから、一手で両方に届きました。',
          4: '▲９六歩と別の場所を指した場合を見ます。後手に反撃の手番が回りました。',
        },
        notesEn: {
          0: '▲4五歩 is the main break. Once the pawn on 4d moves, the bishop on 8h reaches the corner.',
          1: '△同歩 wins a pawn. It clears 4d for the bishop, but the lance has already moved to 1b.',
          2: '▲1一角成 makes a horse and attacks the knight on 2a, but it has not won a lance.',
          3: '△3一金 protects the knight and the rook. Keeping the gold on 4a made this double defense possible in one move.',
          4: '▲9六歩 plays elsewhere, which gives Gote a turn to counterattack.',
        },
        comment:
          '金３一が飛車４二と桂２一を守り、飛車４二が横に香１二を守ります。角２四は歩２三が守っています。馬１一に近い駒も、このように守る駒を個別に確認します。「全駒が守られている」「取れる駒がない」という結論には置き換えません。',
        commentEn:
          'Gold 3a guards rook 4b and knight 2a; the rook guards lance 1b along the rank. Pawn 2c guards bishop 2d. Check these specific defenders near horse 1a rather than replacing them with a blanket claim that every piece is defended or no capture is legal.',
        branches: [
          {
            kind: 'alt',
            moves: '2d4f',
            notes: {
              0: '△４六角は４八の飛車の筋を止め、１九の香も狙います。角は４五の歩に守られています。',
            },
            notesEn: {
              0: '△4六角 blocks the file of the rook on 4h and also attacks the lance on 1i. The pawn on 4e protects the bishop.',
            },
            comment:
              '△４六角で飛車４八へ縦の筋をふさぐ形を作ります。角は飛車の動きで取れますが、歩４五が角４六を守っています。飛車を逃がす手もあり、取ることは強制されません。',
            commentEn:
              '△4六角 places the bishop on rook 4h’s file. The rook can capture it, but pawn 4e guards the bishop on 4f. Rook retreats remain legal; the capture is not forced.',
            branches: [
              {
                kind: 'alt',
                moves: '4h4f 4e4f',
                asks: {
                  1: '角を飛車で取られました。支えにしていた駒を使って取り返してください。',
                },
                asksEn: {
                  1: 'The rook has taken your bishop. Recapture with the piece that was supporting it.',
                },
                notes: {
                  0: '▲同飛は、飛車を渡して角を取る選択です。',
                  1: '△同歩で飛車を取りました。角を渡して飛車を得たうえ、４六に進んだ歩が先手陣の近くに残ります。',
                },
                notesEn: {
                  0: '▲同飛 gives up the rook to take the bishop.',
                  1: '△同歩 captures the rook. Gote gets a rook for a bishop, and the pawn on 4f now stands close to Sente’s camp.',
                },
                comment:
                  '先手は角、後手は飛車と歩を持ちます。後手が角を渡して飛車を取った比較です。先手馬１一や銀５六は残っているため、飛車を取っただけで終局とはしません。',
                commentEn:
                  'Sente holds a bishop; Gote holds a rook and pawn. Gote traded the bishop for the rook in this selected continuation. Sente’s horse on 1a and silver on 5f remain, so the rook capture is not a terminal conclusion.',
              },
              {
                kind: 'alt',
                moves: '4h3h',
                notes: {
                  0: '▲３八飛は交換を避ける手ですが、１九の香は角に狙われたままです。',
                },
                notesEn: {
                  0: '▲3八飛 avoids the exchange, but the lance on 1i is still attacked by the bishop.',
                },
                comment:
                  '▲３八飛は角を取らずに逃げる合法手です。角４六と歩４五は残っています。相手の飛車が同じ筋にいても、交換に応じる手だけがあるわけではありません。',
                commentEn:
                  '▲3八飛 legally retreats instead of capturing. Bishop 4f and pawn 4e remain. Sharing the rook’s file does not make the exchange compulsory.',
              },
            ],
          },
        ],
      },
    ],
  },
}
