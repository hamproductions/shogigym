export default {
  id: 'kakugawari--hayakurigin',
  title: '角換わり早繰り銀：３五から２四への交換',
  titleEn: 'Bishop Exchange Fast Silver: From 3e to an Exchange on 2d',
  myStrategy: 'kakugawari',
  opponentStrategy: 'kakugawari',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '通常の角換わり早繰り銀の銀３七・４六と、３筋・２筋の連続した歩交換の標準的な構想から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '右銀を３八・３七・４六へ運び、３五歩の交換後に３五銀と出る。後手の３四歩打に対し、２四歩から双方の銀を交換し、飛車を２四へ進める比較枝を読む。',
  goalLabel: '銀が移る升と次の取り返しを読む',
  ideas: [
    {
      ja: '銀が自分の歩を追い越して前へ出たら、次は頭に歩を打たれます。引く前に、守りの銀とぶつけて交換できないか探します。相手の守りが一枚消え、攻めが止まりません。',
      en: 'When your silver has moved out past its pawns, expect a pawn dropped in front of it. Before retreating, look for a way to trade it for a defending silver: a guard disappears and your attack does not stop.',
    },
    {
      ja: '歩で飛車を追われたら、後ろより先に横を見ます。横へ動いた先で金や銀に当たれば、相手は受けに一手使い、攻めが続きます。',
      en: 'When a pawn chases your rook, look sideways before you look back. If the new square attacks a gold or silver, the opponent must spend a move on it and your attack goes on.',
    },
    {
      ja: '攻め駒二枚の利きが玉の近くの一点で重なったら、そこへ駒を打ち込みます。取られても次の駒が成りながら取り返せるので、守りの金をはがせます。',
      en: 'When two of your attackers cross on one square near the king, drop a piece there. If a gold takes it, the next attacker recaptures with promotion, and the king has lost a guard.',
    },
  ],
  goalSfen: 'ln1g3nl/1r3kg2/p1p1ppspp/3ps4/1p4SP1/2P6/PPSPPP2P/2GK3R1/LN3G1NL w BPbp 1',
  rootComment:
    '角を交換したあと、右の銀を３七から４六へ素早く出し、３筋の歩を交換して攻める早繰り銀です。銀を前線に出すと歩を打たれて追われるので、引くのか攻め続けるのかの判断が山場になります。角を持ち合っているため、攻めの途中で王手や両取りになる角打ちも探してください。',
  rootCommentEn:
    'After the bishop trade, Fast Silver rushes the right silver through 3g to 4f and attacks by trading pawns on the third file. An advanced silver gets chased by pawn drops, so the key decision is whether to retreat or press on. Both sides hold bishops; look for drops that give check or attack two things.',
  line: {
    moves: '2g2f 8c8d 7g7f 4a3b 2f2e 8d8e 8h7g 3c3d 7i8h 2b7g+ 8h7g 3a2b 6i7h 2b3c 3i3h 7a6b 3g3f 6c6d 3h3g 6b6c 3g4f 6c5d 5i6h 5a4b 3f3e 3d3e 4f3e',
    notes: {
      6: '▲７七角で８六を守り、飛車先の歩交換を防ぎます。',
      8: '▲８八銀は、７七で角を交換されたときに銀で取り返す準備です。',
      10: '▲同銀で角を持ち合い、銀が８六の守りを引き継ぎます。',
      12: '▲７八金で左側の守りを固めます。右の銀を攻めに使う間、７七の銀を支えます。',
      13: '△３三銀で２四が守られました。２筋を直接攻めるだけでは破れません。',
      14: '▲３八銀で右の銀を動かします。ここから３筋へ出るか２筋へ出るかで戦法が分かれます。',
      16: '▲３六歩で３七を空けました。この歩は後で３五の仕掛けにも使います。',
      18: '▲３七銀と進みます。２六へ出る棒銀より、中央にも３筋にも出やすい道です。',
      20: '▲４六銀で３五に利きを作りました。３筋で歩を交換すれば、銀がそのまま前線へ出られます。',
      21: '△５四銀は中央で先手の銀に対抗する形です。４五や６五へ出る反撃を見ています。',
      22: '▲６八玉で、戦いの始まる右側から玉を離します。',
      24: '▲３五歩とぶつけます。△同歩▲同銀と進めば、持ち歩を手に入れながら銀が前へ出ます。',
      26: '▲同銀で２四に利かせます。飛車と銀が２四に集まり、２筋の攻めが現実的になりました。',
    },
    notesEn: {
      6: '▲7七角 covers 8f and prevents the pawn trade on the rook’s file.',
      8: '▲8八銀 prepares to recapture on 7g with the silver.',
      10: '▲同銀 leaves a bishop in each hand, and the silver takes over the defense of 8f.',
      12: '▲7八金 firms up the left and supports the silver on 7g while the right silver attacks.',
      13: '△3三銀 guards 2d, so a direct attack on the second file will not be enough.',
      14: '▲3八銀 develops the right silver. Whether it goes up the third or second file decides the strategy.',
      16: '▲3六歩 opens 3g. The same pawn will later make contact on 3e.',
      18: '▲3七銀 takes a route with more access to the center and third file than Climbing Silver’s 2f.',
      20: '▲4六銀 covers 3e, so a pawn trade there brings the silver straight to the front.',
      21: '△5四銀 opposes Sente’s silver in the center and eyes counterplay on 4e or 6e.',
      22: '▲6八玉 takes the king away from the right side, where the fight will begin.',
      24: '▲3五歩 makes contact. After △同歩 ▲同銀 Sente gains a pawn in hand while the silver advances.',
      26: '▲同銀 bears on 2d. With the rook behind the pawn and the silver beside it, a break on the second file becomes real.',
    },
    asks: {
      16: '銀を飛車の前ではなく、３筋から４筋へ速く運びたいところです。そのための通り道を開けてください。',
      20: '３筋の歩をぶつけたときに、銀で取り返せる形にします。攻めの拠点まで進めてください。',
      24: '玉を右側から離し、銀も４六にいます。後手の形が整う前に、銀が前へ出られる場所から仕掛けてください。',
    },
    asksEn: {
      16: 'You want the silver to travel by the third and fourth files rather than in front of the rook. Open its road.',
      20: 'Prepare to recapture with the silver when you trade pawns on the third file. Advance it to its attacking post.',
      24: 'Your king has left the right side and the silver is on 4f. Strike before Gote settles, at a point where the silver can advance.',
    },
    comment:
      '先手銀３五、後手銀３三と５四を確認します。双方に角と歩の持ち駒があります。３五の銀は２四にも動けますが、２三の歩と３三銀の取り返しまで含めて読む必要があります。',
    commentEn:
      'Locate Sente’s silver on 3e and Gote’s silvers on 3c and 5d. Both sides hold a bishop and pawn. The silver on 3e can reach 2d, but read the pawn on 2c and silver on 3c as potential recaptures.',
    branches: [
      {
        kind: 'alt',
        moves: 'P*3d 2e2d 2c2d 3e2d 3c2d 2h2d',
        notes: {
          0: '△３四歩は銀を追い返す受けです。引けば攻めが一度止まります。',
          1: '▲２四歩で先に戦いを起こします。銀と飛車が２四に利いているので、銀を取られる前に銀交換へ持ち込めます。',
          2: '△同歩と応じました。これで銀が２四へ出られます。',
          3: '▲同銀で３三の銀にぶつけ、当たりになっていた銀を交換に使います。',
          4: '△同銀と取りました。２筋を守っていた銀がいなくなります。',
          5: '▲同飛で銀を取り返し、飛車が前線へ出ました。銀を一枚ずつ持ち合い、２三への成り込みも見せています。',
        },
        notesEn: {
          0: '△3四歩 tries to drive the silver back. If it retreats, the attack pauses.',
          1: '▲2四歩 strikes first. Silver and rook both bear on 2d, so Sente can trade the silver before it is lost to the pawn.',
          2: '△同歩 accepts, which lets the silver capture on 2d.',
          3: '▲同銀 offers a trade with the silver on 3c, turning an attacked piece into an exchange.',
          4: '△同銀 captures, and the defender of the second file disappears.',
          5: '▲同飛 regains the silver and brings the rook forward. Each side holds a silver, and the rook now eyes 2c.',
        },
        asks: {
          1: '銀が歩で当たりになりました。後ろへ引かず、飛車の力も借りて攻めを続ける手はどれですか？',
          5: '銀を取られましたが、相手の銀も同じ場所に出てきました。飛車先が開いた今、どう取り返しますか？',
        },
        asksEn: {
          1: 'A pawn attacks your silver. Rather than retreat, which move keeps the attack going with the rook’s help?',
          5: 'You lost a silver, but Gote’s silver has stepped onto the same square. How do you regain it now that the rook’s file is open?',
        },
        comment:
          '先手の持ち駒は角・銀・歩二枚、後手は角・銀・歩一枚です。飛車２四と後手銀５四が盤上に残ります。銀交換だけで攻めの成功とは決めず、次の歩打ちや角打ちと飛車の退路を確認します。',
        commentEn:
          'Sente holds a bishop, silver and two pawns; Gote holds a bishop, silver and one pawn. The rook on 2d and Gote’s silver on 5d remain on the board. The exchange alone does not prove a successful attack: examine pawn drops, bishop drops and the rook’s retreat squares.',
        branches: [
          {
            kind: 'alt',
            moves: 'P*2c 2d3d 8b8d B*1e 4b5b S*3c 3b3c 1e3c+',
            notes: {
              0: '△２三歩は飛車の成り込みを防ぎ、飛車にも当てています。',
              1: '▲３四飛で歩を取りながら逃げます。３二の金と５四の銀にも当たり、後手は対応に迷います。',
              2: '△８四飛と浮きました。四段目には自分の歩が６四にいるので、５四の銀まではまだ利いていません。',
              3: '▲１五角の王手です。２四に打つと２三の歩に取られるので、一つ離して打ちます。角は３三にも利いています。',
              4: '△５二玉で角の斜線から逃げました。金との距離が開いています。',
              5: '▲３三銀は角と飛車の二枚に支えられ、３二の金に当たります。取られても攻め駒が前へ出る打ち込みです。',
              6: '△同金と応じれば銀は取られますが、金が角の利きに入ります。',
              7: '▲同角成で金を取り、馬を作りました。桂で取られても３四の飛車が取り返せるので、馬の足場は安定しています。',
            },
            notesEn: {
              0: '△2三歩 shuts out the rook and attacks it at the same time.',
              1: '▲3四飛 escapes with a pawn and attacks both the gold on 3b and the silver on 5d.',
              2: '△8四飛 lifts the rook. Gote’s own pawn on 6d still stands between it and the silver on 5d.',
              3: '▲1五角 gives check. On 2d the pawn on 2c would capture it, so it is dropped one square farther out. It also covers 3c.',
              4: '△5二玉 leaves the diagonal, and the king is now farther from its gold.',
              5: '▲3三銀 is backed by both bishop and rook and attacks the gold on 3b. If it is taken, an attacker moves in with the recapture.',
              6: '△同金 takes the silver, but the gold is now on a square Sente’s bishop reaches.',
              7: '▲同角成 wins the gold and makes a horse. If the knight takes it, the rook on 3d recaptures.',
            },
            asks: {
              1: '飛車が歩に追われました。下がるだけではなく、横へ動いて得をする場所を探してください。',
              3: '持ち駒の角で玉に迫ります。２三の歩に取られない距離から、王手をかけてください。',
              5: '角と飛車の利きが、玉のそばの一点で重なっています。交換で得た駒をそこへ打ち込んでください。',
              7: '銀を取った駒は、二枚の攻め駒の利きに入りました。飛車を後ろの支えに残したまま、成りながら取り返してください。',
            },
            asksEn: {
              1: 'A pawn is chasing your rook. Look for a sideways move that gains something instead of a plain retreat.',
              3: 'Use the bishop in hand against the king. Give check from a distance where the pawn on 2c cannot take it.',
              5: 'Your bishop and rook both bear on one square near the king. Drop the piece you won in the exchange there.',
              7: 'The piece that took your silver faces two attackers. Recapture with promotion while your rook stays behind as support.',
            },
            comment:
              '先手は飛車３四と馬３三で３筋へ利かせ、金と歩三枚を持っています。後手は角と銀二枚を持ちます。相手が銀を金で取る応手を選んだ交換例であり、銀打ちから金取りまでを常に強制できるとはしていません。',
            commentEn:
              'Sente’s rook on 3d and horse on 3c act on the third file, with a gold and three pawns in hand. Gote holds a bishop and two silvers. This selects Gote’s gold capture rather than claiming the silver drop always forces the exchange.',
          },
        ],
      },
    ],
  },
}
