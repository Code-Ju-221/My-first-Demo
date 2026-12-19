# Personal Archive · 个人数字档案网站

一个结合 **拟物视觉设计（Neumorphism）**、**Supabase 云端身份认证** 与 **GitHub Pages 静态部署** 的个人数字档案网站。访客需通过 **QQ 邮箱验证码注册 / 登录** 后进入主页，用于系统性记录与展示我在 **AI × IoT**、嵌入式硬件、前端网页开发以及日常摄影中的阶段实践。

- **在线预览**：[https://code-ju-221.github.io/My-first-Demo/](https://code-ju-221.github.io/My-first-Demo/)
- **代码仓库**：[https://github.com/Code-Ju-221/My-first-Demo](https://github.com/Code-Ju-221/My-first-Demo)

---

## 界面预览

| 正面 · 登录态（Login） | 背面 · 3D 翻转注册态（Sign Up） |
| :---: | :---: |
| ![登录页正面](docs/assets/preview/login-front.png) | ![注册翻转背面](docs/assets/preview/signup-flip.png) |

---

## 核心特性

### 1. 云端身份认证与翻转登录页
- **拟物玻璃翻转卡片**：灰红配色的 3D 翻转登录 / 注册界面，包含几何光环开场动画与鼠标跟随视差背景。
- **QQ 邮箱 OTP 验证注册**：基于 Supabase Auth 实现「昵称 + QQ 邮箱 + 8 位邮箱验证码」两步注册流程，内置 60 秒重发倒计时与友好的错误提示。
- **会话持久化与路由守卫**：自动保持登录状态，未授权访问主页时自动跳转回登录页，支持一键安全退出。

### 2. 分栏目个人数字档案（Dashboard）
- **个人概览 & 基本信息**：动态脉冲信号顶栏横幅、时段问候语、个人技术聚焦与基础档案卡片。
- **技能方向**：按「AI 与物联网」「嵌入式开发（ESP32 / STM32 / 51 单片机）」「网页与云端」分类展示真实技术栈。
- **代表项目展示**：支持项目详情弹窗、实拍硬件视频播放与外部在线演示跳转，收录：
  - **个人数字档案网站**（本项目，前端 + Supabase Auth + GitHub Pages）
  - **ESP32-S3 小智语音助手**（接入 DeepSeek V4 大模型与 MAX98357A 功放的桌面 AI 语音交互终端）
  - **ESP32 智能电子名片**（ESP32 + ST7735 彩屏 + Supabase + Web 端云协同系统）
  - **ESP32 基础学习记录** 及多个轻量网页动画 / 交互作品
- **摄影专栏**：精选 6 幅日常光影与纪实作品，支持悬停焦点联动及全屏灯箱（Lightbox）左右切换浏览。
- **经历时间线 & 成果记录**：按时间轴梳理从单片机入门、竞赛获奖（理奥杯、陕科大环湖赛、电子线路实践）到团队协作的成长轨迹。

### 3. 拟物轻音乐播放器
- 顶栏内置轻音乐播放浮层（支持本地音频与 Web Audio API 钢琴八音盒合成回退），提供曲目切换与无级音量调节；在打开项目实拍演示视频时会自动暂停避让，关闭视频后可继续聆听。

---

## 技术栈

| 模块 | 技术选型 |
| :--- | :--- |
| **前端架构** | HTML5 · CSS3（拟物视觉 / SVG 与关键帧动画 / 响应式布局） · 原生 JavaScript（ES Modules） |
| **音频与交互** | Web Audio API · HTML5 Audio / Video · Lightbox & Modal 无障碍对话框 |
| **后端与认证** | [Supabase](https://supabase.com/)（`@supabase/supabase-js` v2 · Supabase Auth Email OTP · Edge Functions） |
| **静态托管** | GitHub Pages（基于 `docs/` 目录部署） |

---

## 目录结构

```text
My-first-Demo/
├── docs/                                # GitHub Pages 静态站点根目录
│   ├── index.html                       # 登录与注册入口页（3D 翻转卡片 + 动态开场）
│   ├── code-with-nazia.css              # 登录页拟物样式与开场动画
│   ├── login.js                         # QQ 邮箱验证码注册、OTP 校验与密码登录逻辑
│   ├── supabase-client.js               # Supabase 客户端初始化与邮箱/昵称校验工具
│   ├── dashboard.html                   # 个人数字档案主页面
│   ├── dashboard.css                    # 主页布局、时间线、摄影画廊与音乐浮层样式
│   ├── dashboard.js                     # 登录态校验、栏目切换、项目弹窗、灯箱与音乐控制
│   └── assets/                          # 个人头像、硬件实拍演示视频、摄影原图与 README 预览图
├── supabase/
│   └── functions/register-username/     # 早期纯用户名注册方案的 Supabase Edge Function 归档
└── backups/                             # 摄影专栏排版迭代的历史备份版本
```

---

## 本地运行

由于前端脚本采用原生 ES Modules（`<script type="module">`），请通过本地静态服务器启动 `docs/` 目录（不要直接双击 `file://` 打开 HTML 文件）：

```bash
# 克隆仓库
git clone https://github.com/Code-Ju-221/My-first-Demo.git
cd My-first-Demo

# 方式一：使用 Python 启动静态服务
python -m http.server 5500 --directory docs

# 方式二：使用 Node.js 启动静态服务
npx serve docs -l 5500
```

启动后在浏览器访问 `http://localhost:5500` 即可体验完整流程。

---

## 作者与联系

- **鞠泽轩（Orange）** · 西安理工大学 自动化专业
- **GitHub**：[@Code-Ju-221](https://github.com/Code-Ju-221)
- **Email**：[3367194703@qq.com](mailto:3367194703@qq.com) / [200721jzx@gmail.com](mailto:200721jzx@gmail.com)
