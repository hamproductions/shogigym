export default {
  id: 'gokigen-vs-maruyama',
  title: 'ゴキゲン中飛車対丸山ワクチン：二枚の銀で中央を押さえる',
  titleEn: 'Gokigen Central Rook vs Maruyama Vaccine: Two Silvers Hold the Center',
  myStrategy: 'gokigen',
  opponentStrategy: 'maruyama',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '手順はゴキゲン中飛車と丸山ワクチンの基本形を出発点に、やねうら王の新ペタショック定跡（MIT）の候補手とエンジンで検討。解説と分岐はこのアプリのために書き下ろし。',
  goalFormation:
    '後手は先手の中央の歩を取り、銀を５五と４四に並べた。角は５三へ引いて銀の後ろを支え、飛車５二も同じ筋にいる。歩を一枚多く持ったまま中央を押さえている。',
  goalLabel: '歩を得して、二枚の銀で中央を押さえた形',
  ideas: [
    {
      ja: '角を持ち駒にしたら、守りの薄い駒を二つ同時ににらむマスを探します。すぐに取れなくても、相手の飛車が守りに回れば、その飛車がいた筋の攻めは止まります。',
      en: 'With a bishop in hand, look for a square that eyes two thinly guarded targets. Even if it wins nothing at once, their rook may have to come and defend, and its own attack stops.',
    },
    {
      ja: '中央で歩がぶつかりそうなら、急いで自分から突かず、そのマスに利く駒を増やして待ちます。相手が突いてきたら、後ろに支えを残して前の銀で取れます。',
      en: 'When a clash in the center is near, you do not have to start it. Add pieces that cover the square and wait: if they push, your front silver takes the pawn with support still behind it.',
    },
    {
      ja: '角交換のあとに相手の飛車の前の歩が伸びていたら、次はその歩をぶつけてきます。角が守っていたマスには、銀を早めに出して代わりをさせます。',
      en: 'After a bishop trade, an advanced pawn in front of their rook means the next push is coming. The bishop was guarding that square, so bring a silver out early to take over the job.',
    },
  ],
  goalSfen: 'ln1g3nl/1k2r1g2/1pppbp1pp/p3psp2/3Ps2P1/P1P6/1PS1SPP1P/2KGG1R2/LN5NL b Bp 1',
  rootComment:
    '後手のゴキゲン中飛車に、先手が早い角交換で応じる丸山ワクチンです。双方が角を持つので、打ち込みの隙を作らずに、銀で２筋を守りながら中央を整えます。後手は角を好位置に打って先手の駒を縛り、もう一枚の銀を中央へ出して、５筋で歩がぶつかる瞬間に備えます。',
  rootCommentEn:
    'Sente meets Gote’s Gokigen Central Rook with the Maruyama Vaccine, an early bishop exchange. With bishops in hand on both sides, Gote must avoid leaving holes for drops, guard the second file with a silver and organize the center. Gote’s plan is to place the bishop where it restricts Sente, bring the other silver to the center and be ready when pawns meet on the fifth file.',
  line: {
    moves: '7g7f 3c3d 2g2f 5c5d 2f2e 8b5b 8h2b+ 3a2b',
    notes: {
      1: '△３四歩。角道を開けます。先手からも角を交換できる状態になります。',
      3: '△５四歩。中飛車で支える歩を先に進めます。',
      5: '△５二飛。５四の歩を支え、角道を開けたまま中央で戦う構えです。角を取られても、２二は銀と飛車で取り返せます。',
      6: '▲２二角成。後手が中央で動く前に角を持ち駒にし、角道を使った攻めをなくしました。',
      7: '△同銀。飛車を中央に残したまま取り返します。この銀は次に３三へ出て、２筋を守ります。',
    },
    notesEn: {
      1: '△3四歩 opens the diagonal, which also lets Sente choose to trade bishops.',
      3: '△5四歩 advances the pawn the central rook will support.',
      5: '△5二飛 supports the pawn on 5d and keeps the diagonal open. If Sente takes the bishop, the silver or the rook can recapture on 2b.',
      6: '▲2二角成 puts the bishops in hand before Gote acts in the center, removing attacks along the open diagonal.',
      7: '△同銀 recaptures while leaving the rook in the center. The silver can go to 3c next to guard the second file.',
    },
    asks: {
      5: '先手は２筋の歩を伸ばしてきました。角道を閉じずに、中央の歩を後ろから支える構えはどれですか？',
      7: '取り返せる駒は二つあります。中央の構えを崩さず、２筋の守りにもつながる取り方はどちらですか？',
    },
    asksEn: {
      5: 'Sente has pushed the second-file pawn. Which move backs up your central pawn and keeps the bishop’s line open?',
      7: 'Two pieces can recapture. Which one keeps your central setup and also helps defend the second file?',
    },
    branches: [
      {
        moves: '3i4h 2b3c 5i6h 5a6b 6h7h 6b7b 7i8h B*5e 5g5f',
        notes: {
          1: '△３三銀。２四に利かせます。角がいなくなったので、先手の飛車先の歩は銀で止めます。',
          3: '△６二玉。戦いの起きやすい５筋から玉を外します。',
          5: '△７二玉。中央からさらに離れ、囲いの場所へ近づきます。',
          6: '▲８八銀。玉の横に銀を上げましたが、守っているのは玉だけです。',
          7: '△５五角打。８八の銀と３七の歩を両方の斜めの線でにらみます。どちらも今は守られていますが、先手の駒組みを制限できます。',
          8: '▲５六歩。角を追いながら、５七に銀を上げる場所を作りました。',
        },
        notesEn: {
          1: '△3三銀 covers 2d. With the bishop gone, the silver is what holds back Sente’s rook pawn.',
          3: '△6二玉 moves the king off the fifth file, where fighting is likely.',
          5: '△7二玉 goes farther from the center and closer to its castle.',
          6: '▲8八銀 places a silver beside the king, which is its only protector.',
          7: '△5五角打 looks at the silver on 8h and the pawn on 3g along two diagonals. Both are protected for now, but Sente’s development is restricted.',
          8: '▲5六歩 attacks the bishop and clears 5g for a silver.',
        },
        asks: {
          1: '角が盤上から消え、先手の飛車先を止める駒が必要です。２四に利きを作る手はどれですか？',
          7: '先手の８八の銀は玉だけが守っています。その銀と３七の歩を同時ににらむ場所へ、持ち駒を打ってください。',
        },
        asksEn: {
          1: 'With the bishops gone, something must hold back Sente’s rook pawn. Which move creates control of 2d?',
          7: 'Only the king protects Sente’s silver on 8h. Drop your piece in hand where it looks at that silver and the pawn on 3g together.',
        },
        branches: [
          {
            moves: '5e6d 4h5g 9c9d 9g9f 7a6b 6i6h 6b5c 4i5h 4a3b 2h3h 5c4d 6g6f 7b8b',
            notes: {
              0: '△６四角。歩の当たりを避け、３七の歩から２八、１九へ続く斜めの線を残します。６三の歩がこの角を守ります。',
              1: '▲５七銀。５六の歩を支えました。その代わり、３七の歩の守りは桂だけに減りました。',
              2: '△９四歩。玉が端へ逃げる道を広げます。',
              4: '△６二銀。５三へ進み、中央を支える準備です。',
              6: '△５三銀。５四の歩と６四の角を両方支えます。今は自分の飛車の前をふさいでいるので、もう一度動かす予定です。',
              8: '△３二金。３三の銀と２三の歩を支え、２筋を突破されにくくします。',
              9: '▲３八飛。角に狙われている３七の歩を、飛車で支えました。２筋への攻めは一度弱まります。',
              10: '△４四銀。飛車の縦の道を開け、５五に利かせます。先手が中央の歩を進めれば、銀でも取れます。',
              11: '▲６六歩。３七の歩を動かさずに待ちました。この歩が動くと、６四の角の斜めの線が１九の香まで通ってしまいます。',
              12: '△８二玉。中央の戦いに備えて、玉をもう一つ遠ざけました。',
            },
            notesEn: {
              0: '△6四角 avoids the pawn and stays on the diagonal that runs through 3g toward 2h and 1i. The pawn on 6c protects it.',
              1: '▲5七銀 supports the pawn on 5f, but leaves the pawn on 3g guarded only by the knight.',
              2: '△9四歩 gives the king more room on the edge.',
              4: '△6二銀 prepares to support the center from 5c.',
              6: '△5三銀 supports both the pawn on 5d and the bishop on 6d. It blocks Gote’s rook for now, so it will move again.',
              8: '△3二金 supports the silver on 3c and the pawn on 2c, making the second file harder to break.',
              9: '▲3八飛 protects the pawn on 3g, which the bishop attacks. Sente’s pressure on the second file eases.',
              10: '△4四銀 opens the rook’s file and covers 5e. If Sente advances the central pawn, the silver can capture it.',
              11: '▲6六歩 waits without touching the pawn on 3g. Moving that pawn would open the bishop’s line from 6d all the way to the lance on 1i.',
              12: '△8二玉 moves the king one more file away before the central fight.',
            },
            asks: {
              0: '打った駒が歩で追われました。３七への斜めの道を残せる、守りのある引き場所はどこですか？',
              10: '自分の駒が、飛車の前をふさいでいます。飛車の道を開け、中央の守りも増やす手はどれですか？',
            },
            asksEn: {
              0: 'A pawn is chasing the piece you dropped. Where can it go, protected, and keep its diagonal toward 3g?',
              10: 'One of your own pieces blocks your rook. Which move opens the file and also adds a guard in the center?',
            },
            branches: [
              {
                moves: '5f5e 4d5e',
                notes: {
                  0: '▲５五歩。中央の歩を交換しに来ましたが、後手はこのマスに銀・角・歩の三枚を利かせています。',
                  1: '△同銀。歩を取って前に進み、６六の歩に当てます。角は６四に残り、この銀を支えます。',
                },
                notesEn: {
                  0: '▲5五歩 offers a central pawn exchange, but a silver, a bishop and a pawn of Gote’s all cover that square.',
                  1: '△同銀 takes the pawn, moves forward and attacks the pawn on 6f. The bishop stays on 6d to support the silver.',
                },
                asks: {
                  1: '中央で取れる駒は三つあります。後ろに支えを残し、前へ出て６六にも当てる取り方はどれですか？',
                },
                asksEn: {
                  1: 'Three pieces can take in the center. Which capture keeps support behind it and also attacks 6f?',
                },
                branches: [
                  {
                    moves: '6f6e 6d5c 8h7g 3c4d',
                    notes: {
                      0: '▲６五歩と、銀に狙われた歩を逃がしながら角を追ってきました。',
                      1: '△５三角と引きます。飛車の前に入りますが、６四と４四に利き、次に４四へ出る銀を支えられます。',
                      2: '▲７七銀と、玉の横にいた銀を前へ使ってきました。',
                      3: '△４四銀上。３三の銀も中央へ出て、５五の銀を支えます。３三が空いても、２筋は３二の金が見ています。',
                    },
                    notesEn: {
                      0: '▲6五歩 saves the attacked pawn and chases the bishop.',
                      1: '△5三角 steps back. It stands in front of the rook, but it covers 6d and 4d and can support a second silver coming to 4d.',
                      2: '▲7七銀 brings the silver beside the king into play.',
                      3: '△4四銀上 sends the other silver to the center to support the one on 5e. The gold on 3b still watches the second file.',
                    },
                    asks: {
                      1: '大駒が歩で追われました。中央の銀のすぐ後ろ、６四と４四の両方に利く引き場所はどこですか？',
                      3: '中央を押さえました。２筋にいる駒も使って、この形をさらに厚くするには？',
                    },
                    asksEn: {
                      1: 'A pawn chases your big piece. Where can it step back and still cover both 6d and 4d, just behind your central silver?',
                      3: 'You hold the center. How do you use a piece from the second file side to make it stronger?',
                    },
                    comment: '歩を一枚得して、二枚の銀が中央で支え合っています。次は△５一飛や△７二金で陣形を整え、△６四歩と６筋でもぶつけます。',
                    commentEn:
                      'Gote is a pawn ahead, and the two silvers support each other in the center. Next, tidy up with △5一飛 or △7二金, then make contact with △6四歩.',
                  },
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '5g5f 5e5f 3h2h 3d3e',
                    notes: {
                      0: '▲５六銀と、銀をぶつけてきました。でも５六を守る先手の駒がありません。',
                      1: '△同銀と、銀をただで取ります。',
                      2: '▲２八飛と、２筋の攻めに戻りました。',
                      3: '△３五歩と突き、前へ出た銀が戻れる場所を増やします。',
                    },
                    notesEn: {
                      0: '▲5六銀 offers a silver trade, but nothing protects 5f.',
                      1: '△同銀 takes the silver for free.',
                      2: '▲2八飛 goes back to the second file.',
                      3: '△3五歩 gains space so that the advanced silver has room to come back.',
                    },
                    asks: {
                      1: '先手が交換を迫ってきました。その駒に支えがあるか確かめてください。',
                    },
                    asksEn: {
                      1: 'Sente offers a trade. Check whether that piece has any support.',
                    },
                    comment: '銀を一枚得しました。５六の銀は△４五銀と引けるので、深入りせずに持ち駒を増やした形を保ちます。',
                    commentEn: 'Gote is a silver ahead. The silver on 5f can return with △4五銀, so there is no need to go deeper.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '3g3f 6d1i+ 3h3i 5d5e 5f5e 5b5e',
                notes: {
                  0: '▲３六歩と、桂を使うために３筋の歩を突いてきました。',
                  1: '△１九角成。歩がどいて斜めの道が隅まで通ったので、香を取って馬になりました。',
                  2: '▲３九飛と、桂を守りながら引きました。',
                  3: '△５五歩と中央でぶつけます。先手の飛車が隅の守りに回った今が動きどころです。',
                  4: '▲同歩と取ってきました。',
                  5: '△同飛で、飛車が中央の段まで出ました。',
                },
                notesEn: {
                  0: '▲3六歩 pushes the pawn to make room for the knight.',
                  1: '△1九角成. With the pawn gone the diagonal reaches the corner, so the bishop takes the lance and becomes a horse.',
                  2: '▲3九飛 drops back to protect the knight.',
                  3: '△5五歩 makes contact in the center while Sente’s rook is tied to the corner.',
                  4: '▲同歩 takes.',
                  5: '△同飛 brings the rook to the middle of the board.',
                },
                asks: {
                  1: '先手が歩を一つ動かしました。あなたの駒の利きが、どこまで伸びたか確かめてください。',
                  3: '先手の飛車は隅の守りに回りました。手薄になった場所で戦いを始めるには？',
                },
                asksEn: {
                  1: 'Sente has moved a pawn. Check how far your piece’s line reaches now.',
                  3: 'Sente’s rook is busy in the corner. How do you start a fight where the guard has become thin?',
                },
                comment: '香を得して馬ができ、飛車も働き始めました。次は△２五飛と回って２筋を破るか、馬を自陣へ引いて守りを固めます。',
                commentEn:
                  'Gote has won a lance, made a horse and freed the rook. Next △2五飛 can break the second file, or the horse can come home to defend.',
              },
              {
                kind: 'alt',
                moves: '2e2d 2c2d 3h2h 3b3a 6f6e 6d5c 4g4f 5b2b',
                notes: {
                  0: '▲２四歩。飛車が３八へ移ったあとなので、この歩を後ろから支える駒がありません。',
                  1: '△同歩。３三の銀を守りに残して、歩を得ました。飛車が２筋へ戻っても、２四は銀が守っています。',
                  2: '▲２八飛と、２筋へ戻ってきました。',
                  3: '△３一金と引き、自分の飛車が横へ動ける道を空けます。',
                  4: '▲６五歩と角を追ってきました。',
                  5: '△５三角と引きます。',
                  6: '▲４六歩と、４筋から動く準備です。',
                  7: '△２二飛と回ります。相手が歩をなくした２筋で、こちらの歩を飛車で押していけます。',
                },
                notesEn: {
                  0: '▲2四歩 comes after the rook has moved to 3h, so nothing supports the pawn from behind.',
                  1: '△同歩 wins a pawn and leaves the silver on 3c in place. Even if the rook returns to the second file, the silver guards 2d.',
                  2: '▲2八飛 returns to the second file.',
                  3: '△3一金 steps back to clear a sideways path for Gote’s own rook.',
                  4: '▲6五歩 chases the bishop.',
                  5: '△5三角 steps back.',
                  6: '▲4六歩 prepares play on the fourth file.',
                  7: '△2二飛 swings over. Sente has no pawn left on this file, so Gote’s rook can push its own pawn forward.',
                },
                asks: {
                  1: '支えのない歩が突かれました。守りの銀を動かさずに得をするには？',
                  7: '先手は２筋の歩を失いました。その筋で攻めに回るには、どの大駒をどこへ動かしますか？',
                },
                asksEn: {
                  1: 'Sente pushed a pawn with no support. How do you gain from it and leave your guarding silver where it is?',
                  7: 'Sente has lost the second-file pawn. Which big piece do you move, and where, to attack on that file?',
                },
                comment: '歩を一枚得して、今度は後手が２筋で攻める番になりました。次は△２五歩と伸ばし、銀と一緒に前へ進みます。',
                commentEn: 'Gote is a pawn ahead and now attacks on the second file. Next push △2五歩 and advance together with the silver.',
              },
            ],
          },
          {
            kind: 'deviation',
            punishNote:
              '△８八角成と銀を取っても、▲同玉と取り返されて角と銀の交換です。玉だけの守りでも、守りは守りです。△６四角と引いて、角の力を盤に残します。',
            punishNoteEn:
              'After △8八角成 ▲同玉 the bishop has gone for a silver. A king is a real defender too. Step back to 6d and keep the bishop on the board.',
            moves: '5e8h+ 7h8h',
            notes: {
              1: '▲同玉と取り返されました。',
            },
            notesEn: {
              1: '▲同玉 takes back.',
            },
            comment: '角を銀と交換して損をしました。追われた駒は、まず安全に逃げられる場所を探します。',
            commentEn: 'A bishop went for a silver. When a piece is chased, look for a safe square first.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: true,
        moves: '2e2d 2c2d 2h2d B*3c 2d2h 3c9i+ B*7g 9i7g 8i7g',
        notes: {
          0: '▲２四歩と、角の守りが消えた２筋をすぐに突いてきました。',
          1: '△同歩と取ります。',
          2: '▲同飛と出てきました。でも８八の角が交換されたので、９九の香へ続く斜めの道が空いています。',
          3: '△３三角打。２四の飛車と９九の香に同時に当てる「両取り」です。',
          4: '▲２八飛と、大きいほうの駒を逃がしました。',
          5: '△９九角成と香を取り、角が強い「馬」に成りました。',
          6: '▲７七角打と、馬にぶつけてきました。',
          7: '△同馬と交換します。香を得したまま、次の打ち込みに使う角が手に入ります。',
          8: '▲同桂と取り返しました。',
        },
        notesEn: {
          0: '▲2四歩 strikes at once on the file the bishop no longer guards.',
          1: '△同歩 takes.',
          2: '▲同飛 comes out. But the bishop has left 8h, so the long diagonal to the lance on 9i is open.',
          3: '△3三角打 attacks the rook on 2d and the lance on 9i at the same time.',
          4: '▲2八飛 saves the bigger piece.',
          5: '△9九角成 takes the lance and becomes a horse.',
          6: '▲7七角打 confronts the horse.',
          7: '△同馬 trades. Gote keeps the extra lance and has a bishop to drop again.',
          8: '▲同桂 recaptures.',
        },
        asks: {
          1: '歩がぶつかりました。先手の飛車を前へ誘い出すつもりで、素直に応じてください。',
          3: '飛車が前に出て、先手の左の隅への斜めの道も空いています。二つに同時に当たる打ち場所はどこですか？',
          5: '片方は逃げられました。残ったもう片方をどうしますか？',
        },
        asksEn: {
          1: 'The pawns have met. Answer in the simplest way and let Sente’s rook be drawn forward.',
          3: 'The rook has come forward, and a diagonal to Sente’s left corner is open. Where does one drop hit both?',
          5: 'One target got away. What do you do about the other?',
        },
        comment: '香を一枚得しました。次は△６二玉と囲いながら、持ち駒の角と香を打つ場所を探します。',
        commentEn: 'Gote is a lance ahead. Next start castling with △6二玉 and look for places to drop the bishop and the lance.',
      },
      {
        kind: 'alt',
        slip: true,
        moves: 'B*6e 7a7b 6e5f 2b3c',
        notes: {
          0: '▲６五角打と、８三の歩を狙って角を打ってきました。成って馬を作るのが目的です。',
          1: '△７二銀と上がり、８三を守ります。▲８三角成なら△同銀と角を取れます。',
          2: '▲５六角と引きました。先手だけが持ち駒の角を使ってしまい、まだ何も得ていません。',
          3: '△３三銀と、予定どおり２筋を守ります。後手はまだ角を手に持っています。',
        },
        notesEn: {
          0: '▲6五角打 aims at the pawn on 8c, where the bishop could promote.',
          1: '△7二銀 guards 8c. If ▲8三角成, the silver takes the bishop.',
          2: '▲5六角 retreats. Only Sente has spent the bishop in hand, and it has won nothing.',
          3: '△3三銀 guards the second file as planned. Gote still holds a bishop in hand.',
        },
        asks: {
          1: '打たれた角は、右側の歩を取って成ろうとしています。金を玉のそばに残したまま、その場所を守る手はどれですか？',
        },
        asksEn: {
          1: 'The dropped bishop wants to take a pawn on the right and promote. Keep your golds beside the king. Which move guards that square?',
        },
        comment: '相手の狙いを一手で受けました。角を持っているのは後手だけなので、先手の駒組みにすきができたら打ち込めます。',
        commentEn: 'One move stopped the threat. Only Gote still has a bishop to drop, so any hole in Sente’s camp becomes a target.',
      },
    ],
  },
}
