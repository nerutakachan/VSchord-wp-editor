/* 掲載データ。画面の処理は development.js に分離。 */
window.developmentGuide = (() => {
  const sections = ['コマンド一覧', 'デスクトップ開発', 'Web開発', 'Git・GitHub', 'VS Code操作', '目的別手順', 'トラブル対応', '開発用語集'];
  const entries = [];
  const add = (section, category, title, description, extra = {}) => entries.push({ section, category, title, description, ...extra });
  const npm = 'https://docs.npmjs.com/cli/commands';
  const git = 'https://git-scm.com/docs';
  const ps = 'https://learn.microsoft.com/powershell/';
  const vs = 'https://code.visualstudio.com/docs';
  const gh = 'https://cli.github.com/manual/';
  // コマンド、用途、補足、VS Codeでの操作、注意事項、関連語
  function commands(section, category, source, rows) {
    rows.forEach(([command, description, detail, gui, caution, related]) => add(section, category, command, description, { commands: [command], detail, gui, caution, related, source }));
  }
  commands('コマンド一覧', 'PowerShell・Windows', ps, [
    ['Get-Location', '現在のフォルダを確認', 'pwd と同じ用途。コマンドの実行場所を確認する。', 'エクスプローラーで開いているフォルダを確認（ターミナルの現在地とは別）。'],
    ['Get-ChildItem -Force', 'ファイル・フォルダ一覧を表示', 'dir / ls は PowerShell の別名。-Force で隠しファイルも表示。', '左側のエクスプローラーを開く。除外設定によって表示内容は異なる。'],
    ['cd "C:\\Projects\\myapp"', '指定フォルダへ移動', '空白を含むパスは引用符で囲む。cd .. で親フォルダへ戻る。', 'フォルダを右クリック → 統合ターミナルで開く。'],
    ['New-Item -ItemType Directory -Name myapp', '新規フォルダを作成', 'mkdir myapp でも作成できる。', 'エクスプローラー → 新しいフォルダー。'],
    ['New-Item -ItemType File -Name index.html', '新規ファイルを作成', '現在のフォルダにファイルを作成する。', 'エクスプローラー → 新しいファイル。'],
    ['Copy-Item -LiteralPath "index.html" -Destination "backup.html"', 'ファイルを複製', '元ファイルを残してコピーする。', 'ファイルを右クリック → コピー、貼り付け。', 'コピー先の同名ファイルに注意。'],
    ['Rename-Item -LiteralPath "old.html" -NewName "new.html"', 'ファイル名を変更', '拡張子や参照元も確認する。', 'エクスプローラーで対象を選択して F2。'],
    ['Remove-Item -LiteralPath "temp.txt" -WhatIf', '削除予定のファイルを確認', '-WhatIf は実際に削除せず操作内容を表示する。実行するには確認後にオプションを外す。', 'エクスプローラーで対象の削除操作。', '実削除は取り消せない場合がある。対象を絶対に確認する。'],
    ['Get-Content -LiteralPath "package.json"', 'ファイルの内容を表示', '設定ファイルなどを読み取る。', 'エクスプローラーでファイルを開く。'],
    ['Clear-Host', 'ターミナル表示をクリア', 'cls も使用できる。ファイルは削除されない。', 'ターミナルのクリア操作。'],
    ['Get-Command node, npm, git', 'コマンドの実行場所を確認', 'インストール済みの実行ファイルやコマンドの種類を調べる。'],
    ['$env:PATH -split ";"', 'PATH環境変数を確認', '実行ファイルの検索先を一覧表示する。'],
    ['Get-Process', '実行中のプロセスを一覧表示', 'CPU、プロセスIDなどを確認する。', 'Windowsのタスクマネージャー。'],
    ['Get-NetTCPConnection -LocalPort 5173 -State Listen', '使用中のポートを確認', 'OwningProcess がプロセスID。ポート番号は必要に応じて変更。'],
    ['Get-Process -Id 12345', 'プロセスIDからアプリを確認', '12345 を実際のIDに置き換える。'],
    ['Stop-Process -Id 12345 -WhatIf', 'プロセス停止の対象確認', '確認後、実際に停止する場合のみ -WhatIf を外す。', 'タスクマネージャー → 対象を確認してタスク終了。', '未保存の作業が失われることがある。'],
    ['Get-Help Get-ChildItem -Examples', 'コマンドの使い方を調べる', 'Get-Help コマンド名 -Examples で使用例を確認。']
  ]);
  commands('コマンド一覧', 'Node.js・npm', npm, [
    ['node -v', 'Node.jsのバージョンを確認', 'Node.jsが使えるか確認する。'],
    ['npm -v', 'npmのバージョンを確認', 'Node.jsと共に使うパッケージ管理ツール。'],
    ['node app.js', 'JavaScriptを直接実行', '対象のJSファイルをNode.jsで実行する。ブラウザ専用DOM APIは通常使えない。', '実行とデバッグ（Node.js構成）。'],
    ['npm init -y', 'package.jsonを初期作成', '新しいNode.jsプロジェクトで使用。-y は初期値で作成。', '', '既存の設定がある場合は先に内容を確認。'],
    ['npm install', '依存パッケージをインストール', 'package.jsonのあるフォルダで実行。node_modulesを作成し、ロックファイルを更新する場合がある。', '', '信頼できるプロジェクトでのみ実行。インストール時にスクリプトが動く場合がある。', ['npm ci', 'npm start']],
    ['npm ci', 'ロックファイルの内容で依存関係を再現', 'package-lock.json等が必要。既存node_modulesを削除してクリーンインストールする。', '', 'node_modulesの手動変更は消える。', ['npm install']],
    ['npm install axios', '通常の依存関係を追加', 'axiosは例。dependenciesに追加される。'],
    ['npm install -D vite', '開発用の依存関係を追加', '-D は devDependencies に追加する指定。'],
    ['npm uninstall axios', 'パッケージを削除', '依存関係とロックファイルを更新する。', '', '他のコードから利用していないか確認。'],
    ['npm run', '実行可能なスクリプトを一覧表示', 'package.jsonのscriptsに定義されている名前を確認。', 'エクスプローラーのNPM SCRIPTSビュー、またはタスクの実行で検出された項目を確認。', '', ['npm start', 'npm run dev', 'npm run build']],
    ['npm start', 'アプリを起動', '通常はpackage.jsonのstartスクリプトを実行する（未定義時の既定動作もある）。Electron専用のコマンドではない。', 'NPM SCRIPTSのstartを実行、またはターミナル → タスクの実行（検出時）。', '', ['npm install', 'npm run']],
    ['npm run dev', '開発モードを起動', 'devはプロジェクトが定義するスクリプト名。Viteなどでよく使用。', 'タスクの実行 → npm: dev（検出時）。', '', ['npm run', 'npm run build']],
    ['npm run build', '配布・公開用のビルド', 'buildが設定されている場合に実行。成果物の場所や形式はプロジェクトごとに異なる。', 'タスクの実行 → npm: build（検出時）。'],
    ['npm test', 'テストを実行', 'package.jsonのtestスクリプトを実行。', 'タスクの実行 → npm: test（検出時）。'],
    ['npm run lint', 'コードの静的チェック', 'lintスクリプトが定義されている場合。'],
    ['npm run dev -- --port 5174', '開発サーバーのポート変更例', '-- より後ろの引数をスクリプトへ渡す。Viteなど --port に対応するツール用。'],
    ['npm outdated', '古いパッケージを確認', '現在・更新可能・最新版を比較する。'],
    ['npm update', '依存パッケージを更新', '通常はpackage.jsonの許容範囲内で更新する。', '', '更新後は動作テストを行う。'],
    ['npm audit', '依存パッケージの脆弱性を調べる', 'npmの監査結果を確認する。'],
    ['npm audit fix', '修正可能な脆弱性を修正', '依存関係が変わる場合がある。', '', '--force は破壊的変更を伴う可能性があり、安易に付けない。'],
    ['npm ls --depth=0', '直接インストールされた依存関係を確認', '深さ0でトップレベルの依存を表示。'],
    ['npm view electron version', 'パッケージの公開バージョン確認', 'npmレジストリからバージョン情報を取得する。'],
    ['npx vite --help', 'npmパッケージのCLIを実行', 'ローカルにないパッケージを取得して実行する場合がある。', '', 'パッケージ名と配布元を確認する。']
  ]);
  commands('Git・GitHub', 'Git 基本・履歴', git, [
    ['git --version', 'Gitのインストールを確認', 'バージョンが表示されれば利用可能。'],
    ['git init', 'ローカルリポジトリを作成', '現在のフォルダをGit管理にする。GitHubへの公開はまだ行わない。', 'ソース管理 → リポジトリを初期化。'],
    ['git config --global user.name "Your Name"', 'コミット作成者名を設定', '全リポジトリの既定値になる。'],
    ['git config --global user.email "you@example.com"', 'コミット作成者メールを設定', '実際のメールまたはGitHubのnoreplyメールを設定。メール公開範囲に注意。'],
    ['git status', '変更・ステージ状態を確認', '作業前とコミット前に使用する。', 'ソース管理ビュー。'],
    ['git diff', '未ステージの変更を確認', 'ステージ済みの差分は git diff --staged。', 'ソース管理の変更ファイルをクリック。'],
    ['git add index.html', '指定ファイルをステージ', 'コミット対象に追加する。', 'ソース管理 → 対象ファイルの＋。'],
    ['git add .', '現在のディレクトリ以下の変更をステージ', '追跡対象や新規ファイルをまとめて追加。', 'ソース管理 → 変更の横の＋。', '秘密鍵、.env、大きなファイルなどが含まれないか確認。'],
    ['git commit -m "更新内容"', 'ローカルに履歴を保存', 'ステージ済みの変更だけがコミット対象。GitHubへの送信とは別。', 'ソース管理 → メッセージ入力 → コミット。'],
    ['git log --oneline --graph --all', 'コミット履歴と分岐を確認', '短縮IDとブランチの関係を表示。', 'ソース管理グラフ。'],
    ['git show HEAD', '直近コミットの内容確認', 'HEADは現在のコミットを指す。'],
    ['git restore --staged index.html', 'ステージから外す', '通常は作業ファイルの内容を維持する。', 'ステージ済み変更の－。'],
    ['git restore index.html', '未ステージの変更を破棄', '通常はステージの内容に戻す。', 'ソース管理 → 変更の破棄。', '未保存の変更を失う。差分・バックアップを確認。'],
    ['git revert HEAD', '直近コミットを打ち消す新規コミット', '履歴を残したまま取り消す。共有済み履歴の修正に向く。', '', '競合する場合がある。作業状態を確認。'],
    ['git stash push -m "作業中"', '追跡済みの作業変更を一時退避', '未追跡ファイルも必要なら -u。', 'ソース管理 → その他の操作 → Stash（退避）。'],
    ['git stash list', '退避した作業を確認', '退避内容の一覧を表示。'],
    ['git stash apply', '退避した作業を再適用', 'applyは退避を残す。popは適用に成功すると退避を削除する。', '', '競合が発生する場合がある。']
  ]);
  commands('Git・GitHub', 'ブランチ・リモート', git, [
    ['git branch -a', 'ローカル・リモート追跡ブランチを確認', '現在のブランチには * が付く。', '左下のブランチ名をクリック。'],
    ['git switch -c feature/my-change', '新しいブランチを作成して切替', '作業を分離する。', 'ブランチ名 → 新しいブランチの作成。'],
    ['git switch main', 'mainブランチへ切替', 'ブランチ名に合わせて変更。', '左下のブランチ名 → 切替先。'],
    ['git merge feature/my-change', '指定ブランチを現在のブランチへ統合', '現在のブランチが統合先。', 'コマンドパレット → Git: Merge Branch。', '競合や意図しない変更に注意。'],
    ['git clone https://github.com/OWNER/REPO.git', 'GitHubリポジトリを複製', 'OWNER/REPOを実際の値に置き換える。', 'ソース管理 → リポジトリのクローン。'],
    ['git remote -v', '接続先URLを確認', 'originなどの取得・送信先を表示。'],
    ['git remote add origin https://github.com/OWNER/REPO.git', 'リモート接続先を登録', 'GitHubで作成したリポジトリを指定。originが既にあるなら先に確認。'],
    ['git fetch', 'リモートの最新状態だけ取得', '通常は作業ファイルや現在ブランチを変更しない。', 'ソース管理 → その他の操作 → フェッチ。'],
    ['git pull', 'リモートの変更を取得・統合', 'fetchと統合を行う。統合方式は設定による。', 'ソース管理 → その他の操作 → プル。', '未コミット変更や競合に注意。'],
    ['git push', 'ローカルのコミットを送信', 'リモートの履歴を更新する。', 'ソース管理 → その他の操作 → プッシュ。', '送信先・公開範囲を確認。'],
    ['git push -u origin main', 'mainを送信し追跡先を設定', '新規リモートへの最初の送信など。実際のブランチ名に合わせる。', 'ブランチの公開（リモートを設定済みの場合）。', '公開対象を確認。'],
    ['git tag v1.0.0', 'バージョンの目印を付ける', '現在のコミットへタグを付ける。'],
    ['git push origin v1.0.0', 'タグをリモートへ送信', 'GitHub Releaseなどに利用できるタグを送る。', '', 'タグ名とコミットを確認。']
  ]);
  commands('Git・GitHub', 'GitHub CLI', gh, [
    ['gh --version', 'GitHub CLIを確認', 'Gitとは別にインストールするCLIツール。'],
    ['gh auth login', 'GitHubにログイン', '表示される認証手順に従う。', 'VS CodeのアカウントからGitHubにサインイン（CLIの認証とは別の場合がある）。'],
    ['gh auth status', '認証状態を確認', '利用中のホスト・アカウントを確認する。'],
    ['gh repo create', 'GitHubリポジトリを対話式で作成', '公開・非公開などを選ぶ。', 'VS CodeのPublish to GitHub、またはGitHubのNew repository。', '公開範囲を確認。'],
    ['gh repo clone OWNER/REPO', 'GitHubからクローン', '認証済みで利用できるリポジトリを指定する。', 'ソース管理 → クローン。'],
    ['gh repo view --web', 'GitHubのリポジトリをブラウザで開く', '現在のリポジトリのWebページを開く。'],
    ['gh pr create', 'プルリクエストを作成', 'ブランチの変更を統合するための提案を作成。', 'GitHub Pull Requests拡張機能、またはGitHubのWeb画面。', '送信内容と対象ブランチを確認。'],
    ['gh pr list', 'プルリクエスト一覧', 'レビューや統合待ちの作業を確認。'],
    ['gh release list', 'GitHub Releases一覧', '配布バージョンを確認する。']
  ]);
  commands('コマンド一覧', 'パッケージ管理・その他言語', 'https://code.visualstudio.com/docs/languages/overview', [
    ['pnpm install', 'pnpmで依存関係を導入', 'pnpm-lock.yamlを使うプロジェクト向け。'],
    ['yarn install', 'Yarnで依存関係を導入', 'yarn.lockを使うプロジェクト向け。'],
    ['bun install', 'Bunで依存関係を導入', 'Bunを導入済みの環境で使用。'],
    ['python --version', 'Pythonのバージョン確認', 'Windowsでは py --version も利用できる場合がある。'],
    ['python -m venv .venv', 'Python仮想環境を作成', 'プロジェクトごとにライブラリを分離。', 'Python拡張機能 → Python: Create Environment。'],
    ['.\\.venv\\Scripts\\Activate.ps1', 'PowerShellでPython仮想環境を有効化', '実行ポリシーで拒否される場合は無理に緩和せず、仮想環境のpython.exeを直接指定する方法もある。', 'Python: Select Interpreter → .venvを選択。'],
    ['python -m pip install pyside6', 'Pythonライブラリを導入', '選択中のPython環境にPySide6を追加。'],
    ['python -m pip freeze', 'Pythonパッケージの一覧表示', 'インストール済みのバージョンを確認。'],
    ['python app.py', 'Pythonファイルを実行', 'アプリ名は実際のファイル名に合わせる。', 'Python拡張機能 → Pythonファイルの実行。'],
    ['dotnet --info', '.NET環境確認', 'SDKとランタイムの状況を確認する。'],
    ['dotnet restore', '.NET依存関係を復元', 'NuGetパッケージを復元する。'],
    ['dotnet build', '.NETプロジェクトのビルド', 'コンパイル結果を確認する。'],
    ['dotnet run', '.NETアプリを実行', '実行対象プロジェクトで使用。'],
    ['dotnet publish -c Release', '.NET公開用成果物を生成', '単一EXEや自己完結型にする場合は追加設定が必要。'],
    ['cargo check', 'Rustコードのコンパイルチェック', '実行ファイルを作らずにチェックする。'],
    ['cargo run', 'Rustプロジェクトをビルド・実行', 'Cargo.tomlのある場所で使用。'],
    ['cargo build --release', 'Rustの最適化ビルド', '通常はtarget/releaseに出力。'],
    ['go version', 'Goのバージョン確認', 'Goの開発環境が必要。'],
    ['go run .', 'Goプロジェクトの実行', '現在のパッケージを実行。'],
    ['go build', 'Go実行ファイルをビルド', 'mainパッケージは実行ファイルとして出力される。'],
    ['flutter doctor', 'Flutter環境の診断', 'SDKや対応プラットフォームの不足を確認。'],
    ['flutter run -d windows', 'FlutterのWindows版起動', 'Windowsデスクトップ用開発環境が必要。'],
    ['flutter build windows', 'Flutter Windows版をビルド', '配布には成果物一式の確認が必要。'],
    ['php -v', 'PHPのバージョン確認', 'PHPがPATHにあるかも確認できる。'],
    ['composer install', 'PHPの依存ライブラリを導入', 'composer.json、ロックファイルを使用。'],
    ['docker ps', '起動中のコンテナ確認', 'Dockerエンジンが起動している必要がある。'],
    ['docker compose up -d', 'Compose環境をバックグラウンド起動', 'compose.yaml等の定義で起動する。', '', 'ポート・ボリューム・外部イメージを確認。'],
    ['docker compose down', 'Compose環境を停止・削除', '通常はコンテナとネットワークを削除。', '', '-v を付けるとボリュームのデータが消える場合がある。'],
    ['wsl --list --verbose', 'WSLのLinux環境一覧', 'インストール済みディストリビューションと状態を確認。'],
    ['sqlite3 app.db', 'SQLiteデータベースを開く', 'SQLite CLIが必要。ファイルがなければ作成されることがある。', '', '対象DBファイルを確認。']
  ]);
  // デスクトップ方式の比較（概要・環境・起動・配布をひとまとめにする）
  const desktop = (category, title, description, detail, prerequisites, cmds, gui, caution, source, related) => add('デスクトップ開発', category, title, description, { detail, prerequisites, commands: cmds, gui, caution, source, related });
  desktop('HTML系', 'Electron', 'HTML/CSS/JSとNode.jsを使うデスクトップアプリ。', 'Windows・macOS・Linux対応。Chromiumを同梱するため表示環境を揃えやすい反面、配布容量が増えやすい。main.js、preload.js、rendererを分けてOS機能を扱う。', 'Node.js、npm。Forge利用時はGitも必要。', ['npm init electron-app@latest my-app', 'cd my-app', 'npm start', 'npm run make'], 'npmタスクで起動・ビルド可能（設定済みの場合）。', 'Forgeのテンプレート例。既存アプリにそのまま上書きしない。レンダラーとOS機能の橋渡しは最小権限にする。', 'https://www.electronforge.io/', ['npm start', 'Tauri', 'Electronの配布ファイル作成']);
  desktop('HTML系', 'Tauri', 'HTMLの画面とRustのネイティブ処理を組み合わせる。', 'Windows・macOS・Linux等に対応。OSのWebViewを利用して軽量化できる。ElectronのIPCやNode.js APIをそのまま移植できるとは限らない。', 'Rust、WindowsではC++ Build ToolsとWebView2、npmテンプレートではNode.js。', ['npm create tauri-app@latest', 'npm install', 'npm run tauri dev', 'npm run tauri build'], 'Rust Analyzer等で開発を補助。', 'プロジェクト作成後は生成フォルダへ移動する。Windows版成果物は設定によりMSI/NSISなど。', 'https://v2.tauri.app/start/', ['Electron', 'Neutralinojs']);
  desktop('HTML系', 'Neutralinojs', 'JavaScriptからOS機能を利用する軽量なWebView型。', 'Windows・macOS・Linux向け。Chromiumを同梱せず、既存HTMLを利用しやすい。独自のNative APIに合わせる必要がある。', 'Node.jsとnpm（neu CLI利用時）。', ['npm install -g @neutralinojs/neu', 'neu create myapp', 'cd myapp', 'neu run', 'neu build --release'], '', 'ビルド結果はdist。単一EXEとは限らず、リソースファイルやランタイム条件を確認する。', 'https://neutralino.js.org/docs/', ['Tauri', 'Electron']);
  desktop('HTML系', 'Wails', 'GoとHTML/CSS/JSを組み合わせる。', 'OSのWebViewを利用するクロスプラットフォーム方式。アプリ側処理はGo、画面はWeb技術。', 'Go、OS別のビルド環境、選んだフロントエンドの環境。', ['go version'], '', 'WailsのメジャーバージョンによってCLI名・作成・ビルド方法が異なるため、公式資料で対象を選ぶ。', 'https://wails.io/', ['Tauri', 'Go']);
  desktop('HTML系', 'NW.js', 'ChromiumとNode.jsを利用するデスクトップ実行環境。', 'Web技術を利用し、Node.jsモジュールとも連携できる。Windows・macOS・Linux向け。', 'NW.js SDK/ランタイム、必要に応じNode.jsとnpm。', [], '', 'Node.jsにアクセスできる画面のセキュリティ設定に注意。配布方式は公式ガイドを参照。', 'https://docs.nwjs.io/', ['Electron']);
  desktop('HTML系', 'Blazor Hybrid / .NET MAUI', 'C#のWeb UIコンポーネントをネイティブアプリで利用。', 'HTML/CSSとRazor/C#を中心にWebView内でUIを描画。Windows・macOS・モバイルなど。', '.NET SDK、対象OSのMAUIワークロードなど。', ['dotnet --info'], '', '既存の純粋なJavaScriptアプリをそのまま変換する技術ではない。', 'https://dotnet.microsoft.com/en-us/apps/desktop', ['.NET MAUI', 'PWA']);
  desktop('HTML系', 'PWA', '対応ブラウザからインストールできるWebアプリ。', 'Web版と画面を共用しやすい。マニフェストやHTTPS等を用意し、必要に応じてService Workerでオフライン対応。OS機能はブラウザAPIの範囲に依存する。', 'Webサーバーと対応ブラウザ。', [], 'Chrome／Edgeのインストール操作（条件を満たす場合）。', 'Electronのような自由なファイルアクセスやネイティブAPIは保証されない。', 'https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps', ['Electron', 'Tauri']);
  desktop('C#・.NET', 'Windows Forms', 'Windows向けの伝統的なGUI・業務アプリ。', 'C#やVB.NETを使う。Visual Studioのフォームデザイナーが便利。', '.NET SDK。GUIデザイナー利用にはVisual Studioを推奨。', ['dotnet new winforms -n MyApp', 'cd MyApp', 'dotnet run', 'dotnet publish -c Release'], 'VS CodeではC#拡張機能を利用。Visual Studioとは別製品。', 'Windows向け。', 'https://learn.microsoft.com/dotnet/desktop/winforms/overview/', ['WPF']);
  desktop('C#・.NET', 'WPF', 'XAMLとC#でWindowsデスクトップUIを構築。', 'データバインディングや柔軟なレイアウトを備える。', '.NET SDK、Windows。', ['dotnet new wpf -n MyApp', 'cd MyApp', 'dotnet run'], 'C#拡張機能。GUIデザイナーはVisual Studioが便利。', 'Windows向け。', 'https://learn.microsoft.com/dotnet/desktop/wpf/overview/', ['Windows Forms', 'WinUI 3']);
  desktop('C#・.NET', 'WinUI 3', 'Windows App SDKによるモダンなWindows UI。', 'Windows向けでC#やC++を利用。', 'Windows App SDKと対応する開発環境。', [], 'Visual Studioのテンプレートが利用しやすい。', 'Windows SDKや配布方式の条件を確認。', 'https://learn.microsoft.com/windows/apps/winui/', ['WPF']);
  desktop('C#・.NET', '.NET MAUI', 'C#とXAMLによる複数OS向け開発。', 'Windows・macOS・Android・iOS向け。UIやロジックを共有できる。', '.NET SDK、MAUIワークロード、OS別SDK。', ['dotnet workload list'], '', 'Linuxデスクトップは公式の標準対象ではない。', 'https://dotnet.microsoft.com/en-us/apps/maui', ['Blazor Hybrid / .NET MAUI']);
  desktop('C#・.NET', 'Avalonia UI', 'C#とXAMLでクロスプラットフォームGUIを開発。', 'Windows・macOS・Linux向けなど。WPFに似た考え方のUI。', '.NET SDK、Avaloniaテンプレート。', [], '', '対象プラットフォームとライセンス条件を確認。', 'https://docs.avaloniaui.net/', ['WPF']);
  desktop('Python', 'Tkinter', 'Python標準のGUIインターフェース。', 'シンプルな入力フォームや小規模ツールに向く。Windows・macOS・Linuxの環境で利用できる。', 'PythonとTk。', ['python -m tkinter', 'python app.py'], 'Python拡張機能で実行。', 'PythonがないPCに配布するには別途パッケージ化を検討。', 'https://docs.python.org/3/library/tkinter.html', ['PySide6・PyQt', 'PythonアプリのEXE化']);
  desktop('Python', 'PySide6・PyQt', 'QtをPythonから使う高機能GUI。', '複雑なウィンドウや表、メニューを持つクロスプラットフォームアプリ向け。', 'Python、選択したQtバインディング。', ['python -m pip install pyside6', 'python app.py'], 'Python拡張機能で実行。', 'PySide6とPyQtは別製品。商用配布時は各ライセンスを確認。', 'https://doc.qt.io/qtforpython-6/', ['PythonアプリのEXE化']);
  desktop('その他', 'Qt (C++ / QML)', 'C++やQMLによるクロスプラットフォーム開発。', '高度なUIやネイティブ処理を構築。', 'Qt SDK、C++コンパイラ、CMake等。', ['cmake --version'], 'C++拡張機能、CMake Tools、またはQt Creator。', 'Qtのライセンスと各OSへの配布条件を確認。', 'https://doc.qt.io/', ['PySide6・PyQt']);
  desktop('その他', 'Flutter', 'Dartでデスクトップ・Web・モバイルUIを構築。', '柔軟な独自描画UI。Windows・macOS・Linuxデスクトップも対象。', 'Flutter SDK、OS別ビルド環境。', ['flutter doctor', 'flutter create my_app', 'cd my_app', 'flutter run -d windows', 'flutter build windows'], 'Flutter拡張機能でデバイス選択・実行。', 'Windowsビルドの依存関係をflutter doctorで確認。', 'https://docs.flutter.dev/platform-integration/desktop', []);
  desktop('その他', 'JavaFX', 'JavaでデスクトップGUIを開発。', 'JavaFXのUIとJavaアプリケーションを組み合わせる。', 'JDK、JavaFX、MavenまたはGradle等。', ['java -version'], 'Extension Pack for Java等を利用。', '起動や配布コマンドはビルド構成に従う。', 'https://openjfx.io/', []);
  desktop('その他', 'Go', 'Goで実行ファイルやサーバーを作る言語。', '標準機能だけでは一般的なGUIフレームワークではない。WailsやFyneなどと組み合わせる。', 'Go SDK。', ['go version', 'go build'], 'Go拡張機能。', '', 'https://go.dev/doc/', ['Wails']);
  const web = (title, description, detail, prerequisites, cmds, source, caution) => add('Web開発', 'Web技術', title, description, { detail, prerequisites, commands: cmds, source, caution });
  web('HTML・CSS・JavaScript', 'ブラウザで動く基本技術', 'HTMLは構造、CSSは見た目、JavaScriptは処理。静的サイトはビルドツールがなくても作成できる。', 'ブラウザ、VS Code。', ['python -m http.server 8000 --bind 127.0.0.1'], 'https://developer.mozilla.org/en-US/docs/Learn_web_development', 'Pythonが必要。サーバーを起動するフォルダに公開したくないファイルを置かない。');
  web('Vite', 'Webフロントエンドの開発サーバー・ビルドツール', '素のJavaScript、React、Vueなどの開発に利用。通常はdistへビルド出力する。', '対応バージョンのNode.js、npm。', ['npm create vite@latest my-app', 'cd my-app', 'npm install', 'npm run dev', 'npm run build', 'npm run preview'], 'https://vite.dev/guide/', 'previewは本番用サーバーではない。');
  web('React', 'コンポーネント型のUIライブラリ', '画面を部品として構成する。ViteやNext.js等と組み合わせる。', 'Node.js、npm（Vite使用例）。', ['npm create vite@latest my-app -- --template react'], 'https://react.dev/');
  web('Vue', 'コンポーネント型のWeb UIフレームワーク', '単一ファイルコンポーネントなどを利用。', 'Node.js、npm。', ['npm create vue@latest'], 'https://vuejs.org/guide/quick-start.html');
  web('Next.js', 'ReactベースのWebアプリフレームワーク', 'ルーティング、サーバー処理などを統合。静的出力とサーバー動作を区別する。', '対応するNode.js、npm。', ['npx create-next-app@latest'], 'https://nextjs.org/docs');
  web('PHP・WordPress', 'Webサーバーで動くPHPベースのサイト', 'WordPressはPHPとデータベースを使うCMS。テーマ・子テーマ・プラグインを開発できる。', 'PHP、WordPressでは対応DBとWebサーバー。', ['php -v', 'php -S 127.0.0.1:8000'], 'https://developer.wordpress.org/', 'PHP内蔵サーバーは開発用。WordPressの本番構成を置き換えるものではない。');
  web('SQLite・MySQL・PostgreSQL', 'データを保存するデータベース', 'SQLiteはファイル型、MySQLやPostgreSQLは一般にサーバー型。HTMLの画面から直接接続せず、適切なAPIやアプリ側処理を経由する。', '選択したDBの実行環境・クライアント。', [], 'https://www.sqlite.org/docs.html', 'DB操作前にバックアップと対象を確認。');
  // 画面操作は標準・拡張・要設定を明記する。
  function ui(title, description, gui, detail, command, caution, source = vs) { add('VS Code操作', '画面操作', title, description, { gui, detail, commands: command ? [command] : [], caution, source }); }
  ui('フォルダを開く', 'プロジェクトを開く', 'ファイル → フォルダーを開く。', '標準機能。codeコマンドがPATHにあればターミナルからも開ける。', 'code .');
  ui('ターミナルを開く・分割する', '作業用シェルを管理', 'ターミナル → 新しいターミナル、分割ターミナル。', '標準機能。PowerShell、コマンドプロンプト、Git Bash等を選択できる。');
  ui('コマンドパレット', '機能名で操作を検索', 'Ctrl + Shift + P。', '標準機能。Git: Clone、Tasks: Run Taskなどを検索できる。');
  ui('npmスクリプトをクリックで実行', '毎回 npm start と入力せず起動する', 'ターミナル → タスクの実行 → npm: startなど。NPM SCRIPTSビューを利用できる場合もある。', '標準のnpmタスク検出。package.jsonのscriptsに対象が必要。', 'npm start', '', 'https://code.visualstudio.com/docs/debugtest/tasks');
  ui('実行とデバッグ', 'ブレークポイントを使って動作確認', '左側の実行とデバッグ → 構成を選択 → F5。', 'Node.js等は標準サポート、言語によって拡張機能が必要。launch.jsonを設定する場合がある。', '', '', 'https://code.visualstudio.com/docs/debugtest/debugging');
  ui('タスクを登録', 'ビルドなどの繰り返し操作を登録', 'ターミナル → タスクの構成／タスクの実行。', '標準機能。.vscode/tasks.jsonにコマンドと実行条件を定義。', '', '', 'https://code.visualstudio.com/docs/debugtest/tasks');
  ui('ソース管理', 'Gitの変更内容を確認', '左側のソース管理（Ctrl + Shift + G）。変更ファイルをクリックして差分を見る。', '標準Git機能。Gitのインストールが必要。', 'git status', '', 'https://code.visualstudio.com/docs/sourcecontrol/overview/');
  ui('GitHubに公開', 'ローカルフォルダをGitHubに登録する', 'ソース管理 → GitHubに公開（Publish to GitHub）。', '標準のGitHub連携。サインインとローカルリポジトリの準備が必要な場合がある。', '', '公開・非公開、秘密情報を確認。', 'https://code.visualstudio.com/docs/sourcecontrol/overview/');
  ui('変更の同期', 'リモートとの変更を同期', 'ソース管理 → 変更の同期（Sync Changes）。', '通常はプルしてからプッシュする。プッシュのみとは異なる。', '', 'ローカルにもリモートにも変更が入る可能性がある。', 'https://code.visualstudio.com/docs/sourcecontrol/repos-remotes');
  ui('拡張機能をインストール', '言語・ツール支援を追加', '拡張機能（Ctrl + Shift + X）→ 検索 → インストール。', '公開元を確認する。Python、C#、Rust Analyzer、Go、Flutter、GitHub Pull Requests等。', 'code --install-extension ms-python.python', '拡張機能は任意のコードを実行できる場合がある。');
  ui('ファイルとフォルダの検索', 'ファイル名や文字列を検索', 'Ctrl + Pでファイルを探す、Ctrl + Shift + Fで横断検索。', '標準機能。除外設定や正規表現も利用できる。');
  ui('コード整形', '書式を整える', '右クリック → ドキュメントのフォーマット（Shift + Alt + F）。', '標準設定・言語別フォーマッターに依存する。', '', '意図しない全体の差分に注意。');
  ui('ローカルWebプレビュー', 'HTMLをブラウザで確認', 'Live Serverなどの拡張機能を利用する場合は、HTMLを右クリックして起動。', '拡張機能が必要な例。Python HTTPサーバーやViteでも確認できる。', 'python -m http.server 8000 --bind 127.0.0.1', '', 'https://code.visualstudio.com/docs');
  ui('設定とショートカット', 'VS Codeを使いやすくする', 'Ctrl + , で設定、Ctrl + K → Ctrl + S でキーボードショートカット。', 'ユーザー設定とワークスペース設定を区別する。');
  // 目的別の手順は誤操作防止のため、一括実行ではなく1手順ずつコピー。
  const recipe = (title, description, prerequisites, steps, caution, source, related) => add('目的別手順', '実践手順', title, description, { prerequisites, steps, caution, source, related });
  recipe('既存のNode.jsアプリを起動', 'ダウンロードしたアプリやElectronをテストする。', 'Node.jsとnpm、信頼できるpackage.json。', [['フォルダを開く', 'VS Codeでpackage.jsonのあるフォルダを開く。'], ['依存関係を導入', 'npm install'], ['利用できるスクリプトを確認', 'npm run'], ['開始スクリプトを実行', 'npm start']], 'startがない場合は一覧からdev等の正しい名前を選ぶ。', npm, ['npm start', 'npm run']);
  recipe('Electronの配布ファイル作成', 'Electron Forgeを使用する例。', 'Forge設定済みのElectronプロジェクト。', [['動作確認', 'npm start'], ['テスト終了', 'Ctrl + C（ターミナル操作）'], ['配布成果物を作成', 'npm run make'], ['成果物を確認', '通常はout/make以下。対象OSやMaker設定によって変わる。']], 'electron-builderなど他の環境ではコマンドが異なる。', 'https://www.electronforge.io/', ['Electron', 'npm run build']);
  recipe('HTMLをデスクトップアプリにする', '既存のHTML画面を利用する方法を選ぶ。', '既存のHTML/CSS/JSと作業用コピー。', [['方式選択', 'Electron、Tauri、Neutralinojsを比較。'], ['新規プロジェクト作成', '選んだ方式の公式テンプレートを別フォルダに作成。'], ['画面を移植', 'HTML/CSS/JSと画像等を配置し、OS機能連携を書き換える。'], ['起動・テスト', '選択した方式の起動コマンドを実行。'], ['配布', 'ビルドし、別環境でも動くことを確認。']], '既存のプロジェクトを上書きしない。', 'https://www.electronjs.org/docs/latest/', ['Electron', 'Tauri', 'Neutralinojs', 'PWA']);
  recipe('GitHubへ変更を反映', '既にGitHubと接続されているリポジトリを更新。削除して作り直す必要はない。', 'Gitと認証、正しいリモート・ブランチ。', [['接続先と変更を確認', 'git remote -v'], ['変更状態を確認', 'git status'], ['差分を確認', 'git diff'], ['対象ファイルをステージ（例）', 'git add index.html'], ['ステージ済み差分を確認', 'git diff --staged'], ['コミット', 'git commit -m "更新内容"'], ['送信', 'git push']], '公開情報や競合を確認。VS Codeのソース管理で同じ操作も可能。', 'https://code.visualstudio.com/docs/sourcecontrol/overview/', ['git status', 'git add index.html', 'git push', '変更の同期']);
  recipe('GitHubに新規プロジェクトを登録', 'ローカルのコードを初めてGitHubへ公開する。', 'Git、GitHubアカウント。空のリモートリポジトリを作成するか、VS Codeの公開機能を利用。', [['初期化', 'git init'], ['公開除外を設定', '.gitignoreを準備し秘密情報・不要な生成物を除外。'], ['内容確認', 'git status'], ['対象のステージ', 'ソース管理の＋で必要なファイルのみ追加。'], ['コミット', 'git commit -m "初回コミット"'], ['GitHubに公開', 'ソース管理 → GitHubに公開 → 公開範囲を選ぶ。']], '既存リポジトリの場合は初期化し直さない。秘密情報が履歴に入っていないか確認。', 'https://code.visualstudio.com/docs/sourcecontrol/quickstart', ['git init', 'GitHubに公開']);
  recipe('別PCで開発を再開', 'ソースコードを取得し依存関係を再現。', 'Git、必要な言語環境、認証。', [['複製', 'git clone https://github.com/OWNER/REPO.git'], ['フォルダを開く', 'VS Codeで取得したフォルダを開く。'], ['依存関係の復元（npmの場合）', 'npm ci'], ['スクリプト確認', 'npm run'], ['起動', 'npm start']], 'プロジェクトに整合したロックファイルがなければnpm install等、実際の手順に従う。', git, ['git clone https://github.com/OWNER/REPO.git', 'npm ci']);
  recipe('PythonアプリのEXE化', 'PyInstallerでWindows実行ファイルを作る例。', 'Windows上のPython、仮想環境、実行対象app.py。', [['仮想環境を用意', 'python -m venv .venv'], ['依存関係を導入', '対象の仮想環境にアプリの必要ライブラリをインストール。'], ['PyInstallerを導入', '.\\.venv\\Scripts\\python.exe -m pip install pyinstaller'], ['ビルド', '.\\.venv\\Scripts\\python.exe -m PyInstaller --onefile app.py'], ['出力確認', 'dist/app.exeを確認。別PCで動作テスト。']], '画像などの外部リソースは別途同梱設定が必要なことがある。', 'https://pyinstaller.org/en/stable/', ['Tkinter', 'PySide6・PyQt']);
  recipe('ViteのWebアプリを公開用にビルド', '配布用の静的ファイルを生成して確認。', 'Viteプロジェクト。', [['依存関係の復元', 'npm install'], ['開発動作確認', 'npm run dev'], ['ビルド', 'npm run build'], ['生成物のプレビュー', 'npm run preview']], '開発サーバーは必要に応じ停止。通常のdistは静的ホスティング用だがルーティングやbase設定を確認。', 'https://vite.dev/guide/', ['Vite', 'npm run build']);
  function trouble(title, description, detail, command, caution, related) { add('トラブル対応', 'エラー・対処', title, description, { detail, commands: command ? [command] : [], caution, related, source: vs }); }
  trouble('コマンドが認識されない', 'CommandNotFoundException / not recognized', 'インストール、PATH、ターミナルの種類を確認。インストール後はVS Codeを再起動する場合がある。', 'Get-Command node, npm, git');
  trouble('Missing script: start / dev', 'npmの起動スクリプトが見つからない', 'package.jsonと現在のフォルダを確認し、利用可能なスクリプトを調べる。', 'npm run', '', ['npm start', 'npm run dev']);
  trouble('ENOENT: package.json', 'プロジェクトフォルダが違う可能性', '現在のフォルダとファイル一覧を確認。正しい場所でターミナルを開く。', 'Get-Location');
  trouble('Cannot find module', '依存関係または参照パスの問題', 'エラーに出ているモジュール名を確認。package.jsonとロックファイルに従い依存関係を復元する。', 'npm ls --depth=0', '最初からnode_modulesやロックファイルを削除しない。');
  trouble('EADDRINUSE / ポート使用中', '開発サーバーのポートが競合', '使用中のプロセスを確認し、不要なものなら通常の停止操作をする。Vite等は別ポートの指定も可能。', 'Get-NetTCPConnection -LocalPort 5173 -State Listen', '不明なプロセスを強制終了しない。', ['npm run dev -- --port 5174']);
  trouble('実行中のアプリを停止', 'npm startなどの実行を終了', 'ターミナルを選択してCtrl + C。デバッグ起動中は停止ボタン（Shift + F5）。', '', '未保存データがある場合は先に保存。');
  trouble('PowerShell実行ポリシーエラー', 'npm.ps1やActivate.ps1が実行できない', 'エラーとポリシーを確認。npm.cmdが利用可能なら npm.cmd start などを試すか、コマンドプロンプトへ切り替える。', 'Get-ExecutionPolicy -List', 'セキュリティ設定を無闇に無効化しない。');
  trouble('Git pushが拒否される', 'non-fast-forward等', 'まずgit status、git fetchで確認。リモートに先行コミットがある場合は差分を確認して統合する。', 'git fetch', '--forceで上書きしない。', ['git pull', 'git push']);
  trouble('Gitの競合（conflict）', '同じ箇所が双方から編集された', 'ソース管理の競合ファイルを開き、マージエディターなどで残す内容を確認し解決後にステージする。', 'git status', '意味が分からないまま一方をすべて採用しない。');
  trouble('GitHub認証が失敗', '認証エラー・アクセス権不足', '接続先、ログイン中のアカウント、認証情報、リポジトリへの権限を確認。GitHub CLIを使う場合は認証状態を確認する。', 'gh auth status', 'トークンやパスワードをチャットや公開ファイルに貼らない。');
  trouble('Gitの危険な操作', 'reset --hard / clean -fd / push --force', '強制リセット、未追跡ファイル削除、リモート履歴の強制更新はそれぞれ作業や履歴を失う可能性がある。', 'git status', '安易に実行しない。バックアップ・差分・対象を確認し、通常操作で解決できないか検討。');
  const terms = [
    ['ターミナルとシェル', 'ターミナルは文字入力・表示の窓。シェルはコマンドを解釈するPowerShellやBashなど。'], ['CLIとGUI', 'CLIはコマンドで操作、GUIは画面のボタンやメニューで操作する方法。'], ['Node.js', 'ブラウザ外でもJavaScriptを実行できる環境。'], ['npm・npx', 'npmはパッケージとスクリプトの管理、npxはパッケージが提供するコマンドの実行に利用。'], ['package.json', 'プロジェクト名・依存関係・scriptsなどの定義。'], ['package-lock.json', 'npmが解決した依存関係のバージョン等を記録するファイル。'], ['node_modules', 'インストールされた依存パッケージの実体。通常はGitに含めない。'], ['ランタイム・SDK・フレームワーク', 'ランタイムは実行環境、SDKは開発ツール一式、フレームワークはアプリ構築の土台。'], ['ビルドとパッケージ化', 'ビルドはソースから成果物を生成する工程。パッケージ化は配布できる形式へまとめる工程。'], ['WebView・Chromium', 'WebViewはOSやアプリの画面内でWebを表示する仕組み。Chromiumはブラウザの基盤。'], ['IPC・preload', 'IPCはプロセス間通信。Electronのpreloadは画面と許可された機能の橋渡しに利用。'], ['GitとGitHub', 'Gitは履歴管理ツール。GitHubはGitリポジトリをホストするサービス。Gitだけでもローカル履歴を管理できる。'], ['ステージ・コミット・プッシュ', 'コミット対象を選ぶ、ローカル履歴に記録する、リモートへ送る、という別々の操作。'], ['ブランチとマージ', 'ブランチは別の作業の流れ。マージは変更履歴の統合。'], ['プルリクエスト', 'ブランチ間の変更をレビューして統合するための提案。'], ['.gitignore', 'Gitで未追跡ファイルを除外するルール。追跡済みファイルの履歴削除にはならない。'], ['GitHub Releases・Actions', 'Releasesはバージョンと配布物の公開、Actionsはテストやビルド等の自動化。'], ['.env・環境変数', '環境ごとに設定を分ける方法。秘密情報をソースや公開GitHubに含めない。'], ['.vscode/tasks.json・launch.json', 'VS Codeのタスク実行設定とデバッグ起動設定。'], ['localhost・ポート', 'localhostは自分のPCを指すホスト名。ポートは通信するサービスを識別する番号。'], ['フロントエンド・バックエンド', '利用者向け画面と、データ処理・保存・認証などを担う裏側の処理。'], ['API', '別のプログラムから機能やデータを利用するための接点。'], ['CI/CD', '変更後のテスト・ビルド・配布などを自動化する仕組み。'], ['EXE・MSI・ZIP', 'EXEはWindows実行形式、MSIはインストーラー形式、ZIPはファイルをまとめたアーカイブ。'], ['仮想環境・コンテナ', '開発依存関係や実行環境を分離して再現しやすくする仕組み。']
  ];
  terms.forEach(([title, description]) => add('開発用語集', '用語', title, description, { detail: description }));
  return { sections, entries };
})();
