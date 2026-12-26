export default {
  id: 'shikenbisha-vs-45hayashikake--gote-2',
  title: '後手四間飛車対４五歩早仕掛け：取った歩を伸ばして銀を止める',
  titleEn: 'Gote Fourth File Rook vs the Early 4e Pawn Attack: Hold the Silver Back with a Pawn',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'hayashikake45',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '四間飛車と４五歩早仕掛けの基本配置をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '後手は４二飛の前で歩を４六まで進め、角３三から８八の角を交換した。先手は銀８八で取り返してから７七へ出し、双方が角を持つ。後手玉７二・先手玉７八で、４六歩の後ろにいる飛車の利きと角の打ち込み先を次に数える。',
  goalLabel: '４五歩の交換後の飛車と持ち角',
  ideas: [
    {
      ja: '早い段階で歩を一枚得したら、次の戦いを急がず、その歩で相手の銀の行き先をふさぎます。攻め駒が動けない間に、玉を囲う手数が手に入ります。',
      en: 'After winning a pawn early, Gote can use it to block the next step of Sente’s silver. While the silver is held back, Gote has time to castle.',
    },
    {
      ja: '相手の角を守る駒が銀一枚だけなら、自分から角を交換します。取り返した銀は中央から離れるので、戻すのに手数がかかります。',
      en: 'When a single silver is all that protects their bishop, start the trade yourself. The recapture drags that silver away from the center, and bringing it back costs moves.',
    },
    {
      ja: '角が盤上から消えたら、その角だけが守っていたマスを数えます。相手は次に飛車先の歩でそこを突いてくるので、銀と金を先に近づけておきます。',
      en: 'When your bishop leaves the board, list the squares it alone was guarding. Their rook’s pawn will come there next, so bring a silver and a gold close before it does.',
    },
  ],
  goalSfen: 'lnsg3nl/2k2rg2/1pppp1spp/p5p2/7P1/P1PP1p3/1PS1P1P1P/2K1GS1R1/LN1G3NL b Bbp 1',
  rootComment:
    '先手の早い▲４五歩を取り、手に入れた歩得を守りながら４筋の歩をさらに伸ばす指し方です。伸ばした歩は先手の銀の動きを抑えますが、角交換の後は自陣に角を打たれる隙も気になります。角道が開く瞬間と、玉や金銀で隙を埋める順番に注目してください。',
  rootCommentEn:
    'Gote captures Sente’s early ▲4五歩, keeps the extra pawn and pushes it further up the fourth file. The advanced pawn restrains Sente’s silver, but after the bishops are traded Gote must also close the holes where a bishop could be dropped. Watch when the diagonal opens and how the king, silver and gold cover those gaps.',
  line: {
    moves: '7g7f 3c3d 2g2f 4c4d 2f2e',
    notes: {
      1: '△３四歩で角道を開けます。後で角を交換できるように、早めに通しておきます。',
      3: '△４四歩で角道を閉じます。ここが先手の仕掛けの目標になります。',
    },
    notesEn: {
      1: '△3四歩 opens the bishop’s diagonal early, so that a bishop trade is possible later.',
      3: '△4四歩 closes the diagonal and becomes the target of Sente’s break.',
    },
    branches: [
      {
        kind: 'main',
        slip: [3],
        moves: '2b3c 4g4f 8b4b 4f4e 4d4e',
        asks: {
          0: '先手は飛車の前で歩を交換しそうです。交換のあと、飛車を前に出させないために何を指しますか？',
          2: '今度は４筋で歩がぶつかりそうです。歩の後ろにもう一枚、支えを置くには？',
          4: '出てきた歩を支える駒はありますか？　そこを確かめて応じてください。',
        },
        asksEn: {
          0: 'Sente is ready to trade pawns. What would keep their rook from coming out after the trade?',
          2: 'Now Sente is aiming at the fourth file. How can you put another guard behind your pawn?',
          4: 'Is anything backing up that pawn? Check before you answer.',
        },
        notes: {
          0: '△３三角。２四で歩を交換しても、出てきた飛車を角で取れます。４四の歩には引き続き角が利いています。',
          1: '▲４六歩。２筋での交換を見送り、次に４五で歩をぶつける構えです。',
          2: '△４二飛。２筋は角に任せ、飛車は４四の歩の後ろへ回ります。歩が４五へ出ても支えが残ります。',
          3: '▲４五歩は仕掛けを急ぎました。まだ銀が離れていて、歩を取り返せません。',
          4: '△同歩で一歩得です。４四が空いて角が向かい合い、４五の歩は飛車が支えています。',
        },
        notesEn: {
          0: '△3三角 lets the bishop take a rook that comes out to 2d after the pawn trade. It still guards the pawn on 4d.',
          1: '▲4六歩 switches the attack. Sente is ready to push on 4e instead.',
          2: '△4二飛 puts the rook behind the pawn on 4d. It can still guard that pawn on 4e. Your bishop watches 2d.',
          3: '▲4五歩 comes too soon. The silver is too far away to take a pawn back.',
          4: '△同歩 wins a pawn. With 4d clear, the bishops face each other. Your rook supports the pawn on 4e.',
        },
        branches: [
          {
            kind: 'main',
            moves: '3i4h 5a6b 5i6h 4e4f',
            asks: {
              1: '歩を得した側は、戦いを急ぐ必要がありません。４筋から玉を離す手はどれですか？',
              3: '得した歩を生かして、先手の銀の前進を抑える手はどれですか？',
            },
            asksEn: {
              1: 'You are a pawn ahead and need not hurry. Which move starts taking the king away from the fourth file?',
              3: 'How can you use the extra pawn to restrain Sente’s silver?',
            },
            notes: {
              0: '▲４八銀と一度構えます。角交換を急がず、４筋の歩への圧力を残します。',
              1: '△６二玉。歩得を保ちながら、玉を戦いの筋から遠ざけます。',
              3: '△４六歩で４七に利かせ、４八の銀を真っすぐ出させません。４五が空いたので、飛車も前へ利きを伸ばします。',
            },
            notesEn: {
              0: '▲4八銀 develops first and keeps the bishop trade in reserve.',
              1: '△6二玉 keeps the extra pawn and moves the king away from the fight.',
              3: '△4六歩 covers 4g, so the silver on 4h cannot step forward. The rook’s reach also extends up to this pawn.',
            },
            branches: [
              {
                kind: 'main',
                moves: '4i5h 3c8h+ 7i8h',
                notes: {
                  0: '▲５八金で４七を守り、次の△４七歩成に備えます。',
                  1: '△８八角成で交換を迫ります。先手は７九の銀で取り返すしかなく、その銀は中央から遠くなります。',
                  2: '▲同銀で角の交換が終わりました。ここからは、おたがいに角の打ち込みを警戒します。',
                },
                notesEn: {
                  0: '▲5八金 guards 4g against △4七歩成.',
                  1: '△8八角成 trades bishops. Only the silver on 7i can recapture, and that takes it away from the center.',
                  2: '▲同銀 completes the trade. From now on both sides must watch for bishop drops.',
                },
                asks: {
                  1: '先手の角を守る駒は銀だけです。こちらから交換して、その銀を囲いから離れた場所へ動かす手はどれですか？',
                },
                asksEn: {
                  1: 'Only a silver protects Sente’s bishop. Which move starts a trade and pulls that silver to the far side?',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '6b7b 9g9f 9c9d',
                    notes: {
                      0: '△７二玉で玉をさらに奥へ寄せ、８三や６三も守ります。',
                      2: '△９四歩と端の歩を受けます。玉が８二に入ったとき、９三が逃げ道になります。',
                    },
                    notesEn: {
                      0: '△7二玉 moves deeper and guards 8c and 6c.',
                      2: '△9四歩 answers the edge pawn. Once the king reaches 8b, it will have 9c as an escape square.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        slip: [2],
                        moves: '6h7h 3a2b 6g6f 2b3c 8h7g 4a3b',
                        notes: {
                          1: '△２二銀は、角がいた側の守りを作り直す手です。２三と３三に利かせました。',
                          3: '△３三銀で２四と４四に利かせます。角がしていた２筋の守りを、今度は銀が引き受けました。',
                          4: '▲７七銀は、８八に離れた銀を中央へ戻す手です。',
                          5: '△３二金で銀を支え、２二や４一の近くに打ち込まれる隙を減らします。４二の飛車も横から守っています。',
                        },
                        notesEn: {
                          1: '△2二銀 rebuilds the side the bishop left, covering 2c and 3c.',
                          3: '△3三銀 covers 2d and 4d. The silver takes over the defense of the second file from the bishop.',
                          4: '▲7七銀 brings the silver back from 8h toward the center.',
                          5: '△3二金 supports the silver and reduces the gaps around it. It also protects the rook on 4b from the side.',
                        },
                        asks: {
                          3: '角がいなくなり、２四と４四の守りが薄くなりました。二か所へ同時に利かせる手はどれですか？',
                          5: '前に出た銀の後ろに、角を打たれそうな隙間があります。銀を支えながら埋める手はどれですか？',
                        },
                        asksEn: {
                          3: 'With the bishop gone, 2d and 4d are thinly guarded. Which move covers both squares at once?',
                          5: 'There are gaps behind your advanced silver where a bishop could be dropped. Which move fills them and supports the silver?',
                        },
                        comment:
                          '４六の歩が先手の銀を止め、角のいた場所も銀と金で守れました。次は△８二玉、△７二銀と囲います。双方が角を持つので、打ち込まれる隙を毎手確かめます。',
                        commentEn:
                          'The pawn on 4f holds back Sente’s silver, and a silver and gold now guard the bishop’s old corner. Next, castle with △8二玉 and △7二銀, and check every move for gaps where a bishop could be dropped.',
                      },
                      {
                        kind: 'alt',
                        slip: [2, 4],
                        moves: '2e2d 2c2d 2h2d B*3c 2d2h 3c8h+',
                        notes: {
                          0: '▲２四歩と、角がいなくなった２筋をすぐに攻めてきました。',
                          1: '△同歩と素直に取ります。飛車が前へ出てくれば、反撃の目標になります。',
                          2: '▲同飛は角打ちを見落とした手です。飛車と８八の銀が同じ斜めの線に並びました。',
                          3: '△３三角打が両取りです。すぐ隣の飛車と、遠くの８八の銀に同時に当たっています。',
                          4: '▲２八飛と引くだけでは銀を失います。▲２一飛成なら、銀を取られても桂を取りながら龍を作れました。',
                          5: '△８八角成で、残った銀を取ります。馬もできました。',
                        },
                        notesEn: {
                          0: '▲2四歩 strikes at once on the second file, where Gote’s bishop is missing.',
                          1: '△同歩 takes. If the rook comes forward, it becomes a target.',
                          2: '▲同飛 overlooks a bishop drop. The rook now sits on the same diagonal as the silver on 8h.',
                          3: '△3三角打 is a fork. It attacks the rook next to it and the silver far away on 8h.',
                          4: '▲2八飛 retreats and leaves the silver behind. With ▲2一飛成, Sente could at least take a knight and make a dragon in return.',
                          5: '△8八角成 takes the silver that was left behind and makes a horse.',
                        },
                        asks: {
                          1: '角のいない筋を攻められました。先手の飛車を誘い出して反撃の目標にするには、どう応じますか？',
                          3: '先手の飛車と、離れた場所の銀には守りがありません。持ち駒一枚で両方を狙える斜めの線を探してください。',
                          5: '飛車は逃げました。もう一つの標的はどうなっていますか？',
                        },
                        asksEn: {
                          1: 'Sente attacks the file your bishop has left. How do you answer so that the rook comes forward and becomes a target?',
                          3: 'Sente’s rook and a distant silver are both unguarded. Find one diagonal where a piece in hand attacks both.',
                          5: 'The rook ran away. What about the other target?',
                        },
                        comment:
                          '角一枚で飛車と銀を同時に狙い、銀を取りました。角を持ち合ったら、守りのない駒が同じ斜めの線に二つ並んでいないかを毎手確かめます。',
                        commentEn:
                          'One bishop attacked rook and silver at once and won the silver. When bishops are in hand, check every move for two unguarded pieces on one diagonal.',
                      },
                    ],
                  },
                  {
                    kind: 'deviation',
                    moves: '4f4g+ 4h4g 4b4g+ 5h4g',
                    punishNote: '４七には金と銀の二枚が利いています。攻める駒は歩と飛車だけなので、最後に飛車を取られます。',
                    punishNoteEn: 'A gold and a silver both guard 4g. Gote attacks with only a pawn and the rook, so the rook is lost at the end.',
                    notes: {
                      0: '△４七歩成は攻めたくなる手ですが、玉はまだ囲いの途中です。',
                      1: '▲同銀と、成った歩（と金）を取られました。',
                      2: '△同飛成と銀を取りますが、もう一枚の守りが残っています。',
                      3: '▲同金で龍を取られました。銀一枚では、飛車の代わりになりません。',
                    },
                    notesEn: {
                      0: '△4七歩成 is tempting, but Gote’s king is still on its way to safety.',
                      1: '▲同銀 takes the tokin, the promoted pawn.',
                      2: '△同飛成 takes the silver, but a second defender is still there.',
                      3: '▲同金 takes the dragon. A silver does not make up for a rook.',
                    },
                    comment: '突っ込む前に、攻める駒と守る駒の数を比べます。守りのほうが同じか多いなら、歩はそこに置いて相手を縛るほうが得です。',
                    commentEn:
                      'Before charging in, compare attackers and defenders. If the defenders are at least as many, the pawn does more by staying put and tying them down.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: true,
                moves: '4h4g 3c8h+ 7i8h 4f4g+',
                notes: {
                  0: '▲４七銀と上がってきました。４六の歩の目の前なので、取られる場所です。',
                  1: '△８八角成と先に角を交換します。銀は逃げる手番がなく、取る狙いは残ります。',
                  2: '▲同銀と取り返しました。',
                  3: '△４七歩成で銀を取り、歩が金と同じ動きの「と金」になりました。',
                },
                notesEn: {
                  0: '▲4七銀 steps up right in front of the pawn on 4f, where it can be taken.',
                  1: '△8八角成 trades bishops first. Sente must recapture, so the silver has no time to run.',
                  2: '▲同銀 recaptures.',
                  3: '△4七歩成 takes the silver and makes a tokin.',
                },
                asks: {
                  1: '銀はいつでも取れます。その前に、相手が必ず取り返す交換を入れられないか考えてください。',
                  3: '交換が終わり、また自分の番です。４筋に、まだ取れる駒が残っていませんか？',
                },
                asksEn: {
                  1: 'The silver can be taken at any time. Is there a trade Sente must answer that you can insert first?',
                  3: 'The trade is over and it is your turn again. Is something on the fourth file still there for the taking?',
                },
                comment:
                  '銀を得し、と金が敵陣にできました。△４六歩は、相手の銀を止めるだけでなく、出てきた駒を取る手にもなります。次は飛車とと金で４筋を攻めます。',
                commentEn:
                  'Gote has won a silver and made a tokin. The pawn on 4f did more than block the silver; it captured what stepped forward. Next, attack on the fourth file with rook and tokin.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '8h3c+ 2a3c 2e2d 2c2d 2h2d 4e4f',
            asks: {
              1: '馬が飛車と香に当たっています。取り返しながら２五の歩も狙う手はどれですか？',
              5: '飛車を追う代わりに、自分の飛車が支えている歩をどこまで進められますか？',
            },
            asksEn: {
              1: 'The horse attacks your rook and lance. Which recapture also targets the pawn on 2e?',
              5: 'Instead of chasing the rook, how can you put the pawn backed by your own rook to work?',
            },
            notes: {
              0: '▲３三角成とすぐ交換してきた場合です。馬は放っておけません。',
              1: '△同桂で角を取り返し、桂が２五の歩に当たりました。先手が手をかけた２筋の歩が、逆に目標になります。',
              2: '▲２四歩。桂に狙われた歩を進め、飛車を出す道を作ります。',
              3: '△同歩。ここで取り返しに来る飛車には、もう３三の角が利いていません。',
              4: '▲同飛。３三の桂が利くのは２五と４五で、２四の飛車は取れません。',
              5: '△４六歩と進めます。４二の飛車が後ろから支え、次は４七でと金を作る狙いです。',
            },
            notesEn: {
              0: '▲3三角成 trades immediately, and the horse cannot be ignored.',
              1: '△同桂 regains the bishop and attacks the pawn on 2e, turning Sente’s advanced pawn into a target.',
              2: '▲2四歩 moves the target out of the knight’s reach and makes room for the rook.',
              3: '△同歩 takes. Gote no longer has a bishop on 3c to cover the recapture.',
              4: '▲同飛 takes back. The knight on 3c attacks 2e and 4e, so it cannot take the rook on 2d.',
              5: '△4六歩 advances with support from the rook on 4b. One more step to 4g would make a tokin.',
            },
            comment: '角と桂では利く場所が違います。２筋には先手の飛車が出ましたが、後手も４筋で歩を成る一歩手前まで進めました。',
            commentEn:
              'The knight covers different squares from the bishop it replaced. Sente got the rook out on the second file. Gote got a pawn one step from promotion on the fourth.',
          },
        ],
      },
      {
        kind: 'deviation',
        moves: '8b4b',
        punishNote: '４筋に飛車を振る前に、２筋の歩交換のあとを考えます。２二の角では２四に出た飛車を取れません。',
        punishNoteEn: 'Before moving the rook across, picture the pawn trade. Gote’s bishop on 2b cannot take a rook on 2d.',
        notes: { 0: '△４二飛。４四の歩は支えましたが、先手の飛車の前を見てください。' },
        notesEn: { 0: '△4二飛 backs up the pawn on 4d. Now look in front of Sente’s rook.' },
        branches: [
          {
            kind: 'main',
            moves: '2e2d 2c2d 2h2d',
            notes: {
              0: '▲２四歩。角が２二にいるうちに、歩をぶつけてきました。',
              1: '△同歩。後手の歩が２三を離れます。',
              2: '▲同飛。歩を取り返した飛車が、次は２三で成る手を狙います。',
            },
            notesEn: {
              0: '▲2四歩 starts the trade while Gote’s bishop is still on 2b.',
              1: '△同歩 takes Sente’s pawn and leaves 2c empty.',
              2: '▲同飛 takes back. The rook threatens to promote on 2c.',
            },
            comment: '歩を一枚ずつ持ち合いました。角を先に３三へ出していれば、２四の飛車を取れます。',
            commentEn: 'Each side has a pawn in hand. A bishop on 3c could now take Sente’s rook on 2d.',
          },
          {
            kind: 'alt',
            slip: [0, 2],
            moves: '4g4f 2b3c 4f4e 4d4e',
            notes: {
              0: '▲４六歩。先手は２筋で歩を交換する機会を逃しました。',
              1: '△３三角で間に合いました。２四に飛車が出てきても、今なら角で取れます。',
              2: '▲４五歩と急いできました。右の銀はまだ３九で、歩を取り返せません。',
              3: '△同歩。２筋を受けてから、４筋で歩を一枚取りました。',
            },
            notesEn: {
              0: '▲4六歩 misses the chance to trade on the second file.',
              1: '△3三角 gets there in time. The bishop can now take a rook that comes out to 2d.',
              2: '▲4五歩 comes too soon. The silver on 3i is too far away to take back.',
              3: '△同歩 takes the pawn now that the second file is safe.',
            },
            asks: { 1: '先手がすぐに攻めなかったので、まだ間に合います。飛車を振る前にしておきたかった受けは何ですか？' },
            asksEn: { 1: 'They gave you another turn. What danger did you overlook when you moved the rook?' },
            comment: '手順が違っても同じ形に戻れました。ただし、先手がすぐに歩をぶつけてきたら、この受けは間に合いません。',
            commentEn:
              'The moves came in a different order, but the position is the same as in the main line. An immediate pawn trade would have denied Gote that second chance.',
          },
        ],
      },
    ],
  },
}
