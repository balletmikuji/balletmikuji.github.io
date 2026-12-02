/**
 * アプリ設定
 * 動作の調整やデザイン素材の差し替えはここで行います。
 */
window.CONFIG = {
  // false: 何回でも引ける（回数制限なし） / true: 1日1回まで
  ONE_DRAW_PER_DAY: false,

  // 1日の切り替わり時刻（ONE_DRAW_PER_DAY が true のときだけ使う。0 = 深夜0時）
  DAY_RESET_HOUR: 0,

  // true: 箱を1回以上振らないと札を出せない
  REQUIRE_SHAKE_BEFORE_DRAW: true,

  // true: まだずかんに無い豆知識を優先して出す（全部集め終わったら全体からランダム）
  PREFER_UNCOLLECTED: true,

  // 操作の感度
  SWIPE_THRESHOLD_PX: 60, // 上方向にこれ以上動かしたら「スワイプ」
  TAP_TOLERANCE_PX: 10,   // これ以下の移動なら「タップ」

  // 演出時間（ミリ秒）
  SHAKE_DURATION_MS: 600,
  BOX_LEAVE_DURATION_MS: 500,  // 箱が上に移動して消えるまで
  STICK_HOLD_DURATION_MS: 200, // 箱が消えたあと、札だけが見えている時間
  UNFOLD_DURATION_MS: 600,     // 札が横に開いて結果になるまで

  // 画面に出す文言
  TEXT: {
    guideShake: "箱をタップしてふってね",
    guideSwipe: "箱を上にスワイプして、おみくじを引こう",
    alreadyDrawn: "今日のおみくじはもう引きました。また明日！",
    notYetDrawn: "今日のおみくじを引こう",
    freeDraw: "おみくじを引いて、バレエの豆知識を集めよう", // 回数制限なしのときの案内
    resultCaption: "今日の運勢",
    registered: "この豆知識を「ずかん」に登録しました",
    alreadyRegistered: "この豆知識はずかんに登録済みです",
    locked: "？？？",
    quoteLabel: "引用",  // 引用文エリアの見出し
    sourceLabel: "出典", // 出典エリアの見出し
  },

  // デザイン素材（画像パス）。null の間はプレースホルダー表示
  ASSETS: {
    titleImage: "assets/titleLogo.png", // タイトルロゴの画像（読み込めないときは文字で表示）
    boxImage: "assets/omikujiBox.png",  // 箱の画像
    stickImage: null, // 例: "assets/stick.png"
  },

  // localStorage の保存キー（データ構造を変えたら v2 などに変更）
  STORAGE_KEY: "ballet-omikuji-v1",
};
