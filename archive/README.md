# 技术演进记录

`timeline.json` 是 GitHub 公开记录的字段快照。中英文说明和里程碑分组维护在 `src/timeline.js`。每条记录归入一个里程碑，保留记录和里程碑各自的锚点。里程碑按组内收录的最早相关实现提交的 Git 作者时间倒序，展开后按时间正序显示全部相关项目的记录。日期使用 UTC。

- 直接提交保留 GitHub 作者账号、提交链接、完整 SHA、Git 作者时间和标题。页面只展示实际存在的事件。例如 ZakoVDD 的虚拟屏控制命令可追溯到 2025 年 4 月的直接提交。
- PR 保留作者账号、标题、链接、提出时间、合入时间和完整合入 SHA。另存实现提交的完整 SHA、Git 作者时间和标题。逐笔对照代码选取与该项功能对应的提交，跳过无关改动。例如安卓 #20 的前三笔改动涉及手柄瞄准等，麦克风回传从第四笔开始。条目说明概括整个 PR，后续细节可能在同一 PR 中补齐。署名采用 PR 提交者。Git 作者时间不证明首次公开时间。合入 SHA 用于定位代码，不用它推断首次实现或软件发版时间。
- Release 保留版本、链接、发布时间、发布者和变更说明。网页按说明署名贡献者，自动发布账号只留在快照。当前每个入选版本的变更均由同一人贡献。若加入多人版本，先扩展署名逻辑。
- 只收录选定记录。校验值用于检查本地快照一致性，不能证明历史优先权或替代 GitHub 原记录。

## 复核

按条目链接替换仓库、编号或版本。以下命令只读公开元数据。

```sh
gh api repos/AlkaidLab/foundation-sunshine/pulls/1118 --jq '{author:.user.login,created_at,html_url,merge_commit_sha,merged_at,title}'
gh api --paginate repos/AlkaidLab/foundation-sunshine/pulls/1118/commits --jq '.[] | {sha,authored_at:.commit.author.date,title:(.commit.message | split("\n")[0])}'
gh api repos/AlkaidLab/foundation-sunshine/commits/829fe8130d59b5d059331bd3e55bfddc38ab07d9 --jq '.files[].filename'
gh api repos/qiin2333/zako-vdd/releases/tags/v0.18.5 --jq '{author:.author.login,body,html_url,name,published_at,tag_name}'
```

从仓库根目录运行 `npm run build` 和 `npm test` 核对 SHA-256、署名、来源及双语静态页。更新快照后，先审阅差异，再使用下面的命令重新生成校验值。JSON 采用 UTF-8 和 LF。

```sh
node -e "const fs=require('node:fs');fs.writeFileSync('archive/timeline.sha256',require('node:crypto').createHash('sha256').update(fs.readFileSync('archive/timeline.json')).digest('hex')+'  timeline.json\n')"
```

## 项目技术出处快照

公开清单位于 `public/evidence/2027-01-01/manifest.json`。每个核对条目使用独立编号，编号与数组次序无关。网站构建时从该批次清单生成中英文静态快照，公开核对结论、原始链接、行号、采集时间和摘要值。未在首页引用的材料仅公布编号、大小、采集时间和摘要。后续补充另建日期目录，保留已经公布的清单和地址。

完整 ZIP 只存放在社区的私有归档仓库。维护者取得 ZIP 后先比对公开的 archiveSha256，解压到空目录，再从官网仓库根目录运行以下命令。禁止将原件复制到 public 目录或纳入官网提交。

```sh
node scripts/verify-evidence.mjs /path/to/adoption-2027-01-01.zip /path/to/extracted
```

校验覆盖 ZIP、63 份原件、公开引用的 Git 对象标识和所选行。整文件按原始字节计算 SHA-256，提交记录取保存时 GitHub API 返回的 JSON 原始字节。行摘要按 UTF-8 解码，以 LF 或 CRLF 拆行，行号从 1 开始且包含首尾行，用 LF 连接，不另加末尾换行。校验不能独立证明采集时间、署名或技术来源。
