export default {
  id: 'ittezon-vs-hayakurigin',
  title: '一手損角換わり対早繰り銀：３筋の受けと８八の守り',
  titleEn: 'Tempo-loss Bishop Exchange vs Rapid Silver: Defending the Third File and 8h',
  myStrategy: 'ittezon',
  opponentStrategy: 'hayakurigin',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '一手損角換わりと早繰り銀の基本形をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '後手が自分の手で角を８八へ成り込み、先手銀に取らせた。後手は銀３三と金３二・５二で中央を支え、先手の右銀は４六まで進む。３筋で歩を交換したあと先手は３五の後手歩を銀で取る前に金７八を加え、後手は銀３四で３筋を押さえた。先手の２四歩は後手歩に取られ、互いに角を持つ局面。',
  goalLabel: '早繰り銀４六に銀３四を向け、２筋も受ける',
  ideas: [
    {
      ja: '相手の銀が一つ上がったら、その前にある歩を見ます。どの歩が進むかで銀の通る筋が分かるので、行き先が決まる前に金銀を寄せておきます。',
      en: 'When their silver takes its first step, look at the pawns ahead of it. The one that moves up shows which file the silver will use, so gather a gold and silver before the route is settled.',
    },
    {
      ja: '相手が銀の攻めを急いでいたら、反対側の金がまだ初めの位置にいるかを確かめます。守りが届かないなら、飛車の前の歩を交換し、空いた筋に持ち歩を打って桂を狙えます。',
      en: 'When they rush a silver forward, check whether the gold on the other side is still at home. If it cannot help, trade the pawn in front of your rook and drop one on the open file against the knight.',
    },
    {
      ja: '狙っていた弱点を相手が一手で直したら、反撃は取りやめて受けに切り替えます。相手もその一手だけ攻めが遅れたので、銀を前へ出して押さえる時間があります。',
      en: 'When they repair the weakness you were aiming at, drop the counterattack and switch to holding. Their attack is one move slower too, which gives you time to step up with a silver.',
    },
  ],
  goalSfen: 'lns1k2nl/1r2g1g2/2ppp3p/p4psp1/1p4p2/2P2S3/PPSPPP2P/2GK3R1/LN3G1NL b Bb2p 1',
  rootComment:
    '後手が早めに角を交換する一手損角換わりに、先手が右銀を４六へ急ぐ早繰り銀で攻めてくる形です。後手は３筋の歩がぶつかる場所を銀で支え、先手陣の守りが遅れれば８筋から反撃します。先手の左の金がどこにいるかで、反撃が成立するかどうかが変わります。',
  rootCommentEn:
    'Gote trades bishops early and spends a tempo; Sente answers with Fast Silver, rushing the right silver to 4f. Support the contact point on the third file with Gote’s silver, and counterattack on the eighth file if Sente’s defense lags. Whether that works depends on where Sente’s left gold stands.',
  line: {
    moves: '7g7f 3c3d 2g2f 8c8d 2f2e',
    notes: {
      1: '△３四歩で角道を開き、角交換をいつでもできるようにします。',
      3: '△８四歩で飛車先を一つ進めます。８五まで伸ばすかは、角を交換してから決められます。',
      4: '▲２五歩で２四の歩交換が見えてきました。後手は角をどう扱うかを決める場面です。',
    },
    notesEn: {
      1: '△3四歩 opens the diagonal and makes a bishop trade possible at any time.',
      3: '△8四歩 advances the rook’s pawn one step. Whether to go to 8e can wait until after the trade.',
      4: '▲2五歩 brings a trade on 2d into view. Gote now has to decide what to do with the bishop.',
    },
    branches: [
      {
        kind: 'main',
        moves: '2b8h+ 7i8h 3a2b 3i3h 4a3b 3g3f 2b3c 3h3g 6a5b 3g4f 4c4d 8h7g 8d8e 5i6h 9c9d 3f3e 3d3e',
        notes: {
          0: '△８八角成と交換します。先手の銀が取り返しながら進むので一手損ですが、後手は８筋の歩を保留した形を選べます。',
          1: '▲同銀で角を持ち合い、先手の銀が一つ前へ出ました。',
          2: '△２二銀で角のいた場所を埋め、２三を守ります。次に３三へ上がれます。',
          3: '▲３八銀で右の銀が動き始めました。２七なら棒銀、３七なら早繰り銀になります。',
          4: '△３二金で２三と３三を支えます。攻めの方向が決まる前に指しておける受けです。',
          5: '▲３六歩で３七を空けました。早繰り銀の可能性が高くなっています。',
          6: '△３三銀は２四・３四・４四に利きます。３筋の歩がぶつかったときに、前へ出て対抗できる位置です。',
          8: '△５二金で中央を固めます。角の打ち込みを防ぎ、３二の金と間を分担する形です。',
          9: '▲４六銀で３五の歩突きを後押しする位置に着きました。',
          10: '△４四歩で４五に利かせます。銀がまっすぐ前へ出れば歩で取れます。',
          11: '▲７七銀で８六を守ります。８八が空いたことを覚えておいてください。',
          12: '△８五歩で飛車先を伸ばします。攻められたときに８六で反撃する用意です。',
          14: '△９四歩で端を突き、先手の仕掛けを待ちます。',
          15: '▲３五歩と仕掛けました。取れば４六の銀が前へ出る狙いです。',
          16: '△同歩と取って持ち歩を作ります。この歩は、８筋の反撃で使う大事な一枚になります。',
        },
        notesEn: {
          0: '△8八角成 trades. Sente’s silver develops with the recapture, which costs Gote a tempo, but Gote’s eighth-file pawn stays flexible.',
          1: '▲同銀 leaves a bishop in each hand and brings Sente’s silver forward.',
          2: '△2二銀 fills the bishop’s square, guards 2c and can go to 3c next.',
          3: '▲3八銀 starts the right silver. Going to 2g means Climbing Silver; 3g means Fast Silver.',
          4: '△3二金 supports 2c and 3c. It is useful whichever way Sente attacks.',
          5: '▲3六歩 opens 3g, which points to Fast Silver.',
          6: '△3三銀 covers 2d, 3d and 4d, and can step up to meet contact on the third file.',
          8: '△5二金 firms up the center against bishop drops while the other gold watches the right.',
          9: '▲4六銀 reaches the post from which it backs a push to 3e.',
          10: '△4四歩 controls 4e, so the silver cannot step straight forward without being taken.',
          11: '▲7七銀 covers 8f. Remember that 8h is now empty.',
          12: '△8五歩 extends the rook’s pawn, preparing a counterattack on 8f.',
          14: '△9四歩 pushes the edge pawn and waits for Sente to commit.',
          15: '▲3五歩 starts the attack. If Gote captures, the silver on 4f can come forward.',
          16: '△同歩 gains a pawn in hand, an important resource for the counterattack on the eighth file.',
        },
        asks: {
          0: '角どうしが向かい合っています。８筋の歩を伸ばす前に、角を持ち合う形へ自分から進めてください。',
          4: '先手の飛車先は伸び、右の銀も動き始めました。２筋と３筋のどちらから来ても対応できる守りを加えてください。',
          6: '先手の銀は３筋から前へ出てきそうです。２四と３四の両方に利く場所へ、守りの駒を上げてください。',
          10: '先手の銀が４六まで来ました。この銀がさらに４筋を前進する道を、歩で押さえてください。',
        },
        asksEn: {
          0: 'The bishops face each other. Before pushing further on the eighth file, take the initiative and put both bishops in hand.',
          4: 'Sente’s rook pawn is advanced and the right silver is moving. Add a defender that helps against both the second and third files.',
          6: 'Sente’s silver is likely to come up the third file. Raise a defender to where it covers both 2d and 3d.',
          10: 'Sente’s silver has reached 4f. Use a pawn to control its way forward on the fourth file.',
        },
        comment: '先手が３五の歩をすぐ取るか、先に自陣を固めるかの分かれ道です。先手の左の金はまだ６九にいて、８八には誰も利かせていません。',
        commentEn: 'Sente must choose between taking on 3e at once and tidying up first. The left gold is still on 6i, a long way from 8h.',
        branches: [
          {
            kind: 'main',
            moves: '6i7h 3c3d 2e2d 2c2d',
            notes: {
              0: '▲７八金は、歩を取る前に８八と８七を守る落ち着いた手です。これで８筋の反撃は簡単には決まりません。',
              1: '△３四銀で３五の歩を後ろから支えます。先手の銀が取れば銀交換になり、２五の歩にも当たっています。',
              2: '▲２四歩で当たりになっていた歩を交換に使いました。',
              3: '△同歩と取ります。銀が３四へ出て２三の守りが減っているので、次に飛車が２四へ出る手に注意が必要です。',
            },
            notesEn: {
              0: '▲7八金 guards 8h and 8g before taking the pawn, so an eighth-file counterattack is no longer simple.',
              1: '△3四銀 backs up the pawn on 3e. If Sente’s silver takes it, the silvers are traded; the pawn on 2e is attacked too.',
              2: '▲2四歩 uses the attacked pawn to offer a trade.',
              3: '△同歩 captures. With the silver on 3d there are fewer defenders near 2c, so watch for the rook coming to 2d.',
            },
            asks: {
              1: '先手は守りに一手使いました。取った３五の歩を支え、銀の前進も止める手を選んでください。',
            },
            asksEn: {
              1: 'Sente spent a move on defense. Support the pawn you won on 3e and stop the silver from advancing.',
            },
            comment: '後手は３筋の歩を支え、持ち歩も二枚あります。先手は飛車で２四の歩を取れるので、２三へ歩を打つ受けを用意しておきます。',
            commentEn: 'Gote supports the third-file pawn and holds two pawns in hand. Sente’s rook can take on 2d, so keep a pawn drop on 2c ready.',
          },
          {
            kind: 'deviation',
            moves: '4f3e 8e8f 8g8f P*8h',
            notes: {
              0: '▲３五銀は歩を取り返す自然な手に見えます。しかし、左の金が６九に残ったままです。',
              1: '△８六歩と突いて８筋を開きます。▲同歩でも▲同銀でも、８八の守りが薄いことが狙い目です。',
              2: '▲同歩で８筋の歩が消えました。後手はこの筋にもう一度歩を打てます。',
              3: '△８八歩で８九の桂に当てます。７七の銀が戻って取れば８六の守りが外れ、飛車が走れます。金が７八にいれば金で取られていたところです。',
            },
            notesEn: {
              0: '▲3五銀 looks natural, but the left gold is still on 6i.',
              1: '△8六歩 opens the eighth file. However Sente captures, the thin defense of 8h is the target.',
              2: '▲同歩 removes Gote’s pawn from the file, so Gote can drop another one there.',
              3: '△8八歩 attacks the knight on 8i. If the silver on 7g drops back to take it, 8f loses its guard and the rook runs in. With a gold on 7h this drop would simply be captured.',
            },
            asks: {
              1: '先手は攻めを急ぎ、左側の守りを後回しにしました。その弱点に向けて、飛車の筋から反撃してください。',
              3: '８筋に自分の歩がなくなりました。持ち歩一枚で、逃げにくい下段の駒を狙える場所を見つけてください。',
            },
            asksEn: {
              1: 'Sente hurried the attack and left the left side undefended. Strike back along your rook’s file.',
              3: 'You no longer have a pawn on the eighth file. Find where a dropped pawn attacks a back-rank piece that cannot easily run.',
            },
            punishNote:
              '▲３五銀で歩は取れますが、金が６九に残っているので、８筋の歩を交換されて８八に歩を打たれます。先に▲７八金と上がれば、金が８八を守ります。',
            punishNoteEn:
              '▲3五銀 wins a pawn, but the gold is still on 6i, so Gote trades pawns on the eighth file and drops one on 8h. Playing ▲7八金 first would guard 8h.',
            comment: '先手は３筋で歩を取りましたが、左側の桂が狙われています。先手の金の位置を見て、守りが遅れていれば８筋から動くのが後手の反撃の目安です。',
            commentEn:
              'Sente regained a pawn on the third file, but the knight on the left is in trouble. Check the position of Sente’s gold: if the defense is late, the eighth file is where Gote counterattacks.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '8d8e 8h2b+ 3a2b',
        notes: {
          0: '△８五歩は、角を交換せずに飛車先を伸ばす比較の手です。',
          1: '▲２二角成と、今度は先手から角を交換しました。手を使ったのは先手の側です。',
          2: '△同銀で、後手の銀が取り返しながら進みます。本線とは手得と手損の立場が逆になりました。',
        },
        notesEn: {
          0: '△8五歩 is the comparison: advancing the rook’s pawn without trading bishops.',
          1: '▲2二角成 has Sente trade instead, so it is Sente who spends the move.',
          2: '△同銀 develops Gote’s silver with the recapture. The gain and loss of tempo are reversed compared with the main line.',
        },
        comment: '本線では後手の歩が８四に残り、先手の銀が８八へ進みました。この枝では歩が８五まで伸び、後手の銀が２二にいます。この差が一手損の中身です。',
        commentEn:
          'In the main line Gote’s pawn stays on 8d and Sente’s silver reaches 8h. Here the pawn is on 8e and Gote’s silver is on 2b. That difference is the lost tempo.',
      },
      {
        kind: 'alt',
        moves: '2b8h+ 2h8h 8d8e',
        notes: {
          0: '△８八角成で同じ角交換をします。',
          1: '▲同飛と飛車で取る応手です。２五の歩を支えていた飛車が、８筋へ移りました。',
          2: '△８五歩で８筋の歩を伸ばします。先手は２筋の攻めをすぐには続けられません。',
        },
        notesEn: {
          0: '△8八角成 makes the same bishop trade.',
          1: '▲同飛 recaptures with the rook, which leaves the pawn on 2e behind and moves to the eighth file.',
          2: '△8五歩 advances on the eighth file. Sente cannot continue the second-file attack at once.',
        },
        comment: '飛車が２筋を離れたので、早繰り銀の攻めは力を失います。先手が銀で取るのが普通なのはこのためです。',
        commentEn: 'With the rook off the second file, Fast Silver loses its force. That is why Sente normally recaptures with the silver.',
      },
    ],
  },
}
