export default {
  id: 'shikenbisha-vs-aifuri--2fu',
  title: '相振り飛車：六筋の交換から八筋へ転じる',
  titleEn: 'Double Ranging Rook: From a Sixth-File Exchange to the Eighth File',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'sankenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '先手四間飛車対後手三間飛車の標準的な駒組みを踏まえ、手順・分岐・解説をアプリ用に独自に作成。序盤は同梱のMITライセンスPetaShogi定跡、合法手と局面評価はやねうら王（https://github.com/yaneurao/YaneuraOu）で確認した。',
  startSfen: 'lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1',
  goalFormation:
    '先手飛車は六筋の歩交換で得た歩を持ったまま六八へ戻り、空いた七八を通って八八へ移る。後手が八筋の歩を取る例では飛車が八六の歩を取り、先手の持ち歩は二枚になる。後手も歩を一枚持ち、八六飛車には相手の攻めや退路を読む必要がある。',
  goalLabel: '六筋、次に八筋の歩を交換して二歩を持つ',
  ideas: [
    {
      ja: '飛車の前を、守りの付いた歩でふさがれたら、その歩には手を出さず、角がすでに利いている別の筋へ飛車を回します。受けに使った歩は、戦いのない筋に取り残されます。',
      en: 'When a guarded pawn shuts the file in front of your rook, leave it alone and take the rook to another file your bishop already covers. The blocking pawn is left behind on a file where nothing is happening.',
    },
    {
      ja: 'あなたの歩を取った相手の歩に支えも逃げ場もなければ、急いで角で取り返さず、先に飛車を後ろへ回します。角は守りに残り、飛車は歩を取りながら前へ出られます。',
      en: 'When the pawn that took yours has no support and nowhere safe to go, do not rush to recapture with the bishop. Bring the rook behind it first: the bishop stays on guard, and the rook comes forward with the capture.',
    },
    {
      ja: '歩交換で飛車が前へ出ると、相手は次に、飛車の前へ駒を置いて締め出そうとします。その駒に守りがあるかを見ます。守りがあれば壁なので引き、なければ取って前へ進みます。',
      en: 'Once your rook comes forward in a pawn trade, they want to put something in front of it and shut it out. Check whether that blocker is guarded: if it is, it is a wall and you step back; if not, take it and move in.',
    },
  ],
  goalSfen: 'lnkg1gsnl/2s3rb1/p1ppp2pp/5pp2/9/1RP6/P1B1PPPPP/4G1K2/LNSG2SNL w 2Pp 1',
  rootComment:
    '双方が飛車を左右に振り合う相振り飛車で、先手が６筋の歩を交換してから８筋の攻めに切り替える流れを学びます。歩を交換して持ち歩を作り、受けられたら飛車を別の筋へ回すのがねらいです。飛車が横へ動く道が空いているか、前に出た飛車の先に守り駒がいるかを毎回確かめてください。',
  rootCommentEn:
    'In this Double Ranging Rook game, Sente trades a pawn on the sixth file and then switches the attack to the eighth. The idea is to gain a pawn in hand and, once Gote blocks one file, swing the rook to another. Each time, check that the rook’s sideways path is clear and see which defenders stand in front of it.',
  line: {
    moves: '7g7f 3c3d 6g6f 8b3b 2h6h 8c8d 5i4h 8d8e 8h7g 7a7b 4h3h 4c4d 4i5h 6c6d 6f6e 6d6e 6h6e',
    asks: {
      4: '後手は３筋に飛車を振りました。すでに突いてある歩を後ろから押し上げる、飛車の使い方はどれですか？',
      8: '後手の８筋の歩が伸びてきました。受けながら、後で飛車が横へ回る場所も空ける手はどれですか？',
      14: '玉の近くが整いました。飛車が支えている筋で、歩をぶつけて開戦する手はどれですか？',
      16: '歩を取り返しながら、飛車を前線に出してください。',
    },
    asksEn: {
      4: 'Gote has swung the rook to the third file. Which rook move gets behind the pawn you have already pushed?',
      8: 'Gote’s eighth-file pawn has advanced. Which move defends and also clears a square for your rook to swing to later?',
      14: 'The area near your king is in order. Which pawn contact opens the fight on the file your rook supports?',
      16: 'Regain the pawn and bring the rook to the front.',
    },
    notes: {
      2: '▲６六歩で角交換を避け、６筋で戦うための歩にもします。',
      3: '△３二飛で相振り飛車になりました。互いに、相手の玉が向かう側を攻めやすい形です。',
      4: '▲６八飛で６六の歩を支えます。この歩を交換すれば、飛車が前へ出られます。',
      8: '▲７七角で８六に利かせ、同時に８八を空けました。飛車が後で８筋へ回るための準備にもなっています。',
      10: '▲３八玉。飛車が左へ動いたので、玉は右側に寄せます。',
      11: '△４四歩で角道が閉じました。６筋の歩が動いても、すぐには角交換になりません。',
      12: '▲５八金で中央を守り、６筋の飛車が動いた後の備えにします。',
      13: '△６四歩で６筋の歩が近づき、先手が交換を狙える形になりました。',
      14: '▲６五歩とぶつけます。△同歩なら▲同飛と前へ出られ、７七の角も４四の歩をにらみ始めました。',
      16: '▲同飛で歩を一枚手に入れました。飛車は横で８五の歩に当たり、縦では６一の金をにらんでいます。',
    },
    notesEn: {
      2: '▲6六歩 avoids a bishop trade and provides a pawn for play on the sixth file.',
      3: '△3二飛 makes it a Double Ranging Rook game, where each rook can attack the side the other king is heading for.',
      4: '▲6八飛 supports the pawn on 6f. Trading that pawn will let the rook come forward.',
      8: '▲7七角 covers 8f and clears 8h, which also prepares a later rook swing to the eighth file.',
      10: '▲3八玉 moves the king to the right, away from the rook’s side.',
      11: '△4四歩 closes the diagonal, so moving the sixth-file pawn will not lead straight to a bishop trade.',
      12: '▲5八金 guards the center for when the rook leaves its post.',
      13: '△6四歩 brings the sixth-file pawns close enough for Sente to force a trade.',
      14: '▲6五歩 makes contact. After △同歩 ▲同飛 the rook advances, and the bishop on 7g now eyes the pawn on 4d.',
      16: '▲同飛 gains a pawn in hand. The rook attacks the pawn on 8e along the rank and eyes the gold on 6a down the file.',
    },
    comment: '先手は６筋の歩交換に成功しました。後手には別の応手もあり、飛車が６五にいるだけで８筋へ回れると決まったわけではありません。',
    commentEn: 'Sente has completed the sixth-file pawn trade. Gote had other replies, and a rook on 6e alone does not guarantee a switch to the eighth file.',
    branches: [
      {
        kind: 'main',
        moves: 'P*6c 6e6h 5a6b 8g8f 8e8f',
        asks: {
          3: '６筋は歩で受け止められました。角の利きも使って、別の筋で争点を作る手はどれですか？',
        },
        asksEn: {
          3: 'Gote has blocked the sixth file with a pawn. Which move uses the bishop’s support to create contact on another file?',
        },
        notes: {
          0: '△６三歩で飛車の成り込みを防ぎます。７二の銀が守っているので、▲６三飛成とすれば飛車を取られます。',
          1: '▲６八飛と一度引き、８筋へ回る形を整えます。実戦なら、横へ動いて▲８五飛と歩を取るほうがさらに得です。ここでは角と飛車を合わせて使う順を学びます。',
          2: '△６二玉で、玉が６筋と８筋の攻めに近い場所へ来ました。',
          3: '▲８六歩とぶつけます。７七の角が８六に利いているので、△同歩と取られても取り返せます。',
        },
        notesEn: {
          0: '△6三歩 stops the rook from promoting. The silver on 7b protects the pawn, so ▲6三飛成 would lose the rook.',
          1: '▲6八飛 returns home before swinging to the eighth file. In a real game, taking the pawn with ▲8五飛 is even better. This line shows how to combine the rook with the bishop.',
          2: '△6二玉 brings the king close to Sente’s play on the sixth and eighth files.',
          3: '▲8六歩 makes contact. The bishop on 7g covers 8f, so a capture can be answered.',
        },
        comment: '８六の歩を何で取り返すかを比べる局面です。角ですぐ取る手と、飛車を回してから取る手があります。',
        commentEn: 'Compare ways to regain the pawn on 8f. The bishop can take it at once, or the rook can swing over and take it.',
        branches: [
          {
            kind: 'main',
            moves: '6h8h 6b7a 8h8f',
            asks: {
              0: '角で取るとこの角が前へ出てしまいます。角を残し、飛車を戦いの筋へ回す手はどれですか？',
              2: '後手は玉の安全を優先しました。飛車を前へ走らせながら歩を取ってください。',
            },
            asksEn: {
              0: 'Taking with the bishop pulls it forward. Which move keeps it home and brings the rook to the contested file?',
              2: 'Gote put king safety first. Capture the pawn while your rook runs forward.',
            },
            notes: {
              0: '▲８八飛で、８六の歩を飛車と角の二枚で狙います。角が７七へ出ていたので、飛車の入る場所が空いていました。',
              1: '△７一玉と逃げ、銀のそばに寄りました。取った歩には守りが付いていません。',
              2: '▲同飛で持ち歩が二枚になり、飛車が８一の桂まで直通しました。８一は玉と銀が守っているので、次は持ち歩を使って攻めを足します。',
            },
            notesEn: {
              0: '▲8八飛 attacks the pawn on 8f with both rook and bishop. The earlier bishop move to 7g had left this square free.',
              1: '△7一玉 tucks the king beside its silver and leaves the advanced pawn undefended.',
              2: '▲同飛 brings Sente to two pawns in hand, and the rook now bears on the knight on 8a. The king and silver defend it, so the pawns in hand are needed to add force.',
            },
            comment:
              '先手は歩を二枚持ち、飛車は８六で働いています。後手も歩を一枚持ち、玉を７一へ寄せています。持ち歩の枚数だけで形勢を決めつけないようにします。',
            commentEn:
              'Sente holds two pawns and the rook is active on 8f. Gote also holds a pawn and has moved the king to 7a. Do not judge the position by the number of pawns in hand alone.',
          },
          {
            kind: 'alt',
            moves: '7g8f',
            notes: {
              0: '▲同角ならすぐに歩を取れます。ただし、角は７七を離れ、飛車はまだ６八のままです。',
            },
            notesEn: {
              0: '▲同角 regains the pawn at once, but the bishop leaves 7g while the rook is still on 6h.',
            },
            comment: 'この局面では、角で８六の歩を取ることもできます。８筋へ飛車を進める本線とは別の分岐です。',
            commentEn:
              'Taking with the bishop is a legal alternative here. It is a separate branch from the main plan of bringing the rook to the eighth file.',
          },
        ],
      },
      {
        kind: 'deviation',
        moves: '7b6c',
        comment: '△６三銀は飛車６五に銀を取られる誤りです。歩を打って銀で守る形と、銀自身を飛車の前へ出す形を区別します。',
        commentEn:
          '△6三銀 is a mistake: rook 6e can capture that silver. Distinguish a pawn drop guarded by the silver from putting the silver itself in front of the rook.',
        branches: [
          {
            kind: 'alt',
            moves: '6e6c+',
            comment: '▲６三飛成で銀を取り、飛車を成れます。後手に直ちに竜を取り返す盤上の駒はありません。',
            commentEn: '▲6三飛成 captures the silver and promotes. Gote has no immediate board recapture of the dragon.',
          },
          {
            kind: 'deviation',
            moves: '6e6h',
            comment: '▲６八飛と戻すのは、今取れる銀を見送る弱い比較です。銀６三を追加の守りと決めつけず、捕獲できるかを先に確認します。',
            commentEn:
              '▲6八飛 is the weaker comparison, passing up the available silver capture. Check captures before treating silver 6c as an added defender.',
          },
        ],
      },
    ],
  },
}
