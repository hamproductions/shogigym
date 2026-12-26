import ishidaKnight from './branches/ishida-knight.mjs'

export default {
  id: 'sankenbisha-vs-nakabisha--aifuri',
  title: '石田流対中飛車：７筋の歩を交換し、角も働かせる',
  titleEn: 'Ishida vs Central Rook: Trade the Seventh-File Pawn, Wake the Bishop',
  myStrategy: 'sankenbisha',
  opponentStrategy: 'nakabisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '先手石田流と後手ゴキゲン中飛車の標準的な相振り配置を新ペタショック定跡（MIT）の候補手と照合。歩の打ち直しと、端へ出した角の活用を、独立した短い比較枝として新しく構成。',
  goalFormation: '先手は飛車７六・桂７七・銀６七の石田流に、９七の角を加えた。７筋の歩は持ち駒に変わり、飛車の縦と横、角の斜めが同時に働く。玉は３八の金無双。',
  goalLabel: '７筋の歩を交換し、飛車と角を一緒に働かせる',
  ideas: [
    {
      ja: '玉の近くでぶつけた歩を相手が放っておいたら、取られるとわかっていても成ります。守りの銀が前へ引き出されるので、飛車が利くマスへ歩を打ち直し、戻る前に攻めます。',
      en: 'When they ignore your pawn contact near their king, promote even though it will be captured. A defending silver is dragged forward, and you drop another pawn against it, backed by your rook, before it can go home.',
    },
    {
      ja: '桂を跳ねて自分の角の道がふさがったら、桂をまた動かすより、端の歩を突いて角の新しい出口を作ります。飛車の前の歩を交換したとき、角の道も一緒に開く位置を選びます。',
      en: 'When your knight has blocked your bishop, do not rush the knight forward again. Push the edge pawn and give the bishop a new way out, on a diagonal that opens together with your rook when you trade the pawn in front of it.',
    },
    {
      ja: '相手の銀が中央の歩の横に並んだら、次はその歩を突いて破ってきます。突かれるマスに自分の銀を利かせておき、もっと早い攻めが見つかるまで持ち場を離れません。',
      en: 'When their silver draws level with the central pawn, pushing that pawn is their next break. Keep your own silver covering the square in front of it, and leave that post only when you have a faster attack.',
    },
    {
      ja: '前へ浮いた飛車は、横にも守れます。同じ段にいる自分の歩をどかしておくと、離れた中央のマスまで力が届き、そこを破りに来た駒を取れます。',
      en: 'A rook that has floated forward also defends sideways. Clear your own pawns off its rank, and it reaches all the way to the center and captures whatever tries to break in there.',
    },
  ],
  goalSfen: 'ln3g2l/1ksgr2b1/1ppp1pn2/p5ppp/3Pps3/P1R5P/BPNSPPPP1/4GGKS1/L6NL w P 1',
  rootComment:
    '二人とも飛車を横へ動かす、相振り飛車の戦いです。先手は７筋の歩の後ろに飛車を浮かせる石田流で、後手玉のすぐ近くを攻めます。後手は真ん中の歩と銀で破りに来ます。攻める前に、５六を守る駒がそろっているかを見てください。',
  rootCommentEn:
    'Both players move their rooks sideways, which is called Double Ranging Rook. Sente floats the rook behind the seventh-file pawn, a setup called Ishida, and attacks close to Gote’s king. Gote wants to break the center with a pawn and a silver, so check that 5f is guarded before attacking.',
  line: {
    moves: '7g7f 3c3d 6g6f 5c5d 2h7h 8b5b 7i6h 5d5e 6h6g',
    notes: {
      0: '▲７六歩。角の前を開けます。この７筋は、あとで飛車が攻める筋にもなります。',
      1: '△３四歩。後手も角の前を開けました。',
      2: '▲６六歩。角の道を一度止め、角の交換を避けます。ゆっくり組めるうえ、６七に銀の居場所もできました。',
      3: '△５四歩。後手は真ん中の歩を進めました。',
      4: '▲７八飛。７筋の歩の後ろに飛車を回します。後手玉が囲いに入ると、ちょうどその隣の筋を攻める形になります。',
      5: '△５二飛。後手も飛車を動かし、真ん中の歩の後ろに置きました。',
      6: '▲６八銀。真ん中から攻めてきそうなので、守りの銀を先に近づけます。',
      7: '△５五歩。もう一つ歩が進めば、先手の陣地に入ってきます。',
      8: '▲６七銀。５六を守りました。飛車が真ん中へ入ってきても、この銀で取れます。あとで前に出る飛車の支えにもなります。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop. Later the rook will attack down this same file.',
      1: '△3四歩 opens Gote’s bishop too.',
      2: '▲6六歩 closes the diagonal so the bishops cannot be traded. There is time to set up, and 6g becomes a home for a silver.',
      3: '△5四歩 advances Gote’s central pawn.',
      4: '▲7八飛 puts the rook behind the seventh-file pawn. When Gote’s king castles, the attack will come down the file right beside it.',
      5: '△5二飛 moves Gote’s rook too, right behind the central pawn.',
      6: '▲6八銀 brings a defender closer, because Gote is about to attack through the center.',
      7: '△5五歩. One more step and the pawn enters Sente’s camp.',
      8: '▲6七銀 guards 5f. If the rook comes in through the center, this silver takes it. Later it will also support Sente’s own rook.',
    },
    asks: {
      4: '後手は真ん中の歩を進めました。あなたは別の筋で、歩を後ろから押せる形を作ってください。',
      8: '真ん中の歩が、次は５六へ入ってきそうです。そのマスを見張る駒を用意してください。',
    },
    asksEn: {
      4: 'Gote is advancing in the center. On a different file, put power behind one of your own pawns.',
      8: 'The central pawn is about to step onto 5f. Get a piece to watch that square.',
    },
    branches: [
      {
        kind: 'main',
        moves: '3a4b 7f7e 4b5c 7h7f 5a6b 5i4h 6b7b 4h3h 7b8b 4i4h 7a7b 6i5h 6a6b 3i2h 5c4d 8i7g 9c9d 6f6e 4d4e 1g1f 1c1d',
        notes: {
          0: '△４二銀。後手は攻めに加わる銀を、真ん中へ送り始めました。',
          1: '▲７五歩。歩を先に進め、７六に飛車の場所を作ります。',
          3: '▲７六飛。石田流の形になりました。歩を後ろから支え、縦にも横にも動けます。６七の銀がこの飛車を守っています。',
          5: '▲４八玉。７筋も５筋も戦場になるので、玉は反対側へ移しておきます。',
          7: '▲３八玉。囲いの場所に着きました。ここへ金と銀を集めます。',
          9: '▲４八金。玉の横に金を寄せ、真ん中からの攻めに備えます。',
          11: '▲５八金上。金を二枚並べます。後手の飛車が向いている５七も守りました。',
          13: '▲２八銀。玉の反対側もふさぎます。金二枚が横に並ぶ、金無双という囲いの完成です。',
          14: '△４四銀。飛車の前が空き、５五の歩を銀と飛車で支えています。',
          15: '▲７七桂。攻めに桂を加える準備です。次の▲６五歩も支えます。その代わり、８八の角の道が止まりました。',
          17: '▲６五歩。６六が空き、飛車の力が横に５六まで届くようになりました。真ん中を守る駒が、銀と飛車の二枚になります。',
          18: '△４五銀。５六を狙う駒が増えました。後手は真ん中を破るつもりです。',
          19: '▲１六歩。攻め合いになる前に、玉の逃げ道を一つ作っておきます。',
        },
        notesEn: {
          0: '△4二銀. Gote sends a silver toward the center to join the attack.',
          1: '▲7五歩 moves the pawn ahead and makes room for the rook on 7f.',
          3: '▲7六飛 reaches the Ishida setup. The rook supports the pawn, moves freely up, down and sideways, and is guarded by the silver on 6g.',
          5: '▲4八玉. Both the seventh and fifth files will be battlefields, so the king moves to the other side.',
          7: '▲3八玉 reaches the castle square. Golds and a silver will gather here.',
          9: '▲4八金 puts a gold beside the king against an attack from the center.',
          11: '▲5八金上 lines up the two golds and guards 5g, where Gote’s rook is pointing.',
          13: '▲2八銀 closes the other side of the king. Two golds side by side: this castle is called Kin Muso.',
          14: '△4四銀 clears the rook’s file. Silver and rook now both support the pawn on 5e.',
          15: '▲7七桂 gets the knight ready to attack and supports ▲6五歩 next. In return it blocks the bishop on 8h.',
          17: '▲6五歩 empties 6f, so the rook’s power now runs sideways to 5f. Silver and rook both guard the center.',
          18: '△4五銀 adds another piece aimed at 5f. Gote wants to break through the center.',
          19: '▲1六歩 gives the king an escape square before both sides attack.',
        },
        asks: {
          3: '７筋の歩の後ろが空きました。歩を支えながら、縦にも横にも働く場所へ強い駒を出してください。',
          15: '７筋の攻めに、もう一枚加えたい場面です。まだ最初の場所にいる駒から選んでください。',
          17: '真ん中が狙われています。飛車の力が横に通るように、じゃまをしている自分の駒を進めてください。',
        },
        asksEn: {
          3: 'The square behind your seventh-file pawn is free. Bring a strong piece to where it supports the pawn and works in every direction.',
          15: 'You want one more piece in the seventh-file attack. Choose one that is still on its starting square.',
          17: 'Gote is aiming at the center. Let your rook see sideways by advancing the piece of yours that is in its way.',
        },
        comment: '駒組みが終わりました。真ん中は銀と飛車が守っています。すぐに７筋でぶつける手と、眠っている角を先に起こす手があります。',
        commentEn:
          'Both sides are set up, and Sente’s silver and rook guard the center. Sente can clash on the seventh file at once, or first wake up the sleeping bishop.',
        branches: [
          {
            kind: 'main',
            moves: '9g9f',
            notes: {
              0: '▲９六歩。９七を空け、桂に道をふさがれた角の新しい出口を作ります。',
            },
            notesEn: {
              0: '▲9六歩 frees 9g, a new way out for the bishop that the knight has blocked.',
            },
            asks: {
              0: '桂の後ろで、角が眠っています。桂は動かさずに、角の新しい出口を作ってください。',
            },
            asksEn: {
              0: 'Your bishop is asleep behind the knight. Without moving the knight, make a new way out for it.',
            },
            branches: [
              {
                kind: 'main',
                moves: '2a3c 8h9g',
                notes: {
                  0: '△３三桂。後手も桂を使いますが、２二の角の道を自分で止めました。',
                  1: '▲９七角。この斜めの道にいるのは自分の７五の歩だけです。その歩を交換すれば、５三まで力が届きます。',
                },
                notesEn: {
                  0: '△3三桂 develops Gote’s knight but shuts in its own bishop on 2b.',
                  1: '▲9七角. Only Sente’s own pawn on 7e stands on this diagonal. Trade that pawn, and the bishop reaches all the way to 5c.',
                },
                asks: {
                  1: '新しい出口ができました。７筋の歩を交換したとき、飛車と一緒に働き出す場所へ移してください。',
                },
                asksEn: {
                  1: 'The new exit is ready. Go where this piece will start working together with the rook once the seventh-file pawn is traded.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '2c2d 7e7d 7c7d 7f7d P*7c',
                    notes: {
                      0: '△２四歩。後手も角の出口を作ろうとしています。',
                      1: '▲７四歩。歩をぶつけます。この一枚が動くと、飛車の前と角の前が同時に開きます。',
                      2: '△同歩。取らなければ、次に▲７三歩成と飛び込まれます。',
                      3: '▲同飛。歩を取り返し、持ち駒の歩が一枚できました。角の力も５三まで通っています。',
                      4: '△７三歩。歩を打って、飛車を追い返しに来ました。',
                    },
                    notesEn: {
                      0: '△2四歩 tries to make a way out for Gote’s bishop too.',
                      1: '▲7四歩 makes contact. When this one pawn moves, the lines of the rook and the bishop open together.',
                      2: '△同歩 takes, because otherwise ▲7三歩成 comes next.',
                      3: '▲同飛 wins the pawn back and puts one in hand. The bishop now reaches 5c as well.',
                      4: '△7三歩 drops a pawn to chase the rook away.',
                    },
                    asks: {
                      1: '飛車と角の両方の前に、同じ自分の駒が一枚だけ残っています。二枚を同時に働かせてください。',
                      3: '歩を取られました。角を先に出しておいた効果も合わせて、攻めを前へ進めてください。',
                    },
                    asksEn: {
                      1: 'One and the same piece of yours stands in front of both the rook and the bishop. Wake up the two of them together.',
                      3: 'Your pawn was taken. Carry the attack forward, now that the bishop is ready to help.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '7d7f',
                        notes: {
                          0: '▲７六飛。元の場所へ戻ります。ここなら銀に守られ、横に５六も見張れます。前の歩は持ち駒に変わりました。',
                        },
                        notesEn: {
                          0: '▲7六飛 goes back to its post, where the silver guards it and it watches 5f sideways. The pawn in front of it is now a pawn in hand.',
                        },
                        asks: {
                          0: '歩を打たれて追われました。攻めの形を保ち、真ん中も守れる場所へ戻ってください。',
                        },
                        asksEn: {
                          0: 'A dropped pawn chases you. Go back to a square where you keep the attack and also guard the center.',
                        },
                        comment:
                          '桂を動かさずに、角を戦いに参加させました。飛車の前の歩も持ち駒になっています。次は▲９五歩と端でも歩をぶつけ、玉の横からの攻めを増やします。',
                        commentEn:
                          'Sente brought the bishop into the game without moving the knight, and the pawn in front of the rook is now in hand. Next, clash pawns on the edge too with ▲9五歩 and attack the king from the side as well.',
                      },
                      {
                        kind: 'deviation',
                        moves: '7d3d 4e3d',
                        punishNote: '▲３四飛と歩を取ると、△同銀と飛車を取られます。４五の銀は斜め後ろにも動けるので、この歩を守っていました。',
                        punishNoteEn:
                          'Grabbing the pawn with ▲3四飛 loses the rook to △同銀. A silver also moves diagonally backward, so the one on 4e was guarding it.',
                        notes: {
                          0: '▲３四飛。追われたついでに、横にある歩を取りました。',
                          1: '△同銀。前へ出ていた銀が一歩戻り、飛車を取りました。',
                        },
                        notesEn: {
                          0: '▲3四飛 takes a pawn along the rank while running away.',
                          1: '△同銀 steps back and takes the rook.',
                        },
                        comment: '前へ出た銀も、斜め後ろのマスは守っています。遠くの歩を取る前に、後ろ向きに動ける駒がいないかを確かめます。',
                        commentEn:
                          'Even an advanced silver guards the squares diagonally behind it. Before taking a distant pawn, look for pieces that can step backward.',
                      },
                    ],
                  },
                  {
                    kind: 'alt',
                    slip: [0, 2],
                    moves: '9d9e 9f9e 9a9e P*9f 9e9f 7f9f',
                    notes: {
                      0: '△９五歩は早すぎます。９七の角を狙いましたが、７六の飛車が端まで利いています。',
                      1: '▲同歩。まず取って、歩を持ち駒にします。',
                      2: '△同香も危険です。角には当たりますが、すぐ前をふさがれると香は逃げられません。',
                      3: '▲９六歩。手に入れた歩を、香のすぐ前に打ちます。香は後ろへ下がれない駒です。',
                      4: '△同香。ここでは後手は歩を取ってから香を渡す道を選びました。',
                      5: '▲同飛。７六の飛車が横へ動いて香を取りました。前へ浮いた飛車は端も守っています。',
                    },
                    notesEn: {
                      0: '△9五歩 is premature. Gote is after the bishop on 9g, but the rook on 7f covers the edge.',
                      1: '▲同歩 takes first and puts a pawn in hand.',
                      2: '△同香 attacks the bishop but puts the lance at risk. A block right in front would trap it.',
                      3: '▲9六歩 drops the new pawn right in front of the lance. A lance can never step back.',
                      4: '△同香. Here Gote takes the pawn before giving up the lance.',
                      5: '▲同飛. The rook on 7f slides sideways and takes the lance. A floating rook guards the edge too.',
                    },
                    asks: {
                      1: '端で歩がぶつかりました。角に届く前に、持ち駒を増やしながら応じてください。',
                      3: '角が香に狙われています。逆に香を狙うには？',
                      5: '香が飛び込んできました。端まで力が届いている駒を、横に探してください。',
                    },
                    asksEn: {
                      1: 'Pawns have met on the edge. Answer in a way that adds to your hand before they reach your bishop.',
                      3: 'The lance is attacking the bishop. How can Sente turn the tables?',
                      5: 'The lance has jumped in. Look sideways for a piece whose power reaches the edge.',
                    },
                    comment: '差し引き歩一枚で香を手に入れ、端も受け止めました。後手玉のすぐ隣の９筋が空いたので、次はそこから飛車で攻め込む狙いがあります。',
                    commentEn:
                      'Sente won a lance at the cost of one pawn and held the edge. The ninth file beside Gote’s king is now open, and the rook aims to attack down it.',
                  },
                ],
              },
              {
                kind: 'alt',
                slip: [0, 2, 4],
                moves: '5e5f 5g5f 4e5f 6g5f 5b5f 7f5f',
                notes: {
                  0: '△５六歩は急ぎすぎです。後手は歩、銀、飛車で攻めますが、先手も歩、銀、飛車で応じられます。',
                  1: '▲同歩。まず歩で取ります。後ろには銀と飛車が控えています。',
                  2: '△同銀と取り返すと、６七の銀に当たりますが、今度は後手の銀が取られます。',
                  3: '▲同銀。銀で取り返します。この銀が取られても、まだ飛車が残っています。',
                  4: '△同飛は７六の飛車の利きを見落とした手です。',
                  5: '▲同飛。７六の飛車が、空いた６六を通って横から取りました。▲６五歩と突いておいた効果です。',
                },
                notesEn: {
                  0: '△5六歩 comes too soon. Sente can match Gote’s pawn, silver and rook with the same three pieces.',
                  1: '▲同歩 takes with the pawn first. The silver and the rook are waiting behind it.',
                  2: '△同銀 attacks the silver on 6g, but Gote has just put a silver where Sente can take it.',
                  3: '▲同銀 takes back. Even if this silver falls, the rook is still there.',
                  4: '△同飛 overlooks the reach of the rook on 7f.',
                  5: '▲同飛. The rook on 7f slides sideways through the empty square 6f. That is what ▲6五歩 was for.',
                },
                asks: {
                  1: '真ん中で歩がぶつかりました。そこを守っている自分の駒を数え、いちばん安いものから応じてください。',
                  3: '銀が飛び込んできました。取り返したあと、さらに取られても続きがあるかを数えて応じてください。',
                  5: '相手の飛車が出てきました。先に歩を突いて空けた道を使うには？',
                },
                asksEn: {
                  1: 'Pawns have met in the center. Count your pieces that guard that square and answer with the cheapest one.',
                  3: 'A silver has jumped in. Count who can still take back after the next capture, then answer.',
                  5: 'Gote’s rook has come all the way in. What did the earlier pawn push make possible?',
                },
                comment: '最後に取ったのは先手で、飛車を丸ごと得しました。盤の飛車で真ん中を押さえたまま、もう一枚の飛車を後手陣へ打ち込む場所を探します。',
                commentEn:
                  'Sente captured last and is a whole rook ahead. Keep the first rook in the center and look for a place in Gote’s camp to drop the second one.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '7e7d',
            notes: {
              0: '▲７四歩。角を起こす前に、飛車の力だけで玉のすぐ隣の筋を攻めます。',
            },
            notesEn: {
              0: '▲7四歩 attacks the file beside the king at once, with the rook alone and the bishop still asleep.',
            },
            branches: [
              {
                kind: 'main',
                moves: '7c7d 7f7d P*7c 7d7f',
                notes: {
                  0: '△同歩。後手は歩を取りました。',
                  1: '▲同飛。飛車で取り返し、持ち駒の歩が一枚できました。',
                  2: '△７三歩。歩を打って、飛車を追い返しに来ました。',
                  3: '▲７六飛。元の場所へ戻ります。飛車が横に５六を見張るので、真ん中を破られる心配も減ります。',
                },
                notesEn: {
                  0: '△同歩 takes the pawn.',
                  1: '▲同飛 takes back and puts a pawn in hand.',
                  2: '△7三歩 drops a pawn to chase the rook away.',
                  3: '▲7六飛 goes back to its post. From there it watches 5f sideways, so the center is safer again.',
                },
                asks: {
                  1: '歩を取られました。後ろで待っていた駒に仕事をさせてください。',
                  3: '歩を打たれて追われました。次に狙われるのは真ん中です。そこも見張れる場所へ戻ってください。',
                },
                asksEn: {
                  1: 'Your pawn was taken. Let the piece waiting behind it do its job.',
                  3: 'A dropped pawn chases you, and the center will be attacked next. Go back to a square from which you also watch it.',
                },
                comment: '歩を交換して、飛車の前を軽くしました。まだ角が眠っているので、次は端の歩を突いて角の出口を作ります。',
                commentEn:
                  'The pawn trade has cleared the way in front of the rook. The bishop is still asleep, so next push the edge pawn and give it a way out.',
              },
              {
                kind: 'alt',
                slip: true,
                moves: '9d9e 7d7c+ 7b7c P*7d',
                notes: {
                  0: '△９五歩。後手は７筋を放っておき、端を進めました。',
                  1: '▲７三歩成。歩を成って玉に王手をかけます。取られても、渡すのは歩一枚です。',
                  2: '△同銀。王手は防ぎましたが、銀が玉の横から前へ引き出されました。',
                  3: '▲７四歩。飛車が守るマスへ歩を打ち直し、前へ出た銀に当てます。',
                },
                notesEn: {
                  0: '△9五歩 leaves the seventh file alone and plays on the edge.',
                  1: '▲7三歩成 promotes with check. Even if it is captured, it costs only a pawn.',
                  2: '△同銀 stops the check, but the silver has been pulled away from the king’s side.',
                  3: '▲7四歩 drops a new pawn against the silver, on a square the rook guards.',
                },
                asks: {
                  1: '後手は、ぶつけた歩に応じませんでした。歩一枚を渡すつもりで、玉の守りを崩してください。',
                  3: '守りの銀が前に引き出されました。戻られる前に、飛車の後押しがあるマスで攻めてください。',
                },
                asksEn: {
                  1: 'Gote did not answer the pawn clash. Spend one pawn to disturb the king’s defenders.',
                  3: 'A defending silver has been pulled forward. Attack it before it goes home, on a square your rook supports.',
                },
                comment: '７四の歩を銀で取ると、その後ろに飛車がいます。銀を逃がした場合も比べてみましょう。',
                commentEn: 'Behind the pawn on 7d sits a rook. Compare taking the pawn with moving the silver out of the way.',
                branches: [
                  ishidaKnight,
                  {
                    kind: 'alt',
                    slip: true,
                    moves: '7c7d 7f7d 6b7c',
                    notes: {
                      0: '△同銀は失敗。歩を取った銀を守る駒がありません。',
                      1: '▲同飛。銀を取り、玉の近くまで飛車が進みます。',
                      2: '△７三金。今度は金が飛車を追います。',
                    },
                    notesEn: {
                      0: '△同銀 is a mistake. Nothing guards the silver after it takes the pawn.',
                      1: '▲同飛 wins the silver and brings the rook close to the king.',
                      2: '△7三金 attacks the rook with the gold.',
                    },
                    asks: { 1: '後手は打った歩を銀で取りました。どの駒で攻めを続けますか。' },
                    asksEn: { 1: 'Gote took the dropped pawn. Which piece can keep the attack going?' },
                    branches: [
                      {
                        kind: 'main',
                        moves: '7d7f',
                        notes: { 0: '▲７六飛。金から離れて、５六にも横から利かせます。' },
                        notesEn: { 0: '▲7六飛 pulls clear of the gold and covers 5f from the side.' },
                        asks: { 0: '銀はもう持ち駒です。金に飛車を取られないようにするには？' },
                        asksEn: { 0: 'The silver is in hand. How can Sente keep the rook safe?' },
                        comment: '７四の歩を支えていた飛車が銀を取り、もとの７六へ戻れました。',
                        commentEn: 'The rook backed up the pawn on 7d, took the silver and got back to 7f safely.',
                      },
                      {
                        kind: 'alt',
                        moves: '7d7e',
                        notes: { 0: '▲７五飛も指せます。金から一つ離れ、６五の歩を横から守ります。' },
                        notesEn: { 0: '▲7五飛 also works. The rook steps out of reach and guards the pawn on 6e.' },
                        comment: '金が守るのは７四まで。７五なら、７筋に飛車を残したまま銀を持ち駒にできます。',
                        commentEn: 'The gold reaches 7d but cannot reach 7e. Sente keeps the rook on the seventh file with a silver in hand.',
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            kind: 'deviation',
            moves: '7g8e 8c8d 8e7c+ 6b7c',
            punishNote: '▲８五桂と急ぐと、△８四歩で桂に当てられます。桂は後ろへ戻れないので、歩一枚と引き換えに失います。',
            punishNoteEn: 'Rushing with ▲8五桂 lets △8四歩 attack the knight. A knight cannot go back, so it is lost for a single pawn.',
            notes: {
              0: '▲８五桂。７三を狙いましたが、一緒に攻める駒がまだいません。',
              1: '△８四歩。桂の正面へ歩を突きました。',
              2: '▲７三桂成。取られる前に飛び込みました。',
              3: '△同金。桂は取られ、後手の銀と玉はそのままです。',
            },
            notesEn: {
              0: '▲8五桂 aims at 7c, but no other piece is ready to attack with it.',
              1: '△8四歩 pushes a pawn right at the knight.',
              2: '▲7三桂成 dives in before it is captured.',
              3: '△同金 takes the knight, while Gote’s silver and king stay in place.',
            },
            comment: '桂は後戻りができません。飛車や角も同じ場所を狙えるようになってから跳ねると、取られても攻めが続きます。',
            commentEn: 'A knight never comes back. Let it jump when the rook or bishop aims at the same place, so the attack goes on even if it is taken.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: [0, 2],
        moves: '5e5f 5g5f 5b5f 6g5f',
        notes: {
          0: '△５六歩。銀の応援を待たずに、もうぶつけてきました。',
          1: '▲同歩。まず歩で取ります。後ろの銀が５六を守っています。',
          2: '△同飛。後手は歩を取り返したつもりです。',
          3: '▲同銀。６七へ上げておいた銀が、飛車をただで取りました。',
        },
        notesEn: {
          0: '△5六歩 clashes at once, without waiting for a silver to help.',
          1: '▲同歩 takes with the pawn first. The silver behind it guards 5f.',
          2: '△同飛 wants to win the pawn back.',
          3: '▲同銀. The silver that came up to 6g takes the rook for free.',
        },
        asks: {
          1: 'もう歩がぶつかりました。そのマスを守っている味方を確かめ、いちばん安い駒で応じてください。',
          3: '後手の大きな駒が前へ出てきました。用意しておいた守りの駒に仕事をさせてください。',
        },
        asksEn: {
          1: 'Pawns have met already. See which of your pieces guards that square and answer with the cheapest one.',
          3: 'Gote’s big piece has come forward. Let the defender you prepared do its job.',
        },
        comment: '早すぎる攻めは、守りが一枚あるだけで止まります。飛車を得したので、次は玉を囲ってから、落ち着いて攻めます。',
        commentEn: 'An attack that starts too early fails against a single defender. Sente is a rook ahead, so castle first and attack calmly after that.',
      },
    ],
  },
}
