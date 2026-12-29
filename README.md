# 蓝色星原观测所 · 自动抽卡统计与分析

**星原観測所 · 観測履歴の自動集計と分析**　｜　白叶Lucet · Windows x64 · 日服 / 日本版

<a name="downloads"></a>

## 下载 · ダウンロード

首次使用推荐第一行的**安装版**。点击版本号可查看更新说明。下表按日本时间（JST）从新到旧排列。

初めての方には一番上の**インストール版**がおすすめです。バージョン番号を選ぶと変更点を確認できます。公開日時は日本時間で、新しい順に並んでいます。

| 版本 · バージョン | 安装版 · インストール版 | 便携版 · ポータブル版 | SHA-256 |
| :--- | :--- | :--- | :--- |
| **[0.1.0.3 Beta](https://github.com/BYD76/azur-observatory/releases/tag/v0.1.0.3-Beta)**<br>2026-12-29 01:12 | [简体中文](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-0.1.0.3-Beta-x64.exe) · [日本語](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-0.1.0.3-Beta-ja-x64.exe) | [简体中文](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-0.1.0.3-Beta-portable.exe) · [日本語](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-0.1.0.3-Beta-ja-portable.exe) | [校验 / 照合](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/SHA256SUMS.txt) |
| [0.1.0.2 Beta](https://github.com/BYD76/azur-observatory/releases/tag/v0.1.0.2-Beta)<br>2026-12-28 23:25 | [下载 / ダウンロード](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/AzurObservatory-0.1.0.2-Beta-x64.exe) | [下载 / ダウンロード](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/AzurObservatory-0.1.0.2-Beta-portable.exe) | [校验 / 照合](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/SHA256SUMS.txt) |
| [0.0.9.8 Beta](https://github.com/BYD76/azur-observatory/releases/tag/v0.9.8)<br>2026-12-28 03:36 | [下载 / ダウンロード](https://github.com/BYD76/azur-observatory/releases/download/v0.9.8/AzurObservatory-0.9.8-x64.exe) | [下载 / ダウンロード](https://github.com/BYD76/azur-observatory/releases/download/v0.9.8/AzurObservatory-0.9.8-portable.exe) | [校验 / 照合](https://github.com/BYD76/azur-observatory/releases/download/v0.9.8/SHA256SUMS.txt) |

[全部发布记录 / リリース一覧](https://github.com/BYD76/azur-observatory/releases) · [使用指南 / 使い方](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/GUIDE.md) · [备份与更新 / バックアップと更新](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/GUIDE.md#backup)

> 升级前请导出 JSON 备份。**如果已经用新版打开过档案，请勿降级。**
>
> 更新前に JSON を書き出してください。**新しい版で履歴を開いた後は、旧版に戻さないでください。**

## 开始使用 · はじめに

我为自己的《蓝色星原：旅谣》日服账号做了这个非官方工具。它能整理抽卡履历、查看各池保底进度、估算资源够抽多少次。只管理一个游戏账号，抽卡由你自己操作。

『アズールプロミリア』日本版で自分用に作った非公式ツールです。観測履歴を整理し、天井までの回数や手持ちで何回引けるかを確認できます。管理できるのは 1 アカウントのみです。ガチャはご自身で引いてください。

0.1.0.3 Beta 的中文包和日文包功能相同，区别是安装和首次启动时的默认语言。旧版每种安装方式只提供一个文件。

0.1.0.3 Beta は中国語版も日本語版も機能は同じで、インストール時と初回起動時の言語だけが異なります。旧版は言語別に分かれていません。

启动时会请求管理员权限。EXE 未经 Windows 代码签名，可用表中对应版本的 SHA-256 清单核对文件。[从 0.9.x 或 1.0.0 手动升级](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/GUIDE.md#backup)

起動時に管理者権限を求めます。EXE に Windows のコード署名はありません。表の SHA-256 一覧でファイルを照合できます。[0.9.x または 1.0.0 から手動で更新する](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/GUIDE.md#backup)

> **采集可能导致封号。** 单次和持续采集都会模拟键鼠，有误操作和账号停用风险。不想让程序操作游戏，可以[手动导入截图、文本或表格](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/GUIDE.md#import)。
>
> **アカウント停止のおそれがあります。** 一括取得も自動取得もキーボードとマウスを操作するため、誤操作やアカウント停止のリスクがあります。ゲームを操作させずに[画像・テキスト・表を取り込む](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/GUIDE.md#import)こともできます。

**窗口采集和 F8 仅支持日服。** 国服中文截图可手动导入，仍在试验，不推荐使用。请勿与日服记录混在一起。[采集前的准备](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/GUIDE.md#capture)

**ゲーム画面の読み取りと F8 は日本版専用です。** 中国本土版の画像の手動取り込みは試験中のため非推奨です。日本版の記録と混ぜないでください。[読み取りの準備](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/GUIDE.md#capture)

记录和截图在本机处理，没有云端恢复。同意使用说明后，程序会联网获取公告、图鉴和攻略，默认还会向 GitHub 检查更新。相关站点可见 IP 地址等请求信息。[数据与隐私](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/SOURCES.md#data)

履歴と画像は PC 上で処理します。クラウドからの復元はできません。利用条件への同意後、お知らせ・図鑑・攻略情報を取得し、既定では GitHub で更新も確認します。接続先には IP アドレスなどの通信情報が伝わります。[データとプライバシー](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/SOURCES.md#data)

**采集要多久？** 以 0.1.0.2 Beta 的一次采集为例，在 1920×1080 普通窗口读取五类履历，共约 100 页。每页核对两遍，连同检查背包和返回大世界，约用 **6 分 43 秒**。实际耗时取决于页数、电脑性能和游戏响应。

**取得にかかる時間**　0.1.0.2 Beta での一例です。1920×1080 のウィンドウモードで 5 種類の履歴（計約 100 ページ）を各 2 回読み取り、バッグの確認からフィールドに戻るまでを含めて約 **6 分 43 秒** かかりました。ページ数や PC の性能、ゲームの応答速度によって変わります。

## 60 抽没出 ★5，接下来呢？ · 60 回連続で ★5 が出なかったら？

以限定灵子池「絆心の観測」为例，第 61 抽出 ★5 的概率是 **3.20%**。之后每次没出，下一抽的概率都会提高。算上这个变化，接下来 10 抽至少出一个 ★5 的概率约为 **73.36%**。[看计算过程](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/ALGORITHM.md#anima) · [自己运行示例](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/ALGORITHM.md#run)

「絆心の観測」では、61 回目に ★5 が出る確率は **3.20%**。その後も ★5 が出ないたびに次の確率が上がり、ここから 10 回以内に少なくとも 1 つ出る確率は約 **73.36%** です。[計算の仕組み](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/ALGORITHM.md#anima) · [サンプルの実行](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/ALGORITHM.md#run)

## 总抽数和运气怎么算？ · 総回数と運の評価

举个例子，四个常规池共抽了 200 次，新手池抽了 30 次。账本会显示 **总计 230 抽**，五星也全部计入。新手池的保底规则不同，运气总评只看四个常规池中可比较的完整区间。[读懂分析页](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/GUIDE.md#analysis) · [查看统计口径](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/SOURCES.md#luck)

たとえば、通常の 4 種類で計 200 回、初心者向けの観測で 30 回引いた場合、**合計は 230 回**。★5 の数にもすべて含めます。初心者向けは天井の仕組みが違うため、運の評価には通常の 4 種類で前後の記録がそろった区間だけを使います。[分析画面の見方](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/GUIDE.md#analysis) · [集計方法](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/SOURCES.md#luck)

## 来源与许可 · 出典とライセンス

[MIT 许可](LICENSE)只适用于公开的算法代码与测试。桌面应用按[随包许可](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/RIGHTS.md#license)供个人免费、非商业使用。原作相关权利归黄鸡及相应权利人所有。反馈问题时请使用虚构数据，别上传个人履历、UID 或备份。[数据来源](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/SOURCES.md#data) · [美术与版权](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/RIGHTS.md#art) · [反馈问题](https://github.com/BYD76/azur-observatory/issues)

[MIT ライセンス](LICENSE)は公開した計算コードとテストだけが対象です。アプリは[同梱の利用条件](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/RIGHTS.md#license)に従い、個人で非営利目的に限り無料で利用できます。原作に関する権利は Manjuu および各権利者に帰属します。不具合の報告には架空のデータを使い、個人の履歴、UID、バックアップを添付しないでください。[データの出典](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/SOURCES.md#data) · [画像と権利](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/RIGHTS.md#art) · [問題を報告](https://github.com/BYD76/azur-observatory/issues)
