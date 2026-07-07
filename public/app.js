const isLocal = ["127.0.0.1", "localhost"].includes(location.hostname);
document.querySelector("#portalLink").href = isLocal ? "http://127.0.0.1:3000/" : "https://ai.ms1001.com/";

const resources = [
  { title: "LinkedIn B2B 创始人内容", region: "全球", type: "社媒", score: 94, product: "品牌咨询 / 企业课程", action: "每日 2 条观点帖 + 20 个精准连接", desc: "面向创始人、培训经理、HR、教育机构负责人，适合高客单咨询和企业培训。" },
  { title: "Reddit / Quora 长尾问答", region: "北美", type: "社区", score: 88, product: "AI 工具 / 升学产品", action: "每周 30 个问题回答，沉淀 SEO", desc: "把用户真实问题转成内容入口，适合 preference、edu、future 等产品。" },
  { title: "海外华人教育社群", region: "东南亚", type: "私域", score: 91, product: "志愿填报 / 错题提分 / 家教", action: "社群讲座 + 资料包 + 表单转化", desc: "华人家庭教育需求明确，适合用公益讲座和案例建立信任。" },
  { title: "YouTube / TikTok 短视频", region: "全球", type: "视频", score: 84, product: "演讲 / 海报 / 课程", action: "每周 5 条切片，统一落到产品页", desc: "用 speech、poster、humanvoice 做素材流水线，降低内容生产成本。" },
  { title: "大学 Career Center", region: "北美/英国", type: "机构", score: 79, product: "招聘 / 职业规划", action: "建立学校名单，发 workshop 合作邮件", desc: "适合 hr、future、course，先做免费工作坊换取名单和信任。" },
  { title: "商会 / 行业协会名单", region: "中东/东南亚", type: "渠道", score: 86, product: "品牌名片 / 企业咨询", action: "找秘书处合作活动或会员福利", desc: "适合公司官网、ip、course 的 B2B 转化。" },
  { title: "Substack / Medium 专栏", region: "全球", type: "内容", score: 76, product: "品牌研究 / 课程", action: "每周 1 篇英文案例文章", desc: "沉淀可搜索、可转发、可复用的海外品牌资产。" },
  { title: "KOL / 讲师合作", region: "华语海外", type: "KOL", score: 82, product: "讲师平台 / 企业课程", action: "用分成模式邀请讲师共创公开课", desc: "把讲师资源和课程产品结合，形成渠道分销。" },
  { title: "Google Ads 小预算测试", region: "全球", type: "广告", score: 73, product: "高意向工具", action: "每个产品 3 组关键词，先测咨询成本", desc: "只跑能接住咨询的产品页，避免纯曝光烧钱。" }
];

const products = [
  { name: "品牌网", url: "https://ip.ms1001.com/", price: "咨询 / 认证 / 榜单", desc: "全球品牌创新研究案例库 · 品牌影响力名片榜。" },
  { name: "AI 海报与广告图文设计师", url: "https://poster.ms1001.com/", price: "工具订阅 / 设计服务", desc: "多语种海报、封面、营销图，承接内容生产。" },
  { name: "企业制课网", url: "https://course.ms1001.com/", price: "课程定制 / 企业培训", desc: "把海外咨询需求转成课程交付。" },
  { name: "AI 招聘面试系统", url: "https://hr.ms1001.com/", price: "SaaS / 项目制", desc: "面向海外华人企业和校招场景。" },
  { name: "自然语言编辑器", url: "https://humanvoice.ms1001.com/", price: "写作工具 / 内容服务", desc: "英文内容、本地化文案、品牌叙事润色。" },
  { name: "演讲训练平台", url: "https://speech.ms1001.com/", price: "训练营 / 课程", desc: "适合公开课、路演、职场表达训练。" },
  { name: "高考志愿与错题提分", url: "https://preference.ms1001.com/", price: "家庭付费 / 机构合作", desc: "海外华人家庭教育刚需入口。" }
];

const playbook = [
  ["定位", "选一个市场、一个人群、一个产品，不同时打十个方向。"],
  ["抓名单", "从社媒、协会、学校、KOL、社群采集资源，统一录入线索池。"],
  ["造内容", "用案例、问题、工具演示和客户故事持续触达。"],
  ["做外联", "每天固定发出邀请、合作邮件、私信和活动报名链接。"],
  ["看转化", "每周复盘触达、点击、咨询、试用、成交，砍掉无效渠道。"]
];

