export default {
  id: 'shikenbisha-vs-funa-kyusen--2',
  title: '四間飛車対舟囲い急戦：銀の進出で開く角道',
  titleEn: 'Fourth-File Rook vs Boat Quick Attack: The Open Bishop Diagonal',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'funa-kyusen',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '四間飛車と舟囲い急戦の基本形をもとに、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。７筋と６筋の接点はエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手は角を交換し、相手の攻めの足場だった７五の歩を払う。桂７七と銀７六で相手の銀を５四へ追い返し、飛車６八の前の筋も開いた。後手の玉は角の交換で２二へ引き出されている。',
  goalLabel: '出てきた銀を５四へ追い返す',
  ideas: [
    {
      ja: '相手の銀と歩が、どちらも自分の角の頭の前へ利いてきたら、次の仕掛けはそこです。ぶつかる前に、角の後ろへ金を一枚寄せて、取り返す駒を増やします。',
      en: 'When their silver and pawn both point at the square in front of your bishop, the break will come there. Before contact, bring a gold behind the bishop so that you have one more recapture.',
    },
    {
      ja: '角の交換と歩の取り返しの両方ができるときは、王手になる交換を先にします。玉が囲いから出てきたうえに、歩はその後でも取れます。',
      en: 'When you can either trade bishops or retake a pawn, choose the one that gives check first. The king is pulled out of its castle, and the pawn can still be taken afterwards.',
    },
    {
      ja: '攻めの銀が一枚だけ前に出てきたら、追いかけるより、支えになっている歩を取ります。進む先に自分の歩や銀が利いていれば、銀は前へ行けなくなります。',
      en: 'When one attacking silver has come far forward, do not chase it; remove the pawn it relies on. If your pawns and silvers cover the squares ahead, the silver has nowhere to go.',
    },
  ],
  goalSfen: 'ln3gsnl/1r2g2k1/p2p1p1pp/4s1p2/1pP1p4/2S6/PPN1PPPPP/2GRG1SK1/L6NL w BPbp 1',
  rootComment:
    '相手は玉を小さく囲う「舟囲い」から、銀を前へ出して７筋を攻めてきます。守ってばかりだと押されてしまいます。先手は６五の歩で角の道を開き、銀と角を同時に困らせます。角を交換してから攻めの足場の歩を取り、最後は前に出すぎた銀を追い返します。',
  rootCommentEn:
    'From the small Boat Castle, Gote sends a silver forward and attacks on the seventh file. Only defending would mean being pushed back. Sente opens the bishop line with a pawn push to 6e, which troubles the silver and the bishop at once. After trading bishops, Sente takes the pawn Gote’s attack stands on and drives the silver back.',
  line: {
    moves: '7g7f 3c3d 6g6f 8c8d 7i7h 8d8e 8h7g 7a6b 2h6h 5a4b 5i4h 4b3b 4h3h 5c5d 3h2h 6a5b 3i3h 6b5c 7h6g 5c6d 6i7h 7c7d 4i5h 7d7e',
    notes: {
      0: '▲７六歩。角の斜めの道を開けます。後でこの道を使った反撃が決め手になります。',
      2: '▲６六歩で角道を閉じます。この歩は、後で角道を開くための手段にもなります。',
      4: '▲７八銀は、角が７七へ上がったときの支えになります。',
      6: '▲７七角で８六を守ります。後手の飛車が歩を取りに来れば、角で取り返せます。',
      8: '▲６八飛で６六の歩を支えます。歩が進めば、飛車もその後ろから働きます。',
      10: '▲４八玉。飛車がいなくなった右側へ、玉を動かします。',
      11: '△３二玉。後手は囲いを簡単に済ませ、銀を攻めに使います。',
      12: '▲３八玉。相手の攻めは左に来るので、一歩でも遠くへ離れます。',
      14: '▲２八玉で、７筋の攻めから遠い位置に玉を置きます。',
      16: '▲３八銀で美濃の形を作り、左側で駒を交換しても玉が耐えられるようにします。',
      18: '▲６七銀で６六と７六に利かせました。後手の銀が出てくる前に、狙われる歩を守ります。',
      19: '△６四銀は７五と６五に利き、△７五歩の仕掛けを支える位置です。',
      20: '▲７八金で７七と６七を後ろから守ります。角を交換されても、取り返す駒が増えました。',
      22: '▲５八金でもう一枚の金を玉へ寄せ、横の守りを補います。',
      23: '△７五歩が急戦の仕掛けです。▲同歩なら△同銀と、銀が調子よく出てきます。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s diagonal. The counterattack later in this course runs along it.',
      2: '▲6六歩 closes the diagonal. Later this same pawn can reopen it.',
      4: '▲7八銀 will support the bishop once it goes to 7g.',
      6: '▲7七角 guards 8f, so the bishop can recapture if the rook takes a pawn there.',
      8: '▲6八飛 supports the pawn on 6f and will back it when it advances.',
      10: '▲4八玉 moves the king to the right, the side the rook has left.',
      11: '△3二玉 keeps the castle simple so that the silver can join the attack.',
      12: '▲3八玉. Gote will attack on the left, so every step away helps.',
      14: '▲2八玉 places the king far from the seventh-file attack.',
      16: '▲3八銀 forms the Mino, preparing the king for exchanges on the left.',
      18: '▲6七銀 covers 6f and 7f, protecting the targets before Gote’s silver arrives.',
      19: '△6四銀 covers 7e and 6e and supports a break with △7五歩.',
      20: '▲7八金 guards 7g and 6g from behind and adds another recapture if the bishops are traded.',
      22: '▲5八金 moves the other gold toward the king to strengthen its side.',
      23: '△7五歩 starts the attack. After ▲同歩 △同銀 the silver would advance with tempo.',
    },
    asks: {
      6: '８筋の歩が伸びてきました。角を使って歩の交換を受ける手はどれですか？',
      18: '後手の銀が前へ出てきました。６筋と７筋の歩をまとめて守る銀の使い方はどれですか？',
      20: '攻めは７筋に来そうです。角と銀を後ろから支えられるように、金を寄せる手はどれですか？',
    },
    asksEn: {
      6: 'The eighth-file pawn has advanced. Which bishop move prepares for a trade there?',
      18: 'Gote’s silver is on its way. How can your silver protect the sixth- and seventh-file pawns together?',
      20: 'The attack is likely to come on the seventh file. Which gold move supports the bishop and silver from behind?',
    },
    branches: [
      {
        kind: 'main',
        moves: '6f6e',
        notes: {
          0: '▲６五歩は６四の銀に当たり、同時に７七の角から２二まで斜線を通します。後手は両方には応じにくくなりました。',
        },
        notesEn: {
          0: '▲6五歩 attacks the silver on 6d and opens the line from 7g to 2b. Gote now has two problems at once.',
        },
        asks: {
          0: '取ると相手の銀が前へ出てきます。取らずに、相手の銀と角を同時に困らせる手はありませんか？',
        },
        asksEn: {
          0: 'If you take, Gote’s silver comes forward. Is there a move that troubles the silver and the bishop at the same time instead?',
        },
        branches: [
          {
            kind: 'main',
            moves: '6d6e',
            notes: {
              0: '△同銀と歩を取りましたが、銀の後ろに歩の支えはありません。',
            },
            notesEn: {
              0: '△同銀 takes the pawn, but the silver now has no pawn supporting it.',
            },
            branches: [
              {
                kind: 'main',
                moves: '7g2b+ 3b2b 7f7e',
                notes: {
                  0: '▲２二角成は王手です。先に交換したので、後手の玉は囲いから引き出されます。',
                  1: '△同玉で取り返し、双方が角を持ちました。玉は２二へ動いています。',
                  2: '▲７五歩で拠点の歩を取りました。６五の銀は７六へも５六へも進みにくく、先手は落ち着いて次の手を選べます。',
                },
                notesEn: {
                  0: '▲2二角成 is check. Trading first draws Gote’s king out of its castle.',
                  1: '△同玉 recaptures. Each side holds a bishop, and the king has moved to 2b.',
                  2: '▲7五歩 removes the key pawn. The silver on 6e cannot safely step to 7f or 5f, so Sente can choose the next plan calmly.',
                },
                asks: {
                  0: '後手の銀が歩を取りました。取られた歩の仕返しより先に、済ませておきたい交換はありませんか？',
                  2: '角の交換が済みました。後手の銀が前へ進むときに頼りにしている駒はどれですか？',
                },
                asksEn: {
                  0: 'Gote’s silver took a pawn. Is there a trade you should make first, before you go after pawns?',
                  2: 'The bishops are off. Which piece does Gote’s silver rely on to go further?',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '5d5e 8i7g 6e5d 6g7f',
                    notes: {
                      0: '△５五歩。銀が下がる場所を作り、中央も広げました。',
                      1: '▲７七桂。６五の銀に当てて、これ以上そこにいられないようにします。',
                      2: '△５四銀と引きました。攻めの主役が、来た道を戻っています。',
                      3: '▲７六銀。７五の歩を守りながら前へ出ました。６七が空いて、飛車の道も６三まで通ります。',
                    },
                    notesEn: {
                      0: '△5五歩 makes room for the silver to go back and gains space in the center.',
                      1: '▲7七桂 attacks the silver on 6e, so it cannot stay there.',
                      2: '△5四銀 goes back. The star of Gote’s attack is walking home.',
                      3: '▲7六銀 steps up and protects the pawn on 7e. It also clears 6g, so the rook sees down the file to 6c.',
                    },
                    asks: {
                      1: '相手の銀が自分の陣地の近くに居座っています。まだ動いていない駒で追い返してください。',
                      3: '相手の銀が下がりました。取った７五の歩を守りながら、飛車の前も開ける手を探してください。',
                    },
                    asksEn: {
                      1: 'Gote’s silver has settled near your camp. Drive it away with a piece that has not moved yet.',
                      3: 'The silver is gone. Look for a move that protects the pawn on 7e and also opens the road for your rook.',
                    },
                    comment: '急いで攻めてきた銀を追い返し、銀、桂、飛車が前を向きました。次は８筋の歩の交換に注意しながら、持っている角を打つ場所を探します。',
                    commentEn:
                      'Sente drove the attacking silver back, and silver, knight and rook now face forward. Next, watch for a pawn trade on the eighth file and look for a good square to drop the bishop.',
                  },
                  {
                    kind: 'alt',
                    moves: '6e7f 6g7f B*4d B*6f 4d6f 6h6f',
                    notes: {
                      0: '△７六銀。前へ進んで６七の銀に当てましたが、その銀から取られる場所です。',
                      1: '▲同銀で銀を得しました。６七が空いて、飛車の利きも６三まで通ります。',
                      2: '△４四角と打ち、斜めの先にある９九の香を狙います。',
                      3: '▲６六角と打って道をふさぎます。後ろの飛車がこの角を守っています。',
                      4: '△同角と交換してきました。',
                      5: '▲同飛。飛車が前に出て、守りと攻めの両方に働きます。',
                    },
                    notesEn: {
                      0: '△7六銀 goes on and attacks the silver on 6g, but that same silver can take it.',
                      1: '▲同銀 wins a silver. It also clears 6g, so the rook sees down the file to 6c.',
                      2: '△4四角 is dropped to aim at the lance on 9i.',
                      3: '▲6六角 blocks the road. The rook behind it protects this bishop.',
                      4: '△同角 trades bishops.',
                      5: '▲同飛. The rook comes forward and works for both defense and attack.',
                    },
                    asks: {
                      1: '相手の銀が目の前に飛び込んできました。その升に届く駒はどれですか？',
                      3: '相手の角の長い道が、自分の陣地の隅まで届いています。守りのある場所でふさいでください。',
                      5: '用意していた駒で取り返してください。',
                    },
                    asksEn: {
                      1: 'Gote’s silver has jumped in right in front of you. Which of your pieces reaches its square?',
                      3: 'Gote’s bishop sees all the way into your corner. Block it on a square you have protected.',
                      5: 'Recapture with the piece you had ready.',
                    },
                    comment: '銀を一枚得したまま、相手の角の狙いも消しました。次は、持っている角と銀を使って相手の玉に近づきます。',
                    commentEn: 'Sente is a silver ahead and has removed the bishop’s threat. Next, use the bishop and silver in hand to approach Gote’s king.',
                  },
                  {
                    kind: 'alt',
                    moves: '6e5f 5g5f 8e8f 8g8f 8b8f B*7g 2b3b 7g8f',
                    notes: {
                      0: '△５六銀。中央へもぐり込む狙いですが、歩の目の前です。',
                      1: '▲同歩で銀を取りました。一番安い駒で取り、６七の銀は守りに残しました。',
                      2: '△８六歩。銀を失ったので、飛車で突破しようと急いでいます。',
                      3: '▲同歩と取り、相手の飛車を呼び込みます。',
                      4: '△同飛。次に８七で成る狙いです。',
                      5: '▲７七角と打ちます。玉への王手で、同時に８六の飛車にも当たっています。',
                      6: '△３二玉と逃げます。王手なので、飛車を助ける時間がありません。',
                      7: '▲同角で飛車を取りました。角を先に交換して、玉を引き出しておいた効果です。',
                    },
                    notesEn: {
                      0: '△5六銀 tries to slip into the center, but it lands right in front of a pawn.',
                      1: '▲同歩 takes with the cheapest piece and leaves the silver on 6g to defend.',
                      2: '△8六歩. A silver down, Gote hurries to break through with the rook.',
                      3: '▲同歩 takes and lets the rook come.',
                      4: '△同飛 plans to promote on 8g.',
                      5: '▲7七角 is dropped with check, and it attacks the rook on 8f at the same time.',
                      6: '△3二玉 has to answer the check, so there is no time to save the rook.',
                      7: '▲同角 takes the rook. This worked because the early bishop trade pulled the king out.',
                    },
                    asks: {
                      1: '銀でも歩でも取れます。守りの形が崩れないのはどちらですか？',
                      5: '相手の飛車が前に出て、玉は２二に引き出されています。二つを一度に狙える升はありませんか？',
                      7: '王手はかわされました。もう一つの狙いが残っています。',
                    },
                    asksEn: {
                      1: 'A silver or a pawn can take. Which one leaves your defense intact?',
                      5: 'Gote’s rook has come forward and the king was drawn out to 2b. Is there a square that hits both at once?',
                      7: 'The check is over, but your other target is still there.',
                    },
                    comment: '銀と飛車を取りました。玉と飛車を角で同時に狙うこの形を「王手飛車取り」といいます。次は飛車を相手の陣地に打って攻めます。',
                    commentEn:
                      'Sente has won a silver and a rook. Hitting king and rook with one bishop is a fork worth remembering. Next, drop the rook in Gote’s camp and attack.',
                  },
                ],
              },
              {
                kind: 'deviation',
                moves: '7f7e 5d5e 1g1f P*7f 7g8h',
                notes: {
                  0: '▲７五歩。取れる歩を先に取りましたが、角の交換を後回しにしました。',
                  1: '△５五歩。角の通り道が、この一手で閉じました。',
                  2: '▲１六歩と玉の逃げ道を作りますが、角はもう働いていません。',
                  3: '△７六歩。角の頭に歩を打たれました。',
                  4: '▲８八角と引くしかなく、角が隅に押し込まれました。',
                },
                notesEn: {
                  0: '▲7五歩 takes the pawn first and puts off the bishop trade.',
                  1: '△5五歩. This one move closes the bishop’s road.',
                  2: '▲1六歩 makes an escape square for the king, but the bishop has no work left.',
                  3: '△7六歩 drops a pawn right in front of the bishop.',
                  4: '▲8八角 has to go back, and the bishop is pushed into the corner.',
                },
                punishNote: '先に歩を取ると、△５五歩で角の道をふさがれます。王手で交換する機会が消え、△７六歩と打たれて角が隅へ追われます。',
                punishNoteEn:
                  'If Sente takes the pawn first, △5五歩 closes the bishop’s road. The trade with check is gone, and a pawn dropped on 7f chases the bishop into the corner.',
                comment: '角は隅に閉じ込められ、相手の銀は前に残りました。王手になる交換は、道が開いているうちに先に済ませます。',
                commentEn: 'The bishop is shut in and Gote’s silver stays forward. Make the trade that gives check while the road is still open.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '7e7f 7g2b+ 3a2b 6e6d 6c6d 6g7f',
            notes: {
              0: '△７六歩。銀が当てられているのに、角に当て返してきました。',
              1: '▲２二角成。取られそうな角で相手の角を取り、しかも王手です。',
              2: '△同銀と取り返します。王手なので、６四の銀を助ける時間はありません。',
              3: '▲６四歩で銀を取りました。王手を先にしたので、二つの狙いが両方かないました。',
              4: '△同歩と取り返しましたが、銀はもう戻りません。',
              5: '▲同銀。残っていた歩も取って、相手の攻めが全部消えました。',
            },
            notesEn: {
              0: '△7六歩 attacks the bishop, although Gote’s own silver is under attack.',
              1: '▲2二角成. The bishop under attack takes Gote’s bishop, and it is check.',
              2: '△同銀 recaptures. It was check, so there is no time to save the silver on 6d.',
              3: '▲6四歩 takes the silver. Giving check first made both threats work.',
              4: '△同歩 recaptures, but the silver is gone.',
              5: '▲同銀 takes the last pawn, and nothing is left of Gote’s attack.',
            },
            asks: {
              1: '自分の角が狙われました。逃げる代わりに、その角でできることを探してください。',
              3: '相手は王手に応じるしかありませんでした。まだ狙われたままの駒が残っています。',
              5: '自分の陣地の近くに、まだ相手の歩が一枚います。片づけてください。',
            },
            asksEn: {
              1: 'Your bishop is attacked. Instead of running, look for what it can do.',
              3: 'Gote had to answer the check. One of Gote’s pieces is still under attack.',
              5: 'One Gote pawn is still close to your camp. Clear it away.',
            },
            comment: '銀を一枚得しました。相手が当て返してきても、王手を先に入れれば間に合います。次は持っている角と銀で攻めます。',
            commentEn:
              'Sente has won a silver. Even when Gote attacks something in return, a check comes first. Next, attack with the bishop and silver in hand.',
          },
          {
            kind: 'alt',
            moves: '6d5c 7f7e 4c4d 6g7f',
            notes: {
              0: '△５三銀と引きました。角の交換にも備えた、落ち着いた受けです。',
              1: '▲７五歩。銀の応援がなくなった歩を、ただで取ります。',
              2: '△４四歩で角の道を閉じ、交換を避けます。',
              3: '▲７六銀。取った歩を守りながら、銀を前へ出しました。',
            },
            notesEn: {
              0: '△5三銀 retreats. It is a calm defense that is ready for a bishop trade.',
              1: '▲7五歩 takes the pawn for free, because the silver no longer supports it.',
              2: '△4四歩 closes the diagonal to avoid the trade.',
              3: '▲7六銀 protects the pawn Sente won and brings the silver forward.',
            },
            asks: {
              1: '相手の銀が下がりました。置いていかれた駒はありませんか？',
              3: '一歩得をしました。前に出た歩が取り返されないように、支えを送ってください。',
            },
            asksEn: {
              1: 'Gote’s silver went back. Did it leave something behind?',
              3: 'You are a pawn up. Send support so that the advanced pawn is not taken back.',
            },
            comment: '一歩得をして、相手の急ぎの攻めも止まりました。次は▲７四歩と突いて、７筋から逆に攻めます。',
            commentEn: 'Sente is a pawn up and Gote’s quick attack has stopped. Next, push ▲7四歩 and attack on the seventh file.',
          },
        ],
      },
      {
        kind: 'deviation',
        moves: '7f7e 6d7e P*7f 8e8f 7g8f 7e8f 8g8f 8b8f',
        notes: {
          0: '▲同歩。ぶつかった歩を、つい取りたくなる場面です。',
          1: '△同銀。後手の銀が、ただで一歩前へ出ました。',
          2: '▲７六歩と打って銀を追いますが、銀には下がらずに済む手があります。',
          3: '△８六歩。銀と飛車の力が８筋に集まりました。',
          4: '▲同角と取ると、角が銀の目の前に出ます。',
          5: '△同銀で角を取られました。',
          6: '▲同歩と銀を取り返します。',
          7: '△同飛。飛車が前に出て、次は８七に成り込めます。',
        },
        notesEn: {
          0: '▲同歩. When pawns meet, it is tempting to take.',
          1: '△同銀. Gote’s silver has come forward for free.',
          2: '▲7六歩 is dropped to chase the silver, but Gote does not need to retreat.',
          3: '△8六歩. Silver and rook now work together on the eighth file.',
          4: '▲同角 puts the bishop right in front of the silver.',
          5: '△同銀 takes the bishop.',
          6: '▲同歩 takes the silver.',
          7: '△同飛. The rook comes out and is ready to promote on 8g.',
        },
        punishNote: '７五で取ると、銀が△同銀と勢いよく出てきます。歩を打って止めても△８六歩があり、角と銀の交換で大きく損をします。',
        punishNoteEn:
          'Taking on 7e invites the silver forward with △同銀. Even if Sente blocks with a pawn, △8六歩 follows and Sente loses a bishop for a silver.',
        comment: '角を銀と交換され、８筋も破られました。ぶつかった歩を取る前に、取り返す駒が前へ出てこないかを見ます。',
        commentEn: 'Sente lost a bishop for a silver, and the eighth file is broken. Before you take a pawn, see which piece will recapture and come forward.',
      },
    ],
  },
}
