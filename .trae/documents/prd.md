## 1. Product Overview
考研学习辅助桌面网站，帮助用户搭建学习框架、记录学习进度、管理学习计划。专为备考408统考、政治、英语一、数学一的大学生设计。
- 核心目的：提供简洁高效的学习管理工具，无需内置知识点，专注学习框架搭建和学习记录
- 目标用户：2027年考研大学生，备考科目：408统考（数据结构、计算机组成原理、操作系统、计算机网络）、政治、英语一、数学一

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| User | Local storage (无需注册) | 使用所有功能 |

### 2.2 Feature Module
1. **Dashboard**: 学习概览、考试倒计时、今日任务、学习统计
2. **Study Plan**: 分科目学习计划制定、进度追踪
3. **Study Log**: 学习记录、时间统计、打卡功能
4. **Subject Management**: 科目管理、快速访问各科目内容

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Dashboard | Hero Section | 考试倒计时、今日学习进度环形图、快速入口 |
| Dashboard | Study Stats | 本周学习时长统计、学习天数、连续打卡 |
| Dashboard | Quick Actions | 快速添加学习记录、跳转到各科目 |
| Study Plan | Plan List | 按科目分组的学习计划列表，显示完成进度 |
| Study Plan | Add Plan | 添加新的学习计划，选择科目、设置目标 |
| Study Log | Log List | 按日期排序的学习记录，显示时长和内容 |
| Study Log | Timer | 计时器功能，记录专注学习时长 |
| Study Log | Add Log | 手动添加学习记录，选择科目、输入时长和内容 |
| Subject Management | Subject Cards | 四个科目卡片，点击可查看该科目计划和记录 |
| Subject Management | Subject Detail | 特定科目的计划、记录和统计 |

## 3. Core Process
用户进入首页查看学习概览 → 查看/编辑学习计划 → 使用计时器或手动记录学习 → 查看学习统计和打卡情况

```mermaid
flowchart TD
    A["首页 Dashboard"] --> B["查看学习概览"]
    A --> C["查看学习计划"]
    A --> D["添加学习记录"]
    B --> E["查看倒计时"]
    B --> F["查看学习统计"]
    C --> G["编辑计划"]
    C --> H["添加新计划"]
    D --> I["使用计时器"]
    D --> J["手动记录"]
    I --> K["自动生成记录"]
    J --> L["选择科目输入内容"]
    K --> M["查看历史记录"]
    L --> M
```

## 4. User Interface Design

### 4.1 Design Style
- 主色调：深蓝色系（#1e3a5f），搭配青色（#00d4ff）作为强调色
- 辅助色：橙色（#ff9f43）用于提醒和进度指示
- 背景：深色主题，减少长时间学习的视觉疲劳
- 按钮风格：圆角矩形，hover时有轻微缩放和阴影变化
- 字体：思源黑体（Source Han Sans），标题使用粗体，正文使用常规体
- 布局：卡片式布局，清晰的信息层级
- 图标：使用 lucide-react 图标库，简约现代风格

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Dashboard | Hero Section | 大字体倒计时、环形进度图、渐变背景 |
| Dashboard | Study Stats | 三个统计卡片并排，显示周学习时长、学习天数、连续打卡 |
| Dashboard | Quick Actions | 浮动操作按钮，快速添加记录 |
| Study Plan | Plan List | 科目分组的计划卡片，显示进度条 |
| Study Log | Log List | 时间线样式的记录列表 |
| Study Log | Timer | 大数字显示的计时器，开始/暂停/结束按钮 |
| Subject Management | Subject Cards | 四个科目卡片网格布局，显示各科目学习概况 |

### 4.3 Responsiveness
- 桌面端优先设计
- 响应式布局，支持平板和手机浏览
- 移动端采用底部导航栏

### 4.4 3D Scene Guidance
- 不适用

## 5. Special Requirements
- 无需内置知识点，用户自行管理学习内容
- 数据本地存储，无需服务器
- 简洁高效的操作流程
- 适合长时间使用的护眼设计