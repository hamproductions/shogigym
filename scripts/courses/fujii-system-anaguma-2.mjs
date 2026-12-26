export default {
  id: 'fujii-system--anaguma-2',
  title: '藤井システム対穴熊：桂で角と端を同時に狙う',
  titleEn: 'Fujii System vs Anaguma: One Knight, Two Targets',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha-anaguma',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '藤井システムと居飛車穴熊の基本形から、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。右桂と端の応酬はエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手は玉を５九に残して６八飛・４七銀・５八金を作り、右桂を３七から２五へ跳ねる。２五桂は後手の３三角と１三歩を見るが、後手が角を４四へかわすと、１三歩を取っても２二銀が桂を取り返す。先手は５六歩で中央を保ち、後手の７四歩にも備える。',
  goalLabel: '２五桂の標的と４四角の応手',
  ideas: [
    {
      ja: '相手の玉が隅に入ったら、次は銀がふたをしに来ます。その銀は端と角のいたマスを同時に守るので、桂を跳ねる前から守り駒に数えておきます。',
      en: 'When their king enters the corner, a silver is coming next to close the lid. It will guard both the edge and the bishop’s square, so count it as a defender before your knight jumps.',
    },
    {
      ja: '桂で二つを狙って片方に逃げられたら、残ったほうへ突っ込む前に守りの枚数を見ます。取り返されるなら、桂はそこに置いたまま圧力として使います。',
      en: 'When your knight attacks two things and one escapes, count the guards of the other before jumping in. If they can recapture, leave the knight where it is and let the pressure work.',
    },
    {
      ja: '相手の角が中央へ逃げたら、すぐ追わずに、次の行き先を歩で消します。動けるマスが減ってから歩を当てれば、受けに手数を使わせながら前へ出られます。',
      en: 'When their bishop escapes to the center, do not chase it yet; take away its next squares with a pawn. Hit it with another pawn after that, and you gain ground while it looks for a home.',
    },
  ],
  goalSfen: 'lns4nk/1r2g1gsl/p2p1p1pp/2p1pbp2/1p5NP/2PPPPP2/PPB2S1P1/2SRG4/LN1GK3L b - 1',
  rootComment:
    '玉を囲わない「居玉」のまま銀と桂を繰り出し、玉を隅に囲う「穴熊」の完成と速さを競う藤井システムです。右の桂を２五まで跳ねると、３三の角と１三の歩を同時に狙えます。ただし片方をかわされた後に桂を突っ込むと銀で取られるので、狙いが残るうちは急がず、中央の歩で支えを作ることを覚えてください。',
  rootCommentEn:
    'In this Fujii System line, Sente keeps the king at home and races the Anaguma with silver and knight. A knight on 2e attacks both the bishop on 3c and the pawn on 1c. If Gote sidesteps one threat, rushing the knight in loses it to the silver, so learn to keep the tension and support the attack with central pawns.',
  line: {
    moves: '7g7f 3c3d 6g6f 8c8d 7i7h 8d8e 8h7g 2b3c 2h6h 1a1b 3i4h 5a4b 4g4f 4b3b 4h4g 3b2b 4i5h 2b1a 1g1f 3a2b 1f1e 4a3b 3g3f 6a5b 2i3g',
    asks: {
      6: '飛車先の歩が伸びてきました。居玉のまま戦うので、８筋を破られないようにする手が必要です。どれですか？',
      14: '攻めの土台になる右の銀を、もう一段前へ出す手はどれですか？',
      20: '後手玉は隅に入り、端がその頭上になりました。そこへ圧力をかける手はどれですか？',
      22: '次は桂を使う番です。跳ねるための場所を作ってください。',
    },
    asksEn: {
      6: 'Gote’s rook pawn has advanced. Your king will stay at home, so the eighth file must hold. Which move helps?',
      14: 'Which move takes your right silver one step further as the base of the attack?',
      20: 'Gote’s king is in the corner, directly behind the edge file. Which move adds pressure there?',
      22: 'Now it is the knight’s turn. Make a square for it to jump to.',
    },
    notes: {
      0: '▲７六歩で角道を開け、角が上がる７七も空けます。',
      2: '▲６六歩で角交換を避けます。玉を動かさない作戦なので、角の打ち合いは後にします。',
      4: '▲７八銀で７七を支え、角が上がる準備をします。',
      6: '▲７七角で８六を守ります。８筋が落ち着けば、右側の攻めに手を回せます。',
      8: '▲６八飛。玉は動かさず、右の銀と桂を攻めに使う形です。',
      10: '▲４八銀で、囲いより先に攻めの銀を動かします。',
      12: '▲４六歩で４七を空け、銀が上がる場所を作ります。後で４五へ突き、角を追う歩にもなります。',
      14: '▲４七銀で右側に厚みを作り、次の桂の跳躍を後ろから支える態勢にします。',
      16: '▲５八金で中央の５七と４七を守り、居玉の弱点を補います。',
      17: '△１一玉と入りました。△２二銀で入口をふさぐまでが、先手の攻めの急ぎどころです。',
      18: '▲１六歩と端を突きます。後手玉が入った隅に近い筋なので、先に伸ばすほど攻めの足場になります。',
      19: '△２二銀で入口がふさがりました。この銀は１三と３三にも利いています。',
      20: '▲１五歩と、端の歩を真ん中の段まで伸ばします。次に桂が２五へ来れば、１三への攻めが厚くなります。',
      22: '▲３六歩で３七を空け、桂の通り道を作りました。',
      24: '▲３七桂で、次の▲２五桂が見えてきました。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s diagonal and empties 7g, where the bishop will stand.',
      2: '▲6六歩 avoids a bishop trade. With the king staying at home, Sente does not want bishop drops yet.',
      4: '▲7八銀 supports 7g for the bishop.',
      6: '▲7七角 guards 8f. With the eighth file secure, Sente can spend moves on the right.',
      8: '▲6八飛 leaves the king alone and keeps the right silver and knight for attack.',
      10: '▲4八銀 moves the attacking silver before any castling.',
      12: '▲4六歩 empties 4g for the silver. Later this pawn can advance to 4e and chase the bishop.',
      14: '▲4七銀 builds strength on the right behind the coming knight jump.',
      16: '▲5八金 guards 5g and 4g to cover for the uncastled king.',
      17: '△1一玉 is in the corner. Sente wants to act before the castle around it becomes solid.',
      18: '▲1六歩 starts the edge pawn. This file runs beside the cornered king, so space here helps the attack.',
      19: '△2二銀 closes the entrance. The silver also covers 1c and 3c.',
      20: '▲1五歩 gains space on the edge. When the knight reaches 2e, the attack on 1c grows stronger.',
      22: '▲3六歩 clears 3g and opens the knight’s path.',
      24: '▲3七桂 puts ▲2五桂 on the agenda.',
    },
    branches: [
      {
        kind: 'main',
        moves: '5c5d 3g2e',
        notes: {
          1: '▲２五桂で３三の角に当て、１三の歩も狙います。後手は一手で両方を守りにくい形です。',
        },
        notesEn: {
          1: '▲2五桂 hits the bishop on 3c and also aims at the pawn on 1c, which is hard to meet with a single move.',
        },
        asks: {
          1: '角と端の歩を一度に狙える跳躍があります。どの手ですか？',
        },
        asksEn: {
          1: 'One jump attacks the bishop and the edge pawn at the same time. Which move is it?',
        },
        branches: [
          {
            kind: 'main',
            moves: '3c4d',
            notes: {
              0: '△４四角とかわし、６六の歩に当てました。２二の銀が残っているので、１三は守られています。',
            },
            notesEn: {
              0: '△4四角 sidesteps and attacks the pawn on 6f. The silver on 2b still guards 1c.',
            },
            branches: [
              {
                kind: 'main',
                moves: '5g5f 7c7d',
                notes: {
                  0: '▲５六歩で５五に利かせ、角の行き場を減らします。次に▲４五歩と突けば角に当たるので、桂を捨てずに攻めを続けられます。',
                  1: '△７四歩は、７筋から反撃する準備です。',
                },
                notesEn: {
                  0: '▲5六歩 covers 5e and takes a square from the bishop. ▲4五歩 can hit it next, so the attack continues without giving up the knight.',
                  1: '△7四歩 prepares counterplay on the seventh file.',
                },
                asks: {
                  0: '角が中央寄りへ逃げました。桂を急いで突っ込まず、角が５五へ出る手を抑えるにはどうしますか？',
                },
                asksEn: {
                  0: 'The bishop has moved toward the center. Instead of rushing the knight in, how do you stop it from using 5e?',
                },
                comment: '角は４四へ逃げ、１三の歩は銀が守っています。桂は急いで捨てず、２五に置いたまま働かせます。次は▲４五歩で角を追う狙いです。',
                commentEn:
                  'The bishop escaped to 4d, and the silver guards the pawn on 1c. Do not rush to give up the knight; it works well on 2e. Next, Sente can chase the bishop with ▲4五歩.',
                branches: [
                  {
                    kind: 'alt',
                    moves: '2e1c+ 2b1c',
                    notes: {
                      0: '▲１三桂成は、桂を捨てて端を攻め続ける手です。１三には銀、桂、香が利いているので、桂は取られます。',
                      1: '△同銀で桂と歩の交換になりました。駒は損ですが、▲１四歩と端の攻めは続けられます。',
                    },
                    notesEn: {
                      0: '▲1三桂成 gives up the knight to keep attacking on the edge. Silver, knight and lance all cover 1c, so it will be taken.',
                      1: '△同銀 leaves Sente a knight down for a pawn. The edge attack can go on with ▲1四歩.',
                    },
                    comment: '攻めは続きますが、桂を歩一枚と交換した分だけ苦しくなります。桂を２五に残し、▲４五歩と角を追うほうが得です。',
                    commentEn:
                      'The attack goes on, but a knight for one pawn makes it harder. It is better to leave the knight on 2e and chase the bishop with ▲4五歩.',
                  },
                  {
                    kind: 'alt',
                    moves: '4f4e',
                    notes: {
                      0: '▲４五歩で４四の角に当て、もう一度動かします。',
                    },
                    notesEn: {
                      0: '▲4五歩 attacks the bishop on 4d and makes it move again.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '4d5c',
                        notes: {
                          0: '△５三角と引かれました。角は取れませんが、先手は手番を渡さずに４筋の歩を伸ばせました。',
                        },
                        notesEn: {
                          0: '△5三角 retreats. The bishop is not won, but Sente has advanced the fourth-file pawn with tempo.',
                        },
                        comment: '角には逃げられましたが、先手は４五まで歩を伸ばせました。次は▲６五歩と角道を開け、７七の角も攻めに使います。',
                        commentEn:
                          'The bishop got away, but Sente’s pawn has reached 4e. Next, open the diagonal with ▲6五歩 and bring the bishop on 7g into the attack.',
                      },
                      {
                        kind: 'alt',
                        slip: true,
                        moves: '4d3c 2e3c+ 3b3c B*4f',
                        notes: {
                          0: '△３三角と、元の場所へ戻ってしまいました。そこには２五の桂が利いています。',
                          1: '▲３三桂成で角を取ります。',
                          2: '△同金と取り返し、金が玉から一歩離れました。',
                          3: '▲４六角打と据えます。７三の歩がもう動いているので、８二の飛車まで斜めの線が通っています。',
                        },
                        notesEn: {
                          0: '△3三角 goes back where it came from, but the knight on 2e covers that square.',
                          1: '▲3三桂成 takes the bishop.',
                          2: '△同金 recaptures, and the gold has moved a step away from the king.',
                          3: '▲4六角打. The pawn has already left 7c, so the diagonal reaches all the way to the rook on 8b.',
                        },
                        asks: {
                          1: '角が桂の前へ戻ってきました。最初の狙いを思い出してください。',
                          3: '角が手に入りました。後手の大きな駒まで、何にも止められない斜めの線を探してください。',
                        },
                        asksEn: {
                          1: 'The bishop has returned to a square your knight attacks. Remember what the knight was aiming at first.',
                          3: 'You have a bishop in hand. Find a diagonal that reaches Gote’s big piece with nothing in between.',
                        },
                        comment: '桂と角を交換し、飛車にも当てました。追われた駒の逃げ場を歩で消しておくと、こうした間違いが起きやすくなります。',
                        commentEn:
                          'Sente won a bishop for a knight and is attacking the rook. Taking away a piece’s escape squares makes mistakes like this more likely.',
                      },
                    ],
                  },
                ],
              },
              {
                kind: 'deviation',
                slip: [2],
                moves: '4f4e 4d5e 5g5f 5e1i+',
                punishNote: '４六の歩が動くと、５五から１九までの斜めの線が開きます。△５五角とかわされ、次に香を取られます。',
                punishNoteEn: 'When the pawn leaves 4f, the diagonal from 5e to 1i opens. △5五角 dodges the pawn and threatens the lance.',
                notes: {
                  0: '▲４五歩はすぐ角を追う手ですが、５五への逃げ道が空いたままです。',
                  1: '△５五角とかわされました。３七の桂も４六の歩もいないので、１九の香まで角が届きます。',
                  2: '▲５六歩と、もう一度角を追います。一手遅れました。',
                  3: '△１九角成で香を取られ、馬も作られました。',
                },
                notesEn: {
                  0: '▲4五歩 chases the bishop at once, but the square 5e is still open to it.',
                  1: '△5五角. With the knight gone from 3g and the pawn gone from 4f, the bishop reaches the lance on 1i.',
                  2: '▲5六歩 chases the bishop again, one move too late.',
                  3: '△1九角成 takes the lance and makes a horse.',
                },
                comment: '追う前に、相手の逃げ先を消しておきます。先に▲５六歩と突いておけば、次の▲４五歩で角を安全に追えました。',
                commentEn: 'Take away the escape square before you chase. With ▲5六歩 first, the push ▲4五歩 can follow safely.',
              },
            ],
          },
          {
            kind: 'alt',
            slip: true,
            moves: '7c7d 2e3c+ 2b3c 6f6e',
            notes: {
              0: '△７四歩と、後手は自分の攻めを急ぎました。３三の角は桂に当たられたままです。',
              1: '▲３三桂成で角を取ります。桂は取り返されますが、桂と角の交換なら大きな得です。',
              2: '△同銀と取り返し、玉のふたをしていた銀が２二から離れました。',
              3: '▲６五歩で角道を開けます。７七の角が、銀の動いた３三へまっすぐ届きます。',
            },
            notesEn: {
              0: '△7四歩 hurries Gote’s own attack while the bishop on 3c is still under attack.',
              1: '▲3三桂成 takes the bishop. The knight will be recaptured, but a bishop for a knight is a big gain.',
              2: '△同銀 recaptures, and the silver that closed the king’s door has left 2b.',
              3: '▲6五歩 opens the diagonal. The bishop on 7g now looks straight at the silver on 3c.',
            },
            asks: {
              1: '後手は桂の狙いを受けませんでした。二つの標的のうち、価値の高いほうを選んでください。',
              3: '守りの銀が前へ引き出されました。遠くで眠っている自分の駒が、そちらを狙えるようにしてください。',
            },
            asksEn: {
              1: 'Gote ignored the knight’s threat. Of its two targets, choose the more valuable one.',
              3: 'The defending silver has been pulled forward. Wake up a distant piece of yours so that it aims there.',
            },
            comment: '桂一枚で角を手に入れ、穴熊のふたも外しました。次は持った角を打つ場所と、６筋の飛車の活躍を考えます。',
            commentEn:
              'Sente won a bishop for a knight and pulled the lid off the castle. Next, look for a bishop drop and for ways to use the rook on the sixth file.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '2c2d 2g2f 5c5d 5h6g 3b2c 6h2h',
        notes: {
          0: '△２四歩と、桂が２五へ跳ぶ手を先に止めてきました。玉の前の歩が一つ動いています。',
          1: '▲２六歩で、２五から２四の歩へぶつける準備をします。',
          3: '▲６七金で６筋を守り、飛車を自由にします。',
          4: '△２三金と、後手は金を玉の前へ出して守りました。',
          5: '▲２八飛と回り、２筋に飛車・歩・桂の三枚を集めました。',
        },
        notesEn: {
          0: '△2四歩 stops the knight’s jump to 2e in advance. A pawn in front of Gote’s king has moved.',
          1: '▲2六歩 prepares to push to 2e and challenge the pawn on 2d.',
          3: '▲6七金 guards the sixth file and frees the rook.',
          4: '△2三金 brings the gold in front of the king for protection.',
          5: '▲2八飛 swings over. Rook, pawn and knight now all work on the second file.',
        },
        asks: {
          1: '桂の跳ぶ場所は消されました。玉の前へ動いてきた歩に、ぶつかっていく準備をしてください。',
          5: '守りは金に任せました。後手玉の前の筋に、強い駒を集めてください。',
        },
        asksEn: {
          1: 'The knight’s square is gone. Prepare to challenge the pawn that moved in front of the king.',
          5: 'The gold has taken over the defense. Gather strength on the file in front of Gote’s king.',
        },
        comment: '桂を止められたら、止めた歩を攻めます。次の▲２五歩で歩がぶつかり、後手玉の前が開いていきます。',
        commentEn: 'When a pawn stops your knight, attack that pawn. Next ▲2五歩 makes contact and starts to open the file in front of Gote’s king.',
      },
    ],
  },
}
