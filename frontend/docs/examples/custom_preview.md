# Custom Preview

構造体に `CrossfuzzyItemTrait` を実装することで `crossfuzzy` を利用することができます。

`label` が表示される値になります。 `description` を定義しておくと `.preview()` オプションで選択中、左側にプレビューを表示することができます。

```rust
use crossfuzzy::{Crossfuzzy, CrossfuzzyItemTrait};

struct Language {
    name: String,
    id: String,
    lang_type: String,
}

impl Language {
    fn callback(&self) {
        println!("Selected: {}", self.name);
    }
}

impl CrossfuzzyItemTrait for Language {
    fn label(&self) -> String {
        self.name.clone()
    }

    fn id(&self) -> String {
        self.id.clone()
    }

    fn description(&self) -> Option<String> {
        Some(self.lang_type.clone())
    }
}

fn main() {
    let items = vec![
        Language {
            name: "Rust".to_owned(),
            id: "rust".to_owned(),
            lang_type: "Systems".to_owned(),
        },
        Language {
            name: "TypeScript".to_owned(),
            id: "typescript".to_owned(),
            lang_type: "Scripting".to_owned(),
        },
        Language {
            name: "Ruby".to_owned(),
            id: "ruby".to_owned(),
            lang_type: "Scripting".to_owned(),
        },
        Language {
            name: "Go".to_owned(),
            id: "go".to_owned(),
            lang_type: "Compiled".to_owned(),
        },
        Language {
            name: "C++".to_owned(),
            id: "cpp".to_owned(),
            lang_type: "Systems".to_owned(),
        },
    ];

    let preview = |lang: &Language| {
        format!(
            "Language: {}\nID: {}\nType: {}",
            lang.name, lang.id, lang.lang_type
        )
    };

    let selected = Crossfuzzy::new(&items)
        .fullscreen()
        .preview(&preview)
        .run();

    match selected {
        Some(lang) => lang.callback(),
        None => println!("Cancelled"),
    }
}
```
