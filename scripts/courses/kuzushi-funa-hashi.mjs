export default {
  id: 'kuzushi--funa-hashi',
  title: '舟囲い崩し：桂打ちで玉と角を同時に狙う',
  titleEn: 'Breaking the Boat Castle: A Knight Drop Forks King and Bishop',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '舟囲いの守備位置を題材にアプリ用の練習局面と手順を独自に作成。合法手・王手・駒の収支はやねうら王（https://github.com/yaneurao/YaneuraOu）のエンジンと局面再生で検証し、解説は書き下ろし。',
  startSfen: 'ln1gkgsnl/5r1b1/ppp1ppppp/3ps4/2P6/3P5/PP2PPPPP/1BSKG2R1/L2G2SNL w n 1',
  goalFormation:
    '後手は桂一枚で先手の角を取り、その角を３四に据えた。飛車６二、銀６五、角３四がそろって６筋と先手玉のまわりを狙う。先手玉は８八で、下の段の金は６九に残る。詰みではなく、駒得のまま攻め駒がそろった局面。',
  goalLabel: '角を得て、飛車・銀・角を６筋へ向ける',
  ideas: [
    {
      ja: '相手の歩が前へ進んだ筋では、その歩の後ろのマスに桂を打てないか考えます。歩は後ろに戻れないので、一番安い駒で追い払われる心配がありません。',
      en: 'When one of their pawns has moved far ahead, think about dropping a knight behind it. Pawns never go back, so their cheapest piece cannot drive the knight away.',
    },
    {
      ja: '持ち桂があるときは、玉から桂の利きを逆にたどって、もう一枚狙えるマスを探します。王手なら玉が先に動くしかなく、もう一方の駒は助かりません。',
      en: 'With a knight in hand, trace the knight’s jump backward from the king and look for a square that hits a second piece. Check forces the king to answer, so the other piece cannot be saved.',
    },
    {
      ja: '両取りがかかったら、ほかの手を指す前に大きいほうを取ります。一手待つと、相手は桂を取るか、狙われた駒を逃がすかを選べてしまいます。',
      en: 'Once your fork is on the board, take the bigger piece before you do anything else. If you wait one move, they get to capture the knight or save the piece you were after.',
    },
    {
      ja: '駒を得したら、すぐ王手を探すより、飛車と角と銀を同じ場所へ向けます。攻め駒が三枚そろってから歩をぶつけると、相手は守る駒が足りなくなります。',
      en: 'After winning a piece, do not rush to give checks. Point your rook, bishop and silver at the same area first, then push a pawn there. Against three attackers they often run short of defenders.',
    },
  ],
  goalSfen: 'ln1gkgsnl/3r3b1/ppp1ppppp/6b2/2Ps5/5P3/PPS1P1PPP/1K1G3R1/L2G2SNL b NPp 1',
  rootComment:
    '舟囲いは、玉のすぐ近くに角が残りやすい囲いです。後手の持ち駒は桂一枚。この桂で玉と角を同時に狙い、角を手に入れます。先手の７筋の歩が前へ出て、その後ろが空いていることに注目してください。',
  rootCommentEn:
    'In a Boat Castle the bishop often stays right beside the king. Gote has one knight in hand. Use it to hit the king and the bishop together and win the bishop. Notice that Sente’s seventh-file pawn has run ahead and left a gap behind it.',
  line: {
    moves: '',
    branches: [
      {
        kind: 'main',
        moves: 'N*7f',
        asks: {
          0: '持ち駒を打って、王手しながら角も狙えます。歩に取られない場所を探してください。',
        },
        asksEn: {
          0: 'One drop from your hand can check the king and attack the bishop together. Find a square where no pawn can take it.',
        },
        notes: {
          0: '△７六桂で、６八の玉と８八の角を同時に狙います。先手の歩はもう７五まで進んでいるので、この桂を歩で取れません。',
        },
        notesEn: {
          0: '△7六桂 attacks the king on 6h and the bishop on 8h at once. Sente’s pawn has already gone to 7e, so no pawn can take the knight.',
        },
        branches: [
          {
            kind: 'main',
            moves: '6h7g',
            notes: {
              0: '▲７七玉は王手をかわしながら桂に近づく手です。次に桂を取るつもりですが、角を逃がす時間はありません。',
            },
            notesEn: {
              0: '▲7七玉 leaves the check and steps up to the knight, hoping to take it next. There is no time left to save the bishop.',
            },
            branches: [
              {
                kind: 'main',
                moves: '7f8h+ 7g8h',
                asks: {
                  0: '玉が逃げながら桂に当たってきました。取られる前に、もう一つの狙いを実行してください。',
                },
                asksEn: {
                  0: 'The king escaped and now attacks your knight. Carry out the second threat before the knight is lost.',
                },
                notes: {
                  0: '△８八桂成で角を取ります。王手で玉が先に動いたので、角は逃げられませんでした。',
                  1: '▲同玉で桂は取り返されましたが、桂一枚で角を手に入れました。先手玉は、守りの金から離れた８八へ出ています。',
                },
                notesEn: {
                  0: '△8八桂成 takes the bishop. The king had to answer the check first, so the bishop could not run.',
                  1: '▲同玉 takes the knight back, but Gote has won a bishop for it. The king now stands on 8h, away from its golds.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: 'B*4e 7h7g 4b6b 4g4f',
                    asks: {
                      0: '手に入れた駒を使います。玉の隣にいる銀を、離れた場所から狙ってください。',
                      2: '銀がいなくなり、６筋の奥が見えてきました。いちばん強い駒を、その筋へ向けてください。',
                    },
                    asksEn: {
                      0: 'Put the piece you won to work. Aim at the silver beside the king from a distance.',
                      2: 'The silver has moved and the sixth file is thinner. Point your strongest piece down that file.',
                    },
                    notes: {
                      0: '△４五角と打ちます。角は５六、６七を通って、玉の隣の７八の銀まで届きます。',
                      1: '▲７七銀で角の狙いから外れました。その代わり、７八と６七を守る駒が減っています。',
                      2: '△６二飛で飛車を６筋へ回します。６筋の歩を交換して道が開けば、角と飛車の両方が６七のマスに届きます。',
                      3: '▲４六歩は、次に▲４五歩と角を取る狙いです。攻めを続ける前に、この角を見ておきます。',
                    },
                    notesEn: {
                      0: '△4五角 looks through 5f and 6g at the silver on 7h, right beside the king.',
                      1: '▲7七銀 steps out of the bishop’s line, but it leaves 7h and 6g with fewer guards.',
                      2: '△6二飛 brings the rook to the sixth file. Once the pawns there are traded and the way is open, rook and bishop will both reach 6g.',
                      3: '▲4六歩 threatens to take the bishop with ▲4五歩. Gote has to look after the bishop before attacking.',
                    },
                    branches: [
                      {
                        kind: 'main',
                        moves: '4e3d',
                        asks: {
                          0: '次に歩で取られそうな駒があります。玉のほうへの狙いを保ったまま、安全にしてください。',
                        },
                        asksEn: {
                          0: 'A pawn is about to take one of your pieces. Make it safe without giving up its aim toward the king.',
                        },
                        notes: {
                          0: '△３四角と一つ引きます。同じ斜めの線の上なので、６七と７八への狙いは残ります。',
                        },
                        notesEn: {
                          0: '△3四角 steps back along the same diagonal, so the bishop is safe and still aims at 6g and 7h.',
                        },
                        branches: [
                          {
                            kind: 'main',
                            moves: '5h6h 6d6e 6f6e 5d6e',
                            asks: {
                              1: '飛車と角の用意ができました。いちばん安い駒をぶつけて、玉の近くの筋を開いてください。',
                              3: '歩が前へ釣り出されました。取り返しながら、三枚目の攻め駒を前へ出してください。',
                            },
                            asksEn: {
                              1: 'Your rook and bishop are ready. Use your cheapest piece to open the file near the king.',
                              3: 'The pawn has been drawn forward. Take it back and bring a third attacker with you.',
                            },
                            notes: {
                              0: '▲６八金寄は、狙われている６七に守りを足す手です。',
                              1: '△６五歩と歩をぶつけます。取られれば、６二の飛車の前から自分の歩がいなくなります。',
                              2: '▲同歩と取りました。６筋を守っていた歩が前へ出て、６六が空いています。',
                              3: '△同銀で、飛車、角、銀の三枚が玉の近くを向きました。',
                            },
                            notesEn: {
                              0: '▲6八金 adds a guard to 6g, the square under attack.',
                              1: '△6五歩 offers a pawn. If Sente takes it, Gote’s own pawn no longer stands in front of the rook on 6b.',
                              2: '▲同歩 takes. The pawn that covered the file has come forward, and 6f is empty.',
                              3: '△同銀 takes back. Rook, bishop and silver now all point toward the king.',
                            },
                            comment:
                              '桂一枚が角になり、攻め駒が三枚そろいました。まだ詰みはありません。次は手に入れた歩を６筋へ打って守りの形を崩すか、角を狙う４筋の歩に気をつけながら駒を足します。',
                            commentEn:
                              'One knight became a bishop, and three attackers are in place. There is no mate yet. Next, use the pawn in hand on the sixth file to loosen the defense, and keep an eye on the fourth-file pawn that chases the bishop.',
                          },
                          {
                            kind: 'alt',
                            moves: '5h6g 3d6g+ 6i6h 6g3d',
                            asks: {
                              1: '金が前へ出ました。その金を取り返せる駒が先手にあるか、確かめてください。',
                              3: '深く入った駒が金に狙われました。得した分を守ってください。',
                            },
                            asksEn: {
                              1: 'The gold stepped forward. Check whether any Sente piece could recapture there.',
                              3: 'A gold now attacks the piece you sent in. Keep what you have won.',
                            },
                            notes: {
                              0: '▲６七金は、狙われたマスに自分から入ってしまう手です。この金を守る駒はありません。',
                              1: '△６七角成で金をただで取ります。角は馬（成った角）になり、縦と横にも一マス動けます。',
                              2: '▲６八金で馬を追ってきました。',
                              3: '△３四馬と戻ります。金を得して、馬も無事です。３四なら自分の陣地も守れます。',
                            },
                            notesEn: {
                              0: '▲6七金 walks into the square under attack, and nothing protects the gold there.',
                              1: '△6七角成 takes the gold for free. The bishop becomes a horse, a promoted bishop that can also step one square straight.',
                              2: '▲6八金 chases the horse.',
                              3: '△3四馬 goes home. Gote has won a gold and kept the horse, which also helps to defend from 3d.',
                            },
                            comment: '後手は角に続いて金も得しました。次は６筋の歩を突いて、薄くなった玉のまわりを攻めます。',
                            commentEn: 'Gote has won a gold on top of the bishop. Next, push the sixth-file pawn and attack the thin cover around the king.',
                          },
                        ],
                      },
                      {
                        kind: 'deviation',
                        moves: '6d6e 4f4e',
                        punishNote: '△６五歩と攻めを急ぐと、▲４五歩で角をただで取られます。攻める前に、相手の歩が何に当たっているかを見ます。',
                        punishNoteEn:
                          'Rushing with △6五歩 lets ▲4五歩 take the bishop for nothing. Before attacking, check what the last pawn move is threatening.',
                        notes: {
                          1: '▲４五歩で角が取られました。せっかくの得が、歩一枚に取り返されています。',
                        },
                        notesEn: {
                          1: '▲4五歩 takes the bishop. A single pawn has undone the gain.',
                        },
                        comment: '角を逃がしてからでも６筋の攻めは間に合います。急がないほうが得です。',
                        commentEn: 'The sixth-file attack can wait one move while the bishop gets to safety.',
                      },
                    ],
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '3c3d 7g7f',
                punishNote: '△３四歩と別の手を指すと、▲７六玉で桂を取られます。両取り（二枚を同時に狙う手）は、すぐに取らないと消えます。',
                punishNoteEn:
                  'Playing elsewhere with △3四歩 lets ▲7六玉 take the knight. A fork, an attack on two pieces at once, is gone if you do not collect right away.',
                notes: {
                  1: '▲７六玉で桂がなくなり、角も助かりました。',
                },
                notesEn: {
                  1: '▲7六玉 removes the knight, and the bishop is saved too.',
                },
                comment: '角を取れるはずが、桂を渡しただけになりました。両取りの次の一手は、取る手です。',
                commentEn: 'Gote could have won a bishop and lost a knight instead. After a fork, the next move is the capture.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '6h6g 7f8h+ 7h7g 8h9i 6g7h 9i9h',
            asks: {
              1: '玉が前へ出て桂に当ててきました。慌てずに、値段の高い駒を取ってください。',
              3: '成った桂を取り返せる駒は近くにいません。もう一枚、もらってください。',
            },
            asksEn: {
              1: 'The king came forward and attacks your knight. Stay calm and take the most valuable piece.',
              3: 'Nothing nearby can take your promoted knight. Help yourself to one more piece.',
            },
            notes: {
              0: '▲６七玉は、桂を取ろうと前へ出る手です。でも８八の角からは離れてしまいました。',
              1: '△８八桂成で角を取ります。玉が離れたので、今度は取り返されません。',
              2: '▲７七銀と、銀も成桂（成った桂。金と同じ動き）から逃げました。',
              3: '△９九成桂で香も取ります。',
              4: '▲７八玉と戻って、成桂に近づこうとします。',
              5: '△９八成桂と歩いて逃げ、次に９七の歩も狙います。',
            },
            notesEn: {
              0: '▲6七玉 steps forward to take the knight, but it leaves the bishop on 8h behind.',
              1: '△8八桂成 takes the bishop. The king is too far away to recapture this time.',
              2: '▲7七銀 saves the silver from the promoted knight, which now moves like a gold.',
              3: '△9九成桂 takes the lance too.',
              4: '▲7八玉 comes back toward the promoted knight.',
              5: '△9八成桂 steps away and looks at the pawn on 9g next.',
            },
            comment: '後手は角と香を得て、桂もまだ盤の上にいます。次は角道を開け、持ち駒の角と香の使い場所を探します。',
            commentEn:
              'Gote has won a bishop and a lance, and the knight is still on the board. Next, open the other bishop’s diagonal and find good squares for the pieces in hand.',
          },
          {
            kind: 'alt',
            moves: '6h5i 7f8h+ 7h7g 8h9i 2g2f 9i9h',
            asks: {
              1: '玉は遠くへ逃げました。残された駒は、もう誰も守っていません。',
              3: '今度は銀に逃げられました。成った桂のそばに、まだ取れる駒があります。',
            },
            asksEn: {
              1: 'The king ran far away. Nobody is guarding the piece it left behind.',
              3: 'The silver got away. There is still something to take next to your promoted knight.',
            },
            notes: {
              0: '▲５九玉は、戦いの場所から離れて安全にしたい手です。代わりに角を見捨てました。',
              1: '△８八桂成で角を取ります。玉が離れたので、取り返す駒がありません。',
              2: '▲７七銀で、銀だけは助けました。',
              3: '△９九成桂で香も取り、駒得を広げます。',
              4: '▲２六歩と、先手は飛車の攻めに望みをかけます。',
              5: '△９八成桂で歩にも近づきます。９七の歩が次の標的です。',
            },
            notesEn: {
              0: '▲5九玉 runs from the fight to be safe, but gives up the bishop.',
              1: '△8八桂成 takes the bishop. With the king gone, nothing can recapture.',
              2: '▲7七銀 saves the silver, at least.',
              3: '△9九成桂 takes the lance and adds to the profit.',
              4: '▲2六歩 pins Sente’s hopes on a rook attack.',
              5: '△9八成桂 moves next to the pawn on 9g, the next target.',
            },
            comment: '後手は角と香の得です。次は３筋の歩を突いて角道を開け、先手の飛車の攻めに備えます。',
            commentEn: 'Gote is ahead by a bishop and a lance. Next, push the third-file pawn to open the bishop and prepare for Sente’s rook attack.',
          },
          {
            kind: 'alt',
            moves: '6h7i 7f8h+ 7i8h 3c3d 7h7g 4b6b',
            asks: {
              1: '玉は角の隣に残り、取り返す用意をしています。それでも得になる手を選んでください。',
              5: '自分の角道が開きました。もう一枚の大駒も、同じ場所へ向けてください。',
            },
            asksEn: {
              1: 'The king stays beside the bishop, ready to recapture. Choose the move that still gains.',
              5: 'Your bishop’s diagonal is open. Point your other big piece at the same area.',
            },
            notes: {
              0: '▲７九玉は、角のそばに残って守る逃げ方です。',
              1: '△８八桂成で角を取ります。守られていても、桂と角の交換なら得です。',
              2: '▲同玉で、７七へ逃げたときと同じ形になりました。',
              3: '△３四歩で、２二の角の通り道を開けます。角は６六の歩まで届きます。',
              4: '▲７七銀で６六の歩を守りました。',
              5: '△６二飛で、飛車も６筋へ回ります。次に６筋の歩を突いて戦います。',
            },
            notesEn: {
              0: '▲7九玉 stays next to the bishop to guard it.',
              1: '△8八桂成 takes the bishop. It is guarded, but a knight for a bishop is still a good trade.',
              2: '▲同玉 reaches the same position as when the king ran to 7g.',
              3: '△3四歩 opens the way for the bishop on 2b, which now reaches the pawn on 6f.',
              4: '▲7七銀 guards the pawn on 6f.',
              5: '△6二飛 brings the rook to the sixth file. Pushing the pawn there comes next.',
            },
            comment: '桂と角の交換で後手の得です。角はまだ持ち駒なので、６筋の歩をぶつけながら打つ場所を選べます。',
            commentEn: 'Gote has a bishop for a knight and still holds it in hand. Open the sixth file, then choose where to drop it.',
          },
        ],
      },
      {
        kind: 'deviation',
        moves: 'N*5f 5g5f',
        punishNote: '△５六桂も王手ですが、▲同歩とただで取られます。桂を打つ前に、すぐ前の歩が取れる位置にいないかを見ます。',
        punishNoteEn: '△5六桂 is also check, but ▲同歩 takes it for free. Before you drop a knight, look for a pawn that can capture it.',
        notes: {
          1: '▲同歩で桂がなくなりました。角も玉も無事で、先手は何も困っていません。',
        },
        notesEn: {
          1: '▲同歩 removes the knight. The bishop and king are safe, and Sente has no worries.',
        },
        comment: '王手ができても、桂を取られるだけなら損です。歩が通り過ぎた筋のほうを探しましょう。',
        commentEn: 'A check that loses the knight gains nothing. Look for the file where the pawn has already gone past.',
      },
    ],
  },
}
