export default {
  id: 'shikenbisha-vs-ponponkei--basic',
  title: 'ポンポン桂への四間飛車：桂取りと竜への備え',
  titleEn: 'Fourth File Rook against Ponpon Knight: Capture the Knight and Defend the Pieces',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '四間飛車への早い桂跳ねと、角交換後の飛車４一・金４二という標準的な守備構想を新ペタショック定跡（MIT）の候補手と照合。歩の受けとの違いと玉の選択を独立した比較として構成し、説明を新しく執筆。',
  goalFormation: '後手四間飛車は桂４五を歩で取り、角交換後に先手の竜を許す比較を読む。飛車４一が香１一を、金４二が桂３三・銀４三を守る具体的な関係を確認する。',
  goalLabel: '成駒の位置と守る駒を分けて数える',
  ideas: [
    {
      ja: '相手が歩を突いて右の桂の跳ねる升を空けたら、早い攻めの合図です。桂が来る前に銀を上げ、桂を取る歩の後ろを厚くしておきます。',
      en: 'When they push a pawn to clear a square for the right knight, a quick attack is coming. Raise a silver before the knight jumps, so that the pawn that will take it has support behind it.',
    },
    {
      ja: '桂をただで取れるときは取りますが、その前に、取った歩がどの線を開けるかを見ます。駒得と引き換えに次は角と飛車が狙われるので、その受けを用意します。',
      en: 'When a knight offers itself, take it, but first see which line your capturing pawn opens. The material is worth having; just be ready for the attack on your bishop and rook that follows.',
    },
    {
      ja: '飛車の成り込みを止められないときは、歩で壁を作るより、残る駒どうしをつなぎます。竜ができても取れる駒がなければ、駒得がそのまま残ります。',
      en: 'When you cannot stop their rook from promoting, connect your pieces instead of building a pawn wall. A dragon with nothing to capture leaves you with the material you won.',
    },
    {
      ja: '角どうしが向かい合ったまま相手が別の筋を攻めたら、王手で角を取れないか確かめます。王手なら相手の攻めは止まり、こちらだけが得をします。',
      en: 'When the bishops face each other and they attack somewhere else, check whether you can take the bishop with check. Their attack has to stop, and the gain is all yours.',
    },
  ],
  goalSfen: 'ln1g3nl/1ks1gr3/ppp2sbpp/3pppp2/7P1/2P1P1P2/PP1PSPN1P/1BKGGS1R1/LN6L b - 1',
  rootComment:
    '先手が右桂を▲３七桂から▲４五桂と早く跳ねて攻めてくる「ポンポン桂」への受け方です。桂は歩で取れますが、その瞬間に角道が開き、角交換と２筋の飛車の攻めが続きます。駒得を守り切るために、桂を取った後に何が当たっているかと、金と飛車で支える場所を考えてください。',
  rootCommentEn:
    'Defend against Ponpon Knight, in which Sente jumps the right knight early to 3g and 4e. A pawn can capture it, but that opens the diagonal, and a bishop trade and rook attack on the second file follow. To keep the material won, look at what is attacked after the capture and which squares Gote’s gold and rook must support.',
  line: {
    moves: '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b4b 5g5f 3a3b 5i6h 5a6b 6h7h 6b7b 4i5h 7b8b 7i6h 7a7b 6h5g 4a5b 6i6h 5c5d 3g3f 3b4c 2i3g 6c6d',
    asks: {
      5: '▲２四歩からの歩交換が次の狙いです。２筋を受け、角も守られた位置に置く手はどれですか？',
      23: '先手は桂を跳ねる場所を空けました。桂が来る前に、４四の歩の守りを厚くする手はどれですか？',
    },
    asksEn: {
      5: 'Sente’s next idea is a trade with ▲2四歩. Which move covers the second file and gives the bishop a protected post?',
      23: 'Sente has cleared a square for the knight. Which move strengthens your pawn on 4d before the knight arrives?',
    },
    notes: {
      3: '△４四歩は角道を閉じるだけでなく、桂が４五へ跳んできたときに取る歩にもなります。',
      5: '△３三角で２四を守ります。ただし、桂が４五へ跳ねると当たりになる位置でもあります。',
      7: '△４二飛で４四の歩を支えます。',
      17: '△７二銀で玉の横を守ります。早い攻めが来る前に、玉形を整えておきます。',
      22: '▲３六歩で３七を空け、桂の攻めを準備します。',
      23: '△４三銀で４四の歩と３四の歩を守ります。この歩が４五へ進んでも、４筋には銀と飛車が残ります。',
      24: '▲３七桂で、次の▲４五桂が３三の角に当たります。',
      25: '△６四歩は、先手の攻めを待ちながら反対側に反撃の歩を用意する手です。',
    },
    notesEn: {
      3: '△4四歩 closes the diagonal and will also be the pawn that captures a knight on 4e.',
      5: '△3三角 guards 2d, though a knight on 4e would attack the bishop there.',
      7: '△4二飛 supports the pawn on 4d.',
      17: '△7二銀 guards the king’s side before the quick attack arrives.',
      22: '▲3六歩 clears 3g and prepares the knight attack.',
      23: '△4三銀 guards the pawns on 4d and 3d. Even if the pawn captures on 4e, the silver and rook remain on the file.',
      24: '▲3七桂 prepares ▲4五桂, which would attack the bishop on 3c.',
      25: '△6四歩 waits for the attack while preparing counterplay on the other side.',
    },
    comment:
      '先手桂３七と後手歩４四を見ます。桂４五には歩で取る手がありますが、それで角道も開きます。次の枝では、桂の捕獲と角交換、そのあとの飛車の動きを一続きに読みます。',
    commentEn:
      'Locate Sente’s knight on 3g and Gote’s pawn on 4d. Capturing a knight on 4e with that pawn also opens the bishop diagonal. The comparison follows the knight capture through the bishop exchange and subsequent rook moves.',
    branches: [
      {
        kind: 'alt',
        moves: '3g4e 4d4e',
        asks: {
          1: '桂が角に当たってきました。逃げる前に、その桂を取れる駒がないか確かめてください。',
        },
        asksEn: {
          1: 'The knight attacks your bishop. Before retreating, check whether anything can capture it.',
        },
        notes: {
          0: '▲４五桂は桂を捨てて角道を開かせる攻めです。３三と５三を同時に狙っています。',
          1: '△同歩で桂を得しました。その代わり角道が開いたので、次は３三の角が狙われます。',
        },
        notesEn: {
          0: '▲4五桂 offers the knight to open the diagonal and aims at both 3c and 5c.',
          1: '△同歩 wins the knight. In return the diagonal opens, and the bishop on 3c becomes the next target.',
        },
        branches: [
          {
            kind: 'alt',
            moves: '8h3c+ 2a3c 2e2d 2c2d 2h2d',
            asks: {
              1: '馬が飛車や銀に当たっています。取り返しながら、２五の歩も狙う手はどれですか？',
            },
            asksEn: {
              1: 'The horse attacks your rook and silver. Which recapture also targets the pawn on 2e?',
            },
            notes: {
              0: '▲３三角成と交換します。桂損を、飛車の成り込みで取り戻す構想です。',
              1: '△同桂で馬を取り、桂が２五の歩に当たりました。ただし角がいなくなり、２四を守る駒は減っています。',
              2: '▲２四歩。角の守りが消えた２筋を突破する狙いです。',
              4: '▲同飛で飛車が前に出ました。次は▲２三飛成や▲２一飛成で竜を作る狙いです。',
            },
            notesEn: {
              0: '▲3三角成 trades bishops, hoping to make up for the lost knight by breaking in with the rook.',
              1: '△同桂 takes the horse and attacks 2e. With the bishop gone, however, 2d has lost a defender.',
              2: '▲2四歩 aims to break through the second file now that the bishop no longer guards it.',
              4: '▲同飛 brings the rook forward, threatening to promote with ▲2三飛成 or ▲2一飛成.',
            },
            branches: [
              {
                kind: 'alt',
                moves: '4b4a 2d2c+ 5b4b',
                asks: {
                  2: '竜が桂に当たっています。桂、銀、飛車の三枚をまとめて支える手はどれですか？',
                },
                asksEn: {
                  2: 'The dragon attacks your knight. Which move supports the knight, silver and rook together?',
                },
                notes: {
                  0: '△４一飛と引き、一段目を飛車で守ります。▲２一飛成と入られても飛車で取れ、１一の香も支えています。',
                  1: '▲２三飛成で竜ができ、３三の桂に横下から当たります。',
                  2: '△４二金で３三の桂、４三の銀、４一の飛車が全部つながりました。竜を作られても、すぐに取られる駒を残さないのが大切です。',
                },
                notesEn: {
                  0: '△4一飛 guards the back rank. The rook could capture on 2a, and it also protects the lance on 1a.',
                  1: '▲2三飛成 makes a dragon that attacks the knight on 3c.',
                  2: '△4二金 connects the knight on 3c, silver on 4c and rook on 4a. Even against a dragon, the point is to leave nothing hanging.',
                },
                comment:
                  '金４二は飛車４一も守り、飛車４一は香１一を守ります。先手は角と歩、後手は角・桂・歩を持ちます。竜で桂３三を取るなら金４二の取り返しまで読む必要があります。すべての駒取りが不可能だという意味ではありません。',
                commentEn:
                  'Gold 4b also guards rook 4a, which guards lance 1a. Sente holds a bishop and pawn; Gote holds a bishop, knight and pawn. A dragon capture of knight 3c must include the gold’s recapture. This is not a claim that every capture is impossible.',
              },
              {
                kind: 'alt',
                moves: 'P*2b B*3a 4b4a 3a2b+ 5b4b',
                asks: {
                  2: '打ち込まれた角が飛車に当たっています。逃げながら、逆にその角を攻める場所はどこですか？',
                  4: '馬が桂を狙っています。飛車を動かさずに、桂と銀を守る手はどれですか？',
                },
                asksEn: {
                  2: 'The dropped bishop attacks your rook. Where can the rook go to escape and attack that bishop in return?',
                  4: 'The horse is after your knight. Which move protects the knight and silver without moving the rook?',
                },
                notes: {
                  0: '△２二歩は２筋に壁を作る受けですが、持ち角の打ち込みに狙われます。',
                  1: '▲３一角は飛車に当たり、同時に２二の歩を飛車と二枚で狙う厳しい打ち込みです。',
                  2: '△４一飛と一つ引けば、すぐ横の３一の角に当たります。',
                  3: '▲２二角成と歩を取りながら逃げ、馬になりました。',
                  4: '△４二金で３三の桂を守ります。歩の受けを破られた分、△４一飛と先に引く受け方より損をしています。',
                },
                notesEn: {
                  0: '△2二歩 builds a wall on the second file, but it can be attacked by a bishop drop.',
                  1: '▲3一角 attacks the rook and joins Sente’s own rook in attacking the pawn on 2b.',
                  2: '△4一飛 steps back one square and attacks the bishop right beside it.',
                  3: '▲2二角成 escapes with a capture and becomes a horse.',
                  4: '△4二金 protects the knight on 3c. The pawn wall was broken, so this is worse than retreating the rook to 4a first.',
                },
                comment:
                  '先手は飛車２四に加え、馬２二を作り、歩二枚を持ちます。後手の手持ちは角と桂です。歩打ちで飛車の侵入を止めようとしても、持ち角からの当たりが別にある比較です。この枝だけで形勢や唯一の受けを断定しません。',
                commentEn:
                  'Sente has rook 2d and horse 2b, holding two pawns. Gote holds a bishop and knight. A pawn aimed at stopping the rook does not remove threats from a bishop in hand. This comparison makes no verdict on the position or claim of a unique defense.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '2e2d 3c8h+',
            asks: {
              1: '先手は角交換をせずに２筋を攻めてきました。角道が開いている今、王手で得をする手はどれですか？',
            },
            asksEn: {
              1: 'Sente attacks on the second file without trading bishops. The diagonal is open, so which move gains with check?',
            },
            notes: {
              0: '▲２四歩と急ぎましたが、角のにらみ合いを放置しています。',
              1: '△８八角成は王手なので、先手は２筋の攻めを続けられません。後手は桂に続いて角も手にしました。',
            },
            notesEn: {
              0: '▲2四歩 hurries on the second file but leaves the bishops facing each other.',
              1: '△8八角成 is check, so Sente cannot continue on the second file. Gote adds a bishop to the captured knight.',
            },
            branches: [
              {
                kind: 'alt',
                moves: '7h8h',
                notes: {
                  0: '▲同玉と取り返せば角は取り戻せますが、玉が囲いの外へ引き出されます。',
                },
                notesEn: {
                  0: '▲同玉 regains a bishop but draws the king out of its castle.',
                },
                comment: '▲同玉で取り返す応手を選びます。双方が角を持ち、後手は桂も持ちます。先手玉は７八から８八へ動きました。',
                commentEn: 'This branch selects ▲同玉. Both sides hold a bishop, and Gote also holds a knight. Sente’s king has moved from 7h to 8h.',
              },
              {
                kind: 'alt',
                moves: '7h6i',
                notes: {
                  0: '▲６九玉と逃げると、角を損したままになります。',
                },
                notesEn: {
                  0: '▲6九玉 runs away but leaves Sente a bishop down.',
                },
                comment:
                  '▲６九玉も合法で、角をすぐ取り返さない選択です。後手馬８八が盤上に残り、先手にはまだ角の持ち駒がありません。取り返しを選んだ枝と区別します。',
                commentEn:
                  '▲6九玉 is also legal and postpones recapturing the bishop. Gote’s horse remains on 8h, and Sente has no bishop in hand yet. Distinguish this from the selected recapture branch.',
              },
            ],
          },
        ],
      },
    ],
  },
}
