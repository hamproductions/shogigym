export default {
  id: 'yokofu-vs-85hisha--58gyoku',
  title: '横歩取り対△８五飛：５八玉と桂の利き',
  titleEn: 'Side Pawn Picker vs R8e: K5h and the Knight’s Reach',
  myStrategy: 'yokofudori',
  opponentStrategy: 'yoko-85hi',
  mySide: 'sente',
  userSide: 'sente',
  source: '横歩取りと△８五飛の基本配置をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '先手は３四の横歩を飛車で取り、後手飛車８五を見て玉を５八へ上げた。後手の歩８六打には桂７七で飛車８五に当て、後手は飛車を２五へ横移動。先手は２八に歩を打って２筋を受け、７筋の歩を７五へ進めた。８六の後手歩、２五飛、４四角、３六飛の利きを比べて続ける局面。',
  goalLabel: '桂７七で飛車８五を問い、２筋を受ける',
  ideas: [
    {
      ja: '相手の飛車が横に広く動ける段に構えたら、次は反対側へ回ってくるかもしれません。玉を真ん中に置き、持ち歩を一枚残しておけば、どちらから来ても受けられます。',
      en: 'When the enemy rook settles on an open rank, it may swing across and attack from the other side. Keep your king central and a pawn in hand, so that you can answer wherever it lands.',
    },
    {
      ja: '相手が自分の飛車の前に歩を打ったら、歩の相手をせず、桂を跳ねて飛車に当てます。飛車が逃げると、打った歩は後ろの支えを失います。',
      en: 'When the opponent drops a pawn in front of their own rook, ignore the pawn and hit the rook with a knight. Once the rook runs, the pawn has lost its support.',
    },
    {
      ja: '深く入ってきた歩が目障りなら、飛車を横から当てられないか探します。自分の歩を一つ突いて横の道を開ければ、横へ動けない歩はよい目標になります。',
      en: 'When an enemy pawn has settled close to your camp, look for a way to attack it from the side with your rook. One pawn push may clear the rank, and a pawn cannot step out of the way.',
    },
  ],
  goalSfen: 'lnsgkg1nl/6s2/p1pppp2p/5b3/2P4r1/1p4R2/P1NPPPP1P/1BG1K2P1/L1S2GSNL w 2Pp 1',
  rootComment:
    '横歩を取った先手に、後手が飛車を８五に構えて対抗する形です。後手の飛車は８筋だけでなく、横に動いて２筋からも攻めてきます。先手は玉を５八に置いて左右の両方に備え、桂や歩で後手の飛車の働きを抑えていきます。',
  rootCommentEn:
    'After Sente takes the side pawn, Gote answers by stationing the rook on 8e. From there it attacks on the eighth file and can also swing across to the second. Sente places the king on 5h, ready for either side, and uses the knight and pawns to limit that rook.',
  line: {
    moves: '7g7f 3c3d 2g2f 8c8d 2f2e 8d8e 6i7h 8e8f 8g8f 8b8f 2e2d 2c2d 2h2d 8f8b 2d3d 8b8e 5i5h',
    notes: {
      6: '▲７八金で８七と角を守り、８筋の歩交換に備えます。',
      9: '△同飛で後手の歩交換が終わりました。',
      10: '▲２四歩で先手も飛車先を交換し、飛車を前へ出します。',
      12: '▲同飛で飛車が四段目に出て、横の歩が狙える位置に来ました。',
      13: '△８二飛と引いて、後手は次の構えを選ぶ準備をします。',
      14: '▲３四飛で横歩を取ります。歩得の代わりに飛車の位置が不安定になり、後手は手の早さで対抗します。',
      15: '△８五飛は五段目で横にも動ける構えです。８筋と２筋のどちらからも攻められます。',
      16: '▲５八玉は左右に偏らない位置です。７八と４九の金の間に立ち、後手の飛車がどちらへ回っても対応できます。',
    },
    notesEn: {
      6: '▲7八金 guards 8g and the bishop in readiness for the eighth-file trade.',
      9: '△同飛 completes Gote’s pawn trade.',
      10: '▲2四歩 trades on the second file and brings the rook forward.',
      12: '▲同飛 reaches the fourth rank, within sight of the side pawn.',
      13: '△8二飛 retreats before Gote chooses a setup.',
      14: '▲3四飛 takes the side pawn. Sente gains a pawn but accepts a slightly unsettled rook, and Gote relies on speed.',
      15: '△8五飛 can swing along the fifth rank, so it threatens both the eighth and the second file.',
      16: '▲5八玉 favors neither side. Standing between the golds on 7h and 4i, the king can cope wherever Gote’s rook goes.',
    },
    asks: {
      14: '後手は角道を開けたとき、歩を一枚前に出したままにしています。守りのないその歩に、飛車を働かせてください。',
      16: '後手の飛車は左右どちらからでも来られます。今のうちに玉を一つ整え、二枚の金の中間で構えてください。',
    },
    asksEn: {
      14: 'Gote left a pawn forward when opening the bishop’s diagonal. Nothing guards it; put your rook to work.',
      16: 'Gote’s rook can come from either side. Use this moment to settle the king midway between your two golds.',
    },
    branches: [
      {
        kind: 'main',
        moves: 'P*8f 8i7g 8e2e P*2h 2b4d 7f7e 3a3b 3d3f',
        notes: {
          0: '△８六歩は８七への突入を狙う拠点ですが、自分の飛車の前をふさいでいます。',
          1: '▲７七桂が飛車に当たります。歩を相手にせず、飛車を動かす方が攻めを遅らせられます。',
          2: '△２五飛と横へ逃げ、今度は２九の桂を狙ってきました。',
          3: '▲２八歩で飛車の縦の利きを止めます。３九の銀が支えています。',
          4: '△４四角は７七の桂を狙う手です。７八の金と８八の角が桂を守っています。',
          5: '▲７五歩で六段目が空き、３六へ飛車を引けば８六まで利きが通ります。',
          6: '△３二銀で角の近くを固め、３四の飛車の横からの攻めにも備えます。',
          7: '▲３六飛と引き、８六の歩を横から狙います。前線で狙われやすかった飛車が、守りにも利く位置に落ち着きました。',
        },
        notesEn: {
          0: '△8六歩 sets up an attack on 8g but blocks Gote’s own rook.',
          1: '▲7七桂 attacks the rook. Making the rook move slows Gote down more than dealing with the pawn.',
          2: '△2五飛 swings away and now aims at the knight on 2i.',
          3: '▲2八歩 stops the rook on the file, backed by the silver on 3i.',
          4: '△4四角 targets the knight on 7g, which the gold on 7h and the bishop on 8h protect.',
          5: '▲7五歩 clears the sixth rank, so a rook on 3f would reach all the way to 8f.',
          6: '△3二銀 firms up Gote’s position in front of Sente’s rook on 3d.',
          7: '▲3六飛 retreats and attacks the pawn on 8f from the side. The exposed rook has settled where it also helps the defense.',
        },
        asks: {
          1: '打たれた歩の後ろに飛車がいます。左側で動いていない駒を跳ばせ、その飛車を直接攻めてください。',
          3: '逃げた飛車が、今度は右側から自陣へ入ろうとしています。入口に歩を打ってください。',
          5: '目障りな８六の歩を、後で飛車の横利きで取りたいところです。六段目の道をふさいでいる自分の駒をどかしてください。',
          7: '六段目の道が開いています。飛車を安定した位置へ引きながら、後手の攻めの拠点に当ててください。',
        },
        asksEn: {
          1: 'Gote’s rook stands behind the dropped pawn. Leap out with an undeveloped piece on the left and attack the rook directly.',
          3: 'The rook now wants to enter your camp from the right. Put a pawn in the doorway.',
          5: 'You would like your rook to remove the annoying pawn on 8f from the side. Clear your own piece off the sixth rank.',
          7: 'The sixth rank is open. Withdraw the rook to a steadier square and attack Gote’s forward pawn at the same time.',
        },
        comment:
          '後手の飛車は２筋へ移り、先手の飛車は六段目で８六の歩を狙っています。２八の歩と３九の銀が２筋を、７八の金が桂を支えています。次に▲８六飛と取り込めるかを、角の利きも含めて確かめてください。',
        commentEn:
          'Gote’s rook has moved to the second file, and Sente’s attacks 8f along the sixth rank. The pawn on 2h and silver on 3i hold the second file; the gold on 7h supports the knight. Next, check whether the rook can take on 8f, taking Gote’s bishop into account.',
      },
      {
        kind: 'alt',
        moves: '8e2e P*2h',
        notes: {
          0: '△２五飛と先に回られました。８筋に歩を打っていないので、桂を跳ねても飛車には当たりません。',
          1: '▲２八歩で２九の桂への直撃を防ぎます。相手の動きが変われば、受ける場所を先に選びます。',
        },
        notesEn: {
          0: '△2五飛 swings over first. A knight jump to 7g would no longer attack the rook.',
          1: '▲2八歩 protects the knight on 2i from the rook. When the threat changes, the defense comes first.',
        },
        asks: {
          1: '後手の飛車が、桂を跳ねる前に右側へ回ってきました。左側の構想はいったん置き、直接の狙いを止めてください。',
        },
        asksEn: {
          1: 'Gote’s rook has crossed to the right before your knight moved. Set your left-side plan aside and stop the direct threat.',
        },
        comment: '後手が８六に歩を打つか、すぐ２五へ回るかで、先手の次の手は変わります。▲７七桂は飛車が８五にいるときに効果がある手だと覚えておいてください。',
        commentEn:
          'Sente’s next move depends on whether Gote drops a pawn on 8f or swings to 2e at once. Remember that ▲7七桂 is effective while the rook is still on 8e.',
      },
    ],
  },
}
