export default {
  id: 'kuzushi--mino-36kei',
  title: '美濃囲い：桂で金と角を同時に狙う',
  titleEn: 'Mino Castle: A Knight Fork of Gold and Bishop',
  myStrategy: 'ibisha',
  opponentStrategy: 'shikenbisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '美濃囲いの玉２八・銀３八・金４九と補助の金５八を用い、アプリ用の練習局面・手順・解説を独自に作成。合法手と評価はやねうら王（https://github.com/yaneurao/YaneuraOu）で確認した。',
  startSfen: 'ln1gkgsnl/1r5b1/pp1pp2pp/2p2pp2/2sP5/9/PPP1PPPPP/2BRG1SK1/L1S2G1NL w n 1',
  goalFormation:
    '後手は桂を渡して金を取り、美濃囲いの金を一枚にした。３二の銀が２三と４三を守り、８四へ引いた銀も歩の当たりを避けている。先手も桂と歩を持ち、角が３四で働いているので、形勢はほぼ互角。ここから持ち駒の金を生かして戦う。',
  goalLabel: '金を手に入れ、相手の反撃にも備える',
  ideas: [
    {
      ja: '相手の飛車の利きの上でも、銀が支えているマスなら桂を打てます。飛車で取ってきたら、銀で取り返して桂と飛車の交換です。',
      en: 'You can drop a knight in the path of their rook if a silver backs the square. If the rook takes the knight, your silver takes the rook.',
    },
    {
      ja: '狙った金が守られていても、桂で取れるなら取ります。守りの枚数より、渡す駒ともらう駒の値段の差を見ると、取り返されても得だと分かります。',
      en: 'When the gold you target is protected, take it with the knight anyway. Compare the price of what you give and what you get, not the number of guards: you gain even after the recapture.',
    },
    {
      ja: '駒の交換が終わったら、渡した駒を打たれて困るマスがないかを見ます。桂を渡した後は、玉ともう一枚を同時に狙われるマスを先に守ります。',
      en: 'After a trade, ask where the piece you gave away could be dropped against you. If you gave a knight, guard the square where it would hit your king and another piece.',
    },
    {
      ja: '得をした直後は、攻めの前に相手の大駒が成れるマスを守ります。一手で二つのマスを守れる銀の動きがあれば、それがいちばん働きます。',
      en: 'Right after winning material, cover the squares where their bishop or rook could promote. A silver move that covers two of them at once is the best value.',
    },
  ],
  goalSfen: 'ln1gkg1nl/1r4sb1/pp1pp2pp/1sp2pB2/3P5/2P6/PP2PPPPP/3RG1SK1/L1S4NL b NPg 1',
  rootComment:
    '先手は美濃囲いで、５八の金と７八の角が、一筋空けて横に並んでいます。後手の持ち駒は桂一枚。この桂で両方を狙い、逃げなかったほうを取ります。前に出ている７五の銀が、どのマスを支えているかも見てください。',
  rootCommentEn:
    'Sente is in a Mino castle, and the gold on 5h and the bishop on 7h stand side by side with one file between them. Gote has one knight in hand. Attack both and take the one that stays. Also look at which squares the advanced silver on 7e supports.',
  line: {
    moves: '',
    branches: [
      {
        kind: 'main',
        moves: 'N*6f',
        asks: {
          0: '持ち駒を打って、金と角を同時に狙えるマスがあります。銀に支えてもらえるのはどこですか？',
        },
        asksEn: {
          0: 'One drop from your hand attacks Sente’s gold and bishop together. Which square does your silver support?',
        },
        notes: {
          0: '△６六桂で５八の金と７八の角を同時に狙います。６八の飛車の正面ですが、取られても７五の銀で飛車を取れます。',
        },
        notesEn: {
          0: '△6六桂 attacks the gold on 5h and the bishop on 7h at once. The rook on 6h can take it, but then the silver on 7e takes the rook.',
        },
        comment: '先手は二枚を一度には助けられません。どちらを逃がすかを見て、残ったほうを取ります。',
        commentEn: 'Sente cannot save both pieces in one move. See which one runs, then take the other.',
        branches: [
          {
            kind: 'main',
            moves: '7h3d',
            notes: {
              0: '▲３四角は、歩を取りながら逃げるよい手です。角は２三と４三にも成り込みを見せています。',
            },
            notesEn: {
              0: '▲3四角 is a good escape that also takes a pawn. The bishop now eyes promotion on 2c and 4c.',
            },
            branches: [
              {
                kind: 'main',
                moves: '6f5h+ 4i5h',
                asks: {
                  0: '角は歩を取りながら逃げました。残った標的を取り、美濃囲いの守りを削ってください。',
                },
                asksEn: {
                  0: 'The bishop escaped while taking a pawn. Capture the remaining target and strip a defender from the Mino.',
                },
                notes: {
                  0: '△５八桂成で金を取ります。取り返されても、桂と金の交換なら得です。',
                  1: '▲同金で形は戻ったように見えますが、囲いの金は二枚から一枚に減りました。',
                },
                notesEn: {
                  0: '△5八桂成 takes the gold. Even after a recapture, a gold for a knight is a good trade.',
                  1: '▲同金 seems to restore the shape, but the castle now has one gold instead of two.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '3a3b 7g7f 7e8d',
                    asks: {
                      0: '金を得ましたが、相手の角と持ち桂が自陣を狙っています。一手で二つのマスを守ってください。',
                      2: '前に出ていた駒が歩に当てられました。取られない場所へ下げてください。',
                    },
                    asksEn: {
                      0: 'You won a gold, but their bishop and their knight in hand aim at your camp. Guard two squares with one move.',
                      2: 'A pawn attacks your advanced piece. Bring it back to where it cannot be taken.',
                    },
                    notes: {
                      0: '△３二銀で、２三と４三を一度に守ります。角の成り込みも、４三への桂打ちも防げます。',
                      1: '▲７六歩は、７五の銀を追いながら左側の駒を動かす手です。',
                      2: '△８四銀と引きます。銀を取られず、得した金を持ったまま戦えます。',
                    },
                    notesEn: {
                      0: '△3二銀 guards 2c and 4c at once. It stops the bishop from promoting there and a knight drop on 4c.',
                      1: '▲7六歩 attacks the silver on 7e and frees Sente’s left side.',
                      2: '△8四銀 steps back. The silver is safe, and Gote still holds the gold.',
                    },
                    comment:
                      '金を得ましたが、先手の角と飛車も働いていて、形勢はほぼ互角です。次は▲５五桂と６三の歩を狙われる手に備え、６一の金で守りを固めます。',
                    commentEn:
                      'Gote has won a gold, but Sente’s bishop and rook are active, so the game is about even. Next, be ready for a knight drop on 5e aimed at the pawn on 6c, and use the gold on 6a to guard it.',
                  },
                  {
                    kind: 'deviation',
                    moves: 'G*3e 3d2c+ 8b3b',
                    punishNote: '△３五金と角を追うと、▲２三角成で馬（成った角）を作られます。追う前に、相手の逃げ先を見ます。',
                    punishNoteEn:
                      'Chasing with △3五金 lets the bishop escape with ▲2三角成 and become a horse, a promoted bishop. Look at where it can run before you chase it.',
                    notes: {
                      1: '▲２三角成と逃げながら成り、２二の角にも当ててきました。',
                      2: '△３二飛で角を守りますが、得した金は３五で働かず、馬だけが残りました。',
                    },
                    notesEn: {
                      1: '▲2三角成 escapes, promotes and attacks the bishop on 2b.',
                      2: '△3二飛 guards the bishop, but the gold does little on 3e and the horse stays in Gote’s camp.',
                    },
                    comment: '大駒を追うときは、逃げ道に成れるマスがないかを先に調べます。ここは守りが先でした。',
                    commentEn: 'Before chasing a big piece, check whether it can escape by promoting. Here the defense had to come first.',
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '3a3b 5h6g 8b6b 6g6f 7e6f 6h6f',
                punishNote: '先に△３二銀と守ると、▲６七金と逃げながら桂に当てられます。金も角も逃げてしまい、桂まで取られます。',
                punishNoteEn: 'Defending first with △3二銀 lets ▲6七金 escape and attack the knight. Both targets get away, and the knight is lost as well.',
                notes: {
                  1: '▲６七金で、狙われていた金が桂を取りに来ました。',
                  2: '△６二飛と守りを足しても、間に合いません。',
                  3: '▲６六金で桂を取ります。',
                  4: '△同銀と金を取り返します。',
                  5: '▲同飛で銀も取られました。後手は桂と銀を渡し、もらったのは金一枚です。',
                },
                notesEn: {
                  1: '▲6七金 turns the target into an attacker: the gold now threatens the knight.',
                  2: '△6二飛 adds support, but it is not enough.',
                  3: '▲6六金 takes the knight.',
                  4: '△同銀 takes the gold.',
                  5: '▲同飛 takes the silver. Gote has given a knight and a silver for one gold.',
                },
                comment: '△３二銀はよい形ですが、順番が逆でした。二枚を狙ったら先に取り、守りはその次です。',
                commentEn: '△3二銀 is a good move at the wrong time. Collect from the fork first, then defend.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: true,
            moves: '7h6g 6f5h+ 4i5h 3a3b',
            asks: {
              1: '角が一つ前へ逃げ、金を守る利きも増えました。それでも得になる取り方はどれですか？',
              3: '交換が終わりました。相手の持ち駒になった桂を打たれて困るマスを、先に守ってください。',
            },
            asksEn: {
              1: 'The bishop stepped forward and now also protects the gold. Which capture still gains material?',
              3: 'The trade is over. Guard the square where the knight you gave away could hurt you.',
            },
            notes: {
              0: '▲６七角は、逃げながら金も守る手です。でも、桂と金の値段の差は変わりません。',
              1: '△５八桂成で金を取ります。何枚で守られていても、桂で金を取れば得です。',
              2: '▲同金で交換が終わりました。先手は桂を持ち駒にしています。',
              3: '△３二銀で４三を守ります。ここに桂を打たれると、玉と銀を同時に狙われるところでした。',
            },
            notesEn: {
              0: '▲6七角 escapes and guards the gold, but a gold is still worth more than a knight.',
              1: '△5八桂成 takes the gold. However many pieces guard it, a gold for a knight is a good trade.',
              2: '▲同金 ends the trade. Sente now has a knight in hand.',
              3: '△3二銀 guards 4c. A knight dropped there would have attacked the king and the silver together.',
            },
            comment: '桂と金の交換で後手の得です。次は金を持ったまま玉の守りを固め、角を追える形を作ります。',
            commentEn: 'Gote has a gold for a knight. Next, keep the gold in hand, strengthen the king and prepare to chase the bishop.',
          },
          {
            kind: 'alt',
            slip: true,
            moves: '5h4h 6f7h+ 6h7h 3a3b',
            asks: {
              1: '金が玉の近くへ逃げ、もう一方が残りました。大駒を取ってください。',
              3: '角を手に入れました。今度は、渡した桂で自分が同じことをされないように守ってください。',
            },
            asksEn: {
              1: 'The gold moved closer to the king and left the other target. Capture the big piece.',
              3: 'You have won a bishop. Now make sure the knight you gave away cannot fork you in return.',
            },
            notes: {
              0: '▲４八金は囲いを固める手ですが、角が桂に当たったままです。',
              1: '△７八桂成で角を取ります。成った桂は６八の飛車にも当たっています。',
              2: '▲同飛で取り返しましたが、桂と角の交換です。飛車も６筋から離れました。',
              3: '△３二銀で、王手と銀取りになる４三への桂打ちを防ぎます。',
            },
            notesEn: {
              0: '▲4八金 firms up the castle but leaves the bishop under attack.',
              1: '△7八桂成 takes the bishop. The promoted knight also attacks the rook on 6h.',
              2: '▲同飛 recaptures, but Gote has a bishop for a knight, and the rook has left the sixth file.',
              3: '△3二銀 stops a knight drop on 4c, which would check the king and attack the silver.',
            },
            comment: '桂一枚が角になりました。次は７五の銀を安全にしてから、持ち駒の角を打つ場所を探します。',
            commentEn: 'One knight became a bishop. Next, keep the silver on 7e safe, then look for a good square to drop the bishop.',
          },
          {
            kind: 'alt',
            slip: true,
            moves: '6h6f 7e6f N*4c 5a6b 4c3a+ 2b3a 7h3d 4a3b',
            asks: {
              1: '桂が飛車に取られました。最初に桂を支えていた駒の出番です。',
              3: '同じ手をやり返されました。王手から逃げ、相手の角が狙う側から遠ざかってください。',
              5: '銀を取られました。玉のそばの金を動かさずに取り返してください。',
              7: '角が２か所で成ろうとしています。一手で両方を守ってください。',
            },
            asksEn: {
              1: 'The rook took your knight. Now use the piece that was supporting it.',
              3: 'They used the same trick on you. Leave the check and move away from the side the bishop will attack.',
              5: 'Your silver was taken. Take back without moving a gold away from your king.',
              7: 'The bishop wants to promote in two places. Guard both with one move.',
            },
            notes: {
              0: '▲同飛は、飛車を渡してでも金と角の両方を助ける思い切った受けです。',
              1: '△同銀で飛車を取ります。桂一枚で飛車が手に入りました。',
              2: '▲４三桂は、取った桂での両取り（二枚を同時に狙う手）です。５一の玉に王手しながら、３一の銀も狙っています。',
              3: '△６二玉とかわします。銀は取られますが、飛車を得ているので慌てません。',
              4: '▲３一桂成で銀を取られました。',
              5: '△同角と取り返します。金を使わないので、玉のまわりの形が崩れません。',
              6: '▲３四角と歩を取り、２三と４三への成り込みを見せます。',
              7: '△３二金で２三と４三を守ります。これで角はすぐには成れません。',
            },
            notesEn: {
              0: '▲同飛 gives up the rook to save both the gold and the bishop.',
              1: '△同銀 takes the rook. Gote got a rook for a knight.',
              2: '▲4三桂 is a fork, an attack on two pieces at once: check to the king on 5a and an attack on the silver on 3a.',
              3: '△6二玉 steps away. The silver will be lost, but Gote is a rook up and can stay calm.',
              4: '▲3一桂成 takes the silver.',
              5: '△同角 takes back. No gold had to move, so the king keeps its cover.',
              6: '▲3四角 takes a pawn and threatens to promote on 2c or 4c.',
              7: '△3二金 guards both 2c and 4c, so the bishop cannot promote there for free.',
            },
            comment: '後手は桂と銀を渡し、飛車と桂を得ました。次は持ち駒の飛車を、守りの少ない先手陣の左側へ打ち込みます。',
            commentEn:
              'Gote gave a knight and a silver and got a rook and a knight. Next, look for a rook drop on Sente’s left side, where there are few defenders.',
          },
          {
            kind: 'alt',
            slip: true,
            moves: '7g7f 6f7h+ 7i7h 7e8d',
            asks: {
              1: '狙いを無視して、銀に当ててきました。どちらを先に取るのがいちばん得ですか？',
              3: '角を得ました。まだ歩に当てられている駒を助けてください。',
            },
            asksEn: {
              1: 'They ignored your threat and attacked your silver. Which capture gains the most?',
              3: 'You won a bishop. Now save the piece that the pawn is still attacking.',
            },
            notes: {
              0: '▲７六歩は、金と角を狙われたまま７五の銀に当て返す手です。',
              1: '△７八桂成で角を取ります。歩が銀を取るより、こちらの得のほうが大きく、飛車にも当たっています。',
              2: '▲同銀で成った桂を取り返しました。',
              3: '△８四銀と引いて、銀も助けます。',
            },
            notesEn: {
              0: '▲7六歩 leaves both targets hanging and attacks the silver on 7e instead.',
              1: '△7八桂成 takes the bishop. That is worth more than the silver, and the rook is attacked as well.',
              2: '▲同銀 takes the promoted knight.',
              3: '△8四銀 steps back, so the silver is saved too.',
            },
            comment: '相手の攻めを見ても、先に大きい駒を取ったので角の得です。次は桂を打たれそうなマスを守ります。',
            commentEn: 'By taking the bigger piece first, Gote won a bishop for a knight. Next, guard the squares where Sente could drop that knight.',
          },
        ],
      },
      {
        kind: 'deviation',
        moves: 'N*4f 4g4f',
        punishNote: '△４六桂も金と銀に当たりますが、▲同歩とただで取られます。打つマスの前に、相手の歩がいないかを見ます。',
        punishNoteEn: '△4六桂 also attacks a gold and a silver, but ▲同歩 takes it for free. Check for a pawn in front of the square before you drop.',
        notes: {
          1: '▲同歩で桂がなくなりました。両取りの形でも、取られてしまえば狙いは残りません。',
        },
        notesEn: {
          1: '▲同歩 removes the knight, and both threats disappear with it.',
        },
        comment: '６筋の先手の歩は、もう６五まで進んでいます。歩が通り過ぎた筋なら、桂は歩で取られません。',
        commentEn: 'Sente’s sixth-file pawn has already gone past. On a file like that, no pawn can take the knight.',
      },
    ],
  },
}
