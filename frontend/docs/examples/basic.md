# Basic

基本的な fuzzy 検索の例です。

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

    let selected = Crossfuzzy::new(&items).run();

    match selected {
        Some(selected) => println!("Selected: {}", selected),
        None => println!("Cancelled"),
    }
}
```
