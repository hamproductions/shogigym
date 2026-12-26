import fourthFileRook from './branches/shiken-eighth-file.mjs'

export default {
  id: 'shikenbisha-vs-ibisha--sente',
  title: '先手四間飛車：美濃囲いから８筋へ飛車を回す',
  titleEn: 'Sente Fourth File Rook: Build Mino, Then Move the Rook to the Eighth File',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '先手四間飛車の美濃と向かい飛車への転換という標準的な構想を、新ペタショック定跡（MIT）の候補手と照合。角で歩を取り返し、桂の頭を攻めるまでの手順と、後手が受けを誤る枝をエンジンで検証して独立に構成し、説明を新しく執筆。',
  goalFormation:
    '先手は玉２八・銀３八・金５八の美濃に囲い、飛車を６八から８八へ振り直す。８筋の歩を角で取り返し、金を５七へ上げて中央を支えたあと、７筋の歩で後手の桂を取る。',
  goalLabel: '７筋の歩で、前へ出た桂を取る',
  ideas: [
    {
      ja: '長く伸びた相手の歩は、攻めの足場であると同時に狙い目です。相手の角道が閉じているのを確かめたら、その筋に飛車を移し、こちらの歩をぶつけます。',
      en: 'A pawn that has run far up the board gives them a foothold, but it is also a target. Check that their bishop line is closed, move your rook to that file, and push your own pawn into it.',
    },
    {
      ja: '飛車が向かい合う筋では、間の駒を動かす前に、飛車を取られないかを見ます。自分の飛車に守りがあれば、間の駒を取った相手の飛車を取り返せます。',
      en: 'When two rooks face each other, check your rook before you move the piece between them. If the enemy rook captures that piece instead, your rook behind it can take back.',
    },
    {
      ja: '桂は前へしか跳べません。相手の桂が上がってきたら、その前の歩を交換し、空いたマスに歩を打って桂を攻めます。',
      en: 'A knight can only jump forward. When theirs comes up, trade the pawn in front of it and drop your own pawn on the empty square to attack it.',
    },
  ],
  goalSfen: 'l5gnl/1r1s2kb1/p3sg1p1/2Ppppp1p/1ppP5/P3PP3/3SG1PPP/1R1B2SK1/LN3G1NL w Np 1',
  rootComment:
    '四間飛車は、飛車を左から四つ目の筋へ動かし、空いた側に玉を囲う戦法です。後手は８筋の歩を伸ばして攻めてきます。先手は玉を安全にしてから、その８筋へ飛車を回し、伸びてきた歩を逆に狙います。',
  rootCommentEn:
    'Fourth File Rook moves the rook to the fourth file from its own left and castles the king on the side the rook left. Gote attacks by running a pawn down the eighth file. Sente first makes the king safe, then swings the rook to that same file and turns the advanced pawn into a target.',
  line: {
    moves: '7g7f',
    notes: {
      0: '▲７六歩で角の通り道を開きます。角が動けるようになり、後で８筋を守りに行けます。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s line. The bishop can now move and will help guard the eighth file.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8c8d 6g6f',
        asks: {
          1: '後手も角の通り道を開けると、すぐ角交換になります。それを先に防いでください。',
        },
        asksEn: {
          1: 'If Gote opens the bishop line too, the bishops can be traded at once. Prevent that in advance.',
        },
        notes: {
          1: '▲６六歩で角の通り道を閉じます。角交換がないので、ゆっくり玉を囲えます。',
        },
        notesEn: {
          1: '▲6六歩 closes the line again. Without a bishop trade to fear, Sente has time to castle.',
        },
        branches: [
          {
            kind: 'main',
            moves: '8d8e',
            notes: {
              0: '△８五歩は、次に△８六歩とぶつけて飛車の前を開く狙いです。',
            },
            notesEn: {
              0: '△8五歩 prepares △8六歩, which would open the file in front of Gote’s rook.',
            },
            branches: [
              {
                kind: 'main',
                moves: '8h7g',
                asks: {
                  0: '後手は次に８筋の歩をぶつけてきます。その場所を見張れる駒を動かしてください。',
                },
                asksEn: {
                  0: 'Gote is about to push the eighth-file pawn into yours. Move a piece so that it watches the point of contact.',
                },
                notes: {
                  0: '▲７七角で８六を守ります。後手の飛車が歩を取りに出てきたら、角で取れます。',
                },
                notesEn: {
                  0: '▲7七角 guards 8f. If Gote’s rook comes there to take a pawn, the bishop can capture it.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '3c3d 2h6h',
                    notes: {
                      1: '▲６八飛で四間飛車です。６六の歩を後ろから支え、右側に玉を囲う場所を空けます。',
                    },
                    notesEn: {
                      1: '▲6八飛 is Fourth File Rook. It backs the pawn on 6f and frees the right side for the king.',
                    },
                    branches: fourthFileRook,
                  },
                  {
                    kind: 'alt',
                    slip: [0, 2],
                    moves: '8e8f 8g8f 8b8f 7g8f',
                    asks: {
                      1: '後手がもう歩をぶつけてきました。角を今の場所に残したまま応じてください。',
                      3: '飛車が歩を取りに出てきました。直前に動かした駒の利きを思い出してください。',
                    },
                    asksEn: {
                      1: 'Gote pushes the pawn into you already. Answer it and leave your bishop where it is.',
                      3: 'The rook has come out to take a pawn. Remember what your last move was guarding.',
                    },
                    notes: {
                      0: '△８六歩と、すぐに飛車の前を開きに来ました。▲７七角が８六に利いているのを見落としています。',
                      1: '▲同歩。歩で取り、角は８六を見張り続けます。',
                      2: '△同飛で歩を取り返しましたが、そこは角の利きの中です。',
                      3: '▲同角で飛車を取りました。一枚の角が、受けと罠の両方をこなしました。',
                    },
                    notesEn: {
                      0: '△8六歩 rushes to open the file, missing that the bishop on 7g covers 8f.',
                      1: '▲同歩 takes with the pawn, so the bishop keeps watching 8f.',
                      2: '△同飛 regains the pawn on a square the bishop controls.',
                      3: '▲同角 wins the rook. One bishop move served as both a defense and a trap.',
                    },
                    comment:
                      '飛車を丸ごと得しました。攻めを急がず、角を７七へ戻して玉を囲います。後手陣に飛車を打つのは、自分の玉が安全になってからで間に合います。',
                    commentEn:
                      'Sente has won a whole rook. There is no need to rush. Bring the bishop back to 7g and castle first. There will be time to drop the rook in Gote’s camp once the king is safe.',
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '2h6h 8e8f 8g8f 8b8f',
                punishNote:
                  '先に▲６八飛と振ると、８六には８七の歩しか利きません。歩交換の後、後手の飛車は８七で成る狙いです。先に▲７七角と上がれば、歩がなくなっても角が８六を守ります。',
                punishNoteEn:
                  'If the rook moves first, only the pawn on 8g covers 8f. After the pawn trade, Gote’s rook threatens to promote on 8g. Play ▲7七角 first so the bishop still guards 8f when the pawn is gone.',
                notes: {
                  0: '▲６八飛。角はまだ８八にいて、８六まで届きません。',
                  1: '△８六歩。後手は歩の交換を誘います。',
                  2: '▲同歩。８七が空き、飛車が歩を取り返しに来ます。',
                  3: '△同飛。次に８七へ成り込み、８八の角を取る狙いです。',
                },
                notesEn: {
                  0: '▲6八飛 swings the rook while the bishop is still on 8h, out of reach of 8f.',
                  1: '△8六歩 invites a pawn trade.',
                  2: '▲同歩 takes the pawn and leaves 8g empty. Gote’s rook can now take back on 8f.',
                  3: '△同飛. The rook threatens to promote on 8g and attack the bishop on 8h.',
                },
                comment: '順番を入れ替えるだけで、受かる形が崩れました。相手の歩が五段目まで来たら、まずその前を守ります。',
                commentEn:
                  'Changing the order was enough to ruin the defense. When the enemy rook pawn reaches the middle of the board, guard the square in front of it first.',
                branches: [
                  {
                    kind: 'deviation',
                    moves: 'P*8g 8f8g+',
                    punishNote: '８七の歩を守る駒がないので、そのまま取られて龍を作られます。受けるなら▲７八金で８七を守ります。',
                    punishNoteEn: 'Nothing protects the pawn on 8g, so the rook takes it and becomes a dragon. The way to defend is ▲7八金, which guards 8g.',
                    notes: {
                      0: '▲８七歩と打ちたくなりますが、８八の角は真上のマスを守れません。',
                      1: '△同飛成。龍ができて、目の前の角にも当たっています。',
                    },
                    notesEn: {
                      0: '▲8七歩 looks natural, but the bishop on 8h does not cover the square in front of it.',
                      1: '△同飛成. Gote has a dragon, and it attacks the bishop right in front of it.',
                    },
                    comment: '歩を打って受けるときは、その歩を守る駒が必要です。',
                    commentEn: 'A pawn dropped as a shield needs a piece behind it that protects it.',
                  },
                ],
              },
            ],
          },
          {
            kind: 'alt',
            moves: '3c3d 2h6h 8d8e 8h7g',
            notes: {
              0: '△３四歩と、８筋より先に角の道を開けてきました。',
              1: '▲６八飛と、すぐに飛車を振ります。６六の歩が角の交換を防いでいます。８筋の歩が五段目に来たら、角で受けます。',
              2: '△８五歩と、次に△８六歩を狙ってきました。',
              3: '▲７七角と上がり、８六を守ります。順番は違っても、いつもの形に戻りました。',
            },
            notesEn: {
              0: '△3四歩 opens the bishop’s line before going on with the eighth file.',
              1: '▲6八飛 swings the rook at once, because the pawn on 6f already stops the bishop trade. When the pawn reaches 8e, the bishop will answer.',
              2: '△8五歩 plans to push on to 8f.',
              3: '▲7七角 guards 8f. The order was different, but this is the usual shape again.',
            },
            asks: {
              1: '角の交換は、もう歩が止めています。この間に、四間飛車の形を作ってください。',
              3: '８筋の歩が伸びてきました。次に進みたいマスを見張ってください。',
            },
            asksEn: {
              1: 'Your pawn already stops the bishop trade. Use the time to set up Fourth File Rook.',
              3: 'The eighth-file pawn is coming. Guard the square it wants next.',
            },
            branches: fourthFileRook,
          },
        ],
      },
      {
        kind: 'alt',
        moves: '3c3d 6g6f 8c8d 2h6h 8d8e 8h7g',
        notes: {
          0: '△３四歩と、角の道を開けてきました。角どうしが向かい合います。',
          1: '▲６六歩と、すぐに角の道を閉じます。交換されずに、落ち着いて飛車を振れます。',
          2: '△８四歩と、飛車の前の歩も突いてきました。',
          3: '▲６八飛で四間飛車です。飛車が６六の歩を後ろから支えます。',
          4: '△８五歩と、次に△８六歩を狙ってきました。',
          5: '▲７七角と上がり、８六を守ります。順番は違っても、いつもの形に戻りました。',
        },
        notesEn: {
          0: '△3四歩 opens the bishop’s line, and the two bishops face each other.',
          1: '▲6六歩 closes the line at once, so the rook can be moved without a bishop trade.',
          2: '△8四歩 also starts the pawn in front of the rook.',
          3: '▲6八飛 is Fourth File Rook. The rook backs the pawn on 6f.',
          4: '△8五歩 plans to push on to 8f.',
          5: '▲7七角 guards 8f. The order was different, but this is the usual shape again.',
        },
        asks: {
          1: '角どうしが向かい合いました。間に歩を一枚はさんで、交換を止めてください。',
          3: '角の道は閉じました。次は、その歩を後ろから支えてください。',
          5: '８筋の歩が伸びてきました。次に進みたいマスを見張ってください。',
        },
        asksEn: {
          1: 'The bishops face each other. Put a pawn between them and stop the trade.',
          3: 'The line is closed. Now support that pawn from behind.',
          5: 'The eighth-file pawn is coming. Guard the square it wants next.',
        },
        branches: fourthFileRook,
      },
    ],
  },
}
