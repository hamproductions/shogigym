export default {
  id: 'nakabisha-vs-anaguma--basic',
  title: '後手中飛車：穴熊を見て銀冠へ組み替える',
  titleEn: 'Gote Central Rook: Reshaping to Silver Crown against Anaguma',
  myStrategy: 'nakabisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '角道を止めた後手中飛車と、居飛車穴熊に対する美濃から銀冠への標準的な組み替えから独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation: '後手中飛車は飛車５二、玉８二、銀７二・４三、金６二・３二。先手の穴熊に対し４五歩を置く。比較枝で８四歩・８三銀・７二金と銀冠へ組み替える。',
  goalLabel: '中央の歩と玉側の銀を別々に使う',
  ideas: [
    {
      ja: '相手の銀が中央の手前まで来たら、次に出られる升を探します。攻めにつながるほうへ先に歩を利かせれば、銀は別の道を選ぶしかなく、その間にあなたは形を整えられます。',
      en: 'When their silver arrives just behind the center, find the squares it can step to next. Cover the one that leads to an attack with a pawn: the silver has to take another road while you improve your position.',
    },
    {
      ja: '前へ出てきた銀は、桂が支える歩で追います。銀を歩と交換するのは損なので、相手は下がるしかなく、中央の場所があなたのものになります。',
      en: 'Chase an advanced silver with a pawn that your knight supports. Nobody wants to give a silver for a pawn, so it goes back and the space in the center becomes yours.',
    },
    {
      ja: '固さで勝てない囲いが相手なら、攻められていない間に、玉の上を銀、横を金で守る形へ組み替えます。途中で横に穴が空くので、戦いが始まってからでは間に合いません。',
      en: 'Against a castle you cannot match, rebuild while nothing is attacking you: silver above the king, gold beside it. There is a hole at the side halfway through, so it is too late once the fight has started.',
    },
    {
      ja: '攻めに駒を足すときは、その升が自分の角の道をふさがないかを見ます。取られた歩を取り返せるなら、駒を足すより先です。相手の守りが加わると、もう取り返せません。',
      en: 'When you add an attacker, check that it does not stand in your own bishop’s way. If you can win your pawn back, do that first; once they add a defender, the chance is gone.',
    },
  ],
  goalSfen: 'ln5nl/1ksgr1g2/1p3sbpp/p1ppp1p2/5p1P1/P1P1P1P2/1PBPSP2P/LSG4R1/KNG4NL b - 1',
  rootComment:
    '後手の中飛車で角道を止め、先手が玉を９九まで運ぶ間に、美濃囲いと中央の銀を整えます。穴熊は堅いので、囲いの堅さだけで張り合わず、先手の銀の進路を押さえてから銀冠へ組み替える余裕を作ります。自分から５筋を動かすと先手の銀を働かせることもあるので、取り返されたあとの形に注意してください。',
  rootCommentEn:
    'Gote plays Central Rook with the bishop diagonal closed, and uses the time Sente spends reaching 9i to build a Mino and a central silver. Anaguma is hard to match for solidity, so Gote restricts Sente’s silver first and gains time to upgrade to a Silver Crown. If Gote opens the fifth file, that can activate Sente’s silver, so check the position after each recapture.',
  line: {
    moves:
      '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 8h7g 8b5b 5i6h 6c6d 6h7h 7a6b 9i9h 6b6c 7h8h 5a6b 8h9i 6b7b 7i8h 7b8b 6i7i 6c7b 4i5h 3a4b 5g5f 4a3b 5h6h 4b4c 6h7h 6a6b 9g9f 9c9d 3i4h 5c5d 4h5g 7c7d 3g3f 4d4e',
    notes: {
      3: '△４四歩。角どうしの道を閉じ、すぐの角交換を避けます。代わりに、この歩を守る駒が必要になります。',
      5: '△３三角。２四に利かせ、先手が２筋の歩を交換しに来ても取り返せるようにします。先に飛車を振ると、すぐ▲２四歩と来られて２筋の受けに困ります。',
      6: '▲７七角。４四の歩に当てながら、穴熊へ玉を運ぶ道を空けました。',
      7: '△５二飛。２筋の受けができたので、安心して飛車を振れます。中央に飛車を置き、玉が８二へ移る場所を空けます。',
      12: '▲９八香。玉が９九へ入る準備で、穴熊を目指すとわかります。',
      16: '▲９九玉。遠い隅に入りましたが、ふたになる銀や金はまだ近くにありません。',
      19: '△８二玉。先手の飛車がいる２筋から離れ、美濃囲いの位置に入りました。',
      21: '△７二銀。玉の横を固め、８三と６三にも利かせます。',
      23: '△４二銀。残った銀を４三へ運び、中央と４四の歩を守らせます。',
      25: '△３二金。飛車が近くにいない２筋で、２三の歩を守ります。',
      27: '△４三銀。角の利きを受けている４四の歩を、銀でも支えます。５四にも利き、中央の歩を進めやすくなりました。',
      29: '△６二金。金を玉側へ寄せ、美濃囲いを厚くします。後で銀が上がれば７二にも入れます。',
      31: '△９四歩。玉に９三への逃げ場所を作ります。',
      34: '▲５七銀。４六か６六へ出て、攻めにも守りにも使える位置です。',
      35: '△７四歩。７三を空け、８一の桂を使えるようにします。',
      37: '△４五歩。４六を押さえ、先手の銀がそこへ出れば歩で取れます。角道も開いたので、角交換になったときの取り返しも確認しておきます。',
    },
    notesEn: {
      3: '△4四歩 closes the line between the bishops and avoids an immediate exchange. In return, this pawn will need defenders.',
      5: '△3三角 covers 2d so that a second-file pawn push can be captured. If the rook ranged first, ▲2四歩 would come at once and the second file would be in trouble.',
      6: '▲7七角 attacks the pawn on 4d and clears the king’s path toward the Anaguma corner.',
      7: '△5二飛. The second file is guarded, so the rook can now be ranged safely. It takes the center and clears the way for the king to settle on 8b.',
      12: '▲9八香 vacates 9i for the king and reveals the Anaguma plan.',
      16: '▲9九玉 reaches the far corner, but the silver and golds that will seal it are not in place yet.',
      19: '△8二玉 is far from Sente’s rook on the second file and ready for a Mino castle.',
      21: '△7二銀 covers the king’s side and also guards 8c and 6c.',
      23: '△4二銀 brings the other silver toward 4c to guard the center and the pawn on 4d.',
      25: '△3二金 protects the pawn on 2c, where the rook gives no help.',
      27: '△4三銀 gives the pawn on 4d a second defender against Sente’s bishop. It also covers 5d, helping the central pawn advance.',
      29: '△6二金 thickens the Mino. It can also step to 7b later if the silver moves up.',
      31: '△9四歩 gives the king an escape square on 9c.',
      34: '▲5七銀 can go to 4f or 6f, for attack or defense.',
      35: '△7四歩 clears 7c so the knight on 8a can develop.',
      37: '△4五歩 covers 4f, so a silver stepping there can be taken by the pawn. The bishop diagonal is open too, so be ready to recapture after an exchange.',
    },
    asks: {
      3: '角どうしが向かい合いました。先に玉を囲いたいので、交換を避けるにはどう指しますか？',
      5: '先手は飛車先の歩を２五まで進め、次の突進を狙っています。飛車を振る前に、２四で取り返せるようにする手はどれですか？',
      21: '玉は８二に着きましたが、すぐ横が空いています。前に出した駒を守りに戻して固めるにはどうしますか？',
      27: '４四の歩に先手の角が当たり、守りは自分の角だけです。中央にも利かせながら支える手はどれですか？',
      37: '先手の５七の銀は、４六へ出て攻めに加わりそうです。その行き先を押さえ、自分の角道も開ける手を探してください。',
    },
    asksEn: {
      3: 'The bishops now face each other. You want to castle first, so how do you avoid the exchange?',
      5: 'Sente’s rook pawn stands on 2e and is ready to push again. Before you range the rook, which move makes sure you can recapture on 2d?',
      21: 'Your king has reached 8b, but the space beside it is open. Which piece can return to close it?',
      27: 'Sente’s bishop attacks your pawn on 4d, and only your own bishop guards it. Which move adds support and also controls the center?',
      37: 'Sente’s silver on 5g may join the attack through 4f. Find the move that covers that square and opens your bishop diagonal.',
    },
    comment:
      '先手玉は９九の穴熊、後手玉は８二です。中央では後手歩５四・４五と銀４三があり、先手銀５七が残っています。囲いの名前だけで有利不利を決めず、どの筋で接触が起こるか見て次を選びます。',
    commentEn:
      'Sente’s king is in Anaguma on 9i, while Gote’s king stands on 8b. Gote has central pawns on 5d and 4e and a silver on 4c; Sente’s silver remains on 5g. Choose the next move from actual contact squares rather than judging the position from castle names.',
    branches: [
      {
        kind: 'alt',
        moves: '5g6f 8c8d 8g8f 7b8c 7h8g 6b7b',
        notes: {
          0: '▲６六銀。４六を押さえられたので、反対側から中央へ出ました。角どうしの斜線もこの銀で閉じます。',
          1: '△８四歩。７二の銀が８三へ上がる場所を作ります。玉の上部を広げる銀冠の準備です。',
          3: '△８三銀。玉の頭を銀で守ります。ただし横の７二が空くので、次の一手まで隙が残ります。',
          5: '△７二金。空いた玉の横を金でふさぎ、銀冠が完成しました。上は銀、横は金が守ります。',
        },
        notesEn: {
          0: '▲6六銀 chooses the other route because 4f is covered. The silver also closes the line between the bishops.',
          1: '△8四歩 makes room for the silver to rise to 8c, preparing a Silver Crown that protects the king from above.',
          3: '△8三銀 protects the king’s head. The square beside the king, 7b, is empty until the next move.',
          5: '△7二金 fills the gap and completes the Silver Crown: the silver guards above, the gold guards the side.',
        },
        asks: {
          1: '先手はすぐには攻めてきません。玉の上部を厚くする銀冠へ、組み替えを始める手はどれですか？',
          5: '銀が玉の頭へ上がり、玉の横に穴が空きました。組み替えを仕上げる手はどれですか？',
        },
        asksEn: {
          1: 'Sente is not attacking yet. Which move begins the change to a Silver Crown, with more protection above your king?',
          5: 'The silver has moved above your king and left a hole at its side. Which move finishes the new castle?',
        },
        comment:
          '後手の銀冠と先手の穴熊が向かい合います。先手金８七も前へ進みました。組み替えに使った手数と、中央の歩４五・５四を両方見て、攻め始める前に相手の取り合いを確かめます。',
        commentEn:
          'Gote has reshaped to Silver Crown against Sente’s Anaguma, with Sente’s gold also developed to 8g. Consider the moves spent on the reshape together with central pawns 4e and 5d, and check the opponent’s captures before attacking.',
        branches: [
          {
            kind: 'alt',
            moves: '1g1f 8a7c 1f1e 6d6e 6f5g 5b5a',
            notes: {
              0: '▲１六歩。先手は端の歩を突きました。すぐの攻めではないので、後手には遊んでいる駒を使う時間があります。',
              1: '△７三桂。攻める前に、まだ働いていない駒を参加させます。桂は、次に歩を進めたい６五を後ろから支えます。',
              2: '▲１五歩。先手は端にもう一手かけました。中央の形は変わっていないので、後手が先に動けます。',
              3: '△６五歩。出てきた銀を歩で追います。歩は安い駒なので、銀は取り合いに応じにくく、下がるしかなくなります。６五を取られても桂で取り返せます。',
              4: '▲５七銀。銀が下がり、先手は中央の足場を失いました。ただし角の前も空いたので、角交換が起こりやすくなります。',
              5: '△５一飛。線が開いたら、次は角の打ち込みに気をつけます。飛車を一番下に置くと、角に狙われにくく、自陣の奥も守れます。',
            },
            notesEn: {
              0: '▲1六歩. Sente pushes the edge pawn. It threatens nothing yet, so Gote has time to use an idle piece.',
              1: '△7三桂. Before attacking, bring in a piece that is doing nothing. The knight supports 6e, where Gote wants to push a pawn next.',
              2: '▲1五歩. Sente spends another move on the edge. The center has not changed, so Gote can act first there.',
              3: '△6五歩. Chase the advanced silver with a pawn. A pawn is cheap, so the silver does not want to trade itself for it and has to give way. If it takes on 6e, the knight recaptures.',
              4: '▲5七銀. The silver retreats and Sente loses the central post. It also uncovers the bishop, so a bishop trade is now more likely.',
              5: '△5一飛. Once a line opens, think about bishop drops. A rook on the back rank is harder to hit and also guards Gote’s camp.',
            },
            asks: {
              3: '先手の銀が前に出て、中央をにらんでいます。桂の支えがある場所を使い、安い駒で追い返すにはどうしますか？',
            },
            asksEn: {
              3: 'Sente’s silver has stepped forward and eyes the center. How do you drive it back with a cheap piece, using the square your knight supports?',
            },
            comment:
              '先手が端に手を使っている間に、桂を働かせ、歩で銀を追い返しました。相手の強い駒は、安い駒で攻めるほど効果があります。角道が開いたので、▲３三角成と来たら桂で取り返せること、角を打たれて困る場所がないことを確かめておきます。',
            commentEn:
              'While Sente played on the edge, Gote activated the knight and drove the silver back with a pawn. Attacking a strong piece with a cheap one works best. The diagonal is now open, so check that the knight can answer ▲3三角成 and that no bishop drop would hurt Gote.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '1g1f 5d5e 5f5e',
        notes: {
          0: '▲１六歩。先手が待った局面です。すぐ中央から動くと何が起こるかを試します。',
          1: '△５五歩。歩をぶつける前に、その升に利く駒を数えます。後手は角と飛車、先手は角が利いているので、取られても取り返せます。',
          2: '▲同歩。先手の次の狙いは▲５六銀です。取った歩を銀で支えられると、もう取り返せません。',
        },
        notesEn: {
          0: '▲1六歩. Sente waits. Let us test what happens if Gote opens the center at once.',
          1: '△5五歩. Before a pawn contact, count who covers the square. Gote has bishop and rook, Sente has the bishop, so the pawn can be regained.',
          2: '▲同歩. Sente’s next idea is ▲5六銀. Once the silver supports the pawn, Gote cannot win it back.',
        },
        branches: [
          {
            moves: '3c5e 7g5e 5b5e P*5f 5e5d',
            notes: {
              0: '△同角。先手の銀が来る前に、すぐ取り返します。渡した歩は、守りが増える前に取り戻すのが基本です。',
              1: '▲同角。先手は角を交換してきました。後手には、まだ飛車で取り返す手が残っています。',
              2: '△同飛。角を取り返しながら、飛車が中央の広い場所に出ます。',
              3: '▲５六歩打。先手は飛車を追いながら、開いた５筋にふたをしました。',
              4: '△５四飛。前へ出た大駒は、必ず追われると思っておきます。一歩引いても、飛車は中央の横一線に利いたままです。',
            },
            notesEn: {
              0: '△同角. Gote takes it back before the silver arrives. A pawn that was given up should be regained before the opponent adds a defender.',
              1: '▲同角. Sente trades bishops. Gote still has the rook to recapture.',
              2: '△同飛. The rook recaptures and reaches an open post in the center.',
              3: '▲5六歩打. Sente chases the rook and puts a lid on the open file.',
              4: '△5四飛. Expect an advanced major piece to be chased. One step back, the rook still works along the whole rank.',
            },
            asks: {
              0: '先手は次に銀を５六へ出し、取った歩を守るつもりです。そうなる前に、どうしますか？',
            },
            asksEn: {
              0: 'Sente is about to bring the silver to 5f and protect the pawn it won. What do you do before that happens?',
            },
            comment:
              '中央の歩を取り戻し、角を持ち合いました。角を持ち合った局面では、まず自陣で打たれて困る場所を探し、それから自分が打つ場所を考えます。先手の穴熊はまだ固いので、中央を開いただけで攻めが決まったわけではありません。',
            commentEn:
              'Gote has regained the pawn and both sides hold a bishop. With bishops in hand, first look for squares where a drop would hurt Gote’s camp, and only then for Gote’s own drops. The Anaguma is still solid, so opening the center alone does not decide anything.',
          },
          {
            kind: 'deviation',
            moves: '4c4d 5g5f',
            notes: {
              0: '△４四銀。攻めに銀を足したつもりですが、自分の角の道をふさぎました。駒を足すときは、味方の線を止めていないかを見ます。',
              1: '▲５六銀。先手は狙いどおりに歩を支えました。４五の歩にも当たり、後手は攻める側から守る側に変わります。',
            },
            notesEn: {
              0: '△4四銀. It looks like adding an attacker, but it blocks Gote’s own bishop. When adding a piece, check that it does not shut off a friend.',
              1: '▲5六銀. Sente supports the pawn as planned. It also hits the pawn on 4e, so Gote goes from attacking to defending.',
            },
            punishNote: '△４四銀は自分の角道を止めるので、歩をすぐに取り返せません。▲５六銀と支えられ、４五の歩まで狙われます。',
            punishNoteEn: '△4四銀 blocks Gote’s own bishop, so the pawn cannot be regained at once. ▲5六銀 supports it and attacks Gote’s pawn on 4e too.',
            comment: '銀を一枚足したのに、角が一枚働かなくなりました。攻めの強さは、前に出した駒の数ではなく、その升に実際に利いている駒の数で決まります。',
            commentEn:
              'Gote added a silver but lost the use of the bishop. The strength of an attack is not how many pieces have moved forward, but how many really reach the square.',
          },
        ],
      },
    ],
  },
}
