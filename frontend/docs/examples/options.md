# Options

プロンプトやポインタなど、UI をカスタマイズする例です。
例では検索欄の横の文字やカーソルを自由な文字に変更することができます。

```rust
use crossfuzzy::Crossfuzzy;

fn main() {
    let items: Vec<String> = vec![
        "Rust",
        "TypeScript",
        "Ruby",
        "Go",
        "C++",
        "Java",
        "Kotlin",
        "Swift",
        "Elixir",
        "Haskell",
    ]
    .into_iter()
    .map(String::from)
    .collect();

    let selected = Crossfuzzy::new(&items)
        .prompt("𝓢𝓮𝓪𝓻𝓬𝓱: ")
        .pointer("❄︎")
        .show_counter(false)
        .height(8)
        .run();

    match selected {
        Some(selected) => println!("Selected: {}", selected),
        None => println!("Cancelled"),
    }
}
```
