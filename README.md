# 蓝色星原观测所 · 自动抽卡统计与分析

**星原観測所 · 観測履歴の自動集計と分析**　｜　白叶Lucet · Windows x64 · 日服 / 日本版

**[下载 0.1.0.3 Beta](https://github.com/BYD76/azur-observatory/releases/tag/v0.1.0.3-Beta)** · [中文安装版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-0.1.0.3-Beta-x64.exe) · [中文便携版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-0.1.0.3-Beta-portable.exe) · [使用指南](docs/GUIDE.md)

**[0.1.0.3 Beta をダウンロード](https://github.com/BYD76/azur-observatory/releases/tag/v0.1.0.3-Beta)** · [日本語インストール版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-0.1.0.3-Beta-ja-x64.exe) · [日本語ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-0.1.0.3-Beta-ja-portable.exe) · [使い方](docs/GUIDE.md)

我为自己的《蓝色星原：旅谣》日服账号做了这个非官方工具。它能整理抽卡履历、查看各池保底进度、估算资源够抽多少次。只管理一个游戏账号，抽卡由你自己操作。

『アズールプロミリア』日本版で自分用に作った非公式ツールです。観測履歴を整理し、天井までの回数や手持ちで何回引けるかを確認できます。管理できるのは 1 アカウントのみです。ガチャはご自身で引いてください。

> **从 0.9.x 或 1.0.0 迁移前请先备份。** [1.0.0 已撤回](docs/RELEASE-1.0.0.md)。这些版本不会提示更新到 Beta。请关闭自动采集，导出 JSON，从托盘退出，再手动换用同一渠道的公开版。迁移后请勿降级。[查看步骤](docs/GUIDE.md#backup)
>
> **0.9.x または 1.0.0 から移行する前にバックアップを。** [1.0.0 は配布停止中です](docs/RELEASE-1.0.0.md)。これらのバージョンでは Beta への更新は案内されません。自動読み取りをオフにし、JSON を書き出してトレイから終了します。同じ配布元の公開版へ手動で移行し、旧版には戻さないでください。[移行手順](docs/GUIDE.md#backup)

## 开始使用 · はじめに

两个入口提供同一款软件，功能、档案和更新渠道相同。选中文或日文，安装向导和首次启动的界面就默认使用该语言。已手动选过界面语言的，程序会沿用原设置。

どちらも同じアプリで、機能・保存データ・更新の配信元は共通です。インストール画面と初回起動時の表示言語は、ダウンロード時に選んだ言語になります。アプリで以前に手動で選んだ言語があれば、その設定が優先されます。

安装版和便携版任选一个。两者启动时都请求管理员权限，EXE 未经 Windows 代码签名。可用 [SHA256SUMS.txt](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/SHA256SUMS.txt) 核对下载文件。[本次改动](docs/RELEASE-0.1.0.3-Beta.md)

インストール版とポータブル版から一方を選んでください。どちらも起動時に管理者権限を求めます。EXE に Windows のコード署名はありません。[SHA256SUMS.txt](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/SHA256SUMS.txt) でダウンロードしたファイルを照合できます。[今回の変更点](docs/RELEASE-0.1.0.3-Beta.md)

> **采集可能导致封号。** 单次和持续采集都会模拟键鼠，有误操作和账号停用风险。不想让程序操作游戏，可以[手动导入截图、文本或表格](docs/GUIDE.md#import)。
>
> **アカウント停止のおそれがあります。** 一括取得も自動取得もキーボードとマウスを操作するため、誤操作やアカウント停止のリスクがあります。ゲームを操作させずに[画像・テキスト・表を取り込む](docs/GUIDE.md#import)こともできます。

**窗口采集和 F8 仅支持日服。** 国服中文截图可手动导入，仍在试验，不推荐使用。请勿与日服记录混在一起。[采集前的准备](docs/GUIDE.md#capture)

**ゲーム画面の読み取りと F8 は日本版専用です。** 中国本土版の画像の手動取り込みは試験中のため非推奨です。日本版の記録と混ぜないでください。[読み取りの準備](docs/GUIDE.md#capture)

记录和截图在本机处理，没有云端恢复。同意使用说明后，程序会联网获取公告、图鉴和攻略，默认还会向 GitHub 检查更新。相关站点可见 IP 地址等请求信息。[数据与隐私](docs/SOURCES.md#data)

履歴と画像は PC 上で処理します。クラウドからの復元はできません。利用条件への同意後、お知らせ・図鑑・攻略情報を取得し、既定では GitHub で更新も確認します。接続先には IP アドレスなどの通信情報が伝わります。[データとプライバシー](docs/SOURCES.md#data)

**采集要多久？** 以 0.1.0.2 Beta 的一次采集为例，在 1920×1080 普通窗口读取五类履历，共约 100 页。每页核对两遍，连同检查背包和返回大世界，约用 **6 分 43 秒**。实际耗时取决于页数、电脑性能和游戏响应。

**取得にかかる時間**　0.1.0.2 Beta での一例です。1920×1080 のウィンドウモードで 5 種類の履歴（計約 100 ページ）を各 2 回読み取り、バッグの確認からフィールドに戻るまでを含めて約 **6 分 43 秒** かかりました。ページ数や PC の性能、ゲームの応答速度によって変わります。

## 60 抽没出 ★5，接下来呢？ · 60 回連続で ★5 が出なかったら？

以限定灵子池「絆心の観測」为例，第 61 抽出 ★5 的概率是 **3.20%**。之后每次没出，下一抽的概率都会提高。算上这个变化，接下来 10 抽至少出一个 ★5 的概率约为 **73.36%**。[看计算过程](docs/ALGORITHM.md#anima) · [自己运行示例](docs/ALGORITHM.md#run)

「絆心の観測」では、61 回目に ★5 が出る確率は **3.20%**。その後も ★5 が出ないたびに次の確率が上がり、ここから 10 回以内に少なくとも 1 つ出る確率は約 **73.36%** です。[計算の仕組み](docs/ALGORITHM.md#anima) · [サンプルの実行](docs/ALGORITHM.md#run)

## 总抽数和运气怎么算？ · 総回数と運の評価

举个例子，四个常规池共抽了 200 次，新手池抽了 30 次。账本会显示 **总计 230 抽**，五星也全部计入。新手池的保底规则不同，运气总评只看四个常规池中可比较的完整区间。[读懂分析页](docs/GUIDE.md#analysis) · [查看统计口径](docs/SOURCES.md#luck)

たとえば、通常の 4 種類で計 200 回、初心者向けの観測で 30 回引いた場合、**合計は 230 回**。★5 の数にもすべて含めます。初心者向けは天井の仕組みが違うため、運の評価には通常の 4 種類で前後の記録がそろった区間だけを使います。[分析画面の見方](docs/GUIDE.md#analysis) · [集計方法](docs/SOURCES.md#luck)

## 来源与许可 · 出典とライセンス

[MIT 许可](LICENSE)只适用于公开的算法代码与测试。桌面应用按[随包许可](docs/RIGHTS.md#license)供个人免费、非商业使用。原作相关权利归黄鸡及相应权利人所有。反馈问题时请使用虚构数据，别上传个人履历、UID 或备份。[数据来源](docs/SOURCES.md#data) · [美术与版权](docs/RIGHTS.md#art) · [反馈问题](https://github.com/BYD76/azur-observatory/issues)

[MIT ライセンス](LICENSE)は公開した計算コードとテストだけが対象です。アプリは[同梱の利用条件](docs/RIGHTS.md#license)に従い、個人で非営利目的に限り無料で利用できます。原作に関する権利は Manjuu および各権利者に帰属します。不具合の報告には架空のデータを使い、個人の履歴、UID、バックアップを添付しないでください。[データの出典](docs/SOURCES.md#data) · [画像と権利](docs/RIGHTS.md#art) · [問題を報告](https://github.com/BYD76/azur-observatory/issues)
