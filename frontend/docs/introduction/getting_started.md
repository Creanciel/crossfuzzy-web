# Getting Started

crossfuzzy を使い始めるための手順を説明します。

## プロジェクトの作成

```bash
cargo init my-app
cd my-app
```

## インストール

```bash
cargo add crossfuzzy
```

## 基本的な使い方

```rust
use crossfuzzy::Crossfuzzy;

fn main() {
    let items: Vec<String> = vec![
        "Apple",
        "Banana",
        "Cherry",
        "Dragonfruit",
        "Elderberry",
    ]
    .into_iter()
    .map(String::from)
    .collect();

    let selected = Crossfuzzy::new(&items).run();

    match selected {
        Some(selected) => println!("Selected: {}", selected),
        None => println!("Cancelled"),
    }
}
```
