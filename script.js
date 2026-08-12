const header = document.querySelector('[data-header]');
const menuButton = document.querySelector('[data-menu-button]');
const mobileMenu = document.querySelector('[data-mobile-menu]');
const backTop = document.querySelector('[data-back-top]');
const form = document.querySelector('[data-contact-form]');
const formStatus = document.querySelector('[data-form-status]');
const productTabs = document.querySelectorAll('[data-filter]');
const productCards = document.querySelectorAll('[data-category]');
const productDialog = document.querySelector('[data-product-dialog]');
const dialogContent = document.querySelector('[data-dialog-content]');
const selectorMaterial = document.querySelector('[data-selector-material]');
const selectorProblem = document.querySelector('[data-selector-problem]');
const selectorMethod = document.querySelector('[data-selector-method]');
const selectorResult = document.querySelector('[data-selector-result]');

const setScrollState = () => {
  const scrolled = window.scrollY > 24;
  header?.classList.toggle('scrolled', scrolled);
  backTop?.classList.toggle('visible', window.scrollY > 650);
};

window.addEventListener('scroll', setScrollState, { passive: true });
setScrollState();

menuButton?.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  menuButton.classList.toggle('active', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? '关闭菜单' : '打开菜单');
  document.body.classList.toggle('menu-open', isOpen);
});

mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuButton.classList.remove('active');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', '打开菜单');
    document.body.classList.remove('menu-open');
  });
});

backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const revealItems = document.querySelectorAll('.reveal:not(.is-visible)');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -20px' },
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

document.querySelectorAll('[data-year]').forEach((node) => {
  node.textContent = new Date().getFullYear();
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  formStatus.textContent = '需求已记录。这是网站原型，接入企业邮箱或 CRM 后即可正式发送。';
  window.setTimeout(() => {
    submitButton.disabled = false;
  }, 1200);
});

productTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const filter = tab.dataset.filter;
    productTabs.forEach((item) => item.classList.toggle('active', item === tab));
    productCards.forEach((card) => {
      card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

const productDetails = {
  'KM-100A': {
    title: '合金化学除油粉 KM-100A',
    intro: '用于各类有色金属及其合金件的油脂脱除，不损伤工件，并可恢复金属原有光泽。',
    items: ['配比浓度：50–80 g/L', '工作温度：50–70℃', '工作时间：2–10 分钟', '适合轻、中、重油污'],
  },
  'KM-199': {
    title: '不锈钢环保钝化剂 KM-199',
    intro: '专为不锈钢钝化设计，兼顾防指纹及耐蚀表现，不影响可焊性与导电性。',
    items: ['使用浓度：原液', '工作温度：常温', '处理时间：1–3 分钟', '处理量：15–20㎡/L 工作液'],
  },
  'KMP-001': {
    title: '中性油污清洗剂 KMP-001',
    intro: '由表面活性剂、渗透剂、杀菌助剂与缓蚀剂复配，适用于多种材质表面油污。',
    items: ['使用浓度：原液，可按油污调整', '工作温度：常温', '使用方式：擦洗或刷洗', '适用：机械部件、五金工件、车间地板等'],
  },
};

document.querySelectorAll('[data-product]').forEach((button) => {
  button.addEventListener('click', () => {
    const detail = productDetails[button.dataset.product];
    if (!detail) {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
      form?.querySelector('textarea')?.focus();
      if (form?.querySelector('textarea')) form.querySelector('textarea').value = `我想了解${button.dataset.product}的技术资料与应用方案。`;
      return;
    }
    dialogContent.innerHTML = `<h3>${detail.title}</h3><p>${detail.intro}</p><h4>建议应用条件</h4><ul>${detail.items.map((item) => `<li>${item}</li>`).join('')}</ul><p>具体工艺应根据材质、油污状况和生产条件进行试验确认。</p>`;
    productDialog.showModal();
  });
});

document.querySelector('[data-dialog-close]')?.addEventListener('click', () => productDialog.close());
document.querySelector('[data-dialog-contact]')?.addEventListener('click', () => productDialog.close());
productDialog?.addEventListener('click', (event) => {
  if (event.target === productDialog) productDialog.close();
});

const selectionMap = {
  'alloy:oil': { name: 'KM-100A 合金化学除油粉', reason: '适合有色金属及合金件的轻、中、重油污脱除，不损伤工件。', url: 'products/km-100a.html' },
  'alloy:wax': { name: 'KM-300A 强力除蜡粉', reason: '用于金属抛光后蜡垢清洗，可进一步根据蜡质和工件状态确认工艺。' },
  'alloy:passivation': { name: 'AL-158 / AL-125 铝材处理体系', reason: '可结合前处理、出光及封闭要求配置铝材表面处理流程。' },
  'steel:oil': { name: 'KM-2103 钢铁电解除油粉', reason: '针对钢铁工件除油需求，建议结合是否采用电解工艺进行确认。' },
  'steel:paint': { name: 'KM-316 中性脱漆剂', reason: '适合需要兼顾基材影响的涂层剥离场景，重涂层可进一步比较 KM-315。' },
  'steel:rust': { name: 'LD-501 中性防锈除锈剂', reason: '适合工业与轨道交通维护中的中性防锈、除锈需求。' },
  'steel:passivation': { name: 'KM-199 不锈钢环保钝化剂', reason: '专用于不锈钢钝化，常温使用并兼顾可焊性与导电性。', url: 'products/km-199.html' },
  'general:oil': { name: 'KMP-001 中性油污清洗剂', reason: '适用于机械部件、五金工件及多种材质表面，支持擦洗或刷洗。', url: 'products/kmp-001.html' },
  'general:maintenance': { name: 'KMP-001 中性油污清洗剂', reason: '中性、安全环保，适合多种设备和场地的日常油污维护。', url: 'products/kmp-001.html' },
  'rail:oil': { name: 'KM-804 转向架清洗剂 / KMP-001', reason: '可根据转向架、机械部件及油污强度选择轨道交通清洗产品。' },
  'rail:rust': { name: 'LD-501 + LD-606 防锈体系', reason: '覆盖中性除锈与水性防锈，可根据维护周期组合使用。' },
  'energy:maintenance': { name: '环保型风电清洗剂', reason: '用于风电设备清洁与维护保养，具体方式需结合设备位置与污染类型。' },
  'energy:oil': { name: 'KM-808 电气设备清洗剂', reason: '面向电气设备维护清洗需求，使用前应由技术人员核对设备状态和安全条件。' },
};

document.querySelector('[data-selector-submit]')?.addEventListener('click', () => {
  const material = selectorMaterial.value;
  const problem = selectorProblem.value;
  const method = selectorMethod.value;
  if (!material || !problem || !method) {
    selectorResult.classList.remove('has-result');
    selectorResult.innerHTML = '<span class="result-placeholder">请完成材质、问题和作业方式三项选择。</span>';
    return;
  }
  const recommendation = selectionMap[`${material}:${problem}`] || {
    name: '建议由技术人员协助选型',
    reason: '该组合需要进一步了解污染程度、工件状态、节拍和现有生产线条件。',
  };
  const link = recommendation.url
    ? `<a href="${recommendation.url}">查看产品详情 ↗</a>`
    : '<a href="#contact" data-selector-contact>提交工况给技术人员 ↗</a>';
  selectorResult.classList.add('has-result');
  selectorResult.innerHTML = `<small>初步推荐</small><h3>${recommendation.name}</h3><p>${recommendation.reason}</p>${link}`;
  selectorResult.querySelector('[data-selector-contact]')?.addEventListener('click', () => {
    const message = form?.querySelector('textarea');
    if (message) message.value = `选型信息：材质 ${selectorMaterial.selectedOptions[0].text}；问题 ${selectorProblem.selectedOptions[0].text}；方式 ${selectorMethod.selectedOptions[0].text}。请协助推荐产品。`;
  });
});
