export default {
  id: 'ibisha-vs-shikenbisha--yamada',
  title: '山田の構想：３二銀を見て歩から接触する',
  titleEn: 'The Yamada Plan: Pawn Contact against a Silver on 3b',
  myStrategy: 'ibisha',
  opponentStrategy: 'shikenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '四間飛車の３二銀型に対して３五歩を先に入れ、左銀を活用する山田定跡の標準的な構想から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '後手銀が３二に残る配置へ３五歩から接触する。左銀は５七・４六・３五へ進む。後手が３六歩と進めた場合はその歩が残り、角交換では３二の銀が３三へ取り返せる。',
  goalLabel: '３二銀と交換後の残り駒を確認する',
  ideas: [
    {
      ja: '狙う歩にまだ銀の守りが届いていなければ、守りが整う前に仕掛けます。一歩渡しても、相手の受けが遅れている間に銀が前へ出られます。',
      en: 'When the pawn you are aiming at has no silver guarding it yet, start the fight before the defense is ready. You may give up a pawn, but your silver gets forward while their guard is still on its way.',
    },
    {
      ja: '相手の歩が銀の横を抜けて進んできたら、次は成り込みです。と金をどの駒で取るかを先に決めておきます。放って成り合うと、と金に銀や金を次々取られます。',
      en: 'When an enemy pawn slips past your silver, promotion is next. Decide in advance which piece will take the tokin, because if you ignore it and race, it eats your silver and gold one after the other.',
    },
    {
      ja: '前へ出た銀に支えがないときは、角を打って攻めを足す前に、相手の角打ちで狙われないかを見ます。飛車が後ろにいる筋なら、すぐに銀を交換するほうが安全です。',
      en: 'When your advanced silver has no support, check whether a bishop drop could attack it before you add an attacker of your own. If your rook stands behind the file, trading the silver at once is safer.',
    },
  ],
  goalSfen: 'ln1g3nl/1ks1gr3/ppp3spp/3pp4/5pSP1/2P1P1p2/PP1P1P2P/2KGGS1R1/LN5NL b Bbp 1',
  rootComment:
    '後手の銀がまだ３二にいる間に、３五の歩から早めに仕掛ける急戦です。３四の歩を守る銀が来ていないので、左銀を５七、４六、３五と素早く前へ出せます。後手は歩を３六へ伸ばしたり４五の歩で角道を開いたりして反撃するので、残った歩の成りに気をつけてください。',
  rootCommentEn:
    'Strike early with a push to 3e while Gote’s silver is still on 3b. The pawn on 3d has no silver guarding it yet, so Sente’s left silver can race through 5g and 4f to 3e. Gote counters by advancing the pawn to 3f or opening the bishop’s diagonal with a push to 4e; watch for that pawn promoting.',
  line: {
    moves:
      '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b4b 5g5f 3a3b 5i6h 5a6b 6h7h 6b7b 4i5h 7b8b 7i6h 7a7b 6h5g 4a5b 6i6h 6c6d 3g3f 5c5d 3f3e 3d3e 5g4f 3e3f 4f3e 4d4e 8h3c+ 3b3c',
    notes: {
      5: '△３三角で２四を守り、飛車先の歩交換を防いでいます。',
      6: '▲４八銀で右銀は守りに残します。攻めるのは左銀です。',
      9: '△３二銀。この銀が４三へ上がると３四を守れますが、今はまだ利いていません。先手はこの間に仕掛けます。',
      12: '▲７八玉で戦いの起こる右側から離れました。',
      16: '▲６八銀で左銀を起こします。５七、４六と進む攻めの主役です。',
      18: '▲５七銀で４六へあと一歩です。５六の歩を突いておいた効果で、中央に銀の居場所ができました。',
      20: '▲６八金で玉の横を固めます。銀が出ていった側の守りを補います。',
      22: '▲３六歩で３筋の仕掛けを準備します。',
      24: '▲３五歩と早めに仕掛けます。△同歩なら、左銀が一気に前へ出る目標ができます。',
      25: '△同歩と取って一歩得しましたが、歩が３五へつり出されています。',
      26: '▲４六銀で３五の歩を狙います。歩を取り返しながら前へ出るのが理想です。',
      27: '△３六歩と逃げながら進み、３七での成りを見せてきました。',
      28: '▲３五銀と出て、２四や３四への進出を狙います。３筋の歩を取り返すより、銀の前進を優先しました。',
      29: '△４五歩で角道を通し、角交換で先手の攻めを軽くしようとしています。',
      30: '▲３三角成と交換し、２四を守る角を消します。後手が何で取り返すかで、次の２四の攻防が変わります。',
      31: '△同銀と取り返しました。３二に銀がいたおかげで、２四を銀で守り直せています。',
    },
    notesEn: {
      5: '△3三角 guards 2d against a trade on the rook’s file.',
      6: '▲4八銀 keeps the right silver for defense. The left one will attack.',
      9: '△3二銀 does not yet guard 3d; it would from 4c. Sente aims to attack before that happens.',
      12: '▲7八玉 takes the king away from the coming fight.',
      16: '▲6八銀 activates the left silver, the main attacker, which will travel to 5g and 4f.',
      18: '▲5七銀 is one step from 4f. The earlier push to 5f made this square available.',
      20: '▲6八金 closes the king’s side where the silver has left.',
      22: '▲3六歩 prepares contact on the third file.',
      24: '▲3五歩 strikes early. After △同歩 the left silver has a target to advance against.',
      25: '△同歩 wins a pawn, but the pawn has been drawn out to 3e.',
      26: '▲4六銀 targets the pawn on 3e, hoping to regain it while moving forward.',
      27: '△3六歩 slips past the silver and threatens to promote on 3g.',
      28: '▲3五銀 aims for 2d or 3d. Advancing the silver takes priority over chasing the pawn.',
      29: '△4五歩 opens the diagonal, hoping a bishop trade will ease the pressure.',
      30: '▲3三角成 trades off the guard of 2d. What Gote recaptures with will shape the fight there.',
      31: '△同銀 recaptures. Because the silver was on 3b, it can now guard 2d in the bishop’s place.',
    },
    asks: {
      18: '仕掛けたあと、すぐに３筋へ応援に行ける銀が必要です。左銀を中央まで進めてください。',
      24: '３四の歩には、まだ守りの銀が利いていません。後手の銀が上がってくる前に、どこから戦いを始めますか？',
      26: '歩を一枚渡して攻めを始めました。その歩を目標にして、攻めの駒を前へ出してください。',
      28: '目標の歩は前へ逃げました。後手の角の頭へ迫れる場所が空いています。守りに戻らず、攻めを続けてください。',
      30: '角どうしの斜線が開き、２四を守る角と向かい合いました。攻めの邪魔になる駒を先に消してください。',
    },
    asksEn: {
      18: 'After you strike you will need a silver that can reach the third file quickly. Bring the left one to the center.',
      24: 'No silver guards the pawn on 3d yet. Where do you open the fight before Gote’s silver moves up?',
      26: 'You gave up a pawn to start the attack. Advance your attacking piece with that pawn as its target.',
      28: 'The pawn has run past you, leaving a square free near the head of Gote’s bishop. Keep attacking instead of turning back.',
      30: 'The diagonal has opened onto the bishop that guards 2d. Remove that obstacle to your attack first.',
    },
    comment:
      '先手銀３五、後手銀３三、後手歩３六が残り、双方が角を持っています。歩３六は３七へ進んで成る候補もあるため、２筋への攻めだけを追わず、相手の歩の位置も確かめます。',
    commentEn:
      'Sente’s silver stands on 3e, Gote’s silver on 3c and Gote’s pawn on 3f; both sides hold a bishop. The pawn may advance to 3g and promote, so examine its location alongside possible attacks on the second file.',
    branches: [
      {
        kind: 'main',
        moves: '2e2d 2c2d 3e2d 3c2d 2h2d 4b4c 2d2h',
        asks: {
          0: '前に出た銀には、まだ支えがありません。狙われる前に、飛車と協力できる筋で戦いを起こす手はどれですか？',
        },
        asksEn: {
          0: 'Your advanced silver has no support yet. Before it becomes a target, where do you start the fight so that it works with your rook?',
        },
        notes: {
          0: '▲２四歩で、銀と飛車が協力できる場所に争点を作ります。',
          2: '▲同銀と銀をぶつけます。後ろに飛車がいるので、銀を取られても飛車で取り返せます。',
          4: '▲同飛で銀を取り返し、銀交換が終わりました。飛車は２一の桂にも当たっています。',
          5: '△４三飛と浮いて２三を横から守り、飛車の成り込みを防いでいます。',
          6: '▲２八飛と引き、前線で角や銀を打たれて追われるのを避けます。２筋への縦の利きは残っています。',
        },
        notesEn: {
          0: '▲2四歩 makes contact where the silver and rook can cooperate.',
          2: '▲同銀 offers a silver trade. With the rook behind, any capture can be answered.',
          4: '▲同飛 regains the silver and completes the trade. The rook also attacks the knight on 2a.',
          5: '△4三飛 lifts the rook to guard 2c sideways and stop the promotion.',
          6: '▲2八飛 withdraws before a dropped bishop or silver can chase the rook. It still bears down the second file.',
        },
        comment:
          '双方が角と銀を一枚ずつ持ち、先手は歩一枚、後手は歩二枚です。飛車は２八と４三、後手歩は３六に残っています。銀を交換しただけで２筋の勝敗は決まりません。盤上と持ち駒を合わせて次を読みます。',
        commentEn:
          'Both sides hold a bishop and silver. Sente has one pawn in hand and Gote two. The rooks stand on 2h and 4c, and Gote’s pawn remains on 3f. The silver exchange alone does not decide the second-file attack; read the board and hands together.',
        branches: [
          {
            kind: 'alt',
            moves: '4c5c 2h2b+',
            notes: {
              0: '△５三飛と寄ると、４三から２三へ通っていた横の守りが、そのまま続くかが問題になります。',
              1: '▲２二飛成で２一の桂、１一の香、５二の金に当てます。２三で成ると５三の飛車に横から取られるので、その先まで入りました。',
            },
            notesEn: {
              0: '△5三飛 shifts along the rank. Look at which squares on the second file remain covered.',
              1: '▲2二飛成 attacks the knight on 2a, the lance on 1a and the gold on 5b. On 2c the rook on 5c could capture it, so it goes one square deeper.',
            },
            asks: {
              1: '２筋には後手の歩がありません。飛車を敵陣のどこまで進めれば、桂・香・金に同時に当たりますか？',
            },
            asksEn: {
              1: 'Gote has no pawn on the second file. How far should the rook go to attack a knight, a lance and a gold at once?',
            },
            comment:
              '先手は竜２二を作りましたが、後手玉８二の周りには銀７二・金６一と５二が残ります。先手の持ち駒は角・銀・歩、後手は角・銀・歩二枚です。成駒と持ち駒の利益を、相手玉の守りと分けて数えます。',
            commentEn:
              'Sente has a dragon on 2b, while Gote’s king on 8b retains silver 7b and golds 6a and 5b. Sente holds a bishop, silver and pawn; Gote holds a bishop, silver and two pawns. Assess promotion and hands separately from the opponent’s king defenders.',
          },
        ],
      },
      {
        kind: 'deviation',
        moves: 'B*6f B*5c',
        punishNote: '▲６六角と打っても３三の銀は桂に守られています。△５三角と打ち返され、支えのない３五の銀が先に狙われます。',
        punishNoteEn:
          'After ▲6六角 the silver on 3c is still protected by the knight. △5三角 answers, and Sente’s unsupported silver on 3e becomes the target first.',
        notes: {
          0: '▲６六角。３三の銀をにらむ手ですが、攻めの銀を支える手ではありません。',
          1: '△５三角打。４四を通って３五の銀に当たります。銀を引けば攻めは止まり、放っておけば取られます。',
        },
        notesEn: {
          0: '▲6六角 aims at the silver on 3c but does nothing to support Sente’s own silver.',
          1: '△5三角打 attacks the silver on 3e through 4d. If it retreats, the attack stops; if it is ignored, it is taken.',
        },
        comment: '持ち駒の角は、相手も同じように使えます。打つ前に、自分の前線に守りのない駒がないかを確かめます。',
        commentEn: 'Both sides can use a bishop in hand. Before dropping one, Sente should check whether anything on the front line is undefended.',
      },
      {
        kind: 'alt',
        moves: '2e2d 3f3g+',
        notes: {
          0: '▲２四歩に対して、後手が受けずに攻め合う変化です。',
          1: '△３七歩成で、と金が２八の飛車と４八の銀に当たりました。銀や桂で取れるので、まずその取り返しを考えます。',
        },
        notesEn: {
          0: '▲2四歩 is met here by a counterattack instead of a defense.',
          1: '△3七歩成 attacks the rook on 2h and the silver on 4h. Sente’s silver or knight can capture it, so consider that first.',
        },
        comment: '先手番です。と金３七は銀４八へ当たり、先手銀４八も３七を取れます。次の失敗例は、この取り返しを選ばず歩成りを急ぐ手から始めます。',
        commentEn:
          'Sente moves next. Tokin 3g attacks silver 4h, while that silver can capture on 3g. The mistake branch begins when Sente chooses to rush its own promotion instead of that recapture.',
        branches: [
          {
            kind: 'deviation',
            moves: '2d2c+ 3g4h 2c3c 4h5h',
            notes: {
              0: '▲２三歩成は攻め合いですが、自陣のと金を放置しています。相手のと金の方が大きな駒に当たっています。',
              1: '△２八とで飛車を取る手も合法です。この枝では後手がその飛車取りを選ばず、△４八とで銀を先に取る応手を比べます。',
              2: '▲３三とで先手も銀を取ります。',
              3: '△５八とで後手がさらに金を取ります。と金は、次に６八の金を王手で取る狙いも持っています。',
            },
            notesEn: {
              0: '▲2三歩成 races ahead but ignores the tokin in Sente’s camp, which attacks more valuable pieces.',
              1: '△2八と can legally capture the rook. This branch instead selects △4八と, capturing the silver first rather than taking that rook.',
              2: '▲3三と captures Gote’s silver.',
              3: '△5八と additionally captures a gold, and the tokin can take the gold on 6h with check next.',
            },
            comment:
              '先手が銀を一枚取る間に、後手は銀と金を取り、と金が玉のそばまで来ました。自分の歩が成る速さだけを比べず、相手のと金が次に取る駒も数える必要があります。',
            commentEn:
              'While Sente captured one silver, Gote took a silver and a gold and brought the tokin next to Sente’s king. Compare what Gote’s tokin captures next, not only how quickly Sente’s pawn promotes.',
          },
        ],
      },
    ],
  },
}
