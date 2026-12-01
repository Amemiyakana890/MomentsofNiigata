# Moments of ニイガタ

前期のリナックスの課題で制作した新潟の自然、文化を紹介するミニサイトです。

---

## 使ったコマンド

- git init | リポジトリの初期化
- git add .| ステージに追加する(対象ファイルすべて)
- git commit -m "コメント"| 変更を記録する
- git diff | ファイル差分表⽰コマンド
- git status | 現在の状態を表⽰
- git log --oneline | 履歴を見る
- git show コミットID | 1行目に変更の要約、2行目は空けて、3行目以降に変更の詳細（なぜ変えたか）を徹底すること！
- git rm ファイル名 | ファイルの削除
- git branch | ブランチ一覧の表示
- git switch -○ ブランチ名 | ブランチ作成
  1.小文字の半角英数字とハイフン（-）
  2./ の後ろに「何をするか」を短く
  3.1ブランチ ＝ 1つの目的
- git merge ブランチ名 | 統合する
- git log --oneline --graph --all | 履歴の確認、枝分かれを見る
- git branch -d ブランチ名 | ブランチの削除
- git branch -D ブランチ名 | ブランチの強制削除
- git merge --abort | マージの中止
- git tag v1.0 | タグ付け
- git show v1.0 | ダグの確認(v1.0の作品を確認)
- git tag -d v1.0 | タグの削除

# コンフリクトの記録

## 1回目:footer

-場所:index.htmlの <footer> 内、コピーライトの行
- 原因:main から作った2本のブランチで、同じ行を別々に変更した
  - feature/footer-year:© 2026 Moments of ニイガタ
  - feature/footer-credit:© Moments of ニイガタ - 新潟の風景を伝えるミニサイト
- 経緯:feature/footer-yearを先にマージ(Fast-forward)。次に feature/footer-creditをマージしたところ衝突した
- 解決方法:両方の内容を合体させ、マーカー(<<<<<<< ======= >>>>>>>)を削除した
  - © 2026 Moments of ニイガタ - 新潟の風景を伝えるミニサイト
- 記録:git add index.html → git commit(マージコミット 0473f4b)

## 2回目:title

- 場所:index.html の <title>の行
- 原因:feature/title-changeを作ったあと、mainでも同じ行を別の内容に変更した
  - main:新潟ミニサイト - Moments of ニイガタ
  - feature/title-change:Moments of ニイガタ | 海と山と四季の暮らし
- 解決方法:VS Code の「入力側の変更を取り込む」で、feature 側を採用した
- 記録:git add index.html → git commit -m "..."(マージコミット 4e31f77)

## 学んだこと

- コンフリクト解消時に-mを付けていなかったことで、毎回Vimが開いて戸惑いました。
ブランチを作成して、問題がなければmainにマージする。一通り完成したら、tagv1.0をつける。まずは、基本的なことを習慣化とコミットするときは誰が見てもどういう作業をしたかわかるコメントを書くように心掛けていきたいと思います。