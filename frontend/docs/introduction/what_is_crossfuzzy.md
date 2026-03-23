# What is crossfuzzy?

crossfuzzy は、Rust 製のクロスプラットフォーム対応 fuzzy selection UI ライブラリです。
ターミナル上で [fzf](https://github.com/junegunn/fzf) のようなインタラクティブな絞り込み・選択 UI を簡単に組み込むことができます。

## 特徴

- クロスプラットフォーム対応

  Linux / macOS / Windows で動作します。ターミナルには [crossterm](https://github.com/crossterm-rs/crossterm) を使用しています。

- fuzzy 検索

  [fuzzy-matcher](https://github.com/lotabout/fuzzy-matcher) の SkimMatcherV2 アルゴリズムによる高精度なあいまい検索を提供します。

- カスタマイズ可能

  プロンプト、ポインタ、カウンター表示、表示行数など、UI の各要素を柔軟に設定できます。

- プレビュー機能

  選択中のアイテムに応じたプレビューペインを表示できます。
