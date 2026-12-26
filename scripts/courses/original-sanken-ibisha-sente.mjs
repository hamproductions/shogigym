const thirdFileRook = [
  {
    kind: 'main',
    moves: '7a6b 7i6h',
    notes: {
      1: '▲６八銀。角の隣に味方を置きます。次に６七へ上がり、６六の歩を守る準備です。',
    },
    notesEn: {
      1: '▲6八銀 puts a partner next to the bishop and prepares to rise to 6g to guard the pawn on 6f.',
    },
    branches: [
      {
        moves: '5a4b 5i4h 4b3b 4h3h 5c5d 3h2h 6a5b 3i3h 3a4b 6i5h 4b5c 5g5f 6c6d 4g4f 7c7d 6h6g',
        notes: {
          1: '▲４八玉。飛車が移って空いた右側へ、玉を運び始めます。',
          3: '▲３八玉。もう一歩、飛車のいる７筋から離れます。２八まであと一手です。',
          5: '▲２八玉。戦いの起きる左側と中央から遠い位置に着きました。',
          7: '▲３八銀。玉の横に壁を作り、４九の金と支え合います。',
          9: '▲５八金。４九の金とつながり、美濃囲いの完成です。左の銀が動いたあとの６七も守れます。',
          11: '▲５六歩。後手の中央の歩を止め、角と銀が使える場所を広げます。',
          13: '▲４六歩。４七を空けます。後で金を上げ、囲いを上に広げるためです。',
          14: '△７四歩。７三を空け、銀や桂を前へ出す準備です。',
          15: '▲６七銀。角だけで守っていた６六の歩を、銀でも支えます。角が交換でいなくなっても、歩が残ります。',
        },
        notesEn: {
          1: '▲4八玉 starts bringing the king into the space the rook left on the right.',
          3: '▲3八玉 takes another step away from the rook’s file. The king’s home on 2h is one move away.',
          5: '▲2八玉 is far from the left side and the center, where the fighting will start.',
          7: '▲3八銀 builds a wall beside the king, and the gold on 4i supports it.',
          9: '▲5八金 links with the gold on 4i and completes the Mino. It also guards 6g after the left silver moves on.',
          11: '▲5六歩 stops Gote’s central pawn and gives the bishop and silver more room.',
          13: '▲4六歩 clears 4g so that a gold can rise there and extend the castle upward.',
          14: '△7四歩 clears 7c so a silver or knight can come forward.',
          15: '▲6七銀 adds a second guard to the pawn on 6f, so it survives even if the bishop is traded off.',
        },
        asks: {
          7: '玉は２八まで来ましたが、横からの攻めに備える駒がありません。４九の金と支え合う守りを作ってください。',
          9: 'まだ囲いに加わっていない守り駒が左側にいます。４九の金とつなげて、囲いを完成させてください。',
          15: '６六の歩には後手の角が当たり、守りは自分の角だけです。角がいなくなっても歩が残るようにしてください。',
        },
        asksEn: {
          7: 'The king is on 2h with nothing to block a side attack. Build a defense that the gold on 4i supports.',
          9: 'One defender on the left has not joined the castle yet. Link it with the gold on 4i and finish the castle.',
          15: 'Gote’s bishop attacks your pawn on 6f, and only your bishop guards it. Keep the pawn safe even if that bishop leaves.',
        },
        branches: [
          {
            moves: '6b6c',
            notes: {
              0: '△６三銀。６四の歩を支え、次に中央や６筋の攻めへ加わる準備です。',
            },
            notesEn: {
              0: '△6三銀 supports the pawn on 6d and prepares to join an attack in the center or on the sixth file.',
            },
            comment:
              '美濃囲いが完成し、６六の歩も二枚で守れました。まだ歩はぶつかっていません。７筋は自分の角が前にいるので、あわてて動かず、後手がどこから来るかを見ながら囲いを強くします。',
            commentEn:
              'The Mino is complete and two pieces guard the pawn on 6f. No pawns have met yet. Sente’s own bishop blocks the seventh file, so there is no hurry: strengthen the castle and watch where Gote comes from.',
            branches: [
              {
                moves: '5h4g 8a7c 7h6h 6d6e',
                notes: {
                  0: '▲４七金。金を一段上げた「高美濃囲い」です。美濃囲いより、上からの攻めに強くなります。',
                  1: '△７三桂。桂を６五へ跳ねる準備です。６筋で戦うつもりだとわかります。',
                  2: '▲６八飛。後手の銀・桂・歩が狙う６筋へ、先に飛車を回します。６七の銀の後ろに飛車が重なりました。',
                  3: '△６五歩。予想どおり、６筋で歩をぶつけてきました。',
                },
                notesEn: {
                  0: '▲4七金 raises a gold one rank and makes a High Mino. It resists attacks from above better than the plain Mino.',
                  1: '△7三桂 prepares a jump to 6e. Gote clearly wants to fight on the sixth file.',
                  2: '▲6八飛 brings the rook to the file where Gote’s silver, knight and pawn are aiming. The rook now backs up the silver on 6g.',
                  3: '△6五歩. As expected, Gote’s pawn makes contact on the sixth file.',
                },
                asks: {
                  0: 'まだ戦いは始まっていません。空けておいた４七を使い、上からの攻めにも強い囲いへ進めてください。',
                  2: '後手の銀と桂は、同じ筋に力を集めています。歩がぶつかる前に、あなたの大きな駒をどこへ回しますか？',
                },
                asksEn: {
                  0: 'The fight has not started. Use the space you cleared on 4g to build a castle that also resists attacks from above.',
                  2: 'Gote’s silver and knight are gathering power on one file. Before the pawns meet, where should your strongest piece go?',
                },
                branches: [
                  {
                    moves: '3g3f 6e6f 6g6f',
                    notes: {
                      0: '▲３六歩。歩を取らずに待ちます。取ると角どうしが向かい合い、８筋の守りが崩れるからです。玉の上も広くなりました。',
                      1: '△６六歩。後手が歩を取ってきました。',
                      2: '▲同銀。銀が前に出て、後ろには６八の飛車がいます。角の通り道は銀が閉じたままです。',
                    },
                    notesEn: {
                      0: '▲3六歩 waits. Taking on 6e would bring the bishops face to face and break the eighth-file defense. It also gives the king more air.',
                      1: '△6六歩. Gote captures the pawn.',
                      2: '▲同銀 brings the silver forward with the rook on 6h behind it. The silver still keeps the bishops apart.',
                    },
                    asks: {
                      0: 'ぶつかった歩を取ると、７七の角と２二の角の間に何が残るでしょうか。急がず、玉の側で役に立つ手を選んでください。',
                      2: '歩を取り返します。角の通り道を閉じたまま、前へ力を出せるのはどの駒ですか？',
                    },
                    asksEn: {
                      0: 'If you take the pawn, what is left between the bishops on 7g and 2b? Do not hurry: choose a useful move on the king’s side.',
                      2: 'Take the pawn back. Which piece can come forward and still keep the bishops apart?',
                    },
                    comment:
                      '歩を一枚ずつ交換し、６筋に銀と飛車が並びました。玉は高美濃囲いの中です。形勢は互角で、先手は飛車・銀・角の三枚が中央の戦いに使えます。次に△６五歩と打たれたら、引く前に▲同銀と取れないかを読みます。',
                    commentEn:
                      'Each side has traded a pawn, and Sente’s silver and rook are lined up on the sixth file. The king is inside a High Mino. The game is even, and Sente’s rook, silver and bishop can all join a fight in the center. If Gote drops a pawn on 6e next, read whether the silver can take it before you think of a retreat.',
                  },
                  {
                    kind: 'deviation',
                    moves: '6f6e 2b7g+ 8i7g 8e8f 8g8f 8b8f',
                    notes: {
                      0: '▲同歩。自分の歩が６六から動き、角と角の間に何もなくなりました。',
                      1: '△７七角成。後手はすぐに角を交換します。',
                      2: '▲同桂。取り返しましたが、８六を守っていた角はもういません。',
                      3: '△８六歩。７七にいるのは角ではなく桂です。歩を交換した後、８六の飛車を桂で取ることはできません。',
                      4: '▲同歩。取っても、次に出てくる飛車を取れる駒がありません。',
                      5: '△同飛。次は８七に成り込む狙いです。',
                    },
                    notesEn: {
                      0: '▲同歩. Sente’s pawn leaves 6f, and nothing stands between the bishops.',
                      1: '△7七角成. Gote trades bishops at once.',
                      2: '▲同桂 recaptures, but the bishop that guarded 8f is gone.',
                      3: '△8六歩 tests the knight that replaced the bishop on 7g. After the pawn trade, that knight cannot take a rook on 8f.',
                      4: '▲同歩 captures, but nothing can take the rook when it arrives.',
                      5: '△同飛 brings the rook out and threatens to promote on 8g.',
                    },
                    punishNote: '歩を取ると角道が開き、後手は角を交換できます。７七に残る桂は８六に利かないので、歩交換の後、後手の飛車が８六に出られます。',
                    punishNoteEn:
                      'Taking opens the diagonal for a bishop trade. The knight that takes back on 7g cannot reach 8f. Gote can trade pawns there and bring the rook out.',
                    comment:
                      '歩を一枚取るために、８筋の守りをなくしてしまいました。角どうしの間にある歩を動かす前に、角がしている仕事を確かめます。次からは、取らずに▲３六歩と待ってください。',
                    commentEn:
                      'Sente won one pawn and lost the guard of the eighth file. Before moving a pawn that stands between the bishops, check what the bishop is doing. Next time, wait with ▲3六歩.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            moves: '7d7e 7f7e 8b7b 6g7f',
            notes: {
              0: '△７五歩。後手は囲いを待たず、角の頭を狙って７筋から攻めてきました。',
              1: '▲同歩。取って大丈夫です。△７六歩と角の前に進まれる手も消えます。',
              2: '△７二飛。後手は飛車を７筋へ回し、７五の歩を取り返しに来ました。',
              3: '▲７六銀。銀で７五の歩を支えます。歩が前で盾になっているので、銀に飛車の力は届きません。',
            },
            notesEn: {
              0: '△7五歩. Gote does not wait and attacks on the seventh file, aiming at the square in front of the bishop.',
              1: '▲同歩 is safe, and it stops Gote’s pawn from advancing to 7f against the bishop.',
              2: '△7二飛. Gote’s rook comes to the seventh file to win the pawn on 7e back.',
              3: '▲7六銀 supports the pawn on 7e. That pawn is a shield in front of the silver, so the rook cannot reach it.',
            },
            asks: {
              1: '角の前の歩に、後手の歩がぶつかりました。放っておくと次に角へ迫ってきます。どうしますか？',
              3: '飛車が７五の歩を狙っています。その歩を支えられる駒を、前へ出してください。',
            },
            asksEn: {
              1: 'Gote’s pawn has met the pawn in front of your bishop. Left alone, it will march on the bishop. What do you do?',
              3: 'The rook is after your pawn on 7e. Bring forward a piece that can support it.',
            },
            comment:
              '先手は歩を一枚得し、銀も前へ出ました。角の前から攻められても、歩と銀が組めば受かります。次に△６五歩と来たら、角を交換されても８筋を守れるかを数えてから、取るかどうかを決めます。',
            commentEn:
              'Sente is a pawn ahead and the silver has come forward. An attack in front of the bishop can be held when a pawn and silver work together. If △6五歩 comes next, count whether the eighth file holds after a bishop trade before deciding to take.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: [2],
        moves: '7c7d 5i4h 7d7e 7f7e 8b7b 6h6g 7b7e',
        notes: {
          0: '△７四歩。後手は玉を囲わず、７筋の歩を伸ばしてきました。',
          1: '▲４八玉。玉を飛車と反対側へ動かし始めます。７筋がぶつかる前に、一歩でも離れておきます。',
          2: '△７五歩は急ぎすぎです。後手の玉はまだ５一。先に△４二玉と寄れば、歩がぶつかる前に玉を戦いから遠ざけられます。',
          3: '▲同歩。△７六歩と角の前まで進まれるのを防ぎます。',
          4: '△７二飛。飛車を７筋へ回し、歩を取り返しに来ました。',
          5: '▲６七銀。角の横を空けながら、７六にも利かせます。角が６八へ引ける道ができました。',
          6: '△７五飛。飛車が歩を取って前に出ました。先手の飛車と同じ筋です。間にいるのは７七の角だけです。',
        },
        notesEn: {
          0: '△7四歩. Gote skips castling and advances the seventh-file pawn.',
          1: '▲4八玉 starts taking the king away from the rook. One step helps before the seventh file opens.',
          2: '△7五歩 starts a fight with Gote’s king still on 5a. Playing △4二玉 first would move it away from the seventh file before the pawns meet.',
          3: '▲同歩 stops Gote’s pawn from advancing to 7f against the bishop.',
          4: '△7二飛. The rook comes to the seventh file to win the pawn back.',
          5: '▲6七銀 also covers 7f and clears 6h, so the bishop has a way back.',
          6: '△7五飛. The rook takes the pawn and comes forward. It now shares a file with Sente’s rook, and only the bishop on 7g stands between them.',
        },
        asks: {
          1: '７筋で戦いが始まりそうです。ぶつかる前に、いちばん大事な駒を飛車と反対の側へ離し始めてください。',
          3: '角の前の歩にぶつけてきました。次に角へ迫られないようにするには、どう応じますか？',
          5: '後手の飛車が７筋へ来ました。角が動ける道を作りながら、前にも力を出してください。',
        },
        asksEn: {
          1: 'A fight is coming on the seventh file. Before the pawns meet, start moving your most precious piece to the side away from your rook.',
          3: 'Gote challenges the pawn in front of your bishop. How do you keep that pawn from marching on the bishop?',
          5: 'Gote’s rook has come to the seventh file. Make a way out for your bishop and add strength in front.',
        },
        branches: [
          {
            moves: '7g6h 7e7h+ 6i7h',
            notes: {
              0: '▲６八角。角がどいた瞬間、７八の飛車が７五の飛車に当たりました。角の後ろに隠れていた飛車が働く形です。',
              1: '△７八飛成。後手は逃げずに、飛車どうしを交換してきました。',
              2: '▲同金。飛車を取り返します。金が７筋に来て、打ち込みに備える駒にもなりました。',
            },
            notesEn: {
              0: '▲6八角. The moment the bishop leaves, the rook on 7h attacks the rook on 7e. The rook was hiding behind the bishop.',
              1: '△7八飛成. Gote trades rooks instead of running.',
              2: '▲同金 takes the rook back. The gold on 7h also helps against rook drops.',
            },
            asks: {
              0: '後手の飛車が、あなたの飛車と同じ筋に来ました。間にいる駒をどうすれば、相手に当たりますか？',
            },
            asksEn: {
              0: 'Gote’s rook now shares a file with yours. What must happen to the piece between them for your rook to attack?',
            },
            comment:
              '角がどいただけで、後手の攻めの飛車が盤上から消えました。後手は玉を囲っておらず、飛車が離れた８筋にも守りがありません。次は▲８二飛や▲８三飛と打ち込む場所を狙います。',
            commentEn:
              'One bishop move removed Gote’s attacking rook from the board, and Gote’s king is still uncastled. The eighth file has no defender since the rook left it. Next, look at dropping the rook deep there, on 8b or 8c.',
          },
          {
            kind: 'deviation',
            moves: '6g7f 7e7f',
            notes: {
              0: '▲７六銀。飛車に当てたつもりですが、この銀を守る駒がありません。',
              1: '△７六飛。銀をただで取られました。７八の飛車は、自分の角が前にいるので取り返せません。',
            },
            notesEn: {
              0: '▲7六銀 looks like an attack on the rook, but nothing protects the silver.',
              1: '△7六飛 takes the silver for free. Sente’s rook on 7h cannot recapture because its own bishop is in the way.',
            },
            punishNote: '銀を守る駒がなく、△７六飛とただで取られます。自分の角が７七にいるので、飛車では取り返せません。',
            punishNoteEn: 'Nothing protects the silver, so △7六飛 takes it for free. The bishop on 7g stops Sente’s rook from recapturing.',
            comment:
              '後ろに飛車がいても、間に角がいると守りになりません。駒を前へ出す前に、本当に取り返せるかを確かめます。ここでは角をどかす▲６八角が正しい手でした。',
            commentEn:
              'A rook behind you is no protection when a bishop stands in between. Before stepping forward, check that you can really recapture. Here the right move was to move the bishop with ▲6八角.',
          },
        ],
      },
    ],
  },
]

export default {
  id: 'sankenbisha-vs-ibisha--sente',
  title: '先手三間飛車：美濃囲いを組んでから６筋で戦う',
  titleEn: 'Sente Third File Rook: Build Mino, Then Fight on the Sixth File',
  myStrategy: 'sankenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '先手三間飛車の７八飛と美濃囲いの標準的な駒組みを、新ペタショック定跡（MIT）の候補手から独立して選択。後手用の棋譜を機械的に反転せず、この配置に合わせた説明を新しく執筆。',
  goalFormation:
    '先手は玉２八・銀３八・金４九・金４七の高美濃囲い。飛車を６八へ移し、６筋の歩を交換して銀を６六へ進める。後手の歩がぶつかってから、その筋へ飛車と銀を集める。',
  goalLabel: '囲いを仕上げ、ぶつかった筋に飛車と銀を集める',
  ideas: [
    {
      ja: '相手の飛車の前の歩が五段目まで来たら、次は歩を交換して飛車を使いやすくする狙いです。角の利きで止めれば、あなたの飛車は守りに残らず、別の筋で攻めに使えます。',
      en: 'When the pawn in front of their rook reaches the middle rank, a pawn trade to free that rook comes next. Stop it with your bishop, and your own rook is free to attack on another file.',
    },
    {
      ja: '相手の角が当たっている歩を、自分の角だけで守っていたら、戦いの前に銀を足します。角は交換でいなくなりやすく、守りが角一枚だと歩も一緒に落ちます。',
      en: 'If your bishop is the only guard of a pawn their bishop attacks, add a silver before the fight. Bishops are often traded off early, and a pawn with no other guard goes with them.',
    },
    {
      ja: '飛車を片側へ振ったら、玉は反対側へ運びます。取り合いは飛車の周りで起こりやすいので、離れた玉は、駒を交換したあとも攻めが届くまでに余裕があります。',
      en: 'When your rook goes to one side, take the king to the other. Exchanges tend to happen around the rook, and a king far from them has time before the attack reaches it.',
    },
    {
      ja: 'あなたの飛車の前に角がいる間、飛車の力はその先へ届きません。相手の飛車が同じ筋へ来たら、角をどかす手を探します。どいた瞬間に、後ろの飛車が相手に当たります。',
      en: 'While your bishop stands in front of your rook, the rook cannot reach past it. When their rook comes to the same file, look for a move that takes the bishop away: the moment it leaves, your rook attacks theirs.',
    },
  ],
  goalSfen: 'l4g1nl/1r2g1kb1/p1nssp1pp/2p1p1p2/1p7/2PSPPP2/PPB2G1PP/3R2SK1/LN3G1NL w Pp 1',
  rootComment:
    '先手で飛車を７八へ動かし、玉を反対側の美濃囲い（銀一枚と金二枚で玉の横を守る形）に入れます。角道は６六の歩で閉じておき、囲うまでは角の交換を避けます。後手が攻めてきたら、飛車の前にいる角と、ぶつかった歩をどう扱うかが勝負になります。',
  rootCommentEn:
    'As Sente, move the rook to 7h and put the king on the other side in a Mino castle: one silver and two golds beside the king. The pawn on 6f keeps the bishops apart until the castle is ready. When Gote attacks, two things decide the fight: the bishop in front of the rook, and the pawns that have met.',
  line: {
    moves: '7g7f 8c8d 6g6f',
    notes: {
      0: '▲７六歩。角の通り道を開けます。後で飛車を置く７筋の歩も進みました。',
      1: '△８四歩。後手は飛車の前の歩を伸ばし、８筋から攻めるつもりです。',
      2: '▲６六歩。角の通り道を自分で閉じ、囲う前の角交換を避けます。６七に銀を置く場所もできました。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s path and advances the pawn on the file where the rook will go.',
      1: '△8四歩 pushes the pawn in front of the rook. Gote plans to attack on the eighth file.',
      2: '▲6六歩 closes the bishop’s path on purpose, so no trade happens before the king is castled. It also makes a place for a silver on 6g.',
    },
    asks: {
      2: '後手が角道を開けると、角交換の可能性が生まれます。先に避けて、銀の場所も作る手はどれですか？',
    },
    asksEn: {
      2: 'If Gote opens the diagonal, a bishop exchange becomes possible. Which move prevents that in advance and makes a place for a silver?',
    },
    branches: [
      {
        kind: 'main',
        moves: '8d8e',
        notes: {
          0: '△８五歩。次に△８六歩とぶつけ、飛車を前へ出す狙いです。',
        },
        notesEn: {
          0: '△8五歩 threatens △8六歩, which would bring the rook forward.',
        },
        branches: [
          {
            moves: '8h7g',
            notes: {
              0: '▲７七角。８六に利かせます。△８六歩とぶつけられ、飛車が８六へ来れば角で取れます。飛車を８筋の守りに使わずに済みます。',
            },
            notesEn: {
              0: '▲7七角 guards 8f. If △8六歩 comes and the rook follows to 8f, the bishop can take it. Sente’s own rook need not stay to defend.',
            },
            asks: {
              0: '後手は８筋の歩を伸ばし、次に交換を狙っています。飛車を自由にしたまま受けるにはどうしますか？',
            },
            asksEn: {
              0: 'Gote has advanced the eighth-file pawn and wants to exchange it. How do you stop that and keep your rook free?',
            },
            branches: [
              {
                moves: '3c3d 2h7h',
                notes: {
                  0: '△３四歩。後手の角の利きが６六の歩に届きました。今は７七の角が守っています。',
                  1: '▲７八飛。角の後ろから７筋に力をため、右側を玉のために空けます。',
                },
                notesEn: {
                  0: '△3四歩 brings Gote’s bishop to bear on the pawn on 6f. For now the bishop on 7g protects it.',
                  1: '▲7八飛 builds power on the seventh file behind the bishop and leaves the right side for the king.',
                },
                asks: {
                  1: '８筋は角が守っています。玉の場所を空けながら、角の後ろに攻めの力を集める手はどれですか？',
                },
                asksEn: {
                  1: 'The bishop is holding the eighth file. Which move makes room for the king and builds attacking power behind the bishop?',
                },
                branches: thirdFileRook,
              },
              {
                kind: 'alt',
                slip: [0, 2],
                moves: '8e8f 8g8f 8b8f 7g8f 3c3d 8f7g',
                notes: {
                  0: '△８六歩。後手は駒を増やさず、すぐに飛車先を攻めてきました。',
                  1: '▲同歩。７七の角が８六を守っているので、安心して取れます。',
                  2: '△同飛。後手の誤りです。角の利きに飛車が飛び込みました。',
                  3: '▲同角。飛車を取りました。角を７七へ上げておいた手が、そのまま受けになっています。',
                  4: '△３四歩。後手の角が、６六の歩に当たりました。',
                  5: '▲７七角。元の場所へ戻り、６六の歩を守ります。飛車を取ったあとも、守りの仕事は残っています。',
                },
                notesEn: {
                  0: '△8六歩. Gote attacks at once with only the rook and a pawn.',
                  1: '▲同歩 is safe because the bishop on 7g guards 8f.',
                  2: '△同飛 is a mistake. The rook has landed on a square the bishop attacks.',
                  3: '▲同角 takes the rook. Moving the bishop to 7g early was the whole defense.',
                  4: '△3四歩. Gote’s bishop now attacks the pawn on 6f.',
                  5: '▲7七角 goes home and guards the pawn on 6f. The old job remains even after winning a rook.',
                },
                asks: {
                  1: '早くも攻めてきました。８六を守っている駒を確かめてから、応じてください。',
                  3: '飛車が前に出てきました。そのマスは、あなたのどの駒が見張っていますか？',
                  5: '後手の角の道が開きました。どの歩に当たっているかを見て、先に守ってください。',
                },
                asksEn: {
                  1: 'The attack has come early. Check what guards 8f, then answer.',
                  3: 'The rook has come forward. Which of your pieces was watching that square?',
                  5: 'Gote’s bishop has woken up. See which pawn it attacks and defend first.',
                },
                comment:
                  '先手は飛車をただで手に入れました。早い攻めは、攻める駒の数が守る駒の数を上回らないと失敗します。次は、守りのいなくなった８筋へ取った飛車を打ち込みます。',
                commentEn:
                  'Sente won a rook for nothing. An early attack fails when the attackers do not outnumber the defenders. Next, drop the captured rook on the eighth file, which has lost its defender.',
              },
            ],
          },
          {
            kind: 'deviation',
            slip: [4],
            moves: '2h7h 8e8f 8g8f 8b8f 7i6h 8f8g+',
            notes: {
              0: '▲７八飛。８八の角は７七に利いていますが、８六には届きません。',
              1: '△８六歩。角が上がる前に歩を交換する狙いです。',
              2: '▲同歩。取っても、８六へ出てくる飛車を取り返す駒がいません。',
              3: '△同飛。取り返されない場所へ、飛車が出ました。',
              4: '▲６八銀。ここで銀を上がっても、８筋の受けにはなりません。',
              5: '△８七飛成。飛車が龍になり、８八の角と７八の飛車に同時に当たりました。',
            },
            notesEn: {
              0: '▲7八飛 leaves the bishop on 8h. It can reach 7g, but it cannot reach 8f.',
              1: '△8六歩 offers a trade before the bishop moves up.',
              2: '▲同歩 captures, but nothing can take the rook when it reaches 8f.',
              3: '△同飛. The rook comes out to a square where nothing can take it.',
              4: '▲6八銀 develops a silver, which does nothing for the eighth file.',
              5: '△8七飛成. The rook promotes to a dragon and attacks the bishop on 8h and the rook on 7h together.',
            },
            punishNote: '角を上げる前に飛車を振ると、８六には８七の歩しか利きません。歩交換の後、８六の飛車を放っておくと８七で成られます。',
            punishNoteEn:
              'If the rook moves before the bishop, only the pawn on 8g covers 8f. Ignore the rook that comes out after the pawn trade and it can promote on 8g.',
            comment: '玉を囲う前に龍を作られ、角と飛車が狙われています。飛車を振る前に、相手の飛車が次に来るマスを守っておきます。次からは▲７七角が先です。',
            commentEn:
              'Gote has a dragon before Sente could castle, and both the bishop and rook are under attack. Guard the square their rook wants before swinging your own. Next time, play ▲7七角 first.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '3c3d 2h7h 8d8e 8h7g',
        notes: {
          0: '△３四歩と、８筋より先に角の道を開けてきました。',
          1: '▲７八飛と、安心して飛車を７筋へ回します。６六の歩が角の道を止めています。',
          2: '△８五歩と、次に△８六歩を狙ってきました。',
          3: '▲７七角と上がり、８六を守ります。順番は違っても、いつもの形に戻りました。',
        },
        notesEn: {
          0: '△3四歩 opens the bishop’s line before going on with the eighth file.',
          1: '▲7八飛 moves the rook to the seventh file without worry. The pawn on 6f closes the bishop’s line.',
          2: '△8五歩 plans to push on to 8f.',
          3: '▲7七角 guards 8f. The order was different, but this is the usual shape again.',
        },
        asks: {
          1: '角の交換は、もう歩が止めています。この間に、三間飛車の形を作ってください。',
          3: '８筋の歩が伸びてきました。次に進みたいマスを見張ってください。',
        },
        asksEn: {
          1: 'Your pawn already stops the bishop trade. Use the time to set up Third File Rook.',
          3: 'The eighth-file pawn is coming. Guard the square it wants next.',
        },
        branches: thirdFileRook,
      },
    ],
  },
}
