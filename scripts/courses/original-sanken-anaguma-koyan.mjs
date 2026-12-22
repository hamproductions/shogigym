export default {
  id: 'sankenbisha-vs-anaguma--koyan',
  title: 'コーヤン流三間飛車：玉３九と端の桂',
  titleEn: 'Koyan Third File Rook: King on 3i and an Edge Knight',
  myStrategy: 'sankenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    'コーヤン流の玉３九・桂２五と角７七の連携という標準的な構想を、新ペタショック定跡（MIT）の候補手から独立して選択。端の交換後は異なる受けを比較し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '先手三間飛車は玉３九・銀３八、角７七と桂２五を置く。後手穴熊の銀２二が動けない理由を確認し、端の交換、取った香を重ねる攻め、歩の打ち直しを、別の応手と比較する。',
  goalLabel: '角の斜線と端の交換をつなげる',
  ideas: [
    {
      ja: '相手の玉が隅にいて、手前の銀があなたの角の斜線に乗っていたら、その銀は取り返しに動けません。端の守りを数えるときは外して数えます。見た目より守りが少ない場所が攻めどころです。',
      en: 'When their king is in the corner and the silver in front of it sits on your bishop’s diagonal, that silver cannot recapture. Leave it out when you count the edge defenders, and attack where the real number is smaller than it looks.',
    },
    {
      ja: '一つの筋を攻めるときは、先頭の駒が取られたら誰が続くかを先に用意します。手に入れた香を先頭の後ろへ重ねて打てば、一枚なくなっても攻めが止まりません。',
      en: 'When you attack along one file, decide who goes next before the front piece is taken. Drop a captured lance behind the first one, and losing the leader does not stop the attack.',
    },
    {
      ja: '角の利きで銀を動けなくされた相手は、斜線の途中へ駒を打って道を切ろうとします。駒を取る前に毎回、角から玉まで目でたどります。道が切れていたら、その銀は守りに戻っています。',
      en: 'When your bishop pins a silver, they will try to drop a piece in the middle of the diagonal. Before each capture, trace the line from bishop to king again: if it is blocked, that silver is a defender once more.',
    },
    {
      ja: '端を攻めるつもりなら、自分の玉はその端へ深く入れず、手前の銀の後ろで止めます。端の攻めでは桂や香を渡すので、玉が同じ場所にいると反撃をまともに受けます。',
      en: 'If you plan to attack on the edge, do not walk your own king all the way there. Stop it behind the silver: an edge attack hands over knights and lances, and a king on that side feels the counterattack.',
    },
  ],
  goalSfen: 'ln4gnk/1r1s1bgsl/p2p1p1pp/2p1p1p2/1p1P3NP/2P1PPP2/PPB1SG1P1/2R3S2/LN1G2K1L w - 1',
  rootComment:
    '先手の三間飛車で、穴熊に組む後手玉を端から攻めるコーヤン流です。玉は端の戦いに巻き込まれないよう３九で止め、右の桂と１筋の歩を攻めに使います。角７七から１一の玉へ向かう斜線を通すと、途中にいる２二の銀が動きにくくなるので、この縛りがいつ有効で、いつ切れるかに注目してください。',
  rootCommentEn:
    'This is Koyan-style Third File Rook, where Sente attacks an Anaguma king through the edge. The king stops on 3i to stay clear of that fight, while the right knight and the first-file pawn join the attack. Opening the diagonal from the bishop on 7g toward the king on 1a restricts the silver on 2b, so watch when that restriction works and when a new piece breaks it.',
  line: {
    moves:
      '7g7f 8c8d 6g6f 8d8e 8h7g 3c3d 2h7h 7a6b 7i6h 5a4b 5i4h 4b3b 3i3h 2b3c 4i5h 1a1b 5g5f 3b2b 4g4f 2b1a 3g3f 3a2b 4h3i 4a3a 6h5g 6a5b 1g1f 5b4b 1f1e 4b3b 2i3g 3c4b 6f6e 7c7d 5h4g 5c5d 3g2e',
    notes: {
      2: '▲６六歩。すぐの角交換を避けます。後で角の斜線が必要になったら、この歩を進めて開きます。',
      4: '▲７七角。８六に利かせて、８筋の歩交換を防ぎます。後で端を攻めるときの主役にもなります。',
      6: '▲７八飛。８筋は角に任せ、飛車を７筋の攻めに回します。玉を右に囲う場所も空きました。',
      12: '▲３八銀。玉が後ろの３九へ入れるように、先に銀を上げます。',
      15: '△１二香。玉が１一へ入る場所を空け、穴熊を目指します。',
      19: '△１一玉。堅い隅に入りましたが、逃げ場所の少ない端の筋に玉がいます。',
      22: '▲３九玉。３八の銀の後ろに玉を置きます。２八まで進まないので、１筋と２筋で戦いが起きても玉への当たりが弱くなります。',
      24: '▲５七銀。６六の歩を支えながら、中央へ出られるようにします。',
      26: '▲１六歩。穴熊の玉がいる筋で、歩を進め始めます。',
      28: '▲１五歩。香を後ろに控えて、１四でぶつける準備ができました。',
      30: '▲３七桂。次に２五へ跳べば、端の１三に利きます。端攻めに桂を加える準備です。',
      31: '△４二角。１五の歩をにらみますが、３三を離れたので、先手の角の斜線をふさぐ後手の駒が一つ減りました。',
      32: '▲６五歩。角道を開き、２二の銀に当てます。銀が斜線を離れると１一の玉が角で王手になるので、この銀は動きにくくなりました。',
      34: '▲４七金。３八の銀とつながり、３六と４六の歩を支えます。桂が３七を離れても守りが残ります。',
      35: '△５四歩。後手は中央を進めました。端の１三を守る駒は増えていません。',
      36: '▲２五桂。次に１三で歩を取る狙いです。後手の守りは三枚に見えて、角に縛られた２二の銀は数に入りません。',
    },
    notesEn: {
      2: '▲6六歩 avoids an early bishop exchange. When the diagonal is needed later, this pawn can advance to open it.',
      4: '▲7七角 covers 8f and stops the eighth-file exchange. It will also be a key piece in the edge attack.',
      6: '▲7八飛 leaves the eighth file to the bishop and turns the rook to the seventh. It also frees the right side for the king.',
      12: '▲3八銀 rises first so the king can later settle behind it on 3i.',
      15: '△1二香 vacates 1a for the king and heads for the Anaguma.',
      19: '△1一玉 reaches the solid corner, but it is also an edge file with few escape squares.',
      22: '▲3九玉 sits behind the silver on 3h. By not going on to 2h, the king is less exposed when the first and second files are contested.',
      24: '▲5七銀 supports the pawn on 6f and is ready to enter the center.',
      26: '▲1六歩 begins advancing on the file where the Anaguma king sits.',
      28: '▲1五歩 prepares contact on 1d with the lance behind it.',
      30: '▲3七桂 prepares a jump to 2e, from which the knight controls 1c. It joins the edge attack.',
      31: '△4二角 eyes the pawn on 1e, but leaving 3c removes one of the pieces blocking Sente’s bishop.',
      32: '▲6五歩 opens the bishop onto the silver on 2b. If that silver leaves the diagonal, the king on 1a is in check, so it can hardly move.',
      34: '▲4七金 links with the silver on 3h and supports the pawns on 3f and 4f, leaving a defense when the knight goes.',
      35: '△5四歩 advances in the center and adds no defender to 1c.',
      36: '▲2五桂 attacks the pawn on 1c. A knight, a silver and a lance seem to guard it, but the bishop’s pin keeps the silver from recapturing.',
    },
    asks: {
      6: '８筋は角が守っています。玉を右に囲う前に、攻めの主力を動かしておく場所はどこですか？',
      22: '端で戦う予定なので、玉を２八まで進めると危なくなります。銀の後ろで止める手はどれですか？',
      30: '１筋の歩は伸びました。次に端の１三を狙えるように、まだ働いていない駒を使う手はどれですか？',
      32: '後手の角が３三を離れました。自分の角を、１一の玉へ向かう斜線で働かせるにはどうしますか？',
      36: '２二の銀は角に縛られ、１三を取り返せません。端の歩への攻めを始める手はどれですか？',
    },
    asksEn: {
      6: 'The bishop holds the eighth file. Before castling on the right, where does your main attacking piece go?',
      22: 'You plan to fight on the edge, so a king on 2h would be exposed. Which move settles it behind the silver?',
      30: 'The first-file pawn is ready. Which move brings in an idle piece that can soon aim at 1c?',
      32: 'Gote’s bishop has left 3c. How do you make your own bishop work on the diagonal toward the king on 1a?',
      36: 'The bishop pins the silver on 2b, so it cannot recapture on 1c. Which move starts the attack on the edge pawn?',
    },
    comment:
      '１三の歩を守れるのは、実際には桂２一と香１二だけです。銀２二が取り返すと、角７七から１一の玉まで斜線が通ってしまいます。端の攻めは桂だけでなく、角の縛りがあって成り立ちます。',
    commentEn:
      'Only the knight on 2a and the lance on 1b can really defend the pawn on 1c. If the silver on 2b captured, the diagonal from the bishop on 7g to the king on 1a would open. The edge attack depends on that pin as well as the knight.',
    branches: [
      {
        kind: 'alt',
        moves: '6b5c 2e1c+ 1b1c 1e1d 1c1d 1i1d P*1b L*1i N*1c 1d1c+ 2a1c P*1d',
        notes: {
          0: '△５三銀。中央を整えた例です。端の守りは変わっていません。',
          1: '▲１三桂成。桂を捨てて端の歩を取り、守りの香を前へ誘います。銀は縛られているので取れません。',
          2: '△１三同香。香が前に出たので、先手の歩と香の攻めが直接当たるようになりました。',
          3: '▲１四歩。後ろの香を支えに、前へ出た香を歩で攻めます。取られても香で取り返せます。',
          5: '▲１四同香。香を取り返し、そのまま１一の玉への王手になりました。桂を捨てた分の一部を回収しています。',
          6: '△１二歩打。香の王手を歩で止めます。',
          7: '▲１九香打。先頭の香だけでは、取られた瞬間に攻めが終わります。後ろにもう一枚重ね、一枚なくなっても続くようにします。',
          8: '△１三桂打。後手は香の前に駒を置き、端にふたをしようとしています。',
          9: '▲同香成。後ろに香が控えているので、先頭の香は思い切って捨てられます。代わりに桂を手に入れました。',
          10: '△同桂。後手は香を取り返しました。２二の銀はまだ角に縛られていて、端を守る手伝いができません。',
          11: '▲１四歩打。桂は目の前の升に利かないので、歩で正面から攻められるのが苦手です。１九の香が歩を支え、１筋の古い歩は交換済みなので二歩にもなりません。',
        },
        notesEn: {
          0: '△5三銀 improves the center in this example and leaves the edge as it was.',
          1: '▲1三桂成 sacrifices the knight for the edge pawn to draw the lance forward. The pinned silver cannot take.',
          2: '△1三同香 brings the lance forward, where Sente’s pawn and lance can attack it directly.',
          3: '▲1四歩 attacks the lance with a pawn supported from behind. If it is captured, Sente’s lance recaptures.',
          5: '▲1四同香 regains a lance and gives check to the king on 1a, recovering part of the knight sacrifice.',
          6: '△1二歩打 blocks the lance’s check.',
          7: '▲1九香打. With only the front lance, the attack ends the moment it is captured. Stack a second one behind it so that losing the first does not matter.',
          8: '△1三桂打. Gote puts a piece in front of the lance to put a lid on the edge.',
          9: '▲同香成. Because another lance is waiting, Sente can give up the front one freely, and gains a knight for it.',
          10: '△同桂. Gote regains the lance. The silver on 2b is still pinned by Sente’s bishop and cannot help on the edge.',
          11: '▲1四歩打. A knight cannot hit the square right in front of it, so a pawn from the front is its worst enemy. The lance on 1i supports the pawn, and Sente’s old first-file pawn is gone, so the drop is legal.',
        },
        asks: {
          1: '後手の銀は縛られたままです。駒を一枚渡しても、端を守る香を前へ引き出す手はどれですか？',
          3: '香が前に出てきました。自分の香の支えを生かして、その香を攻める手はどれですか？',
          7: '歩で王手を止められ、先頭の香だけでは攻めが途切れそうです。一枚取られても続くように、手に入れた香をどこで使いますか？',
        },
        asksEn: {
          1: 'Gote’s silver is still pinned. Which move gives up a piece to draw the defending lance forward?',
          3: 'The lance has come forward. How do you attack it with the support of your own lance?',
          7: 'A pawn has blocked the check, and your front lance alone will run out of force. Where do you use the lance you won, so the attack survives losing the first one?',
        },
        comment:
          '端攻めは、駒を捨てて守りを引き出し、後ろに攻め駒を重ね、最後に歩で追い打ちをかける、という流れで続きます。先頭の駒が取られたあと、次に誰が行くのかを先に用意しておくのがコツです。桂が２五へ逃げれば１筋がまた開きますが、後手には１二の歩と銀が残るので、まだ勝ちではありません。',
        commentEn:
          'An edge attack flows like this: sacrifice to pull the defenders forward, stack attackers behind, then hit again with a pawn. The trick is to know who goes next before the front piece is taken. If the knight escapes to 2e, the edge opens again, but Gote still has the pawn on 1b and the silver, so the game is not won yet.',
      },
      {
        kind: 'alt',
        moves: '6b5c 2e1c+ 1b1c 1e1d N*5e 1d1c+ 2b1c',
        notes: {
          3: '▲１四歩。ここまでは同じ攻めです。２二の銀はまだ角に縛られています。',
          4: '△５五桂打。取った桂を角の斜線上に打ち、銀の縛りを切りました。４七の金にも当たります。先手には５六の歩で桂を取る手もあります。',
          5: '▲１三歩成。香は取れますが、縛りが切れたことを見落とすと、と金を銀に取られます。',
          6: '△１三同銀。角の道が５五で止まっているので、銀が動いても王手になりません。',
        },
        notesEn: {
          3: '▲1四歩 is the same attack so far, and the silver on 2b is still pinned.',
          4: '△5五桂打 drops the captured knight on the bishop’s diagonal and breaks the pin on the silver. It also attacks the gold on 4g. Sente can also consider taking the knight with the pawn on 5f.',
          5: '▲1三歩成 wins the lance, but with the pin broken the silver can take the tokin.',
          6: '△1三同銀 is legal because the diagonal is blocked on 5e, so moving the silver exposes no check.',
        },
        comment:
          '後手銀は１三へ移り、と金を取りました。先手は香と歩、後手は歩を持ちます。桂５五は金４七に当たるだけでなく、角７七の道を止めて銀の取り返しを可能にしました。最初の局面にあった銀の制約を、途中の駒の配置が変えた例です。',
        commentEn:
          'Gote’s silver reaches 1c and removes the tokin. Sente holds a lance and pawn; Gote holds a pawn. Knight 5e both attacks gold 4g and blocks bishop 7g, enabling the silver recapture. A new blocker changed the restriction that applied to the silver in the starting position.',
      },
    ],
  },
}
