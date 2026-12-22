export default {
  id: 'shikenbisha-vs-45hayashikake--gote-1',
  title: '後手四間飛車対４五歩早仕掛け：角打ちを見て飛車を引く',
  titleEn: 'Gote Fourth-File Rook vs Early P4e: Retreating from a Bishop Drop',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'hayashikake45',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '四間飛車と４五歩早仕掛けの基本配置をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '後手は４二飛と４五歩で４筋を受け、飛車４三で歩を支えた。角交換後、先手の角６五が４三飛を狙うため飛車を４二へ戻す。先手角は７四歩を取り、後手は玉を７二へ移した。先手５五歩、後手銀３二を含め、次の接触を双方が選ぶ局面。',
  goalLabel: '角の斜線と飛車の退路',
  ideas: [
    {
      ja: '角交換になりそうなときは、交換の前に、自分の飛車へ斜めに届く升を探しておきます。角を持った相手が最初に狙うのは、たいてい飛車だからです。',
      en: 'When a bishop trade is coming, look beforehand for squares that reach your rook diagonally. The rook is usually the first thing an opponent with a bishop in hand will aim at.',
    },
    {
      ja: '伸ばした歩の後ろで飛車が狙われたら、同じ筋のまま後ろへ引きます。縦の支えが残るので、逃げた後も歩を前へ進められます。',
      en: 'When your rook is attacked behind an advanced pawn, drop back along the same file. The pawn keeps its support, so it can still move forward afterwards.',
    },
    {
      ja: '一枚の角に二か所から成り込まれそうなときは、両方に利く駒を探します。一か所ずつ守ると一手足りないので、玉が寄るだけで済むなら一番得です。',
      en: 'When one bishop threatens to promote on two squares, look for a single piece that covers both. Guarding them one at a time leaves you a move short, and a king step that does it also takes you toward safety.',
    },
  ],
  goalSfen: 'lnsg1g2l/2k2rs2/pp1pp1npp/2B3p2/4P2P1/2P2p3/PP1P2P1P/3KGS1R1/LNSG3NL b Pbp 1',
  rootComment:
    '先手が玉を囲う前に▲４五歩と突き、角交換から速い攻めを狙う早仕掛けに対する指し方です。後手は歩を取って角道が開くのを受け入れ、交換後の角の打ち込みに飛車と玉を対応させます。角が飛車に当たる斜線と、８三や６三の歩の守りを毎回確かめてください。',
  rootCommentEn:
    'Sente attacks before castling, pushing ▲4五歩 to force a bishop trade and quick play. Gote accepts the pawn, lets the diagonal open and then adjusts the rook and king to the bishop drops that follow. Keep checking the diagonals that reach Gote’s rook and the protection of the pawns on 8c and 6c.',
  line: {
    moves: '7g7f 3c3d 2g2f 4c4d 2f2e 8b4b 4g4f 2b3c',
    asks: {
      7: '先手には▲２四歩と飛車先の歩を交換する手もあります。その地点を守っておく手はどれですか？',
    },
    asksEn: {
      7: 'Sente can also trade the rook’s pawn with ▲2四歩. Which move guards that square?',
    },
    notes: {
      3: '△４四歩で角道を閉じます。先手の早仕掛けは、この歩にすぐぶつかってきます。',
      5: '△４二飛で４筋に備え、歩の交換になれば飛車が前へ働けるようにします。',
      6: '▲４六歩は、すぐに▲４五歩とぶつける準備です。',
      7: '△３三角で２四を守り、４四の歩にも利きを足します。角交換になれば、２一の桂で取り返せる位置です。',
    },
    notesEn: {
      3: '△4四歩 closes the diagonal. The early attack will strike at this pawn immediately.',
      5: '△4二飛 prepares for play on the fourth file, where a pawn exchange can activate the rook.',
      6: '▲4六歩 prepares to make contact with ▲4五歩 at once.',
      7: '△3三角 guards 2d and adds protection to 4d. If the bishops are traded, the knight on 2a can recapture there.',
    },
    branches: [
      {
        kind: 'main',
        moves: '3i4h 5a6b 4f4e 4d4e 5g5f 4b4c 8h3c+ 2a3c B*6e 4c4b 5i6h 4e4f 4i5h 7c7d 5f5e 3a3b 6e7d 6b7b',
        asks: {
          1: '仕掛けが迫っています。戦いになる４筋から玉を離し始める手はどれですか？',
          3: '取れば角道が開きますが、こちらの角には桂の守りがあります。このぶつかった歩にどう応じますか？',
          7: '飛車でも桂でも馬を取り返せます。眠っていた駒を使い、２五の歩にも当てる取り方はどちらですか？',
          9: '角に飛車を狙われました。４筋の歩を支え続けられる逃げ場所はどこですか？',
          11: '飛車に支えられた歩があります。先手の銀が前へ出るのを抑える手はどれですか？',
          13: '６五の角は８三への成り込みを狙っています。その斜線を遮る手はどれですか？',
          17: '角は８三と６三の両方を狙っています。一手で二か所を守る手はどれですか？',
        },
        asksEn: {
          1: 'The attack is close. Which move starts taking your king away from the fourth file?',
          3: 'Capturing opens the diagonal, but your bishop is protected by the knight. How do you answer the pawn contact?',
          7: 'The rook or the knight can take the horse. Which capture develops an idle piece and also hits the pawn on 2e?',
          9: 'The bishop attacks your rook. Where can it go and still support the fourth-file pawn?',
          11: 'Your rook supports a pawn on its file. Which move uses it to hold back Sente’s silver?',
          13: 'The bishop on 6e wants to promote on 8c. Which move blocks that diagonal?',
          17: 'The bishop now aims at both 8c and 6c. Which single move guards both?',
        },
        notes: {
          0: '▲４八銀は、仕掛けの後に銀を前へ使うための準備です。',
          1: '△６二玉。先手は居玉のまま攻めてくるので、こちらは一手でも玉を戦場から離しておきます。',
          2: '▲４五歩が早仕掛けです。歩を取らせて角道を開かせるのが狙いです。',
          3: '△同歩で歩を得ます。角どうしが向かい合いますが、３三は桂に守られています。',
          4: '▲５六歩は、角交換の後に中央を使うための手です。',
          5: '△４三飛は３三を横から守り、角交換に備える手です。ただし、飛車が斜めから狙われやすい位置に出ました。',
          6: '▲３三角成と交換します。馬が飛車に当たるので、すぐ取り返す必要があります。',
          7: '△同桂で桂が前に出て、２五の歩に当たりました。飛車で取るより、４筋の飛車をそのまま使えます。',
          8: '▲６五角は、５四を通って４三の飛車に当てる手です。反対側では８三も狙っています。',
          9: '△４二飛と一つ引けば角の斜線から外れます。４五の歩への縦の利きも残りました。',
          11: '△４六歩で４七に利かせ、４八の銀が真っすぐ出られないようにします。飛車がこの歩を後ろから支えています。',
          13: '△７四歩で８三への斜線を止めます。この歩自体は角に取られますが、いきなり馬を作られるのは防げます。',
          15: '△３二銀で３三の桂を後ろから支えます。桂が動いた後の３筋を補強する手です。',
          16: '▲７四角と歩を取り、８三と６三への成り込みを同時に狙います。',
          17: '△７二玉で８三と６三の両方を守りました。玉を寄せる手が、そのまま受けになっています。',
        },
        notesEn: {
          0: '▲4八銀 prepares to bring the silver forward once the fight begins.',
          1: '△6二玉 takes a step away from the fight while Sente’s king is still in the center.',
          2: '▲4五歩 is the early break. Sente wants the pawn taken so that the diagonal opens.',
          3: '△同歩 wins a pawn. The bishops now face each other, but the knight guards 3c.',
          4: '▲5六歩 prepares central play after the bishop trade.',
          5: '△4三飛 guards 3c from the side in case of a trade. The rook does become easier to attack along a diagonal.',
          6: '▲3三角成 trades. The horse attacks the rook, so it must be captured at once.',
          7: '△同桂 develops the knight with an attack on 2e, and the rook can stay on the fourth file.',
          8: '▲6五角 attacks the rook on 4c through 5d. In the other direction it also aims at 8c.',
          9: '△4二飛 steps off the diagonal and still supports the pawn on 4e along the file.',
          11: '△4六歩 covers 4g, so the silver on 4h cannot step straight ahead. The rook supports the pawn from behind.',
          13: '△7四歩 blocks the line to 8c. The bishop can take this pawn, but it cannot promote right away.',
          15: '△3二銀 supports the knight on 3c from behind and strengthens the third file.',
          16: '▲7四角 takes the pawn and threatens to promote on 8c or 6c.',
          17: '△7二玉 guards both 8c and 6c. The king moves toward safety and defends at the same time.',
        },
        comment:
          '飛車４三は４五歩を支える一手ですが、角を持たれた後も同じ場所に置き続けられるとは限りません。角６五への応手として飛車を引き、７四歩を取らせる代わりに４六歩と玉７二を進めた具体例です。角７四は８三歩を狙いますが、玉７二も８三を守ります。',
        commentEn:
          'The rook on 4c supported the pawn on 4e, but that square became awkward once Sente held a bishop. Gote answered the bishop drop by retreating the rook, gave up the pawn on 7d and used the time for △4六歩 and △7二玉. The bishop on 7d aims at 8c, which the king on 7b guards.',
      },
      {
        kind: 'alt',
        moves: '4f4e 4d4e',
        asks: {
          1: '先手は銀を動かす前に歩をぶつけてきました。この早い仕掛けにどう応じますか？',
        },
        asksEn: {
          1: 'Sente makes contact before developing a silver. How do you answer this even earlier break?',
        },
        notes: {
          0: '▲４五歩とすぐ突く順です。先手の右銀はまだ３九にいます。',
          1: '△同歩で一歩を得て、角道も開きます。４二の飛車が４五の歩を支えています。',
        },
        notesEn: {
          0: '▲4五歩 comes at once, with Sente’s right silver still on 3i.',
          1: '△同歩 wins a pawn and opens the diagonal. The rook on 4b supports the pawn on 4e.',
        },
        comment: '４五歩を急ぐ順です。歩交換は同じでも先手銀の位置が違うため、次の銀４八と角交換の手番を比べます。',
        commentEn:
          'This is the hurried version of the break. The pawn exchange is the same, but Sente’s silver has not moved, so compare the timing of ▲4八銀 and the bishop trade.',
      },
    ],
  },
}
