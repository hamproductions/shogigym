export default {
  id: 'kakugawari--bougin',
  title: '角換わり棒銀：端の交換と飛車の退路',
  titleEn: 'Bishop Exchange Climbing Silver: Edge Exchanges and a Rook Retreat',
  myStrategy: 'kakugawari',
  opponentStrategy: 'kakugawari',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '通常の角換わり棒銀の銀２七・２六と端歩交換の標準的な構想から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation: '通常の角換わりから右銀２六と歩１六を用意する。比較枝で銀と香の交換、角に狙われた飛車の退き方、取った桂を４五へ使う攻めを読む。',
  goalLabel: '端攻めの前に銀・香・角の持ち駒を読む',
  ideas: [
    {
      ja: '相手が角を持っているときは、歩を突く前に、その後ろに開く斜線を飛車までたどります。道が通るなら遠くからの角打ちが来るので、飛車の逃げ場所も決めておきます。',
      en: 'When the opponent holds a bishop, trace the diagonal that opens behind a pawn before you push it. If the line reaches your rook, a bishop drop from afar is coming, so know in advance where the rook will go.',
    },
    {
      ja: '飛車が狙われたら、もう一つ仕事ができる逃げ場所を探します。成りそうな歩を消したり開いた筋に回ったりできれば、逃げた一手が無駄になりません。',
      en: 'When your rook is attacked, look for an escape square that does a second job. If it removes a pawn about to promote or lands on an open file, the escape has not cost you a move.',
    },
    {
      ja: '端で歩がぶつかり、銀と香の両方が利いていたら、銀を渡して香と歩をもらう攻めも考えます。相手の端は守り手を失い、後ろの香が奥まで進めます。',
      en: 'When edge pawns meet and both your silver and lance bear there, consider giving the silver for a lance and a pawn. The opponent’s edge loses its guard, and your own lance can run to the far end.',
    },
    {
      ja: '一枚の銀が筋を守っていたら、その銀に桂を打って当てます。銀が逃げても守りの仕事はできなくなるので、手薄になった筋をすぐ攻められます。',
      en: 'When a single silver holds a file shut, attack it with a knight. The silver may escape, but it can no longer do its job, so strike on that file at once.',
    },
  ],
  goalSfen: 'ln1g2knl/1r4g2/p1psppsp1/3p2p1p/1p5P1/2P3PSP/PPSPPP3/2GK3R1/LN3G1NL b Bb 1',
  rootComment:
    '角を交換したあと、右の銀を２六まで進めて２筋と端から攻める戦い方です。銀が前へ出ると香や歩に取られる場面もあるので、取り返したあとに何が手に残るかまで数えます。後手も角を持っているため、銀が離れた自陣の隙間にも注意してください。',
  rootCommentEn:
    'After trading bishops, send the right silver to 2f and attack on the second file and the edge. The silver may be captured along the way, so count what Sente holds once the exchange is over. Gote has a bishop in hand too; watch the gaps the silver leaves behind.',
  line: {
    moves: '2g2f 8c8d 7g7f 8d8e 8h7g 4a3b 7i8h 3c3d 2f2e 2b7g+ 8h7g 3a2b 6i7h 2b3c 3i3h 7a6b 3h2g 6c6d 2g2f 1c1d 1g1f 6b6c 3g3f 5a4b 5i6h 4b3a',
    notes: {
      4: '▲７七角で８六を守り、飛車先の歩交換を防ぎます。後で角交換になれば、７七へ銀が出る形になります。',
      5: '△３二金で２三を守り、先手の飛車先に備えます。',
      6: '▲８八銀は７七を後ろから支える手です。角を交換されても銀で取り返せます。',
      9: '△７七角成と後手から交換しました。成った馬が王手になっているので、先手は取り返します。',
      10: '▲同銀で角を一枚ずつ持ち合いました。７七の銀は８六を守り、角のいた役目を引き継ぎます。',
      12: '▲７八金で７七の銀と８七を守ります。右の銀を攻めに使うため、左側はこの金に任せます。',
      13: '△３三銀で２四を守りました。棒銀はこの守りをどう崩すかが課題になります。',
      14: '▲３八銀が攻めの出発点です。ここから２七、２六と飛車の前へ進みます。',
      16: '▲２七銀と飛車の前へ出ます。３筋ではなく飛車と同じ筋を進むのが棒銀の特徴です。',
      18: '▲２六銀で銀が２五の歩の後ろに並びました。次は１五か、歩を突いた後の２四へ進む余地を探します。',
      19: '△１四歩は銀が１五へ出るのを防ぐ受けです。',
      20: '▲１六歩で、次に１五の歩をぶつけられるようにします。銀と香が端に利いているので、二枚で攻められます。',
      22: '▲３六歩で３七を空け、桂が跳ねる場所を作ります。△５五角と打たれると飛車まで斜線が通りますが、銀がまだ２六にいるので、▲３七銀と引けば止まります。端で銀を渡したあとなら、もらった香を▲４六香と打って止めます。どちらも用意できない形では、この歩は突かずにおきます。',
      24: '▲６八玉で戦場の右側から離れ、７八の金に近づきます。端で駒を渡しても、玉がすぐには狙われにくくなります。',
    },
    notesEn: {
      4: '▲7七角 covers 8f and prevents the pawn trade. If the bishops are exchanged there, a silver will take its place.',
      5: '△3二金 guards 2c against Sente’s rook.',
      6: '▲8八銀 supports 7g from behind, ready to recapture if the bishops are traded.',
      9: '△7七角成 trades from Gote’s side. The horse gives check, so Sente recaptures.',
      10: '▲同銀 leaves a bishop in each hand. The silver on 7g takes over the job of guarding 8f.',
      12: '▲7八金 guards the silver on 7g and the pawn on 8g. It holds the left while the right silver attacks.',
      13: '△3三銀 guards 2d. Breaking this defense is the task of the climbing silver.',
      14: '▲3八銀 starts the attack. From here the silver heads for 2g and 2f in front of the rook.',
      16: '▲2七銀 steps in front of the rook. Moving up the rook’s own file is what defines Climbing Silver.',
      18: '▲2六銀 lines up behind the pawn on 2e. Next it looks for a way in through 1e or, after a pawn push, 2d.',
      19: '△1四歩 keeps the silver from stepping to 1e.',
      20: '▲1六歩 prepares contact on 1e, where the silver and lance both bear.',
      22: '▲3六歩 frees 3g for the knight. It also lets a bishop dropped with △5五角 see all the way to the rook, but the silver is still on 2f and can block with ▲3七銀. Once the silver has been given up on the edge, drop the lance you received with ▲4六香 to block instead. If you have neither answer, leave this pawn where it is.',
      24: '▲6八玉 leaves the right side and joins the gold on 7h. Pieces given up on the edge are then less dangerous to the king.',
    },
    asks: {
      4: '後手は次に８筋の歩を交換して、飛車を前へ出そうとしています。眠っている駒を使って、８六に利きを作ってください。',
      10: '馬は二枚の駒で取れます。桂を跳ねさせず、囲いの守り駒を一段前へ出す取り方はどちらですか？',
      12: '角を持ち合ったので、自陣の隙間に打ち込まれる心配が出てきました。左側の銀と８七を支えてください。',
      16: '右の銀を攻めに使います。飛車の筋の歩を後ろから押せるように、道のりの次の一歩を選んでください。',
      20: '端の歩で銀の進路を止められました。その端そのものを争点に変える準備をしてください。',
      24: '右側で戦いが始まりそうです。攻める前に、玉をその場所から遠ざけてください。',
    },
    asksEn: {
      4: 'Gote is about to trade pawns on the eighth file and bring the rook forward. Use an undeveloped piece to cover 8f.',
      10: 'Two pieces can take the horse. Which one keeps the knight at home and brings a castle piece forward?',
      12: 'With bishops in hand, gaps in your camp become targets. Support the left silver and the 8g pawn.',
      16: 'The right silver is your attacker. Take the next step on its way to supporting the rook’s pawn from behind.',
      20: 'The edge pawn blocks your silver’s path. Prepare to turn that edge into the battleground.',
      24: 'The fight will start on the right. Move your king away from it first.',
    },
    comment:
      '右銀２六、歩１六と２五、飛車２八を確認します。双方が角を持っているため、銀の進出先だけでなく角を打たれる斜めの道も見ます。次の枝は端で銀と香を交換する応手を選んだ比較です。',
    commentEn:
      'Locate the right silver on 2f, pawns on 1f and 2e, and rook on 2h. With bishops in both hands, inspect drop diagonals as well as the silver’s route. The branch selects replies that exchange a silver for a lance on the edge.',
    branches: [
      {
        kind: 'alt',
        moves: '1f1e 1d1e 2f1e 1a1e 1i1e',
        notes: {
          0: '▲１五歩で端を開きます。銀と香で取り返せる場所に争点を作りました。',
          2: '▲同銀と出ます。香で取られますが、後ろの香が取り返す計算です。銀を渡す代わりに香と歩を得て、端を破ります。',
          3: '△同香で銀を取りました。後手の端には守る駒がいなくなります。',
          4: '▲同香で香を取り返します。先手の香の前は敵陣の奥まで空いています。',
        },
        notesEn: {
          0: '▲1五歩 opens the edge at a point where both silver and lance can recapture.',
          2: '▲同銀 goes in first. The lance will capture it, but Sente’s lance recaptures: Sente gives a silver for a lance and a pawn, and breaks the edge.',
          3: '△同香 wins the silver but leaves Gote’s edge without a defender.',
          4: '▲同香 recaptures. Nothing now stands between Sente’s lance and the far end of the board.',
        },
        comment: '先手香１五と、双方が交換で得た持ち駒を確認します。ここから端の歩成りへの対応と、手持ちの香・桂の使い方を別々の枝で比べます。',
        commentEn:
          'Locate Sente’s lance on 1e and the pieces gained in hand. The following branches separately compare answering a promoted pawn and using a captured lance and knight.',
        branches: [
          {
            kind: 'alt',
            moves: 'P*1h 1e1a+ B*5e 2h1h 3b2b L*4f',
            notes: {
              0: '△１八歩。後手の次の狙いは△１九歩成です。と金ができると、桂や金が次々に狙われます。',
              1: '▲１一香成。受けずに攻め合います。１三で成ると桂に取られるので奥まで進み、次に２一の桂を取る狙いです。',
              2: '△５五角。飛車を遠くから狙ってきました。先手が▲３六歩と突いたときに、角から飛車までの斜めの道が開いていたのです。歩を突くと、その後ろの線が開きます。',
              3: '▲１八飛。大駒が狙われたら、ただ離れるのではなく、仕事の多い逃げ場所を選びます。ここなら角の線から外れ、成ろうとしていた歩も消え、開いた１筋で攻めにも使えます。',
              4: '△２二金。後手は桂を守り、１筋から入られるのを防ぎました。攻めの勢いを一度止める手です。',
              5: '▲４六香打。後手の角はまだ先手陣をにらんでいます。線の途中に守られた駒を置けば、角の働きを止めながら、４筋を下から攻められます。',
            },
            notesEn: {
              0: '△1八歩. Gote’s next idea is △1九歩成. A tokin there would go after Sente’s knight and gold one by one.',
              1: '▲1一香成. Sente races instead of defending. Promoting on 1c would lose the lance to the knight, so it goes all the way in and aims at the knight on 2a.',
              2: '△5五角. The bishop attacks Sente’s rook from afar. The diagonal opened when Sente pushed the pawn to 3f. Every pawn push opens a line behind it.',
              3: '▲1八飛. When a major piece is attacked, choose the escape square with the most jobs. This one leaves the diagonal, removes the pawn that was about to promote, and puts the rook on the open edge file.',
              4: '△2二金. Gote protects the knight and guards against an entry on the edge, slowing Sente’s attack.',
              5: '▲4六香打. Gote’s bishop still stares into Sente’s camp. A protected piece placed on its line shuts it off, and this one also attacks up the fourth file.',
            },
            asks: {
              1: '後手は次に歩を成り込むつもりです。受けずに攻め合うなら、桂に取られず、その桂を狙える場所で香を成るにはどうしますか？',
              3: '角が飛車を狙い、すぐそばの歩も次に成ろうとしています。一手で両方の心配を消せる逃げ場所はどこですか？',
            },
            asksEn: {
              1: 'Gote is about to promote a pawn. If you race instead of defending, how do you promote the lance where the knight cannot take it and becomes a target?',
              3: 'A bishop attacks your rook, and a pawn right beside it is about to promote. Which escape square removes both worries at once?',
            },
            comment:
              '飛車を逃がす一手で、と金の心配と角の当たりを同時に片づけました。大駒が狙われたら、逃げ場所を二つ三つ比べ、いちばん仕事の多い升を選んでください。先手は端で銀を渡しているので、後手がその銀をどこに打ってくるかにも気をつけます。',
            commentEn:
              'One rook move dealt with both the coming tokin and the bishop’s attack. When a major piece is attacked, compare two or three escapes and take the one with the most jobs. Sente gave up a silver on the edge, so also watch where Gote might drop it.',
          },
          {
            kind: 'alt',
            moves: 'P*1h 1e1a+ 1h1i+ 1a2a 3a4b N*4e 3c4d 2e2d 1i2i 2h1h',
            notes: {
              2: '△１九歩成。後手も攻め合いを選びました。次は２九の桂を取り、そのまま飛車にも迫る狙いです。',
              3: '▲２一成香。攻め合いでは、王手のかかる駒取りが最優先です。王手をされた側は、自分の攻めを一度止めなければなりません。△同玉なら香と桂の交換になり、玉が守りの薄い端へ誘い出されます。',
              4: '△４二玉。後手は玉を中央側へ逃がしました。端は先手のものになっています。',
              5: '▲４五桂打。２筋の突破を止めているのは３三の銀です。守りの要を見つけたら、その駒を直接どかしにいきます。',
              6: '△４四銀。銀は逃げて桂に当ててきました。けれども、２四を守る仕事はもうできません。',
              7: '▲２四歩。守り手がいなくなった筋を、すぐに攻めます。△同歩なら▲同飛と前に出られます。',
              8: '△２九と。後手も桂を取り、飛車に当ててきました。攻め合いでは、相手の次の一手も必ず数えます。',
              9: '▲１八飛。逃げる手を攻めの手にします。と金から離れながら、香が通って開いた１筋に回り、次は１二へ成り込む狙いです。',
            },
            notesEn: {
              2: '△1九歩成. Gote races too. The next idea is to take the knight on 2i and then bother Sente’s rook.',
              3: '▲2一成香. In a race, a capture with check comes first, because the checked side must stop its own attack. After △同玉 Sente has traded a lance for a knight and drawn the king toward the open edge.',
              4: '△4二玉. Gote runs toward the center, leaving the edge to Sente.',
              5: '▲4五桂打. The silver on 3c is what holds the second file. Once the key defender is found, attack it directly.',
              6: '△4四銀. The silver escapes and attacks Sente’s knight, but it can no longer guard 2d.',
              7: '▲2四歩. Strike the file at once now that its guard has gone. After △同歩 the rook comes forward with ▲同飛.',
              8: '△2九と. Gote takes the knight and attacks Sente’s rook. In a race, always count the opponent’s next move as well.',
              9: '▲1八飛. Turn the escape into an attack. The rook leaves the tokin, takes the edge file the lance opened, and aims to promote on 1b.',
            },
            asks: {
              3: '後手は次に桂を取り、飛車にも迫ってきます。相手の攻めを一度止めながら得をする手はありませんか？',
            },
            asksEn: {
              3: 'Gote is about to take your knight and then bother the rook. Is there a move that gains something while forcing Gote’s attack to pause?',
            },
            comment:
              '攻め合いで役に立つ考え方を三つ使いました。相手が必ず返事をする手を先に指す、守りの要を狙ってどかす、逃げる手を攻めにも使う、の三つです。後手にも△２七角のような反撃があるので、どちらが先に玉へ届くかを一手ずつ数えてください。',
            commentEn:
              'This line used three ideas that help in any race: play the moves the opponent must answer first, chase away the key defender, and make each escape attack something. Gote has counters such as △2七角, so count move by move who reaches the king first.',
          },
        ],
      },
    ],
  },
}
