export default {
  id: 'ibisha-vs-shikenbisha--saginomiya',
  title: '鷺宮の構想：３八飛と左銀の連携',
  titleEn: 'The Saginomiya Plan: Rook on 3h and the Left Silver',
  myStrategy: 'ibisha',
  opponentStrategy: 'shikenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source: '鷺宮定跡の３八飛・３五歩と左銀の進出という標準的な構想から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '先手飛車３八と左銀３五で３筋に向かう。３五歩の交換後の角交換に加え、３四歩と３三角の支え、銀を２六へ引いたときに受ける△４四角の両取りを、独立した比較枝で読む。',
  goalLabel: '飛車の筋と左銀の移動を合わせる',
  ideas: [
    {
      ja: '歩が銀に当たると同時に角道も開いたら、銀を逃がす前に角を交換します。相手は取り返すのに一手使うので、そのあとで銀を得な場所へ動かせます。',
      en: 'When a pawn hits your silver and opens the bishops’ diagonal at the same time, trade bishops before you save the silver. The opponent spends a move recapturing, and then your silver can step away with a gain.',
    },
    {
      ja: '相手が角を持っていたら、銀を動かす前に、その銀がどの升を見張っているかを確かめます。見張りの消えた升に角を打たれると、二つの駒を同時に狙われます。',
      en: 'When the opponent has a bishop in hand, check which squares your silver is watching before you move it. A bishop dropped on a square it no longer watches can attack two pieces at once.',
    },
    {
      ja: '守りの桂が跳ねてきたら、桂のいた升を狙います。その手前に歩で拠点を作れば、空いた穴に守られた駒を打ち込めます。',
      en: 'When a defending knight jumps forward, aim at the square it left. With a pawn foothold just in front of that hole, you can drop a protected piece into it.',
    },
  ],
  goalSfen: 'ln1g4l/1ks1gr3/ppp2snpp/3pp4/5pSP1/2P1P4/PP1P1P2P/2KGGSR2/LN5NL w BPbp 1',
  rootComment:
    '飛車を３八へ寄せ、左銀を４六へ運んで３筋を攻める四間飛車への急戦です。飛車と銀が同じ場所に力を合わせるので、３五での取り合いに強くなります。後手は４五の歩で銀に当てながら角道を開いてくるため、角交換と銀の逃げ場を同時に読んでください。',
  rootCommentEn:
    'Shift the rook to 3h and bring the left silver to 4f to attack Fourth File Rook on the third file. Rook and silver work on the same point, which makes exchanges on 3e favorable. Gote’s main counter is a push to 4e that hits the silver and opens the bishops’ diagonal, so read the bishop trade and the silver’s escape together.',
  line: {
    moves:
      '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b4b 5g5f 3a3b 5i6h 5a6b 6h7h 6b7b 4i5h 7b8b 7i6h 7a7b 6h5g 4a5b 6i6h 6c6d 3g3f 5c5d 2h3h 3b4c 3f3e 3d3e 5g4f 4d4e 8h3c+ 2a3c 4f3e',
    notes: {
      5: '△３三角で２四を守りました。２筋が受かっているので、先手は３筋へ攻めを移します。',
      6: '▲４八銀で右銀は自陣に残し、飛車が動いたあとの守りに使います。',
      12: '▲７八玉で、攻める右側から玉を離しました。',
      16: '▲６八銀で左銀を攻めに使い始めます。',
      18: '▲５七銀で４六へ進む準備ができました。飛車と同じ３筋を狙う銀です。',
      22: '▲３六歩で３筋の歩を伸ばし、ぶつける準備をします。',
      24: '▲３八飛で３筋の歩を後ろから支えます。歩を交換したとき、飛車が直接働く形です。',
      25: '△４三銀で３四の歩を守りました。',
      26: '▲３五歩とぶつけます。△同歩なら飛車の利きが３五まで届き、銀も前へ出られます。',
      27: '△同歩で歩を取りました。３五の歩には３八の飛車が当たっています。',
      28: '▲４六銀で３五に飛車と銀の二枚が利きます。銀で取り返せれば、飛車を後ろに残したまま攻められます。',
      29: '△４五歩は銀に当てながら角道を開く反撃です。銀と角の両方を考えて応じる必要があります。',
      30: '▲３三角成と先に角を交換します。銀はまだ当たりのままですが、後手も取り返しに一手使います。',
      31: '△同桂と取り返しました。先手は、当たりになっている銀を動かす番です。',
      32: '▲３五銀で歩を取り返し、３八の飛車が後ろから支えます。銀は２四や３四へ進む余地もあります。',
    },
    notesEn: {
      5: '△3三角 guards 2d. With the second file covered, Sente plans to switch to the third.',
      6: '▲4八銀 keeps the right silver at home to guard the camp once the rook moves.',
      12: '▲7八玉 takes the king away from the side where Sente will attack.',
      16: '▲6八銀 begins bringing the left silver into the attack.',
      18: '▲5七銀 is ready to go to 4f and aim at the third file together with the rook.',
      22: '▲3六歩 advances the pawn that will make contact.',
      24: '▲3八飛 backs the third-file pawn, so the rook acts at once when pawns are exchanged.',
      25: '△4三銀 protects the pawn on 3d.',
      26: '▲3五歩 makes contact. After △同歩 the rook reaches 3e and the silver can join in.',
      27: '△同歩 captures, but the pawn on 3e is attacked by the rook on 3h.',
      28: '▲4六銀 puts rook and silver on 3e. If the silver recaptures, the rook stays behind it in support.',
      29: '△4五歩 attacks the silver and opens the diagonal, so Sente must consider both the silver and the bishops.',
      30: '▲3三角成 trades bishops first. The silver is still attacked, but Gote must spend a move recapturing.',
      31: '△同桂 recaptures. Now Sente must deal with the attacked silver.',
      32: '▲3五銀 regains the pawn with the rook’s support, and the silver can go on to 2d or 3d.',
    },
    asks: {
      24: '２筋は角に守られています。飛車を、これから戦いを起こす筋の後ろへ移してください。',
      26: '飛車の応援が入りました。３筋を開くための接触を作ってください。',
      28: '飛車だけで歩を取り返すと、あとが続きません。もう一枚の攻め駒を３五に利かせてください。',
      32: '銀が歩で狙われています。逃げるだけでなく、渡した歩を取り返し、飛車とも連携できる場所へ動かしてください。',
    },
    asksEn: {
      24: 'The bishop guards the second file. Move your rook behind the file where you will start the fight.',
      26: 'The rook is in support. Make the contact that opens the third file.',
      28: 'Taking back with the rook alone leaves no follow-up. Bring a second attacker to bear on 3e.',
      32: 'A pawn attacks your silver. Move it where it regains your pawn and connects with your rook.',
    },
    comment:
      '飛車３八・銀３五が同じ筋を使い、双方が角を持ちました。後手桂３三が３四を守る駒ではないこと、後手銀４三は３四に利くことを分けて見ます。角打ちや銀交換が残るので、銀の進出だけで勝ちとはしません。',
    commentEn:
      'The rook on 3h and silver on 3e share a file, and both sides hold a bishop. Gote’s knight on 3c does not guard 3d, while the silver on 4c does. Bishop drops and silver exchanges remain possible; the advance alone is not a winning conclusion.',
    branches: [
      {
        kind: 'alt',
        moves: 'B*4d 3e4d 4c4d',
        notes: {
          0: '△４四角は銀に当てる打ち込みですが、その銀の利きに入っています。',
          1: '▲同銀と角を取ります。△同銀と取り返されても、銀一枚で角を手に入れたので先手の駒得です。',
          2: '△同銀で取り返しました。先手は角を二枚持ち、次の打ち場所を選べます。',
        },
        notesEn: {
          0: '△4四角 attacks the silver but lands within the silver’s own reach.',
          1: '▲同銀 takes the bishop. Even after △同銀 Sente has gained a bishop for a silver.',
          2: '△同銀 recaptures. Sente holds two bishops and can look for a good drop.',
        },
        asks: {
          1: '打たれた角と自分の銀が当たり合っています。取り返されることも計算して、どうするのが得ですか？',
        },
        asksEn: {
          1: 'The dropped bishop and your silver attack each other. Allowing for the recapture, what is the profitable choice?',
        },
        comment:
          '先手は角二枚と歩、後手は銀と歩を持ち、後手銀が４四に残ります。飛車３八の前は空きましたが、３三の桂が残っています。持ち駒の増減と飛車の道は別々に確認してください。',
        commentEn:
          'Sente holds two bishops and a pawn; Gote holds a silver and pawn, with a silver on 4d. The square in front of Sente’s rook has cleared, but Gote’s knight remains on 3c. Recount both hands separately from the rook’s path.',
      },
      {
        kind: 'alt',
        moves: '3c2e P*3d 4b3b B*3c',
        notes: {
          0: '△２五桂と歩を取って跳ねました。桂がいた３三が空いています。',
          1: '▲３四歩で敵陣の手前に拠点を作ります。３五の銀が支え、３三への打ち込みを後押しします。',
          2: '△３二飛で３筋を守り、３四の歩にも圧力をかけます。',
          3: '▲３三角は３四の歩に守られ、１一の香を狙います。△同飛なら▲同歩成で飛車が取れます。',
        },
        notesEn: {
          0: '△2五桂 takes a pawn, leaving 3c empty behind it.',
          1: '▲3四歩 builds a foothold supported by the silver on 3e, preparing a drop on 3c.',
          2: '△3二飛 defends the third file and puts pressure on the pawn on 3d.',
          3: '▲3三角 is protected by the pawn on 3d and targets the lance on 1a. If △同飛, ▲同歩成 wins the rook.',
        },
        asks: {
          3: '歩の拠点ができ、桂のいた場所が空いています。隅の香を狙える位置へ、持ち駒を打ち込んでください。',
        },
        asksEn: {
          3: 'You have a pawn foothold, and the knight’s old square is empty. Drop a piece where it targets the lance in the corner.',
        },
        comment:
          '歩３四と角３三を組み合わせました。△同飛で角を取るなら▲同歩で飛車を取り返せます。角は２二・１一の斜めにも利きますが、相手の角打ちも残る配置例です。',
        commentEn:
          'The pawn on 3d supports the bishop on 3c: △同飛 would allow ▲同歩. The bishop also controls the diagonal through 2b toward 1a. Gote still has bishop drops, so this is a coordination example rather than a forced conclusion.',
        branches: [
          {
            kind: 'alt',
            moves: '1a1b 3c1e+',
            notes: {
              0: '△１二香で角の狙いから逃げました。',
              1: '▲１五角成と引いて馬を作り、２五の桂に横から当てます。馬は自陣の近くで守りにも働きます。',
            },
            notesEn: {
              0: '△1二香 steps out of the bishop’s line.',
              1: '▲1五角成 pulls back with promotion and attacks the knight on 2e from the side. A horse near home also helps the defense.',
            },
            asks: {
              1: '香には逃げられました。敵陣から出る手でも成れることを使い、跳ねてきた桂を狙ってください。',
            },
            asksEn: {
              1: 'The lance has escaped. A move that starts in enemy territory can also promote; use that to go after the advanced knight.',
            },
            comment: '香は１二に残り、馬１五が桂２五へ横に利きます。香を逃がす手と馬を作る手を、一つずつ盤上で確認します。',
            commentEn:
              'The lance remains on 1b, while the horse on 1e attacks knight 2e with its additional sideways step. Locate the escaped lance and the promoted bishop separately.',
          },
          {
            kind: 'alt',
            moves: '7c7d 3c1a+',
            notes: {
              0: '△７四歩で香取りを受けなかった場合です。',
              1: '▲１一角成で香を取り、馬を作ります。相手が受けなければ、狙いをそのまま実行します。',
            },
            notesEn: {
              0: '△7四歩 ignores the threat to the lance.',
              1: '▲1一角成 takes the lance and makes a horse. When a threat is ignored, carry it out.',
            },
            comment: '先手の持ち駒に香が入りました。これは後手が斜線への対応を見送った例で、香取りが強制されるという意味ではありません。',
            commentEn: 'Sente gains a lance in hand. This example selects a reply that leaves the diagonal unanswered; the lance capture is not forced.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '3c2e',
        branches: [
          {
            kind: 'deviation',
            moves: '3e2f B*4d 2f2e 4d9i+',
            notes: {
              0: '▲２六銀。桂を取りにいく手ですが、銀が３五を離れると、４四を見張る駒がいなくなります。',
              1: '△４四角打。見張りが消えた場所に角を打たれました。２六の銀と９九の香が、同じ角に狙われています。',
              2: '▲２五銀。桂を取りながら逃げましたが、一手で二つは助けられません。',
              3: '△９九角成。香を取られ、馬が先手の玉の近くに入りました。',
            },
            notesEn: {
              0: '▲2六銀. It goes after the knight, but once the silver leaves 3e, nobody watches 4d.',
              1: '△4四角打. Gote drops the bishop on the unwatched square, where it attacks the silver on 2f and the lance on 9i together.',
              2: '▲2五銀. The silver escapes and wins the knight, but one move cannot save two pieces.',
              3: '△9九角成. Gote takes the lance, and a horse has entered near Sente’s king.',
            },
            punishNote: '▲２六銀と引くと４四の見張りがいなくなり、△４四角打で銀と香を同時に狙われます。',
            punishNoteEn: 'When the silver drops back, nobody watches 4d, and △4四角打 attacks the silver and the lance together.',
            comment:
              '桂を取れるという目先の得に気を取られ、銀がしていた見張りの仕事を手放しました。駒を動かす前に「今どこを守っているか」を考えます。相手が角を持っているときは、自分の駒が二つ、同じ斜線に並んでいないかも確かめてください。前の枝の▲３四歩なら、銀は見張りを続けたまま攻められます。',
            commentEn:
              'The chance to win a knight made Sente give up the silver’s watching job. Before moving a piece, ask what it is guarding now. When the opponent holds a bishop, also check whether two of Sente’s pieces stand on one diagonal. With ▲3四歩, as in the previous branch, the silver attacks while it keeps watching.',
          },
        ],
      },
    ],
  },
}
