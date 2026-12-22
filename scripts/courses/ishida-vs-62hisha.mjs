export default {
  id: 'ishida-vs-62hisha',
  title: '石田流対右四間飛車：６筋の歩を取る前に飛車の利きを読む',
  titleEn: 'Ishida vs Right Fourth-File Rook: Count the Sixth-File Recapture',
  myStrategy: 'ishida',
  opponentStrategy: 'migishiken',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '石田流と右四間飛車の基本配置をもとに、序盤の候補手はやねうら王の新ペタショック定跡（MIT）を参照。６筋と８筋の応酬は合法手とエンジンで検証して独自に構成し、解説は書き下ろし。',
  goalFormation:
    '先手は７五歩・７六飛・６七銀を作り、後手は６二飛・６五歩で６筋に圧力をかける。６六歩で６五歩を取ると後手飛車が取り返せるため、先手は６筋へ飛車を横移動できるかまで読んでから応じる。８五歩には７七角が８六への取り返しを用意している。',
  goalLabel: '６筋の歩交換と７六飛の横利きを数える',
  ideas: [
    {
      ja: '相手の飛車が歩の後ろに回り、角も同じ場所を向いたら、次はその歩をぶつけてきます。ぶつかる前に、狙われた歩のすぐ後ろへ銀を上げて、守りの数を増やします。',
      en: 'When their rook moves behind a pawn and their bishop points at the same spot, that pawn is about to hit you. Put a silver right behind the target before the push, so your defenders keep up with their attackers.',
    },
    {
      ja: '飛車が別の筋へ移ると、置いていかれた歩は後ろ盾を失います。相手の攻めに合わせて守りを重ねる前に、その歩へこちらの歩を当てて得ができないかを考えます。',
      en: 'A rook that switches files leaves its old pawn without backing. Before you add yet another defender where they are attacking, see whether pushing a pawn into that one gains you something.',
    },
    {
      ja: '歩を取り返した相手の飛車に守りがなければ、自分の飛車を、味方が守る升で正面からぶつけます。放っておけば取られるのは相手だけなので、引くか交換するかを選ばせられます。',
      en: 'When their rook recaptures onto an unguarded square, face it with your own rook from a guarded one. Only theirs is in danger, so they must retreat or trade instead of attacking.',
    },
  ],
  goalSfen: 'ln4snl/2srgkg2/2p2pbp1/pp2p1p1p/2Pp5/P1RP5/1PBSPPPPP/4GSK2/LN1G3NL b - 1',
  rootComment:
    '石田流に対して、後手が飛車を６二に回し、６筋を集中して攻めてくる形です。先手は７六の飛車を横にも使い、６七の銀と７七の角で６六を守りながら、攻められた瞬間に反撃します。後手の飛車が８筋を離れた点も見逃さず、６筋の取り合いでは最後にどの飛車が守られているかを数えてください。',
  rootCommentEn:
    'Gote answers Sente’s Ishida by moving the rook to 6b and concentrating on the sixth file. Sente uses the rook on 7f sideways, guards 6f with the silver on 6g and bishop on 7g, and hits back when Gote strikes. Notice too that Gote’s rook has left the eighth file, and in any sixth-file exchange count which rook ends up protected.',
  line: {
    moves: '7g7f 3c3d 7f7e 8c8d 2h7h 8b6b 7h7f 6c6d 6g6f 7a7b 5i4h 5a4b 4h3h 4a3b 7i6h 6a5b 6h6g 5c5d 4i5h 2b3c 9g9f 9c9d 8h7g 1c1d 3i4h 6d6e',
    notes: {
      2: '▲７五歩。７六を空け、石田流の飛車が入る場所を作ります。',
      4: '▲７八飛。７五の歩を支え、次に７六へ浮く準備です。',
      5: '△６二飛。８筋ではなく６筋から攻める右四間飛車です。８四の歩を支える飛車はいなくなりました。',
      6: '▲７六飛。歩を支えながら、六段目の横にも利かせます。攻められやすい６六の守りにも使える位置です。',
      7: '△６四歩。飛車の前の歩を進め、６五で戦いを起こす準備です。',
      8: '▲６六歩。角道を閉じて角交換を避け、△６五歩にも歩で対抗できるようにします。ここが後の争点になります。',
      9: '△７二銀。銀を６三へ進められる位置に上げ、６筋の攻めを厚くする準備です。',
      12: '▲３八玉。攻められる６筋から玉を離しました。',
      14: '▲６八銀。６七へ上がって、６筋を直接守る準備です。',
      16: '▲６七銀。飛車と角に加えて、銀でも６六を守ります。７六の飛車の支えにもなりました。',
      18: '▲５八金。６七の銀を支え、玉と中央をつなぐ守りになります。',
      19: '△３三角。６六を攻める駒を増やします。飛車・歩・角が６筋に向かう形になりました。',
      22: '▲７七角。６六を守り続けながら、８六にも利かせます。後手が８筋の歩を使ってきても取り返せます。',
      23: '△１四歩。攻めの形が整ったので、端の歩を進めて先手の出方を見ました。',
      24: '▲４八銀。残っていた銀を玉の近くへ寄せ、戦いの前に守りを固めました。',
      25: '△６五歩。飛車と角の利きを集めて仕掛けました。取れば６筋が開くので、飛車どうしの位置まで読む必要があります。',
    },
    notesEn: {
      2: '▲7五歩 clears 7f for the Ishida rook.',
      4: '▲7八飛 supports the pawn on 7e and prepares to float to 7f.',
      5: '△6二飛 chooses the Right Fourth-File Rook, attacking on the sixth file. The rook no longer supports the pawn on 8d.',
      6: '▲7六飛 supports the pawn and controls the sixth rank sideways, so it can also help defend 6f.',
      7: '△6四歩 advances the pawn in front of the rook and prepares contact on 6e.',
      8: '▲6六歩 closes the diagonal and gives Sente a pawn to meet △6五歩. This will be the point of contact.',
      9: '△7二銀 can go on to 6c and add weight to the sixth-file attack.',
      12: '▲3八玉 takes the king away from the sixth file, where Gote will attack.',
      14: '▲6八銀 prepares to rise to 6g and guard the sixth file directly.',
      16: '▲6七銀 joins the rook and bishop in guarding 6f. It also protects the rook on 7f.',
      18: '▲5八金 supports the silver on 6g and connects the king with the center.',
      19: '△3三角 adds an attacker against 6f. Gote’s rook, pawn and bishop now all bear on that area.',
      22: '▲7七角 keeps guarding 6f and also covers 8f, so Sente can recapture if Gote uses the eighth-file pawn.',
      23: '△1四歩 waits with an edge pawn now that the attacking setup is ready.',
      24: '▲4八銀 brings the remaining silver close to the king before the fight.',
      25: '△6五歩 strikes with the rook and bishop behind it. Capturing opens the file, so read as far as the final rook positions.',
    },
    asks: {
      4: '伸ばした歩を、このあと浮き飛車の形につなげます。最初にどの筋へ力を集めますか？',
      6: '後手は飛車を６筋に回しました。歩を支えながら、六段目の守りにも働く場所はどこですか？',
      8: '後手は６筋の歩を進める構えです。角交換を避けながら、６五での戦いに備えるにはどうしますか？',
      16: '６筋が攻められそうです。前に出た飛車も支えながら、６六の守りを増やす手はどれですか？',
      22: '後手には８筋の歩を使う手もあります。６六の守りを保ったまま、８六にも利かせるにはどうしますか？',
    },
    asksEn: {
      4: 'The advanced pawn will become part of a floating-rook formation. Which move first brings your power behind it?',
      6: 'Gote’s rook has moved to the sixth file. Where does your rook support its pawn and also help along the sixth rank?',
      8: 'Gote is ready to push the sixth-file pawn. How do you avoid a bishop exchange and prepare for contact on 6e?',
      16: 'An attack on the sixth file is coming. Which move adds a guard to 6f and also protects your advanced rook?',
      22: 'Gote can also use the eighth-file pawn. How do you cover 8f as well without giving up the defense of 6f?',
    },
    comment:
      '後手は６五で歩をぶつけましたが、まだ何も取っていません。歩を取る順では飛車が６五まで出てくるので、７六の飛車で横から当て返せるかが急所です。後手の飛車が離れた８筋で動く順も比べてみます。',
    commentEn:
      'Gote has made contact on 6e but has not captured anything. If Sente takes, Gote’s rook comes out to 6e, and the key is whether Sente’s rook on 7f can confront it from the side. Compare that with playing on the eighth file, which Gote’s rook has left.',
    branches: [
      {
        kind: 'alt',
        moves: '6f6e 6b6e 7f6f 6e6b',
        notes: {
          0: '▲６五同歩。歩を取って６筋を開けます。角どうしの斜線も開きますが、７七の角は飛車と桂が守っています。',
          1: '△６五同飛。歩を取り返し、７五の歩と６七の銀に当てます。ただし、飛車は守りのない升へ出ました。',
          2: '▲６六飛。後手の飛車に当て返します。角と銀に守られた升で、角どうしの斜線も同時に閉じました。後手が飛車交換に来れば取り返せます。',
          3: '△６二飛。守りのない飛車を、金が守る升まで戻しました。攻めは一度止まりましたが、６筋の向かい合いは続きます。',
        },
        notesEn: {
          0: '▲6五同歩 takes and opens the file. The bishops also face each other, but a rook and a knight protect the bishop on 7g.',
          1: '△6五同飛 regains the pawn and attacks the pawn on 7e and silver on 6g, but the rook is now unprotected.',
          2: '▲6六飛 confronts Gote’s rook from a square guarded by the bishop and silver. It also closes the line between the bishops. If Gote trades rooks, Sente can recapture.',
          3: '△6二飛 brings the unprotected rook back to a square guarded by a gold. The attack pauses, though the rooks still face each other.',
        },
        asks: {
          2: '前へ出てきた後手の飛車には守りがありません。開いた角どうしの斜線にも気を配りながら、強く当て返す手はどれですか？',
        },
        asksEn: {
          2: 'Gote’s advanced rook is unprotected. Which move confronts it firmly and also takes care of the open line between the bishops?',
        },
        comment:
          '双方が歩を一枚持ち、飛車どうしが６筋で向かい合いました。先手の飛車は角と銀、後手の飛車は金が守っています。交換するなら、そのあとの飛車の打ち込みに強いのはどちらの玉かを比べます。',
        commentEn:
          'Each side holds one pawn, and the rooks face each other on the sixth file. Sente’s rook is guarded by a bishop and silver, Gote’s by a gold. Before trading, compare which king stands up better to a rook drop.',
      },
      {
        kind: 'alt',
        moves: '8g8f 8d8e 8f8e',
        notes: {
          0: '▲８六歩。６五の接触を急いで解消せず、後手の飛車がいない８筋を動かします。',
          1: '△８五歩。歩をぶつけましたが、飛車が６二にいるので、この歩を守る駒はありません。',
          2: '▲８五同歩。歩を得ました。飛車が８二にいれば取り返される形ですが、右四間飛車ではその支えがありません。',
        },
        notesEn: {
          0: '▲8六歩 leaves the contact on 6e alone and acts on the eighth file, where Gote has no rook.',
          1: '△8五歩 makes contact, but with the rook on 6b nothing protects this pawn.',
          2: '▲8五同歩 wins a pawn. A rook on 8b could recapture, but the Right Fourth-File Rook gives no such support.',
        },
        asks: {
          2: '後手の歩がぶつかってきました。後手の飛車がどの筋にいるかを確かめて、応じ方を選んでください。',
        },
        asksEn: {
          2: 'Gote’s pawn has made contact. Check which file Gote’s rook is on, then choose your answer.',
        },
        comment:
          '先手は歩を一枚得ました。後手の飛車が６筋に回った代わりに、８筋の支えが消えていたためです。ただし６五の歩は残っているので、次は６六を取られたときの取り返しに注意します。',
        commentEn:
          'Sente has won a pawn, because moving the rook to the sixth file left Gote’s eighth file unsupported. The pawn on 6e is still there, so next be ready to recapture if Gote takes on 6f.',
      },
    ],
  },
}
