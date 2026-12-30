## 星原观测所 1.0.8 正式版 · 星原観測所 1.0.8 正式版

开发 / 制作　**[白叶](https://github.com/BYD76)**　·　[BYD76/azur-observatory](https://github.com/BYD76/azur-observatory)　·　[本版许可 / 利用条件](https://github.com/BYD76/azur-observatory/blob/v1.0.8/docs/LICENSE-public.txt)

**历史记录**　此版本已停止单独提供下载。改动已包含在 [1.0.9](https://github.com/BYD76/azur-observatory/releases/tag/v1.0.9)，新安装请使用[最新正式版](https://github.com/BYD76/azur-observatory/releases/latest)。

**更新履歴**　この版の単独配布は終了しました。変更内容は [1.0.9](https://github.com/BYD76/azur-observatory/releases/tag/v1.0.9) に含まれます。新規インストールには[最新の正式版](https://github.com/BYD76/azur-observatory/releases/latest)をご利用ください。

这是非官方工具，供个人免费、非商业使用。可整理《蓝色星原：旅谣》日服一个账号的抽卡履历，查看保底进度和预算。下载一个 EXE 即可，安装版和便携版启动时都会请求管理员权限。EXE 没有 Windows 代码签名。[使用指南](https://github.com/BYD76/azur-observatory/blob/v1.0.8/docs/GUIDE.md) · [许可与隐私](https://github.com/BYD76/azur-observatory/blob/v1.0.8/docs/LICENSE-public.txt)

非公式ツールです。個人で非営利目的に限り無料で使えます。『アズールプロミリア』日本版の 1 アカウント分の観測履歴を整理し、天井までの回数や予算を確認できます。EXE は 1 つだけ選んでください。どちらの形式も起動時に管理者権限を求めます。EXE に Windows のコード署名はありません。[使い方](https://github.com/BYD76/azur-observatory/blob/v1.0.8/docs/GUIDE.md) · [利用条件とプライバシー](https://github.com/BYD76/azur-observatory/blob/v1.0.8/docs/LICENSE-public.txt)

### 本次改动 · 主な変更点

**首金现在直接显示抽数。** 在「分析」里，限定角色、限定灵子、常驻角色和常驻灵子的第一个五星，都从该类履历最早的一条记录算起。例如第 3 抽出金，就显示 **3 抽**。

**最初の ★5 までの回数がそのまま分かります。** 「分析」では、限定キャラ・限定アニマ・恒常キャラ・恒常アニマの各履歴の先頭から、最初の ★5 が出た回までを数えます。3 回目に出たら **3 回** と表示します。

如果记录开始前已经垫了 7 抽，在「分析 → 数据说明」填 7，首金就显示 **10 抽**。从第一抽开始记录的填 0。不确定就留空，首金仍显示记录内的抽数，但不参与评级。

記録開始前にすでに 7 回引いていた場合は、「分析 → データについて」で 7 と入力すると、最初の ★5 は **10 回** になります。初回から記録している場合は 0 を入力してください。不明な場合は空欄のままで、記録内の回数が表示され、最初の ★5 は評価から外れます。

这次只改首金显示。第二个五星起仍从上一个五星的下一抽开始数，继承保底时跨期继续算。采集、保底和欧非评级规则都没变，更新后直接打开原档案即可。

変更は最初の ★5 の表示のみです。2 つ目以降は前の ★5 の次から数え、天井を引き継ぐ場合は次の期間も続けて数えます。読み取り、天井、運の評価の仕組みは従来どおりです。履歴を取り込み直す必要はありません。

### 已安装此版本 · この版をお使いの方へ

请先保存规划并导出 JSON 备份，再到「设置 → 软件更新」检查更新。

プランを保存し、JSON バックアップを書き出してから、「設定 → アプリの更新」で更新を確認してください。

### 使用前请确认 · ご利用の前に

> **单次和持续采集都会模拟键鼠，可能误操作或导致账号受限、封禁。** 窗口采集和 F8 仅支持日服。可改用[手动导入截图、文本或表格](https://github.com/BYD76/azur-observatory/blob/v1.0.8/docs/GUIDE.md#import)。国服中文截图识别仍在试验，不推荐使用，请勿混入日服档案。
>
> **単発でも自動でもキーやマウスを操作するため、誤操作やアカウントの利用制限・停止のおそれがあります。** ゲーム画面の読み取りと F8 は日本版専用です。[画像・テキスト・表の手動取り込み](https://github.com/BYD76/azur-observatory/blob/v1.0.8/docs/GUIDE.md#import)もできます。中国本土版の画像の読み取りは試験中のため非推奨です。日本版の記録と混ぜないでください。

档案和截图在本机处理，观测所不提供云端恢复。同意后会联网获取资料，默认向 GitHub 检查新的正式版。接收方可见 IP 地址等请求信息。[反馈问题](https://github.com/BYD76/azur-observatory/issues)请用虚构数据，不要附上 UID、截图或备份。[第三方组件源码](https://github.com/BYD76/azur-observatory/releases/download/v1.0.9/AzurObservatory-Sources-Electron45.6.1-GEOS3.14.1.zip)

履歴と画像は PC 上で処理します。観測所にクラウド復元機能はありません。同意後は資料を取得し、既定では GitHub で新しい正式版の有無を確認します。接続先には IP アドレスなどの通信情報が伝わります。[不具合の報告](https://github.com/BYD76/azur-observatory/issues)には架空のデータを使い、UID・画像・バックアップを添付しないでください。[第三者のコンポーネントのソースコード](https://github.com/BYD76/azur-observatory/releases/download/v1.0.9/AzurObservatory-Sources-Electron45.6.1-GEOS3.14.1.zip)

分享请转发[最新正式版下载页](https://github.com/BYD76/azur-observatory/releases/latest)。转售、重新打包或再分发前，请查阅本版许可。

紹介には[最新の正式版の配布ページ](https://github.com/BYD76/azur-observatory/releases/latest)をお使いください。転売・再パッケージ化・再配布の前に、この版の利用条件をご確認ください。
