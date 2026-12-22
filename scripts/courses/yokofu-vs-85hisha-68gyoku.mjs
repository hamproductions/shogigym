export default {
  id: 'yokofu-vs-85hisha--68gyoku',
  title: '横歩取り対△８五飛：６八玉と角打ちの切り返し',
  titleEn: 'Side Pawn Picker vs R8e: K6h and a Bishop Counter',
  myStrategy: 'yokofudori',
  opponentStrategy: 'yoko-85hi',
  mySide: 'sente',
  userSide: 'sente',
  source: '横歩取りと△８五飛の基本配置をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '先手は飛車３四で横歩を取り、後手の飛車８五に対して玉を６八へ上げた。後手飛車の２五への転回を歩２八打で受けると、後手は歩２七打で２八の歩を狙う。角交換後の角１六打が飛車２五に当たり、飛車を８五に戻させた。先手は銀８八を上げ、飛車３六と角１六を働かせるが、２七の後手歩も残る局面。',
  goalLabel: '６八玉から２筋を受け、角１六で飛車に当てる',
  ideas: [
    {
      ja: '飛車を止めている歩の前に歩を打たれたら、次は成り込む狙いです。受けるだけでなく、後ろの飛車に当たる持ち駒を探します。飛車が逃げれば、歩の攻めは勢いを失います。',
      en: 'When a pawn is dropped against the pawn that shuts out the enemy rook, promotion is the next idea. Do not only defend; look for a drop that hits the rook behind it, because the pawn’s attack fades once the rook has to run.',
    },
    {
      ja: '角を交換したら、自分の角が立っていた筋を確かめます。そこが空くと相手の飛車が奥の桂まで見通せるので、銀を上げて閉じます。',
      en: 'When your bishop leaves in a trade, check the file it was standing on. The enemy rook may now see all the way to your knight, so step a silver up to close the file.',
    },
    {
      ja: '飛車が狙われて引くときは、味方の角の斜線から外れる升を選びます。飛車がどくだけで角が遠くまで利き、逃げた手に狙いが加わります。',
      en: 'When your rook has to retreat, choose a square off your own bishop’s diagonal. Stepping aside lets the bishop reach further, so the retreat carries a threat.',
    },
  ],
  goalSfen: 'lnsgkg1nl/9/p1pppp1sp/9/1r7/2P3R1B/P2PPPPpP/1SGK3P1/LN3GSNL w 2Pbp 1',
  rootComment:
    '横歩を取ったあと、８五に構えた後手の飛車に対して玉を６八へ上げる形です。玉は左の金と近くなりますが、右側の２筋は手薄になります。後手の飛車が回ってきたら歩で受け、角を交換して飛車に当てる反撃を探してください。',
  rootCommentEn:
    'After taking the side pawn, Sente meets Gote’s rook on 8e by moving the king to 6h. The king stays close to the left gold, but the second file becomes thin. When the rook swings across, defend with a pawn and look for a bishop trade followed by a drop that hits the rook.',
  line: {
    moves: '7g7f 3c3d 2g2f 8c8d 2f2e 8d8e 6i7h 8e8f 8g8f 8b8f 2e2d 2c2d 2h2d 8f8b 2d3d 8b8e 5i6h',
    notes: {
      6: '▲７八金で８七と角を守り、８筋の歩交換に備えます。',
      9: '△同飛で歩を取り返し、互いに持ち歩ができました。',
      10: '▲２四歩で飛車の道を開きます。',
      12: '▲同飛で四段目へ出て、横への動きも狙えるようになりました。',
      13: '△８二飛と引いて、先手の動きを見ています。',
      14: '▲３四飛で横歩を取りました。歩得ですが、これからは飛車を狙う手に注意が必要です。',
      15: '△８五飛と五段目に構え、横に回る攻めを見せています。',
      16: '▲６八玉で７八の金に寄り添います。左側は固くなりますが、２筋は歩や角で別に守る必要があります。',
    },
    notesEn: {
      6: '▲7八金 guards 8g and the bishop before the trade on the eighth file.',
      9: '△同飛 regains the pawn, giving each side one in hand.',
      10: '▲2四歩 opens the rook’s file.',
      12: '▲同飛 reaches the fourth rank and can now move sideways.',
      13: '△8二飛 retreats and waits.',
      14: '▲3四飛 takes the side pawn. Sente is ahead in material but must watch for attacks on the rook.',
      15: '△8五飛 settles on the fifth rank, ready to swing sideways.',
      16: '▲6八玉 joins the gold on 7h. The left is solid, but the second file must be defended separately with a pawn or bishop.',
    },
    asks: {
      14: '四段目に出た飛車は横にも動けます。無防備な歩を取って、駒得で戦いを始めてください。',
      16: '後手の飛車が動き出す前に、玉を左の金と連絡できる場所へ整えてください。',
    },
    asksEn: {
      14: 'Your rook on the fourth rank can move sideways. Win an undefended pawn and start the fight ahead in material.',
      16: 'Before Gote’s rook starts moving, bring your king into contact with the left gold.',
    },
    branches: [
      {
        kind: 'main',
        moves: '8e2e P*2h P*2g 8h2b+ 3a2b B*1f 2e8e 7i8h 2b2c 3d3f',
        notes: {
          0: '△２五飛と回り、玉から遠い２筋を攻めてきました。',
          1: '▲２八歩で飛車の侵入を防ぎます。３九の銀が後ろで支えています。',
          2: '△２七歩とたたいて、２八の歩を取って成る狙いです。',
          3: '▲２二角成と交換を迫ります。王手ではありませんが、放っておくと馬に桂や銀を取られるので、後手は取り返します。',
          4: '△同銀で角を持ち合いました。',
          5: '▲１六角は２五の飛車と２七の歩に当たります。飛車が逃げれば、２筋の攻めが遅れます。',
          6: '△８五飛と戻り、角のいなくなった８筋から８九の桂を狙ってきました。',
          7: '▲８八銀で飛車の利きを止め、７八の金が銀を守ります。遊んでいた銀も守りに加わりました。',
          8: '△２三銀は３四の飛車に当てる手です。',
          9: '▲３六飛と引きます。３四から飛車がどいたので、１六の角が４三の歩まで利くようになりました。',
        },
        notesEn: {
          0: '△2五飛 swings to the second file, far from Sente’s king.',
          1: '▲2八歩 keeps the rook out, supported by the silver on 3i.',
          2: '△2七歩 threatens to take on 2h with promotion.',
          3: '▲2二角成 forces the trade. It is not check, but the horse would take a knight or silver if Gote ignored it.',
          4: '△同銀 leaves each side with a bishop in hand.',
          5: '▲1六角 attacks both the rook on 2e and the pawn on 2g. When the rook runs, Gote’s second-file attack loses speed.',
          6: '△8五飛 returns and, with Sente’s bishop gone from 8h, aims at the knight on 8i.',
          7: '▲8八銀 blocks the rook, protected by the gold on 7h, and brings an idle silver into the defense.',
          8: '△2三銀 attacks the rook on 3d.',
          9: '▲3六飛 retreats. With 3d vacated, the bishop on 1f now reaches the pawn on 4c.',
        },
        asks: {
          1: '飛車が桂まで見通しています。手薄な右側を、持ち歩で受けてください。',
          3: 'ただ受けるだけでは押されてしまいます。後手の飛車に当てられる持ち駒を、まず手に入れてください。',
          5: '角が手に入りました。五段目の飛車に当て、２七の歩もにらめる場所へ打ってください。',
          7: '飛車は逃げながら、角がいなくなった左側を狙っています。縦の道を閉じ、金とも協力できる駒を上げてください。',
          9: '飛車が銀に当たりになりました。角の斜線の邪魔にならない場所まで、飛車を引いてください。',
        },
        asksEn: {
          1: 'The rook has a clear view of your knight. Use a pawn in hand to cover the thin right side.',
          3: 'Passive defense would let Gote push on. First obtain a piece in hand that you can use against the rook.',
          5: 'You have a bishop in hand. Drop it where it attacks the rook on the fifth rank and also eyes the pawn on 2g.',
          7: 'The rook retreated with a threat on the side your bishop left. Close the file with a piece that works together with your gold.',
          9: 'The silver attacks your rook. Withdraw it to a square where it no longer blocks your bishop’s diagonal.',
        },
        comment:
          '飛車を六段目に落ち着かせ、角の斜線も通りました。２七の後手の歩は残っているので、２八を守りながら、角と飛車でこの歩を取れるかを考えていきます。',
        commentEn:
          'The rook is settled on the sixth rank and the bishop’s diagonal is open. Gote’s pawn remains on 2g, so keep 2h guarded and look for a chance to win that pawn.',
      },
      {
        kind: 'alt',
        moves: '2b4d 8h4d 4c4d',
        notes: {
          0: '△４四角は３四の飛車に近づく角の活用ですが、先手の角道の上に出てきました。',
          1: '▲同角と角で取ります。飛車で取ると歩に飛車を取られますが、角なら角どうしの交換で済みます。',
          2: '△同歩で角を取り返しました。４四の歩は３四の飛車に狙われています。',
        },
        notesEn: {
          0: '△4四角 activates the bishop near Sente’s rook, but steps onto the diagonal of Sente’s bishop.',
          1: '▲同角 uses the bishop. Taking with the rook would lose it to the pawn; this way it is an even bishop trade.',
          2: '△同歩 regains the bishop. The pawn on 4d is now exposed to Sente’s rook on 3d.',
        },
        asks: {
          1: '飛び出してきた角は、二枚の大駒で取れます。歩で取り返されたときの損得を比べて選んでください。',
        },
        asksEn: {
          1: 'Two major pieces can take this bishop. Compare what you lose when the pawn recaptures, and choose.',
        },
        comment:
          '角を持ち合い、４四の歩が浮いています。ただし先手の角が８八から消えたので、後手の飛車が８九の桂を狙っています。歩を取る前に、８筋の守りが間に合うかを確かめてください。',
        commentEn:
          'Each side holds a bishop, and the pawn on 4d is loose. But Sente’s bishop has left 8h, so Gote’s rook now threatens the knight on 8i. Check the eighth file before taking the pawn.',
      },
    ],
  },
}
