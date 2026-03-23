# Fullscreen

`.fullscreen()` オプションを使ってフルスクリーンモードで表示します。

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
        .fullscreen()
        .run();

    match selected {
        Some(selected) => println!("Selected: {}", selected),
        None => println!("Cancelled"),
    }
}
```