const templates = {
  en: `Hi {{name}},

I am building MS1001 Overseas Growth OS, a practical AI product matrix for brand promotion, training, recruiting, content production, and education services.

We are looking for overseas partners who can help us reach Chinese-speaking founders, schools, training institutions, and business communities. We can provide product demos, co-branded webinars, revenue sharing, and localized materials.

Would you be open to a 20-minute call this week to explore a lightweight partnership?`,
  zh: `您好 {{name}}，

我们正在推进 MS1001 海外增长计划，核心是把品牌咨询、AI 工具、企业课程、招聘系统、教育服务等产品，通过海外社群、学校、商会、讲师和内容渠道卖出去。

如果您手上有海外华人社群、学校资源、企业客户、培训渠道或 KOL 资源，我们可以一起做公开课、渠道分成、联合活动或产品代理。

方便的话，本周约 20 分钟沟通一下合作方式。`
};

const $ = (selector) => document.querySelector(selector);
const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[ch]);

function renderOptions() {
  const regions = ["全部", ...new Set(resources.map((item) => item.region))];
  const types = ["全部", ...new Set(resources.map((item) => item.type))];
  $("#regionFilter").innerHTML = regions.map((item) => `<option>${escapeHtml(item)}</option>`).join("");
  $("#typeFilter").innerHTML = types.map((item) => `<option>${escapeHtml(item)}</option>`).join("");
  $("#metricResources").textContent = resources.length;
}

function renderResources() {
  const query = $("#searchInput").value.trim().toLowerCase();
  const region = $("#regionFilter").value;
  const type = $("#typeFilter").value;
  const list = resources.filter((item) => {
    const haystack = Object.values(item).join(" ").toLowerCase();
    return (!query || haystack.includes(query)) && (region === "全部" || item.region === region) && (type === "全部" || item.type === type);
  });
  $("#resourceGrid").innerHTML = list.map((item) => `
    <article class="resource-card">
      <div><span>${escapeHtml(item.region)} · ${escapeHtml(item.type)}</span><b>${item.score}</b></div>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.desc)}</p>
      <dl><dt>适配产品</dt><dd>${escapeHtml(item.product)}</dd><dt>下一步</dt><dd>${escapeHtml(item.action)}</dd></dl>
    </article>
  `).join("");
}

function renderProducts() {
  $("#productGrid").innerHTML = products.map((item) => `
    <article class="product-card">
      <span>${escapeHtml(item.price)}</span>
      <h3>${escapeHtml(item.name)}</h3>
      <p>${escapeHtml(item.desc)}</p>
      <a href="${escapeHtml(isLocal ? item.url.replace("https://", "https://") : item.url)}" target="_blank" rel="noopener">打开产品</a>
    </article>
  `).join("");
}

function renderPlaybook() {
  $("#playbookGrid").innerHTML = playbook.map(([title, body], index) => `
    <article>
      <b>${String(index + 1).padStart(2, "0")}</b>
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(body)}</p>
    </article>
  `).join("");
}

async function copyTemplate(id) {
  const text = $(`#${id}`).value;
  await navigator.clipboard.writeText(text);
  const button = document.querySelector(`[data-copy="${id}"]`);
  const old = button.textContent;
  button.textContent = "已复制";
  setTimeout(() => { button.textContent = old; }, 1400);
}

$("#templateEn").value = templates.en;
$("#templateZh").value = templates.zh;
document.querySelectorAll("[data-copy]").forEach((button) => button.addEventListener("click", () => copyTemplate(button.dataset.copy)));
["searchInput", "regionFilter", "typeFilter"].forEach((id) => $(`#${id}`).addEventListener("input", renderResources));
$("#leadForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
  const response = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  $("#leadMsg").textContent = response.ok ? "已提交，线索已经进入海外增长池。" : "提交失败，请稍后重试。";
  if (response.ok) event.currentTarget.reset();
});

renderOptions();
renderResources();
renderProducts();
renderPlaybook();
