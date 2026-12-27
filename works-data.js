/*
  作品数据维护文件：同时被 index.html（主页作品区）与 works.html（下载中心页）引用。
  添加 / 修改作品只需在本文件维护一次，两个页面自动同步。
  维护方法：复制花括号中的一整段（含末尾逗号）+ 修改引号内容；
  hidden: true 隐藏、false 显示；featured: true 进入首页与下载页顶部的精选金框
  （最多展示 3 个，按日期新到旧取，不足 3 个显示"虚位以待"占位）；files 留空 [] 时显示"即将上传"。
  各文件命名约定：works/wn.pdf（分析报告）、works/en.xlsx（数据底稿）、
  works/fpn.pdf（个人复盘）、works/covers/cn.jpg（封面）。
*/
"use strict";

    /* ==================== 数据维护区：作品 ====================
       添加新作品 = 复制花括号中的一整段（含末尾逗号）+ 修改引号内内容。
       cover：封面路径，第 n 个作品填 works/covers/cn.jpg；留空 "" 显示内置封面。
       title / titleEn：作品的中 / 英文标题；desc / descEn：一句话中 / 英文说明。
       tags：标签数组，每项 zh 为中文、en 为英文，可增减。
       files：多文件列表。文件放进 works/ 文件夹（命名自定，建议英文小写），再复制一段
       { label: "按钮中文名", labelEn: "Button Name", path: "works/file-name.pdf", saveAs: "存盘文件名.pdf" }，
       saveAs 可省略：省略时下载名 = label/labelEn + 原扩展名；填写后下载名以 saveAs 为准（显示文字仍用 label）。
       填入按钮中英文名和文件路径即可；文件数量不限。files: [] 时显示“即将上传 / Coming soon”。
       date：真实日期，格式 YYYY-MM-DD，用于自动倒序排列；dateLabel：卡片显示的日期占位。
       featured：true 时进入精选金框（首页与下载页顶部，最多取日期最新的 3 个；不足显示占位）。
    ========================================================== */
    const works = [
      {
        cover: "works/covers/c1.jpg",
        title: "电商行业分析：拼多多、京东、阿里巴巴与美团",
        titleEn: "E-commerce Industry Analysis: PDD, JD.com, Alibaba & Meituan",
        desc: "围绕收入确认、利润与现金流差异及竞争投入，对四家平台进行横向比较，并以京东为例评估外卖与即时零售战略。",
        descEn: "A cross-company analysis of revenue recognition, profit-to-cash-flow gaps and competitive investment, concluding with JD.com’s food-delivery and instant-retail strategy.",
        tags: [{ zh: "行业研究", en: "Industry Research" }, { zh: "财务对比", en: "Financial Benchmarking" }, { zh: "现金流分析", en: "Cash Flow Analysis" }],
        files: [
          { label: "分析报告", labelEn: "Analysis Report", path: "works/w1.pdf", saveAs: "【作品1】：分析文档.pdf" },
          { label: "数据底稿", labelEn: "Data Workpapers", path: "works/e1.xlsx", saveAs: "【作品1】：数据底稿.xlsx" },
          { label: "个人复盘", labelEn: "Personal Retrospective", path: "works/fp1.pdf", saveAs: "【作品1】：个人复盘.pdf" }
        ],
        date: "2026-09-22",
        dateLabel: "2026.09"
      },
      {
        cover: "works/covers/c2.jpg",
        title: "科森科技经营分析：低毛利增长的代价与止血路径",
        titleEn: "Kersen Technology: The Cost of Low-Margin Growth",
        desc: "拆解毛利率下滑、费用刚性、现金流与应收质量，并对标长盈精密和春秋电子，提出停止以利润换收入的情景测算与经营建议。",
        descEn: "Analyzes margin compression, rigid expenses, cash flow and receivables against two peers, with scenario analysis supporting a shift away from profit-for-growth.",
        tags: [{ zh: "经营分析", en: "Business Analysis" }, { zh: "同业对标", en: "Peer Benchmarking" }, { zh: "情景测算", en: "Scenario Analysis" }],
        files: [
          { label: "分析报告", labelEn: "Analysis Report", path: "works/w2.pdf", saveAs: "【作品2】：分析文档.pdf" },
          { label: "数据底稿", labelEn: "Data Workpapers", path: "works/e2.xlsx", saveAs: "【作品2】：数据底稿.xlsx" },
          { label: "个人复盘", labelEn: "Personal Retrospective", path: "works/fp2.pdf", saveAs: "【作品2】：个人复盘.pdf" }
        ],
        date: "2026-10-12",
        dateLabel: "2026.10"
      },
      {
        cover: "works/covers/c3.jpg",
        title: "良品铺子经营分析：渠道换挡与反转验证",
        titleEn: "Bestore: Channel Transformation and Recovery Analysis",
        desc: "对比三只松鼠与盐津铺子，拆解毛利、促销投入、门店收缩及净现比波动，并为“经营反转”判断设置后续证伪指标。",
        descEn: "Benchmarks Bestore against two snack-food peers across margins, promotion, store contraction and cash conversion, with falsifiable indicators for the recovery thesis.",
        tags: [{ zh: "财报分析", en: "Financial Analysis" }, { zh: "渠道分析", en: "Channel Analysis" }, { zh: "盈利质量", en: "Earnings Quality" }],
        files: [
          { label: "分析报告", labelEn: "Analysis Report", path: "works/w3.pdf", saveAs: "【作品3】：分析文档.pdf" },
          { label: "数据底稿", labelEn: "Data Workpapers", path: "works/e3.xlsx", saveAs: "【作品3】：数据底稿.xlsx" },
          { label: "个人复盘", labelEn: "Personal Retrospective", path: "works/fp3.pdf", saveAs: "【作品3】：个人复盘.pdf" }
        ],
        date: "2026-10-20",
        dateLabel: "2026.10"
      },
      {
        cover: "works/covers/c4.jpg",
        title: "完美世界盈利能力分析：口径、业务与人员结构",
        titleEn: "Perfect World: Profitability, Financial Reporting & Organizational Structure",
        desc: "对比吉比特与巨人网络，区分渠道分成口径和经营因素，拆解 2024 年亏损及资产下降，并检验管理费用与人员配置。",
        descEn: "Separates reporting effects from operating issues through peer benchmarking, analyzing the 2024 loss, asset contraction, administrative costs and staffing.",
        tags: [{ zh: "财报分析", en: "Financial Analysis" }, { zh: "利润拆解", en: "Profit Decomposition" }, { zh: "同业对标", en: "Peer Benchmarking" }],
        files: [
          { label: "分析报告", labelEn: "Analysis Report", path: "works/w4.pdf", saveAs: "【作品4】：分析文档.pdf" },
          { label: "数据底稿", labelEn: "Data Workpapers", path: "works/e4.xlsx", saveAs: "【作品4】：数据底稿.xlsx" },
          { label: "个人复盘", labelEn: "Personal Retrospective", path: "works/fp4.pdf", saveAs: "【作品4】：个人复盘.pdf" }
        ],
        date: "2026-11-02",
        dateLabel: "2026.11"
      },
      // —— 精选金框（首页与下载页顶部的 TOP 3）——
      // 上榜方法：把任意作品对象里的 featured 加上 "featured: true" 即可（最多展示 3 个，
      // 按日期新到旧取；不足 3 个时空位显示"虚位以待"，前端不再显示操作提示）。

      /* ---- 备用占位（第 5~25 号，共 21 条，默认全部隐藏）----
         启用一个 = 把 hidden 改为 false + 填 cover/title/desc/tags/files/date，
         参考前面 4 个已启用作品；文件命名沿用 w5.pdf、e5.xlsx、fp5.pdf、c5.jpg。 */
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
      { hidden: true, cover: "", title: "[作品标题]", titleEn: "[Title]", desc: "[一句话说明]", descEn: "[One sentence]", tags: [{ zh: "标签", en: "Tag" }], files: [], date: "2099-01-01", dateLabel: "[20XX.XX]" },
    ];
