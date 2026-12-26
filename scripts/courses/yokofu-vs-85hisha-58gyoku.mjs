export default {
  id: 'yokofu-vs-85hisha--58gyoku',
  title: '横歩取り対△８五飛：玉は真ん中、桂で飛車を追う',
  titleEn: 'Side Pawn Capture vs the Rook on 8e: Chase It with the Knight',
  myStrategy: 'yokofudori',
  opponentStrategy: 'yoko-85hi',
  mySide: 'sente',
  userSide: 'sente',
  source: '横歩取りと△８五飛の基本配置をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '先手は玉を５八に置き、桂７七で後手の飛車を８五から追った。２筋へ回った飛車は歩２八で止め、六段目を通して飛車３六から８六の歩を取った。金７八と銀６八が玉を支え、歩を二枚得した局面。',
  goalLabel: '桂で飛車を追い、残された８六の歩を取る',
  ideas: [
    {
      ja: '相手の飛車が左右どちらへも動けるときは、玉を真ん中に置き、手に歩を一枚残しておきます。どちらへ来ても、その一枚で道をふさげます。',
      en: 'When their rook can swing to either side, keep your king in the middle and one pawn in hand. Wherever the rook goes, that pawn can close the road.',
    },
    {
      ja: '相手が自分の飛車の前に歩を打ったら、歩ではなく後ろの飛車を狙います。飛車が逃げれば、打った歩は支えを失い、後で取れます。',
      en: 'When they drop a pawn in front of their own rook, attack the rook, not the pawn. Once the rook runs, the pawn has no support and you can collect it later.',
    },
    {
      ja: '飛車どうしをぶつけるときは、先に歩で支えを作ります。支えがあれば相手は取りにくく、下がった分だけ、あなたの飛車が広く動けます。',
      en: 'Before you offer a rook trade, put a pawn behind the square. With that support they do not want to take, and when they back away your rook gets more room.',
    },
  ],
  goalSfen: 'ln2kg1nl/1sg3s2/p1pppp2p/5b3/2P4r1/1R7/P1NPPPP1P/1BGSK2P1/L4GSNL w 3Pp 1',
  rootComment:
    '横歩を取られた後手が、飛車を８五に構えて反撃する形です。この高さの飛車は、８筋だけでなく、横へ滑って２筋からも攻めてきます。先手は玉を真ん中の５八に置き、左右どちらにも備えます。そのうえで桂や歩を使い、後手の飛車を落ち着かせないように追いかけます。',
  rootCommentEn:
    'Gote has lost the side pawn and answers by placing the rook on 8e. From that height it attacks the eighth file and can also slide across to the second. Sente keeps the king in the middle, on 5h, ready for either side, and uses the knight and pawns to keep that rook on the run.',
  line: {
    moves: '7g7f 3c3d 2g2f 8c8d 2f2e 8d8e 6i7h 8e8f 8g8f 8b8f 2e2d 2c2d 2h2d 8f8b 2d3d 8b8e 5i5h',
    notes: {
      0: '▲７六歩。角の前を開け、早くから角を使えるようにします。',
      1: '△３四歩。後手も角の道を開けました。前へ出たこの歩には、守りの駒がいません。',
      2: '▲２六歩。飛車を前へ送り出す道を作り始めます。',
      3: '△８四歩。後手も、飛車の前の歩を進めます。',
      4: '▲２五歩。あと一つ進めば、後手の歩とぶつけられます。',
      5: '△８五歩。後手も同じところまで来ました。',
      6: '▲７八金。一枚で、８八の角と８七の歩の両方を守ります。飛車の攻め合いの前に必要な備えです。',
      7: '△８六歩。歩をぶつけてきました。',
      8: '▲同歩。放っておくと８七で歩が成ってしまうので、取って止めます。',
      9: '△同飛。後手の飛車が前へ出ました。',
      10: '▲２四歩。左側は金が守っているので、先手も同じ交換で攻め返せます。',
      11: '△同歩と取りました。',
      12: '▲同飛。前へ出た飛車は、縦だけでなく横にも長く利きます。',
      13: '△８二飛。後手は一度戻って、構えを選び直します。',
      14: '▲３四飛。横へ動き、守りのない歩を取りました。歩を一枚得した代わりに、次は後手が好きな手を指せます。',
      15: '△８五飛。真ん中の高さに構えました。ここからなら、左右どちらへも滑って攻められます。',
      16: '▲５八玉。真ん中に立ち、左右の金の間で構えます。飛車がどちらへ回っても、玉の近くの駒で受けられます。',
    },
    notesEn: {
      0: '▲7六歩 opens the bishop’s path so that it can work early.',
      1: '△3四歩 opens Gote’s bishop too. Nothing protects this advanced pawn.',
      2: '▲2六歩 starts a road that will send the rook forward.',
      3: '△8四歩. Gote pushes the pawn in front of the rook as well.',
      4: '▲2五歩. One more step and it can challenge Gote’s pawn.',
      5: '△8五歩. Gote has come as far as Sente.',
      6: '▲7八金 guards both the bishop on 8h and the pawn on 8g with one piece. Sente needs this before the rooks start fighting.',
      7: '△8六歩 pushes into Sente’s pawn.',
      8: '▲同歩 takes and stops it. Left alone, the pawn would promote on 8g.',
      9: '△同飛 brings Gote’s rook forward.',
      10: '▲2四歩. The gold guards the left side, so Sente can hit back with the same trade.',
      11: '△同歩 takes.',
      12: '▲同飛. Out in front, the rook reaches far sideways as well as forward.',
      13: '△8二飛 goes home once and gets ready to choose a new post.',
      14: '▲3四飛 slides across and takes an unprotected pawn. Sente is a pawn ahead, but Gote gets the next free move.',
      15: '△8五飛 settles in the middle of the board. From here the rook can slide to either side and attack.',
      16: '▲5八玉 stands in the middle between the two golds. Whichever side the rook goes to, there are defenders near the king.',
    },
    asks: {
      6: '飛車どうしの攻め合いが始まります。その前に、狙われる二つの駒を一枚で守ってください。',
      14: '前へ出た駒は、横にもまっすぐ動けます。守りのない獲物を探してください。',
      16: '後手の飛車は左右どちらへも回れます。どちらから来ても困らないように、いちばん大事な駒の居場所を決めてください。',
    },
    asksEn: {
      6: 'The rooks are about to fight. First protect the two pieces that will be attacked, using a single move.',
      14: 'Your advanced piece can also slide straight sideways. Look for a target that nothing protects.',
      16: 'Gote’s rook can swing to either side. Choose a place for your most important piece where neither side worries you.',
    },
    branches: [
      {
        kind: 'main',
        moves: 'P*8f 8i7g',
        notes: {
          0: '△８六歩。次に△８七歩成と攻め込む足場です。でも、自分の飛車の前に蓋をしてしまいました。',
          1: '▲７七桂。歩には構わず、後ろの飛車に当てます。飛車が逃げれば、打たれた歩は支えを失います。',
        },
        notesEn: {
          0: '△8六歩 is a foothold for △8七歩成. But it also puts a lid on Gote’s own rook.',
          1: '▲7七桂 ignores the pawn and attacks the rook behind it. When the rook runs, the dropped pawn loses its support.',
        },
        asks: {
          1: '打たれた歩の後ろに、後手の飛車がいます。歩ではなく、その飛車を困らせる手を探してください。',
        },
        asksEn: {
          1: 'Gote’s rook stands behind the pawn it dropped. Do not answer the pawn. Find a move that troubles the rook.',
        },
        branches: [
          {
            kind: 'main',
            moves: '8e2e',
            notes: {
              0: '△２五飛。横へ逃げながら、今度は２九の桂を狙ってきました。',
            },
            notesEn: {
              0: '△2五飛 runs sideways and now aims at the knight on 2i.',
            },
            branches: [
              {
                kind: 'main',
                moves: 'P*2h 2b4d 7f7e 3a3b 3d3f',
                notes: {
                  0: '▲２八歩。得しておいた歩で、飛車の道をふさぎます。後ろの３九の銀が支えています。',
                  1: '△４四角。跳ねたばかりの７七の桂を狙っています。でも、７八の金と８八の角が守っています。',
                  2: '▲７五歩。飛車が横に通る道を、六段目に作ります。７六に歩が残っていると、そこで止まってしまいます。',
                  3: '△３二銀。２三と４三を守り、先手の飛車が成り込めないようにしました。',
                  4: '▲３六飛。安全な高さまで引きながら、８六の歩を横から狙います。歩は横へ逃げられません。',
                },
                notesEn: {
                  0: '▲2八歩 spends the extra pawn to shut the rook out. The silver on 3i supports it.',
                  1: '△4四角 aims at the knight on 7g. The gold on 7h and the bishop on 8h protect it.',
                  2: '▲7五歩 clears the sixth rank for the rook. A pawn left on 7f would stop it halfway.',
                  3: '△3二銀 guards 2c and 4c, so Sente’s rook cannot promote there.',
                  4: '▲3六飛 steps back to a safer height and attacks the pawn on 8f from the side. A pawn cannot step sideways.',
                },
                asks: {
                  0: '逃げた飛車が、今度は右側から入ろうとしています。銀が後ろから支える場所で、入口をふさいでください。',
                  2: '後手が残していった歩を、後で横から取りたいところです。横の道をふさいでいる自分の駒を動かしてください。',
                  4: '横の道が開きました。前へ出た駒を安全な高さまで戻しながら、残された歩に当ててください。',
                },
                asksEn: {
                  0: 'The rook that ran away now wants to enter from the right. Close the entrance on a square your silver supports.',
                  2: 'You would like to take the pawn Gote left behind, from the side. Move the piece of yours that blocks the way.',
                  4: 'The way is open. Bring your advanced piece back to a safer height so that it attacks the pawn left behind.',
                },
                branches: [
                  {
                    kind: 'main',
                    moves: '6a7b 3f8f 7a8b 7i6h',
                    notes: {
                      0: '△７二金。後手は、８筋に飛車が入ってくるのに備えました。',
                      1: '▲８六飛。攻めの足場だった歩を取りました。先手は歩を二枚得して、８筋でも前へ出られます。',
                      2: '△８二銀。飛車が成り込めないように、銀で受けました。',
                      3: '▲６八銀。得をした後は急がず、玉のそばに銀を寄せて守りを固めます。',
                    },
                    notesEn: {
                      0: '△7二金 gets ready to meet Sente’s rook on the eighth file.',
                      1: '▲8六飛 takes the pawn that was Gote’s foothold. Sente is two pawns ahead and can now press on the eighth file too.',
                      2: '△8二銀 blocks the way so that the rook cannot promote.',
                      3: '▲6八銀. Sente is ahead, so there is no hurry. The silver comes next to the king.',
                    },
                    asks: {
                      1: '横の道の先に、支えを失った歩が残っています。',
                      3: '駒の得ができました。慌てて攻めず、左側でまだ働いていない駒を、玉の隣へ寄せてください。',
                    },
                    asksEn: {
                      1: 'At the far end of the open rank stands a pawn that has lost its support.',
                      3: 'You are ahead in material. Do not rush. Bring the idle piece on your left right next to your king.',
                    },
                    comment:
                      '歩を二枚得し、玉の左右に金と銀がそろってきました。２五の後手の飛車には、もう入口がありません。次は▲３八金と右側も固め、それから攻める場所を選びます。',
                    commentEn:
                      'Sente is two pawns ahead, and golds and silvers are gathering around the king. Gote’s rook on 2e has no way in. Next, close the right side with ▲3八金, then choose where to attack.',
                  },
                ],
              },
              {
                kind: 'deviation',
                slip: [2],
                moves: '7f7e 2e2i+ 3i3h 2i1i',
                punishNote: '飛車が２五へ回ったのに左側の手を続けると、△２九飛成と桂を取られ、龍（成った飛車）を作られます。先に道をふさぐ一手が必要です。',
                punishNoteEn:
                  'If Sente carries on with the left-side plan after the rook has moved to 2e, △2九飛成 takes the knight and makes a dragon, a promoted rook. Close the file first.',
                notes: {
                  1: '△２九飛成。桂を取りながら龍を作り、両隣の銀と香を狙います。',
                  2: '▲３八銀。龍に当てられた銀は逃げられますが、香までは守れません。',
                  3: '△１九龍。香も取られました。桂と香を失い、龍が自陣で暴れています。',
                },
                notesEn: {
                  1: '△2九飛成 takes the knight and promotes. The dragon attacks the silver and the lance on either side.',
                  2: '▲3八銀 saves the silver from the dragon, but not the lance.',
                  3: '△1九龍 takes the lance as well. A knight and a lance are gone, and a dragon roams Sente’s camp.',
                },
                comment: '▲７五歩はよい手ですが、順番が違いました。相手が動いたら、自分の計画に戻る前に、新しい狙いを確かめてください。',
                commentEn: '▲7五歩 is a good move at the wrong time. When the opponent moves, check the new threat before you go back to your own plan.',
              },
            ],
          },
          {
            kind: 'alt',
            moves: '8e8b P*8e 3a3b 7f7e 5a5b 3d3f 6a7b 3f8f',
            notes: {
              0: '△８二飛。飛車は元の場所へ逃げました。離れていても、８六の歩を後ろから支えています。',
              1: '▲８五歩。飛車と歩の間に自分の歩を打ち、支えを断ち切ります。この歩は７七の桂が守っています。',
              2: '△３二銀。右側から飛車に入られないように固めました。',
              3: '▲７五歩。飛車が横に通る道を、六段目に作ります。',
              4: '△５二玉。玉を真ん中へ上げました。',
              5: '▲３六飛。安全な高さまで引きながら、８六の歩を横から狙います。',
              6: '△７二金。８筋の守りを増やしましたが、歩までは守れません。',
              7: '▲８六飛。支えを失った歩を取りました。',
            },
            notesEn: {
              0: '△8二飛 runs home. Even from there the rook supports the pawn on 8f from behind.',
              1: '▲8五歩 drops a pawn between the rook and its pawn and cuts the support. The knight on 7g protects this pawn.',
              2: '△3二銀 firms up the side where Sente’s rook could come in.',
              3: '▲7五歩 clears the sixth rank so that the rook can slide along it.',
              4: '△5二玉 steps the king up to the middle.',
              5: '▲3六飛 returns to a safer height and attacks the pawn on 8f from the side.',
              6: '△7二金 adds a guard on the eighth file, but the pawn cannot be saved.',
              7: '▲8六飛 takes the pawn that lost its support.',
            },
            asks: {
              1: '飛車は逃げましたが、打った歩を後ろから支えたままです。その支えを断ち切ってください。',
              7: '支えも逃げ道もない歩が残っています。横の道の先を見てください。',
            },
            asksEn: {
              1: 'The rook ran home, but it still supports the dropped pawn from behind. Cut that support.',
              7: 'A pawn is left with no support and nowhere to go. Look along the open rank.',
            },
            comment: '歩を二枚得し、８筋では先手の歩と飛車が前に出ています。次は▲６八銀や▲３八金と、玉のまわりを固めます。',
            commentEn:
              'Sente is two pawns ahead, with a pawn and the rook out in front on the eighth file. Next, firm up around the king with ▲6八銀 and ▲3八金.',
          },
          {
            kind: 'alt',
            slip: true,
            moves: '8f8g+ 7g8e 8g8h 7i8h',
            notes: {
              0: '△８七歩成。飛車を逃がさず、と金（成った歩）を作りました。８八の角と７八の金に当たっています。',
              1: '▲８五桂。と金に構わず、大きい飛車を先に取ります。',
              2: '△８八と。角を取りました。',
              3: '▲同銀。と金を取り返します。先手は飛車と歩を、後手は角を手に入れました。',
            },
            notesEn: {
              0: '△8七歩成 leaves the rook where it is and makes a tokin, a promoted pawn. It attacks the bishop on 8h and the gold on 7h.',
              1: '▲8五桂 ignores the tokin and takes the bigger piece first: the rook.',
              2: '△8八と takes the bishop.',
              3: '▲同銀 takes the tokin back. Sente got a rook and a pawn, Gote a bishop.',
            },
            asks: {
              1: 'と金に二枚を狙われました。でも、あなたの駒も、もっと大きなものを狙っていたはずです。それを先に取ってください。',
              3: '角は取られました。取り返しながら、守りの形を立て直してください。',
            },
            asksEn: {
              1: 'The tokin attacks two of your pieces. But one of yours was attacking something too. Take the bigger piece first.',
              3: 'Your bishop is gone. Take back and put your defense in order again.',
            },
            comment:
              '角を渡して飛車と歩をもらったので、先手の得です。後手は二枚の角で空いたマスを狙ってきます。守りを確かめながら、取った飛車を後手の陣地へ打ち込む場所を探します。',
            commentEn:
              'Sente gave a bishop and got a rook and a pawn, a clear gain. Gote will use two bishops to aim at empty squares, so check your defense and look for a place to drop the captured rook in Gote’s camp.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '8e2e P*2h 6a7b',
        notes: {
          0: '△２五飛。歩を打たず、すぐ２筋へ回ってきました。２九の桂が狙われています。',
          1: '▲２八歩。飛車が８五にいないので、桂を跳ねても当たりません。まず飛車の道をふさぎます。',
          2: '△７二金。後手も陣地を整えます。',
        },
        notesEn: {
          0: '△2五飛 swings over at once without dropping a pawn. The knight on 2i is under attack.',
          1: '▲2八歩. The rook has left 8e, so a knight jump would hit nothing. First close the rook’s road.',
          2: '△7二金 tidies up Gote’s camp.',
        },
        asks: {
          1: '後手の飛車が、桂を跳ねる前に右側へ回ってきました。計画はいったん置き、銀が支える場所で飛車の道をふさいでください。',
        },
        asksEn: {
          1: 'Gote’s rook has crossed to the right before your knight moved. Put your plan aside and close the rook’s road on a square your silver supports.',
        },
        branches: [
          {
            kind: 'main',
            moves: '3g3f 3a4b 3d3e 2e2d 8h2b+ 2d2b 3e8e',
            notes: {
              0: '▲３六歩。次に飛車を３五へ引くための、支えの歩です。',
              1: '△４二銀。玉の近くを固めました。',
              2: '▲３五飛。飛車どうしをぶつけます。△同飛なら、３六の歩で取り返せます。',
              3: '△２四飛。交換を避けて、一つ下がりました。',
              4: '▲２二角成。角を取り、飛車で取り返させるのが狙いです。',
              5: '△同飛。後手の飛車は、２二まで下がってしまいました。',
              6: '▲８五飛。後手の飛車がいなくなった８筋へ回ります。次に▲８一飛成と桂を取れます。',
            },
            notesEn: {
              0: '▲3六歩 gets a pawn ready to support the rook on 3e.',
              1: '△4二銀 firms up the area near the king.',
              2: '▲3五飛 challenges the rook. If △同飛, the pawn on 3f takes back.',
              3: '△2四飛 avoids the trade and steps back.',
              4: '▲2二角成 takes the bishop. The point is to make the rook take back.',
              5: '△同飛. Gote’s rook has been pulled all the way down to 2b.',
              6: '▲8五飛 swings to the file Gote’s rook has left. The next threat is ▲8一飛成, taking the knight.',
            },
            asks: {
              0: '後手の飛車を、あなたの飛車で追い返したいところです。ぶつける前に、支えを用意してください。',
              2: '支えができました。取られても取り返せる場所で、後手の飛車に正面から当ててください。',
              6: '後手の飛車は２筋の奥まで下がりました。その飛車が最初にいた側は、どうなっていますか？',
            },
            asksEn: {
              0: 'You want to push Gote’s rook back with your own rook. Before you challenge it, prepare some support.',
              2: 'The support is ready. Challenge the rook on a square where you can take back.',
              6: 'Gote’s rook has been driven deep on the second file. What does the side it came from look like now?',
            },
            comment:
              '後手は▲８一飛成を受けなければなりません。先手は歩を一枚得したまま、飛車を広い場所で使えています。後手が８筋を守ったら、▲７七桂と左の桂も加えます。',
            commentEn:
              'Gote has to stop ▲8一飛成. Sente is still a pawn ahead and the rook has plenty of room. Once Gote guards the eighth file, bring in the left knight with ▲7七桂.',
          },
          {
            kind: 'deviation',
            moves: '3d3e 2e3e',
            punishNote: '支えの歩がないまま▲３五飛とぶつけると、△同飛とただで取られます。先に▲３六歩と支えを作ってから、ぶつけます。',
            punishNoteEn: 'Without a pawn behind it, ▲3五飛 loses the rook to △同飛. Play ▲3六歩 first, then challenge.',
            notes: {
              1: '△同飛。取り返せる駒がなく、飛車を丸ごと失いました。',
            },
            notesEn: {
              1: '△同飛. Nothing can take back, and a whole rook is gone.',
            },
            comment: '飛車を隣にぶつける前に、「取られたら、どの駒で取り返すか」を一枚決めておきます。',
            commentEn: 'Before you put your rook next to theirs, decide which piece will take back if they capture.',
          },
        ],
      },
      {
        kind: 'alt',
        slip: [2, 4],
        moves: '2b8h+ 7i8h B*4e 3d2d 4e6g+',
        notes: {
          0: '△８八角成。角を交換してきました。',
          1: '▲同銀。金は７八に残し、銀で取り返します。',
          2: '△４五角。３四の飛車と６七の歩の両取り（二枚を同時に狙う手）です。',
          3: '▲２四飛。飛車だけ逃がします。６七は玉と金の二枚が守っているので、心配いりません。',
          4: '△６七角成。それでも歩を取り、馬（成った角）になって入ってきました。金を７八から引き離すのが狙いです。',
        },
        notesEn: {
          0: '△8八角成 trades bishops.',
          1: '▲同銀 takes back with the silver and leaves the gold on 7h.',
          2: '△4五角 is a fork, an attack on two pieces at once: the rook on 3d and the pawn on 6g.',
          3: '▲2四飛 saves only the rook. The king and the gold both guard 6g, so there is no need to worry.',
          4: '△6七角成 still takes the pawn and becomes a horse, a promoted bishop. Gote wants to pull the gold away from 7h.',
        },
        asks: {
          1: '取り返せる駒は二枚あります。金は今の場所で守りを続けさせてください。',
          3: '二か所を同時に狙われました。もう一方を守っている駒を数えてから、どちらを動かすか決めてください。',
        },
        asksEn: {
          1: 'Two of your pieces can take back. Let the gold go on guarding from where it is.',
          3: 'Two places are attacked at once. Count the defenders of the smaller target, then decide which piece needs to move.',
        },
        branches: [
          {
            kind: 'main',
            moves: '5h6g',
            notes: {
              0: '▲同玉。玉で馬を取ります。金が７八に残るので、後手の飛車が狙う８八の銀は守られたままです。',
            },
            notesEn: {
              0: '▲同玉 takes the horse with the king. The gold stays on 7h, so the silver on 8h, which Gote’s rook is aiming at, is still protected.',
            },
            asks: {
              0: '取れる駒は二枚あります。後手の飛車が狙っている場所の守りを、動かさない取り方を選んでください。',
            },
            asksEn: {
              0: 'Two pieces can take. Choose the capture that does not move the defender of the square Gote’s rook is aiming at.',
            },
            comment: '角を丸ごと得しました。玉は少し前へ出ましたが、後手にはすぐ使える角がありません。次は▲２一飛成と桂を取る手も残っています。',
            commentEn:
              'Sente has won a whole bishop. The king stepped forward a little, but Gote has no bishop left to exploit it. Taking the knight with ▲2一飛成 is still there as well.',
          },
          {
            kind: 'deviation',
            moves: '7h6g 8e8h+',
            punishNote: '▲同金と取ると、金が８八の銀から離れます。△８八飛成と銀を取られ、龍（成った飛車）が玉のそばに入ります。',
            punishNoteEn: 'If ▲同金 takes, the gold leaves the silver on 8h. △8八飛成 takes that silver, and a dragon, a promoted rook, lands beside the king.',
            notes: {
              1: '△８八飛成。金を引き離したのは、この手のためでした。龍は９九の香と８九の桂にも当たっています。',
            },
            notesEn: {
              1: '△8八飛成. This is why Gote lured the gold away. The dragon also attacks the lance on 9i and the knight on 8i.',
            },
            comment: '取れる駒が二枚ある時は、動いても守りが崩れないほうで取ります。',
            commentEn: 'When two pieces can take, use the one whose move leaves your defense intact.',
          },
        ],
      },
    ],
  },
}
