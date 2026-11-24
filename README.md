# Moments of ニイガタ

前期のリナックスの課題で制作した新潟の自然、文化を紹介するミニサイトです。

## 使ったコマンド

- git init | リポジトリの初期化
- git add | 対象ファイルの指定(.ですべて)
- git commit | 変更する
- git switch -○ ブランチ名 | ブランチ作成
- git merge ブランチ名 | 統合する
- git log --oneline --graph --all | 履歴の確認
- git diff | 変更内容の確認
- git branch -d ブランチ名 | ブランチの削除
- git branch -D ブランチ名 | ブランチの強制削除
- git merge --abort | マージの中止
- git tag v1.0 | タグ付け

## 学んだこと

- コンフリクト解消時に-mを付けていなかったことで、毎回Vimが開いて戸惑いました。
ブランチを作成して、問題がなければmainにマージする。一通り完成したら、tagv1.0をつける。まずは、基本的なことを習慣化していきたいと思います。