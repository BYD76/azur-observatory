## 星原观测所 1.0.8 正式版 · 星原観測所 1.0.8 正式版

开发 / 制作　**[白叶](https://github.com/BYD76)**　·　[BYD76/azur-observatory](https://github.com/BYD76/azur-observatory)　·　[本版许可 / 利用条件](https://github.com/BYD76/azur-observatory/blob/v1.0.8/docs/LICENSE-public.txt)

**Windows x64**　[简体中文安装版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.8/AzurObservatory-1.0.8-x64.exe) · [简体中文便携版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.8/AzurObservatory-1.0.8-portable.exe) · [SHA-256](https://github.com/BYD76/azur-observatory/releases/download/v1.0.8/SHA256SUMS.txt)

**Windows x64**　[日本語インストール版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.8/AzurObservatory-1.0.8-ja-x64.exe) · [日本語ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.8/AzurObservatory-1.0.8-ja-portable.exe) · [SHA-256](https://github.com/BYD76/azur-observatory/releases/download/v1.0.8/SHA256SUMS.txt)

这是非官方工具，供个人免费、非商业使用。可整理《蓝色星原：旅谣》日服一个账号的抽卡履历，查看保底进度和预算。下载一个 EXE 即可，安装版和便携版启动时都会请求管理员权限。EXE 没有 Windows 代码签名。[使用指南](https://github.com/BYD76/azur-observatory/blob/v1.0.8/docs/GUIDE.md) · [许可与隐私](https://github.com/BYD76/azur-observatory/blob/v1.0.8/docs/LICENSE-public.txt)

非公式ツールです。個人で非営利目的に限り無料で使えます。『アズールプロミリア』日本版の 1 アカウント分の観測履歴を整理し、天井までの回数や予算を確認できます。EXE は 1 つだけ選んでください。どちらの形式も起動時に管理者権限を求めます。EXE に Windows のコード署名はありません。[使い方](https://github.com/BYD76/azur-observatory/blob/v1.0.8/docs/GUIDE.md) · [利用条件とプライバシー](https://github.com/BYD76/azur-observatory/blob/v1.0.8/docs/LICENSE-public.txt)

### 本次改动 · 主な変更点

**首金现在直接显示抽数。** 在「分析」里，限定角色、限定灵子、常驻角色和常驻灵子的第一个五星，都从该类履历最早的一条记录算起。例如第 3 抽出金，就显示 **3 抽**。

**最初の ★5 までの回数がそのまま分かります。** 「分析」では、限定キャラ・限定アニマ・恒常キャラ・恒常アニマの各履歴の先頭から、最初の ★5 が出た回までを数えます。3 回目に出たら **3 回** と表示します。

如果记录开始前已经垫了 7 抽，在「分析 → 数据说明」填 7，首金就显示 **10 抽**。从第一抽开始记录的填 0。不确定就留空，首金仍显示记录内的抽数，但不参与评级。

記録開始前にすでに 7 回引いていた場合は、「分析 → データについて」で 7 と入力すると、最初の ★5 は **10 回** になります。初回から記録している場合は 0 を入力してください。不明な場合は空欄のままで、記録内の回数が表示され、最初の ★5 は評価から外れます。

这次只改首金显示。第二个五星起仍从上一个五星的下一抽开始数，继承保底时跨期继续算。采集、保底和欧非评级规则都没变，更新后直接打开原档案即可。

変更は最初の ★5 の表示のみです。2 つ目以降は前の ★5 の次から数え、天井を引き継ぐ場合は次の期間も続けて数えます。読み取り、天井、運の評価の仕組みは従来どおりです。履歴を取り込み直す必要はありません。

### 从 1.0.7 直接更新 · 1.0.7 からアプリ内で更新

先保存计划，在「数据」点「导出备份（JSON）」。保持观测所打开，到 **设置 → 软件更新** 点「检查更新」。看到 1.0.8 后点 **「下载更新」**。如果已经提示有新版，直接下载即可。

計画を保存し、「データ → バックアップを書き出す（JSON）」でバックアップを取ります。アプリを開いたまま **「設定 → アプリの更新」** で「更新を確認」を押します。1.0.8 が表示されたら **「ダウンロード」** を押します。すでに表示されていれば、そのままダウンロードできます。

- **安装版**　校验完成后点「安装并重启」，在确认窗口再点一次「安装并重启」。观测所会自行退出、安装并重新打开。
- **インストール版**　検証後に「インストールして再起動」を押し、確認画面で「更新して再起動」を選びます。アプリが自動で終了し、更新後に再起動します。
- **便携版需手动切换**　校验完成后点「打开文件夹」。在托盘里选「退出观测所」，再把新的 EXE 放到常用位置，双击启动。
- **ポータブル版は手動で切り替え**　検証後に「フォルダーを開く」を押します。タスクトレイで「終了」を選び、新しい EXE を使いたい場所に移して起動します。

**手动更新**　0.1.x Beta 首次转正式版需手动更新。先[导出 JSON 备份](https://github.com/BYD76/azur-observatory/blob/v1.0.8/docs/GUIDE.md#backup)，从托盘退出旧版，再运行安装包或换用新的便携版。迁移后请勿降级。

**手動更新**　0.1.x Beta から正式版への初回移行は手動です。[JSON でバックアップ](https://github.com/BYD76/azur-observatory/blob/v1.0.8/docs/GUIDE.md#backup)を取り、タスクトレイから旧版を終了して、インストーラーを実行するか、新しいポータブル版に切り替えてください。移行後は旧版に戻さないでください。

**图表提示**　「和理论相比」里的圆点可能重叠，个别抽数在分布图里也可能落到相邻一栏。核对具体花费时，请看上方金色横条右侧的数字。

**グラフについて**　「理論値と比較」では点が重なったり、一部の回数が隣の区間に集計されたりすることがあります。各 ★5 までの正確な回数は、上の金色のバーの右側で確認してください。

### 使用前请确认 · ご利用の前に

> **单次和持续采集都会模拟键鼠，可能误操作或导致账号受限、封禁。** 窗口采集和 F8 仅支持日服。可改用[手动导入截图、文本或表格](https://github.com/BYD76/azur-observatory/blob/v1.0.8/docs/GUIDE.md#import)。国服中文截图识别仍在试验，不推荐使用，请勿混入日服档案。
>
> **単発でも自動でもキーやマウスを操作するため、誤操作やアカウントの利用制限・停止のおそれがあります。** ゲーム画面の読み取りと F8 は日本版専用です。[画像・テキスト・表の手動取り込み](https://github.com/BYD76/azur-observatory/blob/v1.0.8/docs/GUIDE.md#import)もできます。中国本土版の画像の読み取りは試験中のため非推奨です。日本版の記録と混ぜないでください。

档案和截图在本机处理，观测所不提供云端恢复。同意后会联网获取资料，默认向 GitHub 检查新的正式版。接收方可见 IP 地址等请求信息。[反馈问题](https://github.com/BYD76/azur-observatory/issues)请用虚构数据，不要附上 UID、截图或备份。[第三方组件源码](https://github.com/BYD76/azur-observatory/releases/download/v1.0.8/AzurObservatory-Sources-Electron45.6.1-GEOS3.14.1.zip)

履歴と画像は PC 上で処理します。観測所にクラウド復元機能はありません。同意後は資料を取得し、既定では GitHub で新しい正式版の有無を確認します。接続先には IP アドレスなどの通信情報が伝わります。[不具合の報告](https://github.com/BYD76/azur-observatory/issues)には架空のデータを使い、UID・画像・バックアップを添付しないでください。[第三者のコンポーネントのソースコード](https://github.com/BYD76/azur-observatory/releases/download/v1.0.8/AzurObservatory-Sources-Electron45.6.1-GEOS3.14.1.zip)

分享请转发[本版下载页](https://github.com/BYD76/azur-observatory/releases/tag/v1.0.8)。转售、重新打包或再分发前，请查阅本版许可。

紹介には[このバージョンの配布ページ](https://github.com/BYD76/azur-observatory/releases/tag/v1.0.8)をお使いください。転売・再パッケージ化・再配布の前に、この版の利用条件をご確認ください。
