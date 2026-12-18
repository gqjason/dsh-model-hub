window.__ModuleLoader__.load({
  id: 'dsh-model-hub',
  factory(require) {
    const module = { exports: {} }
    const exports = module.exports
    const React = require('react')

    const h = React.createElement
    const F = React.Fragment

    const NS = 'modelHub'
    const SLOT_NAME = 'conversation.input.model'
    const SLOT_PRIORITY = -10
    const CLIENT_VERSION = '0.2.2-rc.5'
    const QUOTA_TIMEOUT_MS = 35000
    const FIVE_HOURS_SEC = 18000
    const ONE_WEEK_SEC = 604800

    const EFFORT_STOPS = Object.freeze([
      { id: 'low', pct: 0 },
      { id: 'medium', pct: 25 },
      { id: 'high', pct: 50 },
      { id: 'max', pct: 75 },
      { id: 'ultra', pct: 100 },
    ])
    const EFFORT_STOP_IDS = new Set(EFFORT_STOPS.map(stop => stop.id))

    const dictionaries = {
      zh: {
        selectModel: '选择模型',
        dialogTitle: '模型与推理强度',
        currentLabel: '当前',
        refresh: '刷新',
        refreshing: '刷新中…',
        close: '关闭',
        providersAria: '模型供应商',
        modelsAria: '模型列表',
        noProviders: '暂无可用供应商',
        providerFailed: '加载失败',
        providerNoModels: '该供应商暂无可用模型',
        searchPlaceholder: '搜索模型名称或 ID…',
        searchAria: '搜索模型',
        searchEmpty: '没有匹配的模型',
        loadingCatalog: '正在加载模型目录…',
        catalogError: '无法加载模型目录。',
        retry: '重试',
        quotaTitle: '配额余额',
        showQuota: '配额',
        backToModels: '返回模型',
        quotaRefresh: '刷新余额',
        quotaModeQuota: '配额',
        quotaModeDetail: '详情',
        quotaModeToggleAria: '切换配额余额或逐模型用量详情',
        usageDetailLoading: '正在读取用量…',
        usageDetailError: '用量读取失败，请稍后重试。',
        usageDetailEmpty: '该时段暂无逐模型用量',
        usageDetailUnavailable: '该供应商暂无可用用量数据',
        usageDetailRetry: '重试用量',
        usageDetailCostUnknown: '费用未知',
        quotaLoading: '正在读取额度…',
        quotaNoSource: '该供应商暂未接入额度数据源',
        quota5h: '5 小时额度',
        quotaWeekly: '每周额度',
        quotaMonthly: '每月额度',
        quotaCredits: '积分',
        quotaBalance: '费用余额',
        usageTitle: '用量统计',
        usageDailyToken: '每日 Token',
        usageTodayToken: '今日 Token',
        usageDailyCost: '每日费用',
        usageTodayCost: '今日费用',
        usageRange7d: '7天',
        usageRange24h: '今天',
        usageRange30d: '30天',
        usageMetricTokens: 'Token',
        usageMetricCost: '费用',
        usageLegendMiss: '输入（缓存未命中）',
        usageLegendHit: '输入（缓存命中）',
        usageLegendOut: '输出',
        usageToggleRangeAria: '切换今天、7天或30天统计',
        usageToggleMetricAria: '切换 Token 或费用统计',
        usageNoData: '暂无用量记录',
        unavailable: '不可用',
        unlimited: '不限量',
        remainingPercent: '剩余 {value}%',
        resetsAt: '重置于 {time}',
        walletNormal: '余额',
        walletBonus: '赠金',
        quotaErrSignedOut: '账号未登录，请先登录后再查询额度。',
        quotaErrUnavailable: '该供应商当前额度不可用。',
        quotaErrUpstream: '额度查询失败，请稍后重试。',
        quotaErrAborted: '额度查询已取消。',
        quotaErrInvalid: '额度请求参数无效。',
        effortTitle: '推理强度',
        effortSliderAria: '推理强度五档滑条',
        effortUnsupportedModel: '此模型不支持推理强度',
        effortOtherOptions: '其他声明档位',
        effortNoneSelected: '未指定（默认）',
        effortLow: 'Low',
        effortMedium: 'Medium',
        effortHigh: 'High',
        effortMax: 'Max',
        effortUltra: 'Ultra',
        effortOff: 'Off',
        cancel: '取消',
        apply: '应用',
        applying: '应用中…',
        toggleLangAria: '切换中文 / 英文',
        toggleCurrencyAria: '切换 CNY / USD 显示币种',
        editPriceAria: '修改模型价格',
        priceEditorTitle: '修改模型价格',
        priceModelLabel: '模型',
        priceCurrencyLabel: '币种',
        pricePeakSplitLabel: '峰谷分时',
        priceInputMiss: '输入(未命中)',
        priceInputHit: '输入(命中)',
        priceOutput: '输出',
        pricePeakBand: '峰时单价（/1M Token）',
        priceFlatBand: '单价（/1M Token）',
        priceOffPeakBand: '谷时单价（/1M Token）',
        priceSourceCustom: '已自定义',
        priceSourceProvider: '供应商定价',
        priceSourceCatalog: '默认定价',
        priceSourceUnset: '未收录',
        priceSave: '保存',
        priceReset: '恢复默认',
        priceInvalidErr: '请输入有效的非负数字。',
        priceRowMiss: '未命中',
        priceRowHit: '命中',
        priceRowOut: '输出',
        priceRowValley: '谷',
        priceRowPeak: '峰',
        pricePerMillion: '/1M Token',
        errWriterHeld: '当前会话正由其他窗口或实例占用，请先关闭其他实例后再试。',
        errUnsupportedEffort: '所选模型不支持该推理强度，请重新选择模型或档位后再应用。',
        errModelUnavailable: '所选模型或推理强度当前不可用，请重新选择后再应用。',
        errSelectFailed: '无法切换模型，请检查模型配置后重试。',
        errInvalidCandidate: '当前候选模型或强度已失效，请重新选择。',
      },
      en: {
        selectModel: 'Select model',
        dialogTitle: 'Models & reasoning effort',
        currentLabel: 'Current',
        refresh: 'Refresh',
        refreshing: 'Refreshing…',
        close: 'Close',
        providersAria: 'Model providers',
        modelsAria: 'Models',
        noProviders: 'No providers available',
        providerFailed: 'Failed',
        providerNoModels: 'No models available for this provider',
        searchPlaceholder: 'Search models by name or ID…',
        searchAria: 'Search models',
        searchEmpty: 'No matching models',
        loadingCatalog: 'Loading model catalog…',
        catalogError: 'Failed to load model catalog.',
        retry: 'Retry',
        quotaTitle: 'Quota balance',
        showQuota: 'Quota',
        backToModels: 'Models',
        quotaRefresh: 'Refresh balance',
        quotaModeQuota: 'Quota',
        quotaModeDetail: 'Details',
        quotaModeToggleAria: 'Switch between quota balance and per-model usage details',
        usageDetailLoading: 'Loading usage…',
        usageDetailError: 'Could not read usage. Please try again.',
        usageDetailEmpty: 'No per-model usage in this range',
        usageDetailUnavailable: 'No usage data available for this provider',
        usageDetailRetry: 'Retry usage',
        usageDetailCostUnknown: 'Cost unknown',
        quotaLoading: 'Loading quota…',
        quotaNoSource: 'No quota source available for this provider',
        quota5h: '5h Quota',
        quotaWeekly: 'Weekly Quota',
        quotaMonthly: 'Monthly Quota',
        quotaCredits: 'Credits',
        quotaBalance: 'Cost Balance',
        usageTitle: 'Usage',
        usageDailyToken: 'Daily Token',
        usageTodayToken: 'Today Token',
        usageDailyCost: 'Daily Cost',
        usageTodayCost: 'Today Cost',
        usageRange7d: '7D',
        usageRange24h: 'Today',
        usageRange30d: '30D',
        usageMetricTokens: 'Token',
        usageMetricCost: 'Cost',
        usageLegendMiss: 'Input (miss)',
        usageLegendHit: 'Input (cached)',
        usageLegendOut: 'Output',
        usageToggleRangeAria: 'Toggle today, 7 days or 30 days',
        usageToggleMetricAria: 'Toggle Token or Cost',
        usageNoData: 'No usage recorded',
        unavailable: 'Unavailable',
        unlimited: 'Unlimited',
        remainingPercent: '{value}% remaining',
        resetsAt: 'Resets {time}',
        walletNormal: 'Balance',
        walletBonus: 'Bonus',
        quotaErrSignedOut: 'Account is signed out. Sign in to view quota.',
        quotaErrUnavailable: 'Quota is unavailable for this provider.',
        quotaErrUpstream: 'Could not read quota. Please try again.',
        quotaErrAborted: 'Quota request was cancelled.',
        quotaErrInvalid: 'Invalid quota request.',
        effortTitle: 'Reasoning effort',
        effortSliderAria: 'Five-stop reasoning effort slider',
        effortUnsupportedModel: 'This model does not support reasoning effort',
        effortOtherOptions: 'Other advertised levels',
        effortNoneSelected: 'Default',
        effortLow: 'Low',
        effortMedium: 'Medium',
        effortHigh: 'High',
        effortMax: 'Max',
        effortUltra: 'Ultra',
        effortOff: 'Off',
        cancel: 'Cancel',
        apply: 'Apply',
        applying: 'Applying…',
        toggleLangAria: 'Switch Chinese / English',
        toggleCurrencyAria: 'Switch CNY / USD display currency',
        editPriceAria: 'Edit model prices',
        priceEditorTitle: 'Edit Model Prices',
        priceModelLabel: 'Model',
        priceCurrencyLabel: 'Currency',
        pricePeakSplitLabel: 'Peak / Off-peak',
        priceInputMiss: 'Input (miss)',
        priceInputHit: 'Input (cached)',
        priceOutput: 'Output',
        pricePeakBand: 'Peak price (/1M tokens)',
        priceFlatBand: 'Unit price (/1M tokens)',
        priceOffPeakBand: 'Off-peak price (/1M tokens)',
        priceSourceCustom: 'Custom',
        priceSourceProvider: 'Provider price',
        priceSourceCatalog: 'Default',
        priceSourceUnset: 'Unpriced',
        priceSave: 'Save',
        priceReset: 'Reset',
        priceInvalidErr: 'Please enter valid non-negative numbers.',
        priceRowMiss: 'In',
        priceRowHit: 'Hit',
        priceRowOut: 'Out',
        priceRowValley: 'Off',
        priceRowPeak: 'Peak',
        pricePerMillion: '/1M tokens',
        errWriterHeld: 'This session is held by another window or instance. Close the other instance and try again.',
        errUnsupportedEffort: 'The selected model does not support this reasoning effort. Choose another level or model before applying.',
        errModelUnavailable: 'The selected model or reasoning effort is currently unavailable. Choose another option before applying.',
        errSelectFailed: 'Unable to switch model. Check the model configuration and try again.',
        errInvalidCandidate: 'The selected model or effort is no longer valid. Please choose again.',
      },
    }

    const CSS_TEXT = [
      '.dmh-seat{position:relative;display:inline-flex;align-items:center;min-width:0}',
      '.dmh-trigger{display:inline-flex;align-items:center;gap:6px;min-width:0;max-width:min(360px,45cqw);height:28px;padding:0 6px 0 8px;border:0;border-radius:8px;outline:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:13px;font-weight:500;line-height:20px;cursor:pointer}',
      '.dmh-trigger:hover:not(:disabled),.dmh-trigger[aria-expanded="true"]{background:var(--dsw-alias-interactive-bg-hover)}',
      '.dmh-trigger:focus-visible{box-shadow:0 0 0 2px var(--dsw-alias-border-l3)}',
      '.dmh-trigger:disabled{color:var(--dsw-alias-label-dimmed);cursor:default}',
      '.dmh-trigger-label{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.dmh-trigger-effort{flex:none;font-size:12px;color:var(--dsw-alias-label-caption)}',
      '.dmh-trigger-chevron{flex:none;width:14px;height:14px;color:var(--dsw-alias-label-caption);transition:transform 120ms ease}',
      '.dmh-trigger[aria-expanded="true"] .dmh-trigger-chevron{transform:rotate(180deg)}',
      '.dmh-dialog{box-sizing:border-box;width:360px;max-width:calc(100vw - 24px);height:346px;max-height:calc(100vh - 24px);position:fixed;inset:auto;z-index:1100;margin:0;padding:0;border:0;background:transparent;color:var(--dsw-alias-label-primary);overflow:visible;--dmh-surface-subtle:var(--dsw-alias-illustration-background,var(--dsw-alias-bg-layer-2));--dmh-border-subtle:color-mix(in srgb,var(--dsw-alias-border-l2) 55%,var(--dsw-alias-border-l1))}',
      '.dmh-dialog[data-quota="true"]{width:676px}',
      '.dmh-shell{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:8px;min-width:0;height:100%}',
      '.dmh-dialog[data-quota="true"] .dmh-shell{grid-template-columns:minmax(0,1fr) 308px}',
      '.dmh-picker-card{box-sizing:border-box;grid-column:1;grid-row:1;display:flex;flex-direction:column;min-width:0;min-height:0;height:100%;border:1px solid var(--dsw-alias-border-l2);border-radius:14px;background:var(--dsw-alias-bg-layer-1);box-shadow:0 16px 40px color-mix(in srgb,var(--dsw-alias-label-primary) 18%,transparent);overflow:hidden}',
      '.dmh-header,.dmh-panes,.dmh-footer{min-width:0}',
      '@media(max-width:690px){.dmh-dialog[data-quota="true"]{height:auto;max-height:calc(100vh - 24px)}.dmh-dialog[data-quota="true"] .dmh-shell{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto;height:auto;max-height:calc(100vh - 24px)}.dmh-dialog[data-quota="true"] .dmh-picker-card{height:min(346px,calc(100vh - 116px))}.dmh-dialog[data-quota="true"] .dmh-quota-col{grid-column:1;grid-row:2;height:auto;max-height:240px;overflow-y:auto}.dmh-dialog[data-quota="true"] .dmh-usage-half{flex:none;min-height:142px}}',
      '.dmh-header{display:flex;align-items:center;justify-content:space-between;flex:none;gap:5px;padding:5px 7px;border-bottom:1px solid var(--dmh-border-subtle);background:var(--dmh-surface-subtle)}',
      '.dmh-header-title-wrap{display:flex;align-items:center;gap:8px;min-width:0;flex:1 1 auto}',
      '.dmh-title{margin:0;flex:0 0 auto;max-width:100%;font-size:13px;font-weight:600;line-height:20px;color:var(--dsw-alias-label-primary);overflow-wrap:anywhere;white-space:normal}',
      '.dmh-header-actions{display:flex;align-items:center;gap:3px;flex:none}',
      '.dmh-dialog .dmh-btn,.dmh-dialog .dmh-icon-btn{min-height:24px;padding:0 6px;white-space:nowrap;font-size:11px}',
      '.dmh-dialog .dmh-lang-btn,.dmh-dialog .dmh-currency-btn{padding:0 4px;font-size:9.5px;gap:1px}',
      '.dmh-lang-part{color:var(--dsw-alias-label-caption);font-weight:500}',
      '.dmh-lang-part[data-active="true"]{color:var(--dsw-alias-label-primary);font-weight:700}',
      '.dmh-lang-sep{color:var(--dsw-alias-label-dimmed);font-weight:400}',
      '.dmh-dialog .dmh-square-btn{width:24px;min-width:24px;height:24px;min-height:24px;padding:0}',
      '.dmh-dialog .dmh-square-btn[data-active="true"]{background:var(--dsw-alias-interactive-bg-hover);border-color:var(--dsw-alias-border-l3);color:var(--dsw-alias-state-business-primary)}',
      '.dmh-icon-btn,.dmh-btn{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:28px;padding:0 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;font-weight:500;line-height:18px;cursor:pointer}',
      '.dmh-icon-btn{padding:0 8px}',
      '.dmh-icon-btn:hover:not(:disabled),.dmh-btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}',
      '.dmh-icon-btn:focus-visible,.dmh-btn:focus-visible,.dmh-provider:focus-visible,.dmh-model:focus-visible,.dmh-extra-btn:focus-visible,.dmh-search-input:focus-visible,.dmh-slider-track:focus-visible{outline:2px solid var(--dsw-alias-border-l3);outline-offset:1px}',
      '.dmh-icon-btn:disabled,.dmh-btn:disabled{color:var(--dsw-alias-label-dimmed);cursor:default;opacity:.65}',
      '.dmh-btn-primary{border-color:transparent;background:var(--dsw-alias-button-primary-fill);color:var(--dsw-alias-label-primary-foreground)}',
      '.dmh-btn-primary:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover)}',
      '.dmh-panes{display:grid;grid-template-columns:32% minmax(0,1fr);grid-template-rows:minmax(0,1fr);flex:1 1 0;min-height:108px;overflow:hidden}',
      '.dmh-rail,.dmh-models,.dmh-quota-col{scrollbar-width:thin;overscroll-behavior:contain;overflow-x:hidden}',
      '.dmh-rail{display:flex;flex-direction:column;gap:2px;min-width:0;min-height:0;padding:4px;border-right:1px solid var(--dmh-border-subtle);background:var(--dmh-surface-subtle);overflow-y:auto;scrollbar-color:var(--dsw-alias-scrollbar-bg-l2) transparent}',
      '.dmh-provider{box-sizing:border-box;display:flex;flex-direction:column;align-items:stretch;flex:none;gap:0;width:100%;padding:3px 4px;border:1px solid transparent;border-radius:9px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;text-align:left;cursor:pointer}',
      '.dmh-provider:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}',
      '.dmh-provider[aria-selected="true"]{background:var(--dsw-alias-bg-layer-1);border-color:var(--dsw-alias-border-l2)}',
      '.dmh-provider:disabled{color:var(--dsw-alias-label-dimmed);cursor:not-allowed;opacity:.75}',
      '.dmh-provider-top{display:flex;align-items:center;justify-content:space-between;gap:2px;min-width:0}',
      '.dmh-provider-name{min-width:0;overflow-wrap:anywhere;white-space:normal;font-size:11px;font-weight:500;line-height:18px}',
      '.dmh-provider-badges{display:inline-flex;align-items:center;gap:4px;flex:none}',
      '.dmh-provider-dot{width:6px;height:6px;border-radius:999px;background:var(--dsw-alias-state-business-primary)}',
      '.dmh-provider-count{padding:0 5px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,var(--dmh-surface-subtle));color:var(--dsw-alias-label-tertiary);font-size:11px;line-height:16px}',
      '.dmh-provider-sub{overflow-wrap:anywhere;white-space:normal;font-size:11px;line-height:15px;color:var(--dsw-alias-label-tertiary)}',
      '.dmh-provider-err{color:var(--dsw-alias-state-error-primary)}',
      '.dmh-main{display:flex;flex-direction:column;min-width:0;min-height:0;overflow-y:auto;overflow-x:hidden;padding:5px 6px;gap:4px}',
      '.dmh-search-row{display:flex;align-items:center;gap:6px;flex:none}',
      '.dmh-search-input{box-sizing:border-box;width:100%;min-width:0;height:25px;padding:0 7px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dmh-surface-subtle);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;line-height:18px}',
      '.dmh-search-input::placeholder{color:var(--dsw-alias-label-caption)}',
      '.dmh-banner{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 9px;border-radius:8px;background:var(--dsw-alias-interactive-bg-hover-danger);color:var(--dsw-alias-state-error-primary);font-size:12px;line-height:17px;flex:none}',
      '.dmh-models{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1 1 auto;min-height:44px;overflow-y:auto;padding-right:2px;scrollbar-color:var(--dsw-alias-scrollbar-bg-l2) transparent}',
      '.dmh-model{box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;flex:none;gap:3px;width:100%;min-width:0;padding:3px 5px;border:1px solid transparent;border-radius:9px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;text-align:left;cursor:pointer}',
      '.dmh-model:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}',
      '.dmh-model[data-draft="true"]{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 3%,var(--dmh-surface-subtle));border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 22%,var(--dsw-alias-border-l3))}',
      '.dmh-model-copy{display:flex;flex-direction:column;min-width:0;flex:1 1 auto;gap:2px}',
      '.dmh-model-title-row{display:flex;flex-direction:column;min-width:0}',
      '.dmh-model-name{font-size:12px;font-weight:500;line-height:18px;flex:0 1 auto;max-width:100%;min-width:0;overflow-wrap:anywhere;white-space:normal}',
      '.dmh-model-id{font-size:11px;line-height:16px;color:var(--dsw-alias-label-caption);font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;flex:none;min-width:0;overflow-wrap:anywhere;white-space:normal}',
      '.dmh-model-price{display:flex;flex-direction:column;min-width:0;font-size:10px;line-height:14px;color:var(--dsw-alias-label-caption);font-variant-numeric:tabular-nums}',
      '.dmh-model-price-line{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.dmh-model-desc{font-size:11px;line-height:15px;color:var(--dsw-alias-label-tertiary);overflow-wrap:anywhere;white-space:normal}',
      '.dmh-model-marks{display:inline-flex;align-items:center;gap:6px;flex:none}',
      '.dmh-model-active-tag{padding:1px 6px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 16%,transparent);color:var(--dsw-alias-state-business-primary);font-size:11px;font-weight:600;line-height:16px}',
      '.dmh-model-check{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;color:var(--dsw-alias-state-business-primary)}',
      '.dmh-empty{padding:10px 8px;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}',
      '.dmh-quota-col{box-sizing:border-box;grid-column:2;grid-row:1;display:flex;flex-direction:column;gap:6px;min-width:0;min-height:0;height:100%;padding:8px 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:14px;background:var(--dsw-alias-bg-layer-1);box-shadow:0 16px 40px color-mix(in srgb,var(--dsw-alias-label-primary) 18%,transparent);overflow:hidden;overflow-wrap:anywhere}',
      '.dmh-usage-half{display:flex;flex-direction:column;flex:1 1 50%;min-height:112px;min-width:0;gap:5px;padding-bottom:6px;border-bottom:1px solid var(--dmh-border-subtle);overflow:visible;--dmh-chart-miss:var(--dsw-alias-state-business-primary);--dmh-chart-hit:color-mix(in srgb,var(--dsw-alias-state-success-primary) 50%,var(--dsw-alias-state-business-primary) 50%);--dmh-chart-out:var(--dsw-alias-state-warn-primary)}',
      '.dmh-quota-half{display:flex;flex-direction:column;flex:1 1 50%;gap:4px;min-height:0;min-width:0;overflow:hidden}',
      '.dmh-usage-head{display:flex;flex-direction:column;align-items:stretch;gap:4px;min-width:0;flex:none}',
      '.dmh-usage-title-wrap{display:flex;align-items:baseline;justify-content:flex-start;gap:6px;min-width:0}',
      '.dmh-usage-title{font-size:11.5px;font-weight:600;line-height:16px;color:var(--dsw-alias-label-primary);white-space:nowrap}',
      '.dmh-usage-summary{font-size:11px;font-weight:600;line-height:16px;color:var(--dsw-alias-label-secondary);flex:none;white-space:nowrap;font-variant-numeric:tabular-nums}',
      '.dmh-usage-toggles{display:flex;align-items:center;justify-content:flex-end;gap:4px;width:100%;white-space:nowrap}',
      '.dmh-usage-seg{position:relative;display:inline-grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:center;padding:2px;border:1px solid var(--dsw-alias-border-l2);border-radius:7px;background:var(--dmh-surface-subtle);flex:none}',
      '.dmh-usage-seg[data-count="3"]{grid-template-columns:repeat(3,minmax(0,1fr))}',
      '.dmh-usage-seg-thumb{position:absolute;top:2px;bottom:2px;left:2px;width:calc((100% - 4px) / 2);border-radius:5px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);box-shadow:0 1px 2px color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent);box-sizing:border-box;pointer-events:none;transition:transform 180ms cubic-bezier(0.22,1,0.36,1)}',
      '.dmh-usage-seg[data-count="3"] .dmh-usage-seg-thumb{width:calc((100% - 4px) / 3)}',
      '.dmh-usage-seg[data-pos="1"] .dmh-usage-seg-thumb{transform:translateX(100%)}',
      '.dmh-usage-seg[data-pos="2"] .dmh-usage-seg-thumb{transform:translateX(200%)}',
      '.dmh-usage-toggle{position:relative;z-index:1;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:17px;padding:1px 5px;border:0;border-radius:5px;background:transparent;color:var(--dsw-alias-label-tertiary);font:inherit;font-size:10px;font-weight:500;line-height:14px;cursor:pointer;white-space:nowrap;transition:color 150ms ease}',
      '.dmh-usage-toggle:hover{color:var(--dsw-alias-label-primary)}',
      '.dmh-usage-toggle[data-active="true"]{color:var(--dsw-alias-label-primary);font-weight:600}',
      '.dmh-usage-toggle:focus-visible{outline:2px solid var(--dsw-alias-border-l3);outline-offset:1px}',
      '@media(prefers-reduced-motion:reduce){.dmh-usage-seg-thumb{transition:none}}',
      '.dmh-usage-chart{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto;gap:3px 6px;align-items:stretch}',
      '.dmh-usage-yaxis{grid-column:1;grid-row:1;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-end;font-size:9px;line-height:10px;color:var(--dsw-alias-label-caption);font-variant-numeric:tabular-nums;white-space:nowrap;user-select:none}',
      '.dmh-usage-plot{grid-column:2;grid-row:1;position:relative;min-width:0;min-height:54px}',
      '.dmh-usage-grid{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;pointer-events:none}',
      '.dmh-usage-gridline{width:100%;height:1px;background:var(--dmh-border-subtle)}',
      '.dmh-usage-bars{position:relative;z-index:1;height:100%;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));align-items:end;gap:4px}',
      '.dmh-usage-bars[data-density="24"]{grid-template-columns:repeat(24,minmax(0,1fr));gap:1.5px}',
      '.dmh-usage-bars[data-density="30"]{grid-template-columns:repeat(30,minmax(0,1fr));gap:1.5px}',
      '.dmh-usage-bar-slot{position:relative;height:100%;display:flex;align-items:flex-end;justify-content:center;min-width:0;border-radius:3px 3px 0 0;transition:background-color 120ms ease;outline:none}',
      '.dmh-usage-bar-slot[data-hovered="true"]{background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent)}',
      '.dmh-usage-tooltip{position:absolute;top:-4px;z-index:8;min-width:142px;max-width:224px;padding:5px 7px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-1);box-shadow:0 8px 20px color-mix(in srgb,var(--dsw-alias-label-primary) 18%,transparent);display:flex;flex-direction:column;gap:2px;pointer-events:none;font-size:9.5px;line-height:12px;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums}',
      '.dmh-usage-tooltip[data-align="left"]{left:0}',
      '.dmh-usage-tooltip[data-align="center"]{transform:translateX(-50%)}',
      '.dmh-usage-tooltip[data-align="right"]{right:0}',
      '.dmh-usage-tooltip-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding-bottom:2px;border-bottom:1px solid var(--dmh-border-subtle);font-weight:600;white-space:nowrap}',
      '.dmh-usage-tooltip-row{display:flex;align-items:center;justify-content:space-between;gap:8px;white-space:nowrap;color:var(--dsw-alias-label-secondary)}',
      '.dmh-usage-tooltip-key{display:inline-flex;align-items:center;gap:4px}',
      '.dmh-usage-tooltip-val{font-weight:600;color:var(--dsw-alias-label-primary)}',
      '.dmh-usage-tooltip-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:2px;border-top:1px solid var(--dmh-border-subtle);color:var(--dsw-alias-label-tertiary);white-space:nowrap}',
      '.dmh-usage-bar{width:100%;max-width:11px;display:flex;flex-direction:column-reverse;border-radius:2px 2px 0 0;overflow:hidden;transition:height 180ms ease}',
      '.dmh-usage-bars[data-density="24"] .dmh-usage-bar,.dmh-usage-bars[data-density="30"] .dmh-usage-bar{max-width:5px;border-radius:1.5px 1.5px 0 0}',
      '.dmh-usage-seg-miss{width:100%;background:var(--dmh-chart-miss)}',
      '.dmh-usage-seg-hit{width:100%;background:var(--dmh-chart-hit)}',
      '.dmh-usage-seg-out{width:100%;background:var(--dmh-chart-out)}',
      '.dmh-usage-axis{grid-column:2;grid-row:2;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));align-items:center;font-size:9px;line-height:11px;color:var(--dsw-alias-label-caption);font-variant-numeric:tabular-nums;white-space:nowrap;user-select:none}',
      '.dmh-usage-axis[data-density="24"],.dmh-usage-axis[data-density="30"]{display:flex;justify-content:space-between}',
      '.dmh-usage-axis-tick{text-align:center;min-width:0}',
      '.dmh-usage-legend{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:2px 8px;flex:none;font-size:9px;line-height:12px;color:var(--dsw-alias-label-secondary)}',
      '.dmh-usage-legend-item{display:inline-flex;align-items:center;gap:3px;white-space:nowrap}',
      '.dmh-usage-legend-dot{width:6px;height:6px;border-radius:1.5px;flex:none}',
      '.dmh-usage-legend-dot[data-kind="miss"]{background:var(--dmh-chart-miss)}',
      '.dmh-usage-legend-dot[data-kind="hit"]{background:var(--dmh-chart-hit)}',
      '.dmh-usage-legend-dot[data-kind="out"]{background:var(--dmh-chart-out)}',
      '.dmh-quota{display:flex;flex-direction:column;gap:4px;min-height:0;min-width:0;flex:1 1 auto;background:var(--dsw-alias-bg-layer-1)}',
      '.dmh-quota-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 8px;min-width:0;flex:none}',
      '.dmh-quota-body{display:flex;flex-direction:column;gap:4px;flex:1 1 auto;min-height:0;min-width:0;overflow-y:auto;overflow-x:hidden;scrollbar-width:thin;scrollbar-color:var(--dsw-alias-scrollbar-bg-l2) transparent}',
      '.dmh-quota-head-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:4px;flex:none;min-width:0}',
      '.dmh-quota-seg{position:relative;display:inline-grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:center;padding:2px;border:1px solid var(--dsw-alias-border-l2);border-radius:7px;background:var(--dmh-surface-subtle);flex:none}',
      '.dmh-quota-seg-thumb{position:absolute;top:2px;bottom:2px;left:2px;width:calc((100% - 4px) / 2);border-radius:5px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);box-sizing:border-box;pointer-events:none;transition:transform 180ms cubic-bezier(0.22,1,0.36,1)}',
      '.dmh-quota-seg[data-pos="1"] .dmh-quota-seg-thumb{transform:translateX(100%)}',
      '.dmh-quota-seg-btn{position:relative;z-index:1;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:17px;padding:1px 6px;border:0;border-radius:5px;background:transparent;color:var(--dsw-alias-label-tertiary);font:inherit;font-size:10px;font-weight:500;line-height:14px;cursor:pointer;white-space:nowrap;transition:color 150ms ease}',
      '.dmh-quota-seg-btn:hover{color:var(--dsw-alias-label-primary)}',
      '.dmh-quota-seg-btn[data-active="true"]{color:var(--dsw-alias-label-primary);font-weight:600}',
      '.dmh-quota-seg-btn:focus-visible{outline:2px solid var(--dsw-alias-border-l3);outline-offset:1px}',
      '@media(prefers-reduced-motion:reduce){.dmh-quota-seg-thumb,.dmh-quota-seg-btn{transition:none}}',
      '.dmh-usage-detail{display:flex;flex-direction:column;gap:4px;min-height:0;min-width:0;flex:1 1 auto}',
      '.dmh-usage-detail-list{display:flex;flex-direction:column;gap:6px;min-height:0;min-width:0;flex:1 1 auto;padding-top:6px;overflow-y:auto;overflow-x:hidden;scrollbar-width:thin;scrollbar-color:var(--dsw-alias-scrollbar-bg-l2) transparent}',
      '.dmh-usage-detail-row{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:2px 6px;min-width:0}',
      '.dmh-usage-detail-name{flex:1 1 120px;min-width:0;font-size:12px;line-height:17px;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere;white-space:normal}',
      '.dmh-usage-detail-value{flex:none;font-size:12px;font-weight:500;line-height:17px;color:var(--dsw-alias-label-primary);text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}',
      '.dmh-usage-detail-value[data-unknown="true"]{font-weight:400;color:var(--dsw-alias-label-dimmed)}',
      '.dmh-usage-detail-note{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary)}',
      '.dmh-usage-detail-note[data-tone="error"]{color:var(--dsw-alias-state-error-primary)}',
      // Brand marks are the vendors' own logos: they are drawn in one neutral theme
      // colour so they stay recognisable and legible in light and dark, and are never
      // recoloured to an arbitrary accent. Only the generic placeholder is dimmed.
      '.dmh-model-name-row{display:flex;align-items:flex-start;gap:5px;min-width:0}',
      '.dmh-model-vendor{flex:none;width:14px;height:14px;margin-top:2px;color:var(--dsw-alias-label-secondary)}',
      '.dmh-model-vendor[data-icon="generic"]{color:var(--dsw-alias-label-tertiary)}',
      '.dmh-quota-title{font-size:12px;font-weight:600;line-height:18px;color:var(--dsw-alias-label-primary);min-width:0;overflow-wrap:anywhere}',
      '.dmh-quota-head .dmh-btn{flex:none;white-space:nowrap}',
      '.dmh-quota-note{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary)}',
      '.dmh-quota-note[data-tone="error"]{color:var(--dsw-alias-state-error-primary)}',
      '.dmh-quota-rows{display:flex;flex-direction:column;gap:10px;padding-top:6px}',
      '.dmh-quota-row{display:flex;flex-direction:column;gap:2px;min-width:0}',
      '.dmh-quota-row-top{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:2px 6px;min-width:0}',
      '.dmh-quota-row-label-wrap{display:inline-flex;flex-wrap:wrap;align-items:baseline;gap:1px 5px;min-width:0}',
      '.dmh-quota-row-label{font-size:12px;line-height:17px;color:var(--dsw-alias-label-secondary);flex:none}',
      '.dmh-quota-row-value{font-size:12px;font-weight:500;line-height:17px;color:var(--dsw-alias-label-primary);text-align:right;overflow-wrap:anywhere;white-space:normal;flex:none}',
      '.dmh-quota-row-value[data-unavailable="true"]{font-weight:400;color:var(--dsw-alias-label-dimmed)}',
      '.dmh-quota-reset{font-size:10px;line-height:14px;color:var(--dsw-alias-label-caption);font-variant-numeric:tabular-nums;white-space:nowrap}',
      '.dmh-quota-bar{width:100%;height:6px;border-radius:999px;background:var(--dmh-border-subtle);overflow:hidden}',
      '.dmh-quota-bar-fill{height:100%;border-radius:999px;background:var(--dsw-alias-state-business-primary);transition:width 140ms ease}',
      '.dmh-quota-bar-fill[data-warn="true"]{background:var(--dsw-alias-state-warn-primary)}',
      '.dmh-quota-bar-fill[data-danger="true"]{background:var(--dsw-alias-state-error-primary)}',
      '.dmh-quota-wallets{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:4px 8px}',
      '.dmh-quota-wallet{font-size:12px;font-weight:500;color:var(--dsw-alias-label-primary)}',
      '.dmh-footer{display:flex;flex-direction:column;gap:4px;padding:4px 8px 6px;border-top:1px solid var(--dmh-border-subtle);background:var(--dmh-surface-subtle);flex:none}',
      '.dmh-effort{display:flex;flex-direction:column;gap:8px;--dmh-stop-low:color-mix(in srgb,var(--dsw-alias-state-business-primary) 50%,var(--dsw-alias-label-secondary) 50%);--dmh-stop-medium:var(--dsw-alias-state-business-primary);--dmh-stop-high:color-mix(in srgb,var(--dsw-alias-state-done-primary) 65%,var(--dsw-alias-label-secondary) 35%);--dmh-stop-max:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 88%,var(--dsw-alias-label-primary) 12%);--dmh-stop-ultra:var(--dsw-alias-state-error-primary);--dmh-extra-off:color-mix(in srgb,var(--dsw-alias-state-success-primary) 62%,var(--dsw-alias-state-business-primary) 38%);--dmh-extra-peak:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 62%,var(--dsw-alias-state-error-primary) 38%);--dmh-extra-accent:color-mix(in srgb,var(--dsw-alias-state-business-primary) 68%,var(--dsw-alias-state-success-primary) 32%)}',
      '.dmh-effort-head{display:flex;align-items:center;justify-content:space-between;gap:8px}',
      '.dmh-effort-title{font-size:12px;font-weight:600;line-height:18px;color:var(--dsw-alias-label-primary)}',
      '.dmh-effort-value{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;line-height:18px;color:var(--dsw-alias-label-primary)}',
      '.dmh-effort-value[data-stop]::before,.dmh-effort-value[data-extra]::before{content:"";width:7px;height:7px;flex:none;border-radius:50%}',
      '.dmh-effort-value[data-stop="low"]::before{background:var(--dmh-stop-low)}',
      '.dmh-effort-value[data-stop="medium"]::before{background:var(--dmh-stop-medium)}',
      '.dmh-effort-value[data-stop="high"]::before{background:var(--dmh-stop-high)}',
      '.dmh-effort-value[data-stop="max"]::before{background:var(--dmh-stop-max)}',
      '.dmh-effort-value[data-stop="ultra"]::before{background:var(--dmh-stop-ultra)}',
      '.dmh-effort-value[data-extra="off"]::before{background:var(--dmh-extra-off)}',
      '.dmh-effort-value[data-extra="peak"]::before{background:var(--dmh-extra-peak)}',
      '.dmh-effort-value[data-extra="accent"]::before{background:var(--dmh-extra-accent)}',
      '@keyframes dmh-particles{0%{background-position:0 0,0 0,0 0,0 0,0 0,0 0,0 0}100%{background-position:82px 0,67px 0,178px 0,113px 0,149px 0,181px 0,0 0}}',
      '.dmh-slider-wrap{display:flex;flex-direction:column;gap:7px;padding-top:3px;--dmh-track-tint:var(--dmh-stop-medium);--dmh-track-bg:linear-gradient(90deg,color-mix(in srgb,var(--dsw-alias-state-business-primary) 34%,transparent),color-mix(in srgb,var(--dsw-alias-label-on-color) 16%,transparent));--dmh-star-hi:color-mix(in srgb,var(--dsw-alias-label-on-color) 84%,transparent);--dmh-star-lo:color-mix(in srgb,var(--dsw-alias-label-on-color) 48%,transparent)}',
      // Full-width neutral groove; 5 evenly spaced stops hug the left and right pill endcaps (inset 5px inside padding box).
      '.dmh-slider-track{position:relative;box-sizing:border-box;width:100%;height:12px;margin-inline:0;border-radius:999px;background-color:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,var(--dsw-alias-bg-layer-1));border:1px solid var(--dsw-alias-border-l2);box-shadow:inset 0 1px 2px color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent);cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none;transition:border-color 180ms ease,box-shadow 180ms ease}',
      '.dmh-slider-track[data-stop="low"]{--dmh-track-tint:var(--dmh-stop-low)}',
      '.dmh-slider-track[data-stop="medium"]{--dmh-track-tint:var(--dmh-stop-medium)}',
      '.dmh-slider-track[data-stop="high"]{--dmh-track-tint:var(--dmh-stop-high)}',
      '.dmh-slider-track[data-stop="max"]{--dmh-track-tint:var(--dmh-stop-max)}',
      '.dmh-slider-track[data-stop="ultra"]{--dmh-track-tint:var(--dmh-stop-ultra)}',
      '.dmh-slider-track::after{content:"";position:absolute;inset:-6px 0}',
      '.dmh-slider-track::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background-color:var(--dmh-track-tint,var(--dmh-stop-medium));background-image:radial-gradient(2.2px 2.2px at 8px 3px,var(--dmh-star-hi) 0%,var(--dmh-star-lo) 55%,transparent 100%),radial-gradient(1.8px 1.8px at 22px 8px,var(--dmh-star-hi) 0%,transparent 100%),radial-gradient(2.5px 2.5px at 44px 5px,var(--dmh-star-hi) 0%,var(--dmh-star-lo) 50%,transparent 100%),radial-gradient(1.6px 1.6px at 66px 2px,var(--dmh-star-lo) 0%,transparent 100%),radial-gradient(2.2px 2.2px at 95px 7px,var(--dmh-star-hi) 0%,var(--dmh-star-lo) 55%,transparent 100%),radial-gradient(1.9px 1.9px at 132px 4px,var(--dmh-star-hi) 0%,transparent 100%),var(--dmh-track-bg);background-size:41px 100%,67px 100%,89px 100%,113px 100%,149px 100%,181px 100%,100% 100%;background-repeat:repeat-x,repeat-x,repeat-x,repeat-x,repeat-x,repeat-x,no-repeat;animation:dmh-particles 3.2s linear infinite;clip-path:inset(0 calc(5px + (1 - var(--dmh-ratio,0)) * (100% - 10px)) 0 0);transition:clip-path 240ms cubic-bezier(.22,1,.36,1),background-color 140ms ease}',
      '.dmh-slider-track[data-fill="0"]::before{clip-path:inset(0 100% 0 0);animation:none}',
      '.dmh-slider-track:hover:not([aria-disabled="true"]){border-color:var(--dsw-alias-border-l3)}',
      '.dmh-slider-track[aria-disabled="true"]{cursor:not-allowed;opacity:.52}',
      '.dmh-slider-track[data-dragging="true"]::before{transition:background-color 120ms ease;animation-duration:1.6s}',
      '.dmh-slider-track[data-dragging="true"] .dmh-slider-thumb{transition:background-color 120ms ease,box-shadow 120ms ease,transform 120ms ease}',
      '.dmh-slider-ticks{position:absolute;inset:0 5px;pointer-events:none}',
      '.dmh-slider-tick{position:absolute;top:50%;width:5px;height:5px;margin:-2.5px 0 0 -2.5px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-secondary) 50%,transparent);opacity:.65;transition:transform 180ms ease,background-color 180ms ease,opacity 180ms ease}',
      '.dmh-slider-tick[data-supported="true"]{width:7px;height:7px;margin:-3.5px 0 0 -3.5px;background:var(--dsw-alias-label-primary);box-shadow:0 0 0 1.5px var(--dsw-alias-bg-layer-1);opacity:.95}',
      '.dmh-slider-tick[data-active="true"]{background:var(--dsw-alias-label-on-color);transform:scale(1.15);opacity:1}',
      '.dmh-slider-thumb-area{position:absolute;inset:0 5px;pointer-events:none}',
      // Stop-colored thumb body with crisp light/dark separator and neutral outer contrast ring.
      '.dmh-slider-thumb{position:absolute;top:50%;width:15px;height:15px;margin:-7.5px 0 0 -7.5px;border-radius:999px;--dmh-thumb-tint:var(--dmh-stop-medium);background:var(--dsw-alias-label-secondary);border:2px solid var(--dsw-alias-bg-layer-1);box-sizing:border-box;box-shadow:0 0 0 1.5px var(--dsw-alias-label-primary),0 2px 6px color-mix(in srgb,var(--dsw-alias-label-primary) 24%,transparent);transition:left 240ms cubic-bezier(.22,1,.36,1),background-color 160ms ease,box-shadow 160ms ease,transform 140ms ease}',
      '.dmh-slider-track[data-dragging="true"] .dmh-slider-thumb{transform:scale(1.14);box-shadow:0 0 0 1.5px var(--dsw-alias-label-primary),0 0 10px 2px color-mix(in srgb,var(--dmh-thumb-tint) 65%,transparent)}',
      '.dmh-slider-thumb[data-stop="low"]{--dmh-thumb-tint:var(--dmh-stop-low);background:var(--dmh-stop-low)}',
      '.dmh-slider-thumb[data-stop="medium"]{--dmh-thumb-tint:var(--dmh-stop-medium);background:var(--dmh-stop-medium)}',
      '.dmh-slider-thumb[data-stop="high"]{--dmh-thumb-tint:var(--dmh-stop-high);background:var(--dmh-stop-high)}',
      '.dmh-slider-thumb[data-stop="max"]{--dmh-thumb-tint:var(--dmh-stop-max);background:var(--dmh-stop-max)}',
      '.dmh-slider-thumb[data-stop="ultra"]{--dmh-thumb-tint:var(--dmh-stop-ultra);background:var(--dmh-stop-ultra)}',
      '.dmh-effort-extras{display:flex;align-items:center;gap:5px;padding:2px;overflow-x:auto;scrollbar-width:thin;white-space:nowrap}',
      '.dmh-effort-extras>*{flex:none}',
      '.dmh-effort-extras .dmh-extra-btn{padding:2px 8px}',
      '.dmh-footer .dmh-effort{gap:4px;min-width:0}',
      '.dmh-footer .dmh-effort-value{min-width:0;max-width:60%;overflow-wrap:anywhere}',
      '.dmh-effort-extras-label{font-size:11px;color:var(--dsw-alias-label-tertiary)}',
      '.dmh-extra-btn{--dmh-extra-tint:var(--dmh-extra-accent);box-sizing:border-box;display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border:1px solid color-mix(in srgb,var(--dmh-extra-tint) 38%,var(--dsw-alias-border-l2));border-radius:999px;background:linear-gradient(135deg,color-mix(in srgb,var(--dmh-extra-tint) 13%,var(--dsw-alias-bg-layer-1)),color-mix(in srgb,var(--dmh-extra-tint) 5%,var(--dsw-alias-bg-layer-2)));color:var(--dsw-alias-label-primary);font:inherit;font-size:11px;font-weight:500;line-height:16px;cursor:pointer;transition:background 180ms ease,border-color 180ms ease,box-shadow 180ms ease,color 180ms ease}',
      '.dmh-extra-btn[data-extra="off"]{--dmh-extra-tint:var(--dmh-extra-off)}',
      '.dmh-extra-btn[data-extra="peak"]{--dmh-extra-tint:var(--dmh-extra-peak)}',
      '.dmh-extra-btn[data-extra="accent"]{--dmh-extra-tint:var(--dmh-extra-accent)}',
      '.dmh-extra-btn:hover:not(:disabled){border-color:color-mix(in srgb,var(--dmh-extra-tint) 58%,var(--dsw-alias-border-l2));background:linear-gradient(135deg,color-mix(in srgb,var(--dmh-extra-tint) 20%,var(--dsw-alias-bg-layer-1)),color-mix(in srgb,var(--dmh-extra-tint) 10%,var(--dsw-alias-bg-layer-2)))}',
      '.dmh-extra-btn[aria-pressed="true"]{border-color:color-mix(in srgb,var(--dmh-extra-tint) 78%,var(--dsw-alias-border-l3));background:linear-gradient(135deg,color-mix(in srgb,var(--dmh-extra-tint) 26%,var(--dsw-alias-bg-layer-1)),color-mix(in srgb,var(--dmh-extra-tint) 13%,var(--dsw-alias-bg-layer-2)));color:var(--dsw-alias-label-primary);font-weight:600;box-shadow:0 1px 4px color-mix(in srgb,var(--dmh-extra-tint) 24%,transparent)}',
      '.dmh-extra-btn:disabled{color:var(--dsw-alias-label-dimmed);border-style:dashed;opacity:.48;cursor:not-allowed}',
      '.dmh-extra-dot{width:7px;height:7px;border-radius:999px;flex:none;background:var(--dmh-extra-tint);box-shadow:0 0 0 2px color-mix(in srgb,var(--dmh-extra-tint) 18%,transparent)}',
      '.dmh-effort-disabled-note{font-size:12px;line-height:17px;color:var(--dsw-alias-label-tertiary)}',
      '.dmh-model-id,.dmh-model-desc,.dmh-model-active-tag,.dmh-provider-sub:not(.dmh-provider-err){display:none}',
      '.dmh-provider,.dmh-model{min-height:28px;justify-content:center}.dmh-model{justify-content:space-between}',
      '.dmh-model:disabled{cursor:progress}.dmh-model-marks:empty{display:none}',
      '.dmh-submit-err{flex:none;margin:0;font-size:12px;line-height:17px;color:var(--dsw-alias-state-error-primary)}',
      '.dmh-price-editor{display:flex;flex-direction:column;flex:1 1 0;min-height:0;overflow:hidden}',
      '.dmh-price-body{display:flex;flex-direction:column;gap:8px;flex:1 1 0;min-height:0;overflow-y:auto;padding:8px 10px;scrollbar-width:thin;scrollbar-color:var(--dsw-alias-scrollbar-bg-l2) transparent}',
      '.dmh-price-field{display:flex;flex-direction:column;gap:3px;min-width:0}',
      '.dmh-price-head-row{display:flex;align-items:center;justify-content:space-between;gap:6px;min-width:0}',
      '.dmh-price-label{font-size:11px;font-weight:600;line-height:15px;color:var(--dsw-alias-label-secondary)}',
      '.dmh-price-badge{padding:1px 6px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,var(--dmh-surface-subtle));color:var(--dsw-alias-label-tertiary);font-size:10px;font-weight:500;line-height:14px;white-space:nowrap}',
      '.dmh-price-badge[data-custom="true"]{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 16%,transparent);color:var(--dsw-alias-state-business-primary);font-weight:600}',
      '.dmh-price-select{box-sizing:border-box;width:100%;min-width:0;height:26px;padding:0 6px;border:1px solid var(--dsw-alias-border-l2);border-radius:7px;background:var(--dmh-surface-subtle);color:var(--dsw-alias-label-primary);font:inherit;font-size:11.5px;line-height:18px}',
      '.dmh-price-select option,.dmh-price-select optgroup{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}',
      '.dmh-price-select:focus-visible,.dmh-price-input:focus-visible,.dmh-price-check:focus-visible{outline:2px solid var(--dsw-alias-border-l3);outline-offset:1px}',
      '.dmh-price-row-split{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0}',
      '.dmh-price-check-label{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:500;line-height:16px;color:var(--dsw-alias-label-secondary);cursor:pointer;user-select:none}',
      '.dmh-price-check{margin:0;accent-color:var(--dsw-alias-state-business-primary)}',
      '.dmh-price-band{display:flex;flex-direction:column;gap:5px;padding:7px 8px;border:1px solid var(--dmh-border-subtle);border-radius:9px;background:var(--dmh-surface-subtle)}',
      '.dmh-price-band-title{font-size:10.5px;font-weight:600;line-height:14px;color:var(--dsw-alias-label-secondary)}',
      '.dmh-price-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}',
      '.dmh-price-input-group{display:flex;flex-direction:column;gap:2px;min-width:0}',
      '.dmh-price-input-label{font-size:10px;line-height:13px;color:var(--dsw-alias-label-tertiary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.dmh-price-input{box-sizing:border-box;width:100%;min-width:0;height:25px;padding:0 6px;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:11.5px;line-height:16px;font-variant-numeric:tabular-nums}',
      '.dmh-price-err{margin:0;font-size:11px;line-height:15px;color:var(--dsw-alias-state-error-primary)}',
      '.dmh-price-footer{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border-top:1px solid var(--dmh-border-subtle);background:var(--dmh-surface-subtle);flex:none}',
      '.dmh-price-footer-right{display:flex;align-items:center;gap:6px;margin-left:auto}',
      '@media (prefers-reduced-motion:reduce){.dmh-slider-track::before,.dmh-slider-thumb,.dmh-slider-tick,.dmh-extra-btn,.dmh-effort-value,.dmh-usage-bar,.dmh-usage-toggle{transition:none;animation:none}}',
      '@media (max-width:360px){.dmh-header-current,.dmh-provider-count,.dmh-model-active-tag{display:none}.dmh-main{padding-inline:4px}.dmh-quota-row-top{flex-wrap:wrap;gap:2px}}',
    ].join('\n')

    function formatTemplate(template, vars) {
      if (typeof template !== 'string') return ''
      return template.replace(/\{(\w+)\}/g, (_, key) => (vars && vars[key] != null ? String(vars[key]) : ''))
    }

    function clamp01(value) {
      if (!Number.isFinite(value)) return 0
      return Math.min(1, Math.max(0, value))
    }

    function formatDecimalTwoPlaces(raw) {
      if (typeof raw !== 'string') return null
      const trimmed = raw.trim()
      const match = /^([+-])?(?:(\d+)(?:\.(\d*))?|\.(\d+))(?:[eE]([+-]?\d+))?$/.exec(trimmed)
      if (!match) return null
      const neg = match[1] === '-'
      const intPart = match[2] || ''
      const fracPart = match[3] ?? match[4] ?? ''
      const sciExp = match[5] ? parseInt(match[5], 10) : 0
      if (!Number.isSafeInteger(sciExp) || Math.abs(sciExp) > 1000) return null

      let digits = intPart + fracPart
      let decPos = intPart.length + sciExp
      if (decPos <= 0) {
        digits = '0'.repeat(1 - decPos) + digits
        decPos = 1
      }
      const needLen = decPos + 3
      if (digits.length < needLen) {
        digits = digits + '0'.repeat(needLen - digits.length)
      }
      const keepLen = decPos + 2
      const arr = digits.slice(0, keepLen).split('').map(ch => ch.charCodeAt(0) - 48)
      const roundDigit = digits.charCodeAt(keepLen) - 48
      if (roundDigit >= 5) {
        let carry = 1
        for (let i = arr.length - 1; i >= 0 && carry > 0; i -= 1) {
          const sum = arr[i] + carry
          arr[i] = sum % 10
          carry = sum >= 10 ? 1 : 0
        }
        if (carry > 0) {
          arr.unshift(1)
          decPos += 1
        }
      }
      const joined = arr.map(n => String(n)).join('')
      const rawInt = joined.slice(0, decPos).replace(/^0+(?=\d)/, '') || '0'
      const fracStr = joined.slice(decPos, decPos + 2).padEnd(2, '0')
      const allZero = /^0+$/.test(rawInt) && fracStr === '00'
      return `${neg && !allZero ? '-' : ''}${rawInt}.${fracStr}`
    }

    function extraEffortTone(id) {
      if (id === 'off') return 'off'
      if (typeof id === 'string' && /high|max|ultra|deep|full|peak/i.test(id)) return 'peak'
      return 'accent'
    }

    function formatPercent(value, locale) {
      if (!Number.isFinite(value)) return ''
      const rounded = Math.round(value * 10) / 10
      try {
        return rounded.toLocaleString(locale || undefined, { maximumFractionDigits: 1 })
      } catch {
        return String(rounded)
      }
    }

    function formatResetTime(resetsAtSeconds, locale) {
      if (!Number.isSafeInteger(resetsAtSeconds) || resetsAtSeconds <= 0) return null
      try {
        return new Date(resetsAtSeconds * 1000).toLocaleString(locale || undefined, {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      } catch {
        return new Date(resetsAtSeconds * 1000).toLocaleString()
      }
    }

    function buildClientContext(activeLocale) {
      const locale = typeof activeLocale === 'string' && activeLocale.trim()
        ? activeLocale.trim()
        : (typeof document !== 'undefined' && document.documentElement?.lang ? document.documentElement.lang : 'en')
      return {
        version: CLIENT_VERSION,
        locale,
        timezoneOffsetSeconds: -new Date().getTimezoneOffset() * 60,
      }
    }

    function isValidWindow(win, nowMs) {
      if (!win || typeof win !== 'object') return false
      if (!Number.isFinite(win.usedPercent) || win.usedPercent < 0 || win.usedPercent > 100) return false
      if (!Number.isFinite(win.windowSeconds) || win.windowSeconds <= 0) return false
      if (win.resetsAt !== null && win.resetsAt !== undefined) {
        if (!Number.isSafeInteger(win.resetsAt) || win.resetsAt <= 0) return false
        if (win.resetsAt * 1000 <= nowMs) return false
      }
      return true
    }

    function isExplicitMonthlyWindow(win) {
      if (!win || typeof win !== 'object') return false
      if (win.windowSeconds === FIVE_HOURS_SEC || win.windowSeconds === ONE_WEEK_SEC) return false
      if (!Number.isFinite(win.windowSeconds) || win.windowSeconds <= 0) return false
      const label = typeof win.label === 'string' ? win.label : ''
      return /\bmonthly\b/i.test(label) || /月度|每月/.test(label)
    }

    function selectSingleWindow(windows, predicate, nowMs) {
      if (!Array.isArray(windows)) return null
      const matched = windows.filter(win => predicate(win))
      if (matched.length === 0) return null
      if (matched.length > 1) {
        const first = matched[0]
        const conflicts = matched.some(item =>
          item.usedPercent !== first.usedPercent ||
          item.windowSeconds !== first.windowSeconds ||
          (item.resetsAt ?? null) !== (first.resetsAt ?? null)
        )
        if (conflicts) return null
      }
      const candidate = matched[0]
      return isValidWindow(candidate, nowMs) ? candidate : null
    }

    function extractQuotaView(quota, expectedProviderId, nowMs) {
      const now = Number.isFinite(nowMs) ? nowMs : Date.now()
      if (!quota || typeof quota !== 'object' || quota.providerId !== expectedProviderId) {
        return { fiveHour: null, weekly: null, monthly: null, credits: null, balances: [] }
      }
      const windows = Array.isArray(quota.windows) ? quota.windows : []
      const fiveHour = selectSingleWindow(windows, w => w?.windowSeconds === FIVE_HOURS_SEC, now)
      const weekly = selectSingleWindow(windows, w => w?.windowSeconds === ONE_WEEK_SEC, now)
      const monthly = selectSingleWindow(windows, isExplicitMonthlyWindow, now)

      let credits = null
      if (quota.credits && typeof quota.credits === 'object') {
        if (quota.credits.unlimited === true) {
          credits = { unlimited: true, balance: null }
        } else if (typeof quota.credits.balance === 'string' && quota.credits.balance.trim() !== '') {
          credits = { unlimited: false, balance: quota.credits.balance.trim() }
        }
      }

      const balances = Array.isArray(quota.balances)
        ? quota.balances.filter(item =>
          item &&
          (item.kind === 'normal' || item.kind === 'bonus') &&
          typeof item.currency === 'string' && item.currency.trim() !== '' &&
          typeof item.balance === 'string' && formatDecimalTwoPlaces(item.balance) !== null
        )
        : []

      const extraWindows = windows.filter(w => w && w.extra === true && isValidWindow(w, now))

      return { fiveHour, weekly, monthly, extraWindows, credits, balances }
    }

    function normalizeCodexUsage(usageValue) {
      if (!usageValue || typeof usageValue !== 'object') return null
      const rateLimits = Array.isArray(usageValue.rateLimits) ? usageValue.rateLimits : []
      const codexPool = rateLimits.find(limit => limit && limit.id === 'codex')
      const windows = []
      if (codexPool && Array.isArray(codexPool.windows)) {
        const label = typeof codexPool.name === 'string' && codexPool.name.trim()
          ? codexPool.name
          : codexPool.id
        for (const w of codexPool.windows) {
          if (!w || typeof w !== 'object') continue
          windows.push({
            label,
            usedPercent: w.usedPercent,
            windowSeconds: w.windowSeconds,
            resetsAt: Number.isSafeInteger(w.resetsAt) && w.resetsAt > 0 ? w.resetsAt : null,
          })
        }
      }

      let credits = null
      if (usageValue.credits && typeof usageValue.credits === 'object') {
        if (usageValue.credits.unlimited === true) {
          credits = { unlimited: true, balance: null }
        } else if (usageValue.credits.balance !== null && usageValue.credits.balance !== undefined) {
          const raw = String(usageValue.credits.balance).trim()
          if (raw !== '') credits = { unlimited: false, balance: raw }
        }
      }

      return {
        providerId: 'openai-codex',
        windows,
        credits,
        balances: [],
      }
    }

    function agyModelFamily(modelId) {
      if (typeof modelId !== 'string' || !modelId.trim()) return 'google'
      const id = modelId.trim().toLowerCase()
      if (id.includes('argon') || id === 'gemini-pro-orchestrator-g1-pro') return 'argon'
      if (id.startsWith('claude-') || id.includes('claude')) return 'anthropic'
      if (id.startsWith('gpt-') || id.startsWith('openai/') || id.includes('gpt-oss')) return 'openai'
      return 'google'
    }

    const ONE_MONTH_SEC = 2592000

    function parseFutureResetSec(resetVal, nowMs) {
      if (typeof resetVal === 'number' && Number.isFinite(resetVal) && resetVal > 0) {
        const sec = Math.floor(resetVal < 1e12 ? resetVal : resetVal / 1000)
        return sec * 1000 > nowMs ? sec : null
      }
      return parseAgyResetSec(resetVal, nowMs)
    }

    function parseAgyResetSec(resetTime, nowMs) {
      if (typeof resetTime !== 'string' || !resetTime.trim()) return null
      const ms = Date.parse(resetTime)
      if (!Number.isFinite(ms) || ms <= 86400000 || ms <= nowMs) return null
      return Math.floor(ms / 1000)
    }

    function isAgyProvider(providerId) {
      return providerId === 'antigravity' || providerId === 'agy-link'
    }

    function normalizeAgyStatus(status, nowMs, providerId = 'antigravity') {
      if (!status || typeof status !== 'object') return null
      if (status.authMode === 'gemini_api_key' || status.dormantReason) return null
      const pool = status.pool
      const accounts = Array.isArray(pool?.accounts) ? pool.accounts.filter(a => a && typeof a === 'object') : []
      if (accounts.length === 0) return null
      const now = Number.isFinite(nowMs) ? nowMs : Date.now()
      const familyLabels = { google: 'Gemini', argon: 'Argon', anthropic: 'Claude', openai: 'GPT-OSS' }

      const pickAccountForFamily = fam => {
        const rawId = pool?.resolvedActiveAccountIds?.[fam] ??
          (fam === 'google'
            ? (pool?.activeAccountId ?? pool?.lastActiveAccountId ?? pool?.activeAccountIds?.google ?? pool?.primaryAccountId)
            : pool?.activeAccountIds?.[fam])
        const byId = typeof rawId === 'string' && rawId ? accounts.find(a => a.id === rawId) : null
        if (byId && byId.enabled !== false && byId.authRequired !== true) return byId
        return accounts.find(a => a.enabled !== false && a.authRequired !== true && a.quotas?.[fam]) ??
          accounts.find(a => a.enabled !== false && a.authRequired !== true) ??
          accounts[0]
      }

      const families = {}
      for (const fam of ['google', 'argon', 'anthropic', 'openai']) {
        const acc = pickAccountForFamily(fam)
        if (!acc) continue
        const sharesGoogle = fam === 'argon' &&
          typeof acc.quotas?.google?.description === 'string' &&
          acc.quotas.google.description.toLowerCase().includes('argon')
        const bucket = sharesGoogle ? (acc.quotas?.google ?? acc.quotas?.argon) : acc.quotas?.[fam]
        const windows = []
        if (bucket && typeof bucket === 'object') {
          if (typeof bucket.remainingFraction === 'number' && Number.isFinite(bucket.remainingFraction) &&
              bucket.remainingFraction >= 0 && bucket.remainingFraction <= 1) {
            windows.push({
              label: familyLabels[fam],
              usedPercent: Math.round((1 - bucket.remainingFraction) * 1000) / 10,
              windowSeconds: FIVE_HOURS_SEC,
              resetsAt: parseAgyResetSec(bucket.resetTime, now),
            })
          }
          if (typeof bucket.weeklyFraction === 'number' && Number.isFinite(bucket.weeklyFraction) &&
              bucket.weeklyFraction >= 0 && bucket.weeklyFraction <= 1) {
            windows.push({
              label: familyLabels[fam],
              usedPercent: Math.round((1 - bucket.weeklyFraction) * 1000) / 10,
              windowSeconds: ONE_WEEK_SEC,
              resetsAt: parseAgyResetSec(bucket.weeklyResetTime, now),
            })
          }
        }
        const credits = typeof acc.aiCreditsBalance === 'number' && Number.isFinite(acc.aiCreditsBalance) && acc.aiCreditsBalance >= 0
          ? { unlimited: false, balance: String(acc.aiCreditsBalance) }
          : null
        if (windows.length === 0 && credits === null) continue
        const accountLabel = typeof acc.alias === 'string' && acc.alias.trim()
          ? acc.alias.trim()
          : (typeof acc.email === 'string' && acc.email.trim() ? acc.email.trim() : null)
        families[fam] = {
          windows,
          credits,
          familyLabel: familyLabels[fam],
          accountLabel,
        }
      }

      const def = families.google ?? Object.values(families)[0]
      if (!def) return null
      return {
        providerId,
        windows: def.windows,
        credits: def.credits,
        balances: [],
        familyLabel: def.familyLabel,
        accountLabel: def.accountLabel,
        families,
      }
    }

    function resolveQuotaStateForModel(quotaState, modelId) {
      if (!quotaState?.data || !isAgyProvider(quotaState.providerId) || !quotaState.data.families) {
        return quotaState
      }
      const fam = agyModelFamily(modelId)
      const entry = quotaState.data.families[fam] ?? quotaState.data.families.google
      if (!entry) return quotaState
      return {
        ...quotaState,
        data: {
          ...quotaState.data,
          windows: entry.windows,
          credits: entry.credits,
          familyLabel: entry.familyLabel,
          accountLabel: entry.accountLabel,
        },
      }
    }

    const CHANNEL_PACK_PROVIDER_MAP = Object.freeze({
      'llm-lobsterai': 'lobsterai',
      'llm-qoder': 'qoder',
      'llm-qodercn': 'qodercn',
      'llm-trae': 'trae',
      'llm-cline': 'cline',
      'llm-loomy': 'loomy',
      'llm-raccoon': 'raccoon',
      'llm-minimax': 'minimax',
      'llm-zcode': 'zcode',
      'llm-gemini': 'gemini',
    })
    const WORKBUDDY_PROVIDER_IDS = new Set(['workbuddy', 'workbuddy-global', 'workbuddy-ai'])
    const HUB_QUOTA_PROVIDER_IDS = new Set([
      'deepseek-account', 'opencode-go', 'anthropic', 'deepseek', 'stepfun',
      'github-copilot', 'openrouter', 'moonshotai', 'moonshotai-cn',
      'kimi-coding', 'minimax', 'minimax-cn', 'zai', 'zai-coding-cn',
      'qwen-token-plan-cn', 'siliconflow', 'commandcode', 'tokendance', 'xai',
    ])

    function resolveWorkBuddyVariantKey(doc, providerId) {
      if (doc?.variants?.[providerId]) return providerId
      if (providerId === 'workbuddy-ai' && doc?.variants?.['workbuddy-global']) return 'workbuddy-global'
      return providerId
    }

    function normalizeWorkBuddyStatus(doc, providerId) {
      const variantKey = resolveWorkBuddyVariantKey(doc, providerId)
      const variant = doc?.variants?.[variantKey]
      if (!variant || typeof variant !== 'object' || variant.auth?.state !== 'signed-in') return null
      const rawCredits = variant.credits
      if (!rawCredits || typeof rawCredits !== 'object') return null
      const windows = []
      let sumRemain = 0
      let hasAccountRows = false
      if (Array.isArray(rawCredits.accounts)) {
        for (const item of rawCredits.accounts) {
          if (!item || typeof item !== 'object') continue
          const size = Number(item.size)
          const remain = Number(item.remain)
          if (Number.isFinite(remain) && remain >= 0) {
            sumRemain += remain
            hasAccountRows = true
          }
          if (!Number.isFinite(size) || size <= 0 || !Number.isFinite(remain) || remain < 0) continue
          const pctRemain = Math.max(0, Math.min(100, (remain / size) * 100))
          windows.push({
            label: typeof item.packageName === 'string' && item.packageName.trim() ? item.packageName.trim() : '积分包',
            usedPercent: Math.round((100 - pctRemain) * 10) / 10,
            windowSeconds: 2592000,
            resetsAt: null,
            extra: true,
          })
        }
      }
      let credits = null
      if (rawCredits.unlimited === true) {
        credits = { unlimited: true, balance: null }
      } else if (typeof rawCredits.total === 'number' && Number.isFinite(rawCredits.total) && rawCredits.total >= 0) {
        credits = { unlimited: false, balance: String(rawCredits.total) }
      } else if (hasAccountRows) {
        credits = { unlimited: false, balance: String(Math.round(sumRemain * 100) / 100) }
      }
      if (!credits && windows.length === 0) return null
      const activeAcc = Array.isArray(variant.accounts) ? variant.accounts.find(a => a?.active) ?? variant.accounts[0] : null
      const accountLabel = typeof variant.auth?.nickname === 'string' && variant.auth.nickname.trim()
        ? variant.auth.nickname.trim()
        : (typeof activeAcc?.nickname === 'string' && activeAcc.nickname.trim()
          ? activeAcc.nickname.trim()
          : (typeof activeAcc?.uidShort === 'string' && activeAcc.uidShort.trim() ? activeAcc.uidShort.trim() : null))
      const familyLabel = typeof rawCredits.plan === 'string' && rawCredits.plan.trim() ? rawCredits.plan.trim() : null
      return {
        providerId,
        windows,
        credits,
        balances: [],
        ...(familyLabel ? { familyLabel } : {}),
        ...(accountLabel ? { accountLabel } : {}),
      }
    }

    function normalizeChannelPackQuota(providerId, channelId, accountsRes, balancesRes, clineQuotaRes, nowMs) {
      const now = Number.isFinite(nowMs) ? nowMs : Date.now()
      const acctList = Array.isArray(accountsRes?.value?.accounts) ? accountsRes.value.accounts : []
      const balList = Array.isArray(balancesRes?.value?.accounts) ? balancesRes.value.accounts : []
      const acctById = new Map(acctList.filter(a => a && typeof a.id === 'string').map(a => [a.id, a]))
      const enabledRows = balList.filter(row => {
        if (!row || !row.balance || typeof row.balance !== 'object') return false
        const meta = acctById.get(row.accountId)
        return !meta || meta.enabled !== false
      })
      const picked = enabledRows.find(row => acctById.get(row.accountId)?.active === true) ?? enabledRows[0] ?? null
      const windows = []
      const balances = []
      let credits = null

      if (picked) {
        const bal = picked.balance
        const pkgs = Array.isArray(bal.packages) ? bal.packages : []
        if (channelId === 'gemini') {
          for (const pkg of pkgs) {
            if (!pkg || typeof pkg.remaining !== 'number' || !Number.isFinite(pkg.remaining)) continue
            const is5h = typeof pkg.name === 'string' && pkg.name.includes('5')
            const isWeek = typeof pkg.name === 'string' && pkg.name.includes('周')
            if (!is5h && !isWeek) continue
            const pct = Math.max(0, Math.min(100, pkg.remaining))
            windows.push({
              label: pkg.name,
              usedPercent: Math.round((100 - pct) * 10) / 10,
              windowSeconds: is5h ? FIVE_HOURS_SEC : ONE_WEEK_SEC,
              resetsAt: parseAgyResetSec(pkg.cycleEndTime, now),
            })
          }
        } else {
          for (const pkg of pkgs) {
            if (!pkg || typeof pkg.total !== 'number' || !Number.isFinite(pkg.total) || pkg.total <= 0) continue
            if (typeof pkg.remaining !== 'number' || !Number.isFinite(pkg.remaining) || pkg.remaining < 0) continue
            const pctRemain = Math.max(0, Math.min(100, (pkg.remaining / pkg.total) * 100))
            windows.push({
              label: typeof pkg.name === 'string' && pkg.name.trim() ? pkg.name.trim() : channelId,
              usedPercent: Math.round((100 - pctRemain) * 10) / 10,
              windowSeconds: 2592000,
              resetsAt: parseAgyResetSec(pkg.expiredTime || pkg.cycleEndTime, now),
              extra: true,
            })
          }
          const currencyUnit = pkgs.find(p => p?.unit === 'USD' || p?.unit === 'CNY')?.unit
          if (currencyUnit && typeof bal.total === 'number' && Number.isFinite(bal.total) && bal.total >= 0) {
            balances.push({ kind: 'normal', currency: currencyUnit, balance: String(bal.total) })
          } else if (typeof bal.total === 'number' && Number.isFinite(bal.total) && bal.total >= 0 && pkgs[0]?.unit !== 'token') {
            credits = { unlimited: false, balance: String(bal.total) }
          }
        }
      }

      if (channelId === 'cline' && clineQuotaRes?.ok === true && Array.isArray(clineQuotaRes.value?.accounts)) {
        const targetId = picked?.accountId
        const clineAcc = (targetId ? clineQuotaRes.value.accounts.find(a => a?.accountId === targetId && a.ok) : null) ??
          clineQuotaRes.value.accounts.find(a => a?.ok && Array.isArray(a.windows) && a.windows.length > 0)
        if (clineAcc) {
          for (const w of clineAcc.windows) {
            if (!w || typeof w.percentUsed !== 'number' || !Number.isFinite(w.percentUsed)) continue
            const clampedUsed = Math.max(0, Math.min(100, Math.round(w.percentUsed * 10) / 10))
            windows.push({
              label: typeof w.type === 'string' && w.type.trim() ? w.type.trim() : 'Cline 配额',
              usedPercent: clampedUsed,
              windowSeconds: 2592000,
              resetsAt: parseAgyResetSec(w.resetsAt, now),
              extra: true,
            })
          }
        }
      }

      if (windows.length === 0 && credits === null && balances.length === 0) return null
      const meta = picked ? acctById.get(picked.accountId) : null
      const accountLabel = typeof picked?.nickname === 'string' && picked.nickname.trim()
        ? picked.nickname.trim()
        : (typeof meta?.nickname === 'string' && meta.nickname.trim() ? meta.nickname.trim() : null)
      return {
        providerId,
        windows,
        credits,
        balances,
        ...(accountLabel ? { accountLabel } : {}),
      }
    }

    function classifyGenericWindow(label, rawKind, windowSecondsHint) {
      const text = typeof label === 'string' ? label : ''
      if (rawKind === 'session' || windowSecondsHint === FIVE_HOURS_SEC || /\b5\s*h\b|5\s*小时|five[-_ ]?hour/i.test(text)) {
        return { windowSeconds: FIVE_HOURS_SEC, extra: false }
      }
      if (rawKind === 'weekly' || windowSecondsHint === ONE_WEEK_SEC || /\bweekly\b|周额度|本周|每周/i.test(text)) {
        return { windowSeconds: ONE_WEEK_SEC, extra: false }
      }
      if (rawKind === 'monthly' || /\bmonthly\b|月度|每月/.test(text)) {
        return { windowSeconds: ONE_MONTH_SEC, extra: false, explicitMonthly: true }
      }
      return { windowSeconds: Number.isSafeInteger(windowSecondsHint) && windowSecondsHint > 0 ? windowSecondsHint : ONE_MONTH_SEC, extra: true }
    }

    function normalizeUsageStatsQuota(providerId, providerQuotasDoc, accountQuotasDoc, nowMs) {
      const now = Number.isFinite(nowMs) ? nowMs : Date.now()
      const windows = []
      const balances = []
      let credits = null

      const pRows = Array.isArray(providerQuotasDoc?.quotas) ? providerQuotasDoc.quotas : []
      const pRow = pRows.find(r => r && r.provider === providerId)
      if (pRow && Array.isArray(pRow.metrics)) {
        for (const metric of pRow.metrics) {
          if (!metric || typeof metric !== 'object') continue
          if (metric.kind === 'window' && typeof metric.remainingPercent === 'number' && Number.isFinite(metric.remainingPercent)) {
            const label = typeof metric.label === 'string' && metric.label.trim() ? metric.label.trim() : (pRow.name || providerId)
            const cls = classifyGenericWindow(label, null, null)
            const rem = Math.max(0, Math.min(100, metric.remainingPercent))
            windows.push({
              label: cls.explicitMonthly && !/\bmonthly\b|月度|每月/i.test(label) ? `${label} Monthly` : label,
              usedPercent: Math.round((100 - rem) * 10) / 10,
              windowSeconds: cls.windowSeconds,
              resetsAt: parseFutureResetSec(metric.resetAt, now),
              ...(cls.extra ? { extra: true } : {}),
            })
          } else if (metric.kind === 'amount' && typeof metric.remaining === 'number' && Number.isFinite(metric.remaining) && metric.remaining >= 0) {
            const cur = typeof metric.currency === 'string' ? metric.currency.trim().toUpperCase() : ''
            if (cur === 'CNY' || cur === 'USD') {
              balances.push({ kind: 'normal', currency: cur, balance: String(metric.remaining) })
            } else if (!credits) {
              credits = { unlimited: false, balance: String(metric.remaining) }
            }
          }
        }
      }

      const aRows = Array.isArray(accountQuotasDoc?.quotas) ? accountQuotasDoc.quotas : []
      const aRow = aRows.find(r => r && (r.provider === providerId || r.channel === providerId))
      let accountLabel = null
      if (aRow) {
        if (typeof aRow.account === 'string' && aRow.account.trim()) accountLabel = aRow.account.trim()
        for (const w of (Array.isArray(aRow.windows) ? aRow.windows : [])) {
          if (!w || typeof w !== 'object') continue
          const used = typeof w.usedPercent === 'number' && Number.isFinite(w.usedPercent)
            ? w.usedPercent
            : (typeof w.remainingPercent === 'number' && Number.isFinite(w.remainingPercent) ? 100 - w.remainingPercent : null)
          if (used === null) continue
          const label = typeof w.label === 'string' && w.label.trim() ? w.label.trim() : providerId
          const cls = classifyGenericWindow(label, w.kind, w.windowSeconds)
          windows.push({
            label,
            usedPercent: Math.max(0, Math.min(100, Math.round(used * 10) / 10)),
            windowSeconds: cls.windowSeconds,
            resetsAt: parseFutureResetSec(w.resetsAt ?? w.resetAt, now),
            ...(cls.extra ? { extra: true } : {}),
          })
        }
        if (!credits && aRow.credits && typeof aRow.credits === 'object') {
          if (aRow.credits.unlimited === true) credits = { unlimited: true, balance: null }
          else if (aRow.credits.balance !== undefined && aRow.credits.balance !== null && String(aRow.credits.balance).trim() !== '') {
            credits = { unlimited: false, balance: String(aRow.credits.balance).trim() }
          }
        }
        if (balances.length === 0 && Array.isArray(aRow.balances)) {
          for (const b of aRow.balances) {
            if (b && (b.currency === 'CNY' || b.currency === 'USD') && b.balance != null && formatDecimalTwoPlaces(String(b.balance)) !== null) {
              balances.push({ kind: b.kind === 'bonus' ? 'bonus' : 'normal', currency: b.currency, balance: String(b.balance) })
            }
          }
        }
      }

      if (windows.length === 0 && credits === null && balances.length === 0) return null
      return {
        providerId,
        windows,
        credits,
        balances,
        ...(accountLabel ? { accountLabel } : {}),
      }
    }

    function normalizeBillingQuota(providerId, subsDoc, balDoc, relayDoc, nowMs) {
      const now = Number.isFinite(nowMs) ? nowMs : Date.now()
      const windows = []
      const balances = []
      let credits = null
      let familyLabel = null

      const subRow = (Array.isArray(subsDoc?.quotas) ? subsDoc.quotas : []).find(
        r => r && r.provider === providerId && r.status === 'ok'
      )
      if (subRow) {
        if (typeof subRow.plan === 'string' && subRow.plan.trim()) familyLabel = subRow.plan.trim()
        for (const w of (Array.isArray(subRow.windows) ? subRow.windows : [])) {
          if (!w || typeof w.usedPercent !== 'number' || !Number.isFinite(w.usedPercent)) continue
          const label = w.kind === 'session' ? '5h'
            : w.kind === 'weekly' ? 'Weekly'
              : w.kind === 'monthly' ? 'Monthly'
                : (subRow.displayName || providerId)
          const cls = classifyGenericWindow(label, w.kind, null)
          windows.push({
            label,
            usedPercent: Math.max(0, Math.min(100, Math.round(w.usedPercent * 10) / 10)),
            windowSeconds: cls.windowSeconds,
            resetsAt: parseFutureResetSec(w.resetsAt, now),
            ...(cls.extra ? { extra: true } : {}),
          })
        }
      }

      const relayRow = (Array.isArray(relayDoc?.quotas) ? relayDoc.quotas : []).find(
        r => r && r.route === providerId && r.status === 'ok'
      )
      if (relayRow) {
        if (typeof relayRow.balance === 'number' && Number.isFinite(relayRow.balance) && relayRow.balance >= 0) {
          credits = { unlimited: false, balance: String(relayRow.balance) }
        }
        for (const w of (Array.isArray(relayRow.windows) ? relayRow.windows : [])) {
          if (!w || typeof w.usedPercent !== 'number' || !Number.isFinite(w.usedPercent)) continue
          const label = w.kind === 'session' ? '5h'
            : w.kind === 'weekly' ? 'Weekly'
              : w.kind === 'monthly' ? 'Monthly'
                : (relayRow.displayName || providerId)
          const cls = classifyGenericWindow(label, w.kind, null)
          windows.push({
            label,
            usedPercent: Math.max(0, Math.min(100, Math.round(w.usedPercent * 10) / 10)),
            windowSeconds: cls.windowSeconds,
            resetsAt: parseFutureResetSec(w.resetsAt, now),
            ...(cls.extra ? { extra: true } : {}),
          })
        }
      }

      const balRow = (Array.isArray(balDoc?.balances) ? balDoc.balances : []).find(
        r => r && !r.error && (r.sourceRoute === providerId || r.provider === providerId)
      )
      if (balRow) {
        if (!familyLabel && typeof balRow.plan === 'string' && balRow.plan.trim()) familyLabel = balRow.plan.trim()
        const cur = typeof balRow.currency === 'string' ? balRow.currency.trim().toUpperCase() : ''
        if ((cur === 'CNY' || cur === 'USD') && typeof balRow.totalBalance === 'number' && Number.isFinite(balRow.totalBalance)) {
          balances.push({ kind: 'normal', currency: cur, balance: String(balRow.totalBalance) })
        }
        if ((cur === 'CNY' || cur === 'USD') && typeof balRow.grantedBalance === 'number' && Number.isFinite(balRow.grantedBalance) && balRow.grantedBalance > 0) {
          balances.push({ kind: 'bonus', currency: cur, balance: String(balRow.grantedBalance) })
        }
        for (const other of (Array.isArray(balRow.otherBalances) ? balRow.otherBalances : [])) {
          const oCur = typeof other?.currency === 'string' ? other.currency.trim().toUpperCase() : ''
          if ((oCur === 'CNY' || oCur === 'USD') && typeof other.totalBalance === 'number' && Number.isFinite(other.totalBalance)) {
            balances.push({ kind: 'normal', currency: oCur, balance: String(other.totalBalance) })
          }
        }
        if (windows.length === 0) {
          for (const w of (Array.isArray(balRow.windows) ? balRow.windows : [])) {
            if (!w || typeof w.usedPercent !== 'number' || !Number.isFinite(w.usedPercent)) continue
            const cls = classifyGenericWindow(w.kind, w.kind, null)
            windows.push({
              label: w.kind === 'session' ? '5h' : w.kind === 'weekly' ? 'Weekly' : w.kind === 'monthly' ? 'Monthly' : (balRow.displayName || providerId),
              usedPercent: Math.max(0, Math.min(100, Math.round(w.usedPercent * 10) / 10)),
              windowSeconds: cls.windowSeconds,
              resetsAt: parseFutureResetSec(w.resetsAt, now),
              ...(cls.extra ? { extra: true } : {}),
            })
          }
        }
      }

      if (windows.length === 0 && credits === null && balances.length === 0) return null
      return {
        providerId,
        windows,
        credits,
        balances,
        ...(familyLabel ? { familyLabel } : {}),
      }
    }

    function hasQuotaSource(providerId) {
      return HUB_QUOTA_PROVIDER_IDS.has(providerId) ||
        providerId === 'openai-codex' ||
        isAgyProvider(providerId) ||
        WORKBUDDY_PROVIDER_IDS.has(providerId) ||
        Object.hasOwn(CHANNEL_PACK_PROVIDER_MAP, providerId)
    }

    function quotaErrorKey(code) {
      if (code === 'SIGNED_OUT') return 'quotaErrSignedOut'
      if (code === 'UNAVAILABLE') return 'quotaErrUnavailable'
      if (code === 'ABORTED') return 'quotaErrAborted'
      if (code === 'INVALID_INPUT') return 'quotaErrInvalid'
      return 'quotaErrUpstream'
    }

    function resolveCandidateEffort(model, currentSelection, providerId) {
      const efforts = Array.isArray(model?.reasoning?.efforts) ? model.reasoning.efforts : []
      if (efforts.length === 0) return undefined
      const supportedIds = new Set(efforts.map(item => item?.id).filter(id => typeof id === 'string' && id !== ''))
      if (
        currentSelection &&
        currentSelection.provider === providerId &&
        currentSelection.model === model.id &&
        typeof currentSelection.reasoningEffort === 'string' &&
        supportedIds.has(currentSelection.reasoningEffort)
      ) {
        return currentSelection.reasoningEffort
      }
      const def = model?.reasoning?.defaultEffort
      if (typeof def === 'string' && supportedIds.has(def)) {
        return def
      }
      return undefined
    }

    function findDraftSelection(groups, current) {
      const list = Array.isArray(groups) ? groups : []
      if (current && typeof current.provider === 'string' && typeof current.model === 'string') {
        const g = list.find(item => item.id === current.provider)
        const m = g?.models?.find(item => item.id === current.model)
        if (g && m) {
          return {
            providerId: g.id,
            modelId: m.id,
            effortId: resolveCandidateEffort(m, current, g.id),
          }
        }
      }
      const firstGroup = list.find(item => Array.isArray(item.models) && item.models.length > 0) ?? list[0]
      if (!firstGroup) {
        return { providerId: null, modelId: null, effortId: undefined }
      }
      const firstModel = firstGroup.models?.[0] ?? null
      return {
        providerId: firstGroup.id,
        modelId: firstModel ? firstModel.id : null,
        effortId: firstModel ? resolveCandidateEffort(firstModel, current, firstGroup.id) : undefined,
      }
    }

    function visualStopFromRatio(ratio) {
      const idx = Math.round(clamp01(ratio) * (EFFORT_STOPS.length - 1))
      return EFFORT_STOPS[idx] ?? EFFORT_STOPS[0]
    }

    function snapEffortFromRatio(ratio, advertisedIds) {
      const clamped = clamp01(ratio)
      let best = null
      let bestDist = Infinity
      for (let i = 0; i < EFFORT_STOPS.length; i += 1) {
        const stop = EFFORT_STOPS[i]
        if (!advertisedIds.has(stop.id)) continue
        const stopRatio = i / (EFFORT_STOPS.length - 1)
        const dist = Math.abs(clamped - stopRatio)
        // Strict < keeps lower index on exact tie
        if (dist < bestDist - 1e-12) {
          bestDist = dist
          best = stop.id
        }
      }
      return best
    }

    function nextSupportedStop(currentId, direction, advertisedIds) {
      const supportedIndices = []
      for (let i = 0; i < EFFORT_STOPS.length; i += 1) {
        if (advertisedIds.has(EFFORT_STOPS[i].id)) supportedIndices.push(i)
      }
      if (supportedIndices.length === 0) return null
      if (direction === 'home') return EFFORT_STOPS[supportedIndices[0]].id
      if (direction === 'end') return EFFORT_STOPS[supportedIndices[supportedIndices.length - 1]].id
      const currentIdx = EFFORT_STOPS.findIndex(stop => stop.id === currentId)
      if (currentIdx === -1) {
        return direction > 0
          ? EFFORT_STOPS[supportedIndices[0]].id
          : EFFORT_STOPS[supportedIndices[supportedIndices.length - 1]].id
      }
      if (direction > 0) {
        const next = supportedIndices.find(idx => idx > currentIdx)
        return EFFORT_STOPS[next !== undefined ? next : supportedIndices[supportedIndices.length - 1]].id
      }
      const prevList = supportedIndices.filter(idx => idx < currentIdx)
      return EFFORT_STOPS[prevList.length > 0 ? prevList[prevList.length - 1] : supportedIndices[0]].id
    }

    function localizeEffort(effort, t) {
      if (typeof effort === 'object' && effort !== null) {
        if (typeof effort.name === 'string' && effort.name.trim()) return effort.name
        effort = effort.id
      }
      if (effort === 'low') return t('effortLow')
      if (effort === 'medium') return t('effortMedium')
      if (effort === 'high') return t('effortHigh')
      if (effort === 'max') return t('effortMax')
      if (effort === 'ultra') return t('effortUltra')
      if (effort === 'off') return t('effortOff')
      return typeof effort === 'string' ? effort : ''
    }

    function selectErrorKey(result, thrown) {
      if (thrown) return 'errSelectFailed'
      const code = result?.error?.code
      if (code === 'session/writer-held') return 'errWriterHeld'
      if (code === 'UNSUPPORTED_REASONING_EFFORT') return 'errUnsupportedEffort'
      if (code === 'session/model-unavailable') return 'errModelUnavailable'
      return 'errSelectFailed'
    }

    function ChevronDownIcon() {
      return h('svg', {
        className: 'dmh-trigger-chevron',
        viewBox: '0 0 16 16',
        fill: 'none',
        'aria-hidden': 'true',
      }, h('path', {
        d: 'M4 6.25L8 10.25L12 6.25',
        stroke: 'currentColor',
        strokeWidth: '1.5',
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      }))
    }

    function CheckIcon() {
      return h('svg', {
        width: 14,
        height: 14,
        viewBox: '0 0 16 16',
        fill: 'none',
        'aria-hidden': 'true',
      }, h('path', {
        d: 'M3.5 8.5L6.5 11.5L12.5 4.5',
        stroke: 'currentColor',
        strokeWidth: '1.6',
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      }))
    }

    function PriceEditIcon() {
      return h('svg', {
        width: 12,
        height: 12,
        viewBox: '0 0 16 16',
        fill: 'none',
        'aria-hidden': 'true',
      },
        h('rect', {
          x: '2.25',
          y: '2.25',
          width: '11.5',
          height: '11.5',
          rx: '2.2',
          stroke: 'currentColor',
          strokeWidth: '1.4',
        }),
        h('path', {
          d: 'M5.5 10.5L10.5 5.5M8.4 5.5H10.5V7.6',
          stroke: 'currentColor',
          strokeWidth: '1.35',
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        })
      )
    }

    const LOCALE_STORAGE_KEY = 'dsh-model-hub.locale'
    const CURRENCY_STORAGE_KEY = 'dsh.ui-usage-billing.currency'
    const CURRENCY_EVENT_NAME = 'dsh.ui-usage-billing.currency-pref'
    const DEFAULT_USD_TO_CNY = 6.79
    const USER_PRICES_STORAGE_KEY = 'dsh.ui-usage-billing.prices'

    function readStoredLocale() {
      try {
        if (typeof localStorage === 'undefined') return null
        const val = localStorage.getItem(LOCALE_STORAGE_KEY)
        return val === 'zh' || val === 'en' ? val : null
      } catch {
        return null
      }
    }

    function writeStoredLocale(lang) {
      try {
        if (typeof localStorage === 'undefined') return
        if (lang === 'zh' || lang === 'en') localStorage.setItem(LOCALE_STORAGE_KEY, lang)
      } catch {}
    }

    function readStoredCurrency() {
      try {
        if (typeof localStorage === 'undefined') return 'CNY'
        const val = localStorage.getItem(CURRENCY_STORAGE_KEY)
        return val === 'usd' || val === 'USD' ? 'USD' : 'CNY'
      } catch {
        return 'CNY'
      }
    }

    function writeStoredCurrency(currency) {
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(CURRENCY_STORAGE_KEY, currency === 'USD' ? 'usd' : 'cny')
        }
        if (typeof window !== 'undefined' && typeof CustomEvent === 'function') {
          window.dispatchEvent(new CustomEvent(CURRENCY_EVENT_NAME))
        }
      } catch {}
    }

    function normalizeUserPriceEntry(rawKey, rawDoc) {
      if (typeof rawKey !== 'string' || !rawKey.trim() || !rawDoc || typeof rawDoc !== 'object') return null
      const input = Number(rawDoc.input)
      const cacheHit = Number(rawDoc.cacheHit)
      const output = Number(rawDoc.output)
      if (![input, cacheHit, output].every(n => Number.isFinite(n) && n >= 0)) return null
      let offPeak
      if (rawDoc.offPeak && typeof rawDoc.offPeak === 'object') {
        const oi = Number(rawDoc.offPeak.input)
        const oh = Number(rawDoc.offPeak.cacheHit)
        const oo = Number(rawDoc.offPeak.output)
        if ([oi, oh, oo].every(n => Number.isFinite(n) && n >= 0)) {
          offPeak = { input: oi, cacheHit: oh, output: oo }
        }
      }
      const origin = typeof rawDoc.origin === 'string' && rawDoc.origin.trim() ? rawDoc.origin.trim() : undefined
      return {
        key: rawKey.trim(),
        ...(origin ? { origin } : {}),
        currency: rawDoc.currency === 'USD' ? 'USD' : 'CNY',
        input,
        cacheHit,
        output,
        ...(offPeak ? { offPeak } : {}),
      }
    }

    function readUserPrices() {
      try {
        if (typeof localStorage === 'undefined') return []
        const raw = localStorage.getItem(USER_PRICES_STORAGE_KEY)
        if (!raw) return []
        const parsed = JSON.parse(raw)
        if (!parsed || typeof parsed !== 'object') return []
        const out = []
        if (Array.isArray(parsed)) {
          for (const item of parsed) {
            if (item && typeof item === 'object' && typeof item.key === 'string') {
              const norm = normalizeUserPriceEntry(item.key, item)
              if (norm) out.push(norm)
            }
          }
        } else {
          for (const [k, v] of Object.entries(parsed)) {
            const norm = normalizeUserPriceEntry(k, v)
            if (norm) out.push(norm)
          }
        }
        return out
      } catch {
        return []
      }
    }

    function writeUserPrices(entries) {
      try {
        if (typeof localStorage === 'undefined') return
        const clean = (Array.isArray(entries) ? entries : [])
          .map(e => normalizeUserPriceEntry(e?.key, e))
          .filter(Boolean)
          .map(e => ({
            key: e.key,
            ...(e.origin ? { origin: e.origin } : {}),
            input: e.input,
            cacheHit: e.cacheHit,
            output: e.output,
            ...(e.offPeak ? { offPeak: e.offPeak } : {}),
            ...(e.currency === 'USD' ? { currency: 'USD' } : {}),
          }))
        localStorage.setItem(USER_PRICES_STORAGE_KEY, JSON.stringify(clean))
      } catch {}
    }

    function formatCompactTokens(val) {
      const n = typeof val === 'number' && Number.isFinite(val) && val > 0 ? val : 0
      if (n === 0) return '0'
      if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`
      if (n >= 1e6) return `${(n / 1e6).toFixed(2)}M`
      if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`
      return String(Math.round(n))
    }

    function formatCompactCost(val, symbol) {
      const n = typeof val === 'number' && Number.isFinite(val) && val > 0 ? val : 0
      const sym = symbol === '$' ? '$' : '¥'
      if (n === 0) return `${sym}0.00`
      if (n < 0.01) return `${sym}${n.toFixed(4).replace(/0+$/, '').replace(/\.$/, '')}`
      if (n < 100) return `${sym}${n.toFixed(2)}`
      return `${sym}${n.toFixed(1)}`
    }

    // ---------------------------------------------------------------------------
    // Model maker (vendor) detection.
    //
    // The maker of a model is NOT the access provider it is reached through: an
    // OpenCode Go account can serve GPT, Gemini and Claude models at once. So the
    // provider id is never consulted here — only explicit maker metadata on the
    // catalog entry, then a conservative model id / display name rule set, and
    // finally a generic fallback icon.
    // ---------------------------------------------------------------------------

    const MODEL_MAKER_KEYS = Object.freeze(['manufacturer', 'maker', 'creator', 'publisher', 'brand'])
    const MODEL_OWNER_KEYS = Object.freeze(['vendor', 'ownedBy', 'owned_by', 'organization', 'org'])
    // These labels can name a host, not the author. Do not infer a maker from
    // an ambiguous ownership field alone (even when it names a known brand).
    const AMBIGUOUS_MODEL_OWNERS = new Set([
      'amazon', 'microsoft', 'google', 'huggingface', 'alibaba', 'qwen', 'tencent',
      'baidu', 'bytedance', 'nvidia', 'arcee', 'perplexity', 'liquid',
    ])

    // Order matters: the first rule that matches wins, so the most recognizable
    // families come first. `tokens` match a whole lowercase token of the id/name
    // (split on non-alphanumerics); `prefixes` additionally allow compound ids such
    // as qwen3.8 / gpt5 / hy4flash. Only unambiguous maker or family markers are
    // listed — generic words and anything doubtful are left out on purpose so an
    // uncertain model falls through to the generic icon instead of a wrong logo.
    const MODEL_VENDOR_RULES = Object.freeze([
      { id: 'openai', tokens: ['gpt', 'chatgpt', 'codex', 'openai', 'o1', 'o3', 'o4', 'dalle', 'whisper', 'sora'], prefixes: ['gpt', 'openai', 'chatgpt'] },
      { id: 'anthropic', tokens: ['claude', 'anthropic'], prefixes: ['claude', 'anthropic'] },
      { id: 'google', tokens: ['gemini', 'gemma', 'palm', 'imagen', 'veo'], prefixes: ['gemini', 'gemma'] },
      { id: 'deepseek', tokens: ['deepseek'], prefixes: ['deepseek'] },
      { id: 'meta', tokens: ['llama', 'metaai'], prefixes: ['llama', 'metaai'] },
      { id: 'mistral', tokens: ['mistral', 'mixtral', 'codestral', 'pixtral', 'ministral'], prefixes: ['mistral', 'mixtral', 'codestral', 'pixtral', 'ministral'] },
      { id: 'xai', tokens: ['grok', 'xai'], prefixes: ['grok'] },
      { id: 'qwen', tokens: ['qwen', 'tongyi', 'alibaba'], prefixes: ['qwen', 'tongyi'] },
      { id: 'zhipu', tokens: ['glm', 'zhipu', 'chatglm'], prefixes: ['glm', 'chatglm', 'zhipu'] },
      { id: 'moonshot', tokens: ['kimi', 'moonshot'], prefixes: ['kimi', 'moonshot'] },
      { id: 'minimax', tokens: ['minimax', 'abab', 'hailuo'], prefixes: ['minimax', 'abab'] },
      { id: 'bytedance', tokens: ['doubao', 'bytedance'], prefixes: ['doubao', 'bytedance'] },
      { id: 'tencent', tokens: ['hunyuan', 'tencent', 'hy4'], prefixes: ['hunyuan', 'hy4'] },
      { id: 'stepfun', tokens: ['stepfun'], prefixes: ['stepfun'] },
      { id: 'cohere', tokens: ['cohere'], prefixes: ['cohere'] },
      { id: 'perplexity', tokens: ['perplexity'], prefixes: ['perplexity'] },
      { id: 'microsoft', tokens: ['phi'], prefixes: [] },
      { id: 'nvidia', tokens: ['nvidia', 'nemotron'], prefixes: ['nvidia', 'nemotron'] },
      { id: 'baidu', tokens: ['baidu', 'ernie'], prefixes: ['baidu', 'ernie'] },
      { id: 'ai21', tokens: ['ai21', 'jamba'], prefixes: ['jamba'] },
      { id: 'xiaomi', tokens: ['xiaomi', 'mimo'], prefixes: ['xiaomi', 'mimo'] },
      { id: 'iflytek', tokens: ['iflytek'], prefixes: ['iflytek'] },
      { id: 'sensenova', tokens: ['sensenova', 'sensetime'], prefixes: ['sensenova', 'sensetime'] },
    ])

    // Anchored model-family signatures, not loose words: 'step', 'ring',
    // 'trinity', 'solar', etc. also occur in unrelated model names.
    const MODEL_FAMILY_RULES = Object.freeze([
      ['stepfun', /^step[- .]+\d/],
      ['bytedance', /^seed[- .]+(?:\d|oss\b)/],
      ['cohere', /^(?:command[- .]+(?:r|a)(?:[+. -]|$)|aya[- .]+(?:expanse|vision|\d))/],
      ['perplexity', /^sonar(?:[- .]+(?:pro|reasoning|deep[- .]+research)\b|$)/],
      ['amazon', /^(?:nova[- .]+(?:micro|lite|pro|premier|canvas|reel|sonic|2)\b|ergo[- .]+\d)/],
      ['meituan', /^longcat[- .]+(?:flash|\d)/],
      ['inclusionai', /^(?:ling|ring|lingsante)[- .]+\d/],
      ['arcee', /^trinity[- .]+(?:large|mini|nano)\b/],
      ['reflection', /^beam[- .]+1\.0(?:[- .:]|$)/],
      ['perceptron', /^perceptron[- .]+mk1(?:[. -]|$)/],
      ['liquid', /^lfm(?:2(?:\.5)?|3)?[- .]+\d/],
      ['upstage', /^solar[- .]+(?:pro|mini|\d)\b/],
      ['reka', /^reka[- .]+(?:flash|edge|core|spark)\b/],
      ['ibm', /^granite[- .]+(?:guardian|\d)/],
      ['allenai', /^(?:olmoe?|molmo(?:act)?)[- .]?\d/],
      ['tii', /^falcon[- .]+(?:h1|mamba|rw|\d)(?=[- .]|$)|^falcon[- .]+\d+b\b/],
      ['zeroone', /^yi[- .]+(?:lightning|large|vision|\d)/],
      ['baichuan', /^baichuan(?:2[- .]|[- .]+(?:m\d|omni|\d)|$)/],
      ['huggingface', /^smol(?:lm|vlm)\d*(?:[- .]|$)/],
      ['internlm', /^(?:internlm\d*|internvl\d*|intern[- .]s)[- .]?\d/],
      ['kwaipilot', /^kat[- .]coder(?:[- .]|$)/],
      ['bfl', /^flux(?:[- .]?\d|[- .]+kontext\b)/],
    ])

    const MODEL_MAKER_NAMES = new Map([
      ...MODEL_VENDOR_RULES.map(({ id }) => [id, id]),
      ...MODEL_FAMILY_RULES.map(([id]) => [id, id]),
      ['amazon web services', 'amazon'], ['aws', 'amazon'], ['google deepmind', 'google'], ['deepmind', 'google'],
      ['meta ai', 'meta'], ['alibaba', 'qwen'], ['z.ai', 'zhipu'], ['z-ai', 'zhipu'],
      ['moonshot ai', 'moonshot'], ['moonshotai', 'moonshot'], ['sensetime', 'sensenova'],
      ['meituan-longcat', 'meituan'], ['ant group', 'inclusionai'], ['arcee ai', 'arcee'],
      ['reflection ai', 'reflection'], ['liquid ai', 'liquid'], ['reka ai', 'reka'],
      ['allen institute for ai', 'allenai'], ['ai2', 'allenai'], ['technology innovation institute', 'tii'],
      ['01.ai', 'zeroone'], ['hugging face', 'huggingface'], ['shanghai ai laboratory', 'internlm'],
      ['kuaishou', 'kwaipilot'], ['kwaikat', 'kwaipilot'], ['black forest labs', 'bfl'],
    ])

    function vendorFromText(text) {
      if (typeof text !== 'string' || !text.trim()) return null
      // Qualifying path segments often identify the router or the deployment,
      // not the model maker. Only inspect the model part after the last slash.
      const leaf = text.slice(text.lastIndexOf('/') + 1).trim().toLowerCase()
      for (const [vendor, pattern] of MODEL_FAMILY_RULES) {
        if (pattern.test(leaf)) return vendor
      }
      const tokens = leaf.split(/[^a-z0-9]+/).filter(Boolean)
      if (tokens.length === 0) return null
      for (const rule of MODEL_VENDOR_RULES) {
        for (const token of tokens) {
          if (rule.tokens.includes(token)) return rule.id
          if (rule.prefixes.some(prefix => token.startsWith(prefix))) return rule.id
        }
      }
      return null
    }

    function modelMetadataMaker(model, keys, ignoreOwner) {
      for (const key of keys) {
        const raw = model[key]
        const candidates = raw && typeof raw === 'object' ? [raw.id, raw.name, raw.label] : [raw]
        for (const candidate of candidates) {
          if (typeof candidate !== 'string') continue
          const hit = MODEL_MAKER_NAMES.get(candidate.trim().toLowerCase())
          if (hit && !(ignoreOwner && AMBIGUOUS_MODEL_OWNERS.has(hit))) return hit
        }
      }
      return null
    }

    function resolveModelVendor(model) {
      if (!model || typeof model !== 'object') return 'generic'
      return modelMetadataMaker(model, MODEL_MAKER_KEYS, false)
        || vendorFromText(model.id)
        || vendorFromText(model.name)
        || modelMetadataMaker(model, MODEL_OWNER_KEYS, true)
        || 'generic'
    }

    // Verbatim static SVG geometry and paints from @lobehub/icons-static-svg
    // 1.107.0 (MIT); see docs/model-vendor-logos.md. The tuple format retains
    // source order and attributes. Numeric id/fill values are local gradient
    // indices, not URLs: bind them to unique DOM ids at render time.
    const VENDOR_ICON_VIEWBOX = '0 0 24 24'
    const VENDOR_BRAND_MARKS = Object.freeze({
      openai: {"slug":"openai","title":"OpenAI","paint":{"fill":"currentColor","fillRule":"evenodd"},"nodes":[["path",{"d":"M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"}]]},
      anthropic: {"slug":"claude-color","title":"Claude","paint":{},"nodes":[["path",{"d":"M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z","fill":"#D97757","fillRule":"nonzero"}]]},
      google: {"slug":"gemini-color","title":"Gemini","paint":{},"nodes":[["path",{"d":"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z","fill":"#3186FF"}],["path",{"d":"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z","fill":0}],["path",{"d":"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z","fill":1}],["path",{"d":"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z","fill":2}],["defs",{},[["linearGradient",{"gradientUnits":"userSpaceOnUse","id":0,"x1":"7","x2":"11","y1":"15.5","y2":"12"},[["stop",{"stopColor":"#08B962"}],["stop",{"offset":"1","stopColor":"#08B962","stopOpacity":"0"}]]],["linearGradient",{"gradientUnits":"userSpaceOnUse","id":1,"x1":"8","x2":"11.5","y1":"5.5","y2":"11"},[["stop",{"stopColor":"#F94543"}],["stop",{"offset":"1","stopColor":"#F94543","stopOpacity":"0"}]]],["linearGradient",{"gradientUnits":"userSpaceOnUse","id":2,"x1":"3.5","x2":"17.5","y1":"13.5","y2":"12"},[["stop",{"stopColor":"#FABC12"}],["stop",{"offset":".46","stopColor":"#FABC12","stopOpacity":"0"}]]]]]]},
      deepseek: {"slug":"deepseek-color","title":"DeepSeek","paint":{},"nodes":[["path",{"d":"M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z","fill":"#4D6BFE"}]]},
      meta: {"slug":"meta-color","title":"Meta","paint":{},"nodes":[["path",{"d":"M6.897 4h-.024l-.031 2.615h.022c1.715 0 3.046 1.357 5.94 6.246l.175.297.012.02 1.62-2.438-.012-.019a48.763 48.763 0 00-1.098-1.716 28.01 28.01 0 00-1.175-1.629C10.413 4.932 8.812 4 6.896 4z","fill":0}],["path",{"d":"M6.873 4C4.95 4.01 3.247 5.258 2.02 7.17a4.352 4.352 0 00-.01.017l2.254 1.231.011-.017c.718-1.083 1.61-1.774 2.568-1.785h.021L6.896 4h-.023z","fill":1}],["path",{"d":"M2.019 7.17l-.011.017C1.2 8.447.598 9.995.274 11.664l-.005.022 2.534.6.004-.022c.27-1.467.786-2.828 1.456-3.845l.011-.017L2.02 7.17z","fill":2}],["path",{"d":"M2.807 12.264l-2.533-.6-.005.022c-.177.918-.267 1.851-.269 2.786v.023l2.598.233v-.023a12.591 12.591 0 01.21-2.44z","fill":3}],["path",{"d":"M2.677 15.537a5.462 5.462 0 01-.079-.813v-.022L0 14.468v.024a8.89 8.89 0 00.146 1.652l2.535-.585a4.106 4.106 0 01-.004-.022z","fill":4}],["path",{"d":"M3.27 16.89c-.284-.31-.484-.756-.589-1.328l-.004-.021-2.535.585.004.021c.192 1.01.568 1.85 1.106 2.487l.014.017 2.018-1.745a2.106 2.106 0 01-.015-.016z","fill":5}],["path",{"d":"M10.78 9.654c-1.528 2.35-2.454 3.825-2.454 3.825-2.035 3.2-2.739 3.917-3.871 3.917a1.545 1.545 0 01-1.186-.508l-2.017 1.744.014.017C2.01 19.518 3.058 20 4.356 20c1.963 0 3.374-.928 5.884-5.33l1.766-3.13a41.283 41.283 0 00-1.227-1.886z","fill":"#0082FB"}],["path",{"d":"M13.502 5.946l-.016.016c-.4.43-.786.908-1.16 1.416.378.483.768 1.024 1.175 1.63.48-.743.928-1.345 1.367-1.807l.016-.016-1.382-1.24z","fill":6}],["path",{"d":"M20.918 5.713C19.853 4.633 18.583 4 17.225 4c-1.432 0-2.637.787-3.723 1.944l-.016.016 1.382 1.24.016-.017c.715-.747 1.408-1.12 2.176-1.12.826 0 1.6.39 2.27 1.075l.015.016 1.589-1.425-.016-.016z","fill":"#0082FB"}],["path",{"d":"M23.998 14.125c-.06-3.467-1.27-6.566-3.064-8.396l-.016-.016-1.588 1.424.015.016c1.35 1.392 2.277 3.98 2.361 6.971v.023h2.292v-.022z","fill":7}],["path",{"d":"M23.998 14.15v-.023h-2.292v.022c.004.14.006.282.006.424 0 .815-.121 1.474-.368 1.95l-.011.022 1.708 1.782.013-.02c.62-.96.946-2.293.946-3.91 0-.083 0-.165-.002-.247z","fill":8}],["path",{"d":"M21.344 16.52l-.011.02c-.214.402-.519.67-.917.787l.778 2.462a3.493 3.493 0 00.438-.182 3.558 3.558 0 001.366-1.218l.044-.065.012-.02-1.71-1.784z","fill":9}],["path",{"d":"M19.92 17.393c-.262 0-.492-.039-.718-.14l-.798 2.522c.449.153.927.222 1.46.222.492 0 .943-.073 1.352-.215l-.78-2.462c-.167.05-.341.075-.517.073z","fill":10}],["path",{"d":"M18.323 16.534l-.014-.017-1.836 1.914.016.017c.637.682 1.246 1.105 1.937 1.337l.797-2.52c-.291-.125-.573-.353-.9-.731z","fill":11}],["path",{"d":"M18.309 16.515c-.55-.642-1.232-1.712-2.303-3.44l-1.396-2.336-.011-.02-1.62 2.438.012.02.989 1.668c.959 1.61 1.74 2.774 2.493 3.585l.016.016 1.834-1.914a2.353 2.353 0 01-.014-.017z","fill":12}],["defs",{},[["linearGradient",{"id":0,"x1":"75.897%","x2":"26.312%","y1":"89.199%","y2":"12.194%"},[["stop",{"offset":".06%","stopColor":"#0867DF"}],["stop",{"offset":"45.39%","stopColor":"#0668E1"}],["stop",{"offset":"85.91%","stopColor":"#0064E0"}]]],["linearGradient",{"id":1,"x1":"21.67%","x2":"97.068%","y1":"75.874%","y2":"23.985%"},[["stop",{"offset":"13.23%","stopColor":"#0064DF"}],["stop",{"offset":"99.88%","stopColor":"#0064E0"}]]],["linearGradient",{"id":2,"x1":"38.263%","x2":"60.895%","y1":"89.127%","y2":"16.131%"},[["stop",{"offset":"1.47%","stopColor":"#0072EC"}],["stop",{"offset":"68.81%","stopColor":"#0064DF"}]]],["linearGradient",{"id":3,"x1":"47.032%","x2":"52.15%","y1":"90.19%","y2":"15.745%"},[["stop",{"offset":"7.31%","stopColor":"#007CF6"}],["stop",{"offset":"99.43%","stopColor":"#0072EC"}]]],["linearGradient",{"id":4,"x1":"52.155%","x2":"47.591%","y1":"58.301%","y2":"37.004%"},[["stop",{"offset":"7.31%","stopColor":"#007FF9"}],["stop",{"offset":"100%","stopColor":"#007CF6"}]]],["linearGradient",{"id":5,"x1":"37.689%","x2":"61.961%","y1":"12.502%","y2":"63.624%"},[["stop",{"offset":"7.31%","stopColor":"#007FF9"}],["stop",{"offset":"100%","stopColor":"#0082FB"}]]],["linearGradient",{"id":6,"x1":"34.808%","x2":"62.313%","y1":"68.859%","y2":"23.174%"},[["stop",{"offset":"27.99%","stopColor":"#007FF8"}],["stop",{"offset":"91.41%","stopColor":"#0082FB"}]]],["linearGradient",{"id":7,"x1":"43.762%","x2":"57.602%","y1":"6.235%","y2":"98.514%"},[["stop",{"offset":"0%","stopColor":"#0082FB"}],["stop",{"offset":"99.95%","stopColor":"#0081FA"}]]],["linearGradient",{"id":8,"x1":"60.055%","x2":"39.88%","y1":"4.661%","y2":"69.077%"},[["stop",{"offset":"6.19%","stopColor":"#0081FA"}],["stop",{"offset":"100%","stopColor":"#0080F9"}]]],["linearGradient",{"id":9,"x1":"30.282%","x2":"61.081%","y1":"59.32%","y2":"33.244%"},[["stop",{"offset":"0%","stopColor":"#027AF3"}],["stop",{"offset":"100%","stopColor":"#0080F9"}]]],["linearGradient",{"id":10,"x1":"20.433%","x2":"82.112%","y1":"50.001%","y2":"50.001%"},[["stop",{"offset":"0%","stopColor":"#0377EF"}],["stop",{"offset":"99.94%","stopColor":"#0279F1"}]]],["linearGradient",{"id":11,"x1":"40.303%","x2":"72.394%","y1":"35.298%","y2":"57.811%"},[["stop",{"offset":".19%","stopColor":"#0471E9"}],["stop",{"offset":"100%","stopColor":"#0377EF"}]]],["linearGradient",{"id":12,"x1":"32.254%","x2":"68.003%","y1":"19.719%","y2":"84.908%"},[["stop",{"offset":"27.65%","stopColor":"#0867DF"}],["stop",{"offset":"100%","stopColor":"#0471E9"}]]]]]]},
      mistral: {"slug":"mistral-color","title":"Mistral","paint":{},"nodes":[["path",{"d":"M3.428 3.4h3.429v3.428H3.428V3.4zm13.714 0h3.43v3.428h-3.43V3.4z","fill":"gold"}],["path",{"d":"M3.428 6.828h6.857v3.429H3.429V6.828zm10.286 0h6.857v3.429h-6.857V6.828z","fill":"#FFAF00"}],["path",{"d":"M3.428 10.258h17.144v3.428H3.428v-3.428z","fill":"#FF8205"}],["path",{"d":"M3.428 13.686h3.429v3.428H3.428v-3.428zm6.858 0h3.429v3.428h-3.429v-3.428zm6.856 0h3.43v3.428h-3.43v-3.428z","fill":"#FA500F"}],["path",{"d":"M0 17.114h10.286v3.429H0v-3.429zm13.714 0H24v3.429H13.714v-3.429z","fill":"#E10500"}]]},
      xai: {"slug":"grok","title":"Grok","paint":{"fill":"currentColor","fillRule":"evenodd"},"nodes":[["path",{"d":"M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815"}]]},
      qwen: {"slug":"qwen-color","title":"Qwen","paint":{},"nodes":[["path",{"d":"M19.713 2.825h-5.907c0-.251-.066-.503-.196-.728L12.819.728A1.46 1.46 0 0 0 11.559 0h-1.58c-.52 0-1 .275-1.26.728l-2.42 4.19a1.45 1.45 0 0 0 0 1.453l.791 1.37c.26.448.74.727 1.26.727h11.36c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-.79-1.37a1.46 1.46 0 0 0-1.26-.728zM.195 9.905l2.951 5.115a1.46 1.46 0 0 0-.531.531l-.791 1.37a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h4.84c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451L5.086 7.083a1.46 1.46 0 0 0-1.26-.728h-1.58c-.52 0-1 .276-1.26.728l-.79 1.37a1.45 1.45 0 0 0 0 1.452m15.888 13.367 2.951-5.115c.217.125.469.196.728.196h1.582c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-2.42-4.191a1.46 1.46 0 0 0-1.259-.728h-1.582c-.52 0-1 .276-1.259.728l-5.678 9.838a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h1.582c.52 0 1-.275 1.26-.728z","fill":"#082dff"}]]},
      zhipu: {"slug":"zhipu-color","title":"Zhipu","paint":{},"nodes":[["path",{"d":"M11.991 23.503a.24.24 0 00-.244.248.24.24 0 00.244.249.24.24 0 00.245-.249.24.24 0 00-.22-.247l-.025-.001zM9.671 5.365a1.697 1.697 0 011.099 2.132l-.071.172-.016.04-.018.054c-.07.16-.104.32-.104.498-.035.71.47 1.279 1.186 1.314h.366c1.309.053 2.338 1.173 2.286 2.523-.052 1.332-1.152 2.38-2.478 2.327h-.174c-.715.018-1.274.64-1.239 1.368 0 .124.018.23.053.337.209.373.54.658.96.8.75.23 1.517-.125 1.9-.782l.018-.035c.402-.64 1.17-.96 1.92-.711.854.284 1.378 1.226 1.099 2.167a1.661 1.661 0 01-2.077 1.102 1.711 1.711 0 01-.907-.711l-.017-.035c-.2-.323-.463-.58-.851-.711l-.056-.018a1.646 1.646 0 00-1.954.746 1.66 1.66 0 01-1.065.764 1.677 1.677 0 01-1.989-1.279c-.209-.906.332-1.83 1.257-2.043a1.51 1.51 0 01.296-.035h.018c.68-.071 1.151-.622 1.116-1.333a1.307 1.307 0 00-.227-.693 2.515 2.515 0 01-.366-1.403 2.39 2.39 0 01.366-1.208c.14-.195.21-.444.227-.693.018-.71-.506-1.261-1.186-1.332l-.07-.018a1.43 1.43 0 01-.299-.07l-.05-.019a1.7 1.7 0 01-1.047-2.114 1.68 1.68 0 012.094-1.101zm-5.575 10.11c.26-.264.639-.367.994-.27.355.096.633.379.728.74.095.362-.007.748-.267 1.013-.402.41-1.053.41-1.455 0a1.062 1.062 0 010-1.482zm14.845-.294c.359-.09.738.024.992.297.254.274.344.665.237 1.025-.107.36-.396.634-.756.718-.551.128-1.1-.22-1.23-.781a1.05 1.05 0 01.757-1.26zm-.064-4.39c.314.32.49.753.49 1.206 0 .452-.176.886-.49 1.206-.315.32-.74.5-1.185.5-.444 0-.87-.18-1.184-.5a1.727 1.727 0 010-2.412 1.654 1.654 0 012.369 0zm-11.243.163c.364.484.447 1.128.218 1.691a1.665 1.665 0 01-2.188.923c-.855-.36-1.26-1.358-.907-2.228a1.68 1.68 0 011.33-1.038c.593-.08 1.183.169 1.547.652zm11.545-4.221c.368 0 .708.2.892.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.892.524c-.568 0-1.03-.47-1.03-1.048 0-.579.462-1.048 1.03-1.048zm-14.358 0c.368 0 .707.2.891.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.891.524c-.569 0-1.03-.47-1.03-1.048 0-.579.461-1.048 1.03-1.048zm10.031-1.475c.925 0 1.675.764 1.675 1.706s-.75 1.705-1.675 1.705-1.674-.763-1.674-1.705c0-.942.75-1.706 1.674-1.706zm-2.626-.684c.362-.082.653-.356.761-.718a1.062 1.062 0 00-.238-1.028 1.017 1.017 0 00-.996-.294c-.547.14-.881.7-.752 1.257.13.558.675.907 1.225.783zm0 16.876c.359-.087.644-.36.75-.72a1.062 1.062 0 00-.237-1.019 1.018 1.018 0 00-.985-.301 1.037 1.037 0 00-.762.717c-.108.361-.017.754.239 1.028.245.263.606.377.953.305l.043-.01zM17.19 3.5a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64a.631.631 0 00-.628.64c0 .355.28.64.628.64zm-10.38 0a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64a.631.631 0 00-.628.64c0 .355.279.64.628.64zm-5.182 7.852a.631.631 0 00-.628.64c0 .354.28.639.628.639a.63.63 0 00.627-.606l.001-.034a.62.62 0 00-.628-.64zm5.182 9.13a.631.631 0 00-.628.64c0 .355.279.64.628.64a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm10.38.018a.631.631 0 00-.628.64c0 .355.28.64.628.64a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64zm5.182-9.148a.631.631 0 00-.628.64c0 .354.279.639.628.639a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm-.384-4.992a.24.24 0 00.244-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249c0 .142.122.249.244.249zM11.991.497a.24.24 0 00.245-.248A.24.24 0 0011.99 0a.24.24 0 00-.244.249c0 .133.108.236.223.247l.021.001zM2.011 6.36a.24.24 0 00.245-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249.24.24 0 00.244.249zm0 11.263a.24.24 0 00-.243.248.24.24 0 00.244.249.24.24 0 00.244-.249.252.252 0 00-.244-.248zm19.995-.018a.24.24 0 00-.245.248.24.24 0 00.245.25.24.24 0 00.244-.25.252.252 0 00-.244-.248z","fill":"#3859FF","fillRule":"nonzero"}]]},
      moonshot: {"slug":"kimi-color","title":"Kimi","paint":{},"nodes":[["path",{"d":"M21.846 0a1.923 1.923 0 110 3.846H20.15a.226.226 0 01-.227-.226V1.923C19.923.861 20.784 0 21.846 0z","fill":"#1783FF"}],["path",{"d":"M11.065 11.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164 0 00-.117.051l-7.82 7.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103 0-.186.103-.186.23V19.77c0 .128.083.23.186.23h2.69c.103 0 .186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158 0 01.205-.023l6.484 4.772a7.677 7.677 0 003.453 1.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028 5.028 0 01-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z","fill":"currentColor"}]]},
      minimax: {"slug":"minimax-color","title":"Minimax","paint":{},"nodes":[["defs",{},[["linearGradient",{"id":0,"x1":"0%","x2":"100.182%","y1":"50.057%","y2":"50.057%"},[["stop",{"offset":"0%","stopColor":"#E2167E"}],["stop",{"offset":"100%","stopColor":"#FE603C"}]]]]],["path",{"d":"M16.278 2c1.156 0 2.093.927 2.093 2.07v12.501a.74.74 0 00.744.709.74.74 0 00.743-.709V9.099a2.06 2.06 0 012.071-2.049A2.06 2.06 0 0124 9.1v6.561a.649.649 0 01-.652.645.649.649 0 01-.653-.645V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v7.472a2.037 2.037 0 01-2.048 2.026 2.037 2.037 0 01-2.048-2.026v-12.5a.785.785 0 00-.788-.753.785.785 0 00-.789.752l-.001 15.904A2.037 2.037 0 0113.441 22a2.037 2.037 0 01-2.048-2.026V18.04c0-.356.292-.645.652-.645.36 0 .652.289.652.645v1.934c0 .263.142.506.372.638.23.131.514.131.744 0a.734.734 0 00.372-.638V4.07c0-1.143.937-2.07 2.093-2.07zm-5.674 0c1.156 0 2.093.927 2.093 2.07v11.523a.648.648 0 01-.652.645.648.648 0 01-.652-.645V4.07a.785.785 0 00-.789-.78.785.785 0 00-.789.78v14.013a2.06 2.06 0 01-2.07 2.048 2.06 2.06 0 01-2.071-2.048V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v3.8a2.06 2.06 0 01-2.071 2.049A2.06 2.06 0 010 12.9v-1.378c0-.357.292-.646.652-.646.36 0 .653.29.653.646V12.9c0 .418.343.757.766.757s.766-.339.766-.757V9.099a2.06 2.06 0 012.07-2.048 2.06 2.06 0 012.071 2.048v8.984c0 .419.343.758.767.758.423 0 .766-.339.766-.758V4.07c0-1.143.937-2.07 2.093-2.07z","fill":0,"fillRule":"nonzero"}]]},
      bytedance: {"slug":"bytedance-color","title":"ByteDance","paint":{},"nodes":[["path",{"d":"M14.944 18.587l-1.704-.445V10.01l1.824-.462c1-.254 1.84-.461 1.88-.453.032 0 .056 2.235.056 4.972v4.973l-.176-.008c-.104 0-.952-.207-1.88-.446z","fill":"#00C8D2","fillRule":"nonzero"}],["path",{"d":"M7 16.542c0-2.736.024-4.98.064-4.98.032-.008.872.2 1.88.454l1.816.461-.016 4.05-.024 4.049-1.632.422c-.896.23-1.736.445-1.856.469L7 21.523v-4.98z","fill":"#3C8CFF","fillRule":"nonzero"}],["path",{"d":"M19.24 12.477c0-9.03.008-9.515.144-9.475.072.024.784.207 1.576.406.792.207 1.576.405 1.744.445l.296.08-.016 8.56-.024 8.568-1.624.414c-.888.23-1.728.437-1.856.47l-.24.055v-9.523z","fill":"#78E6DC","fillRule":"nonzero"}],["path",{"d":"M1 12.509c0-4.678.024-8.505.064-8.505.032 0 .872.207 1.872.454l1.824.461v7.582c0 4.16-.016 7.574-.032 7.574-.024 0-.872.215-1.88.47L1 21.013v-8.505z","fill":"#325AB4"}]]},
      tencent: {"slug":"hunyuan-color","title":"Hunyuan","paint":{},"nodes":[["circle",{"cx":"12","cy":"12","fill":"#0055E9","r":"12"}],["path",{"d":"M12 0c.518 0 1.028.033 1.528.096A6.188 6.188 0 0112.12 12.28l-.12.001c-2.99 0-5.242 2.179-5.554 5.11-.223 2.086.353 4.412 2.242 6.146C3.672 22.1 0 17.479 0 12 0 5.373 5.373 0 12 0z","fill":"#A8DFF5"}],["path",{"d":"M5.286 5a2.438 2.438 0 01.682 3.38c-3.962 5.966-3.215 10.743 2.648 15.136C3.636 22.056 0 17.452 0 12c0-1.787.39-3.482 1.09-5.006.253-.435.525-.872.817-1.311A2.438 2.438 0 015.286 5z","fill":"#0055E9"}],["path",{"d":"M12.98.04c.272.021.543.053.81.093.583.106 1.117.254 1.538.44 6.638 2.927 8.07 10.052 1.748 15.642a4.125 4.125 0 01-5.822-.358c-1.51-1.706-1.3-4.184.357-5.822.858-.848 3.108-1.223 4.045-2.441 1.257-1.634 2.122-6.009-2.523-7.506L12.98.039z","fill":"#00BCFF"}],["path",{"d":"M13.528.096A6.187 6.187 0 0112 12.281a5.75 5.75 0 00-1.71.255c.147-.905.595-1.784 1.321-2.501.858-.848 3.108-1.223 4.045-2.441 1.27-1.651 2.14-6.104-2.676-7.554.184.014.367.033.548.056z","fill":"#ECECEE"}]]},
      stepfun: {"slug":"stepfun-color","title":"Stepfun","paint":{},"nodes":[["path",{"d":"M22.012 0h1.032v.927H24v.968h-.956V3.78h-1.032V1.896h-1.878v-.97h1.878V0zM2.6 12.371V1.87h.969v10.502h-.97zm10.423.66h10.95v.918h-6.208v9.579h-4.742V13.03zM5.629 3.333v12.356H0v4.51h10.386V8L20.859 8l-.003-4.668-15.227.001z","fill":0,"fillRule":"evenodd"}],["defs",{},[["linearGradient",{"gradientUnits":"userSpaceOnUse","id":0,"x1":"1.646","x2":"18.342","y1":"1.916","y2":"22.091"},[["stop",{"stopColor":"#01A9FF"}],["stop",{"offset":"1","stopColor":"#0160FF"}]]]]]]},
      cohere: {"slug":"cohere-color","title":"Cohere","paint":{},"nodes":[["path",{"clipRule":"evenodd","d":"M8.128 14.099c.592 0 1.77-.033 3.398-.703 1.897-.781 5.672-2.2 8.395-3.656 1.905-1.018 2.74-2.366 2.74-4.18A4.56 4.56 0 0018.1 1H7.549A6.55 6.55 0 001 7.55c0 3.617 2.745 6.549 7.128 6.549z","fill":"#39594D","fillRule":"evenodd"}],["path",{"clipRule":"evenodd","d":"M9.912 18.61a4.387 4.387 0 012.705-4.052l3.323-1.38c3.361-1.394 7.06 1.076 7.06 4.715a5.104 5.104 0 01-5.105 5.104l-3.597-.001a4.386 4.386 0 01-4.386-4.387z","fill":"#D18EE2","fillRule":"evenodd"}],["path",{"d":"M4.776 14.962A3.775 3.775 0 001 18.738v.489a3.776 3.776 0 007.551 0v-.49a3.775 3.775 0 00-3.775-3.775z","fill":"#FF7759"}]]},
      perplexity: {"slug":"perplexity-color","title":"Perplexity","paint":{},"nodes":[["path",{"d":"M19.785 0v7.272H22.5V17.62h-2.935V24l-7.037-6.194v6.145h-1.091v-6.152L4.392 24v-6.465H1.5V7.188h2.884V0l7.053 6.494V.19h1.09v6.49L19.786 0zm-7.257 9.044v7.319l5.946 5.234V14.44l-5.946-5.397zm-1.099-.08l-5.946 5.398v7.235l5.946-5.234V8.965zm8.136 7.58h1.844V8.349H13.46l6.105 5.54v2.655zm-8.982-8.28H2.59v8.195h1.8v-2.576l6.192-5.62zM5.475 2.476v4.71h5.115l-5.115-4.71zm13.219 0l-5.115 4.71h5.115v-4.71z","fill":"#22B8CD","fillRule":"nonzero"}]]},
      amazon: {"slug":"aws-color","title":"AWS","paint":{"fill":"currentColor","fillRule":"evenodd"},"nodes":[["path",{"d":"M6.763 11.212c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 01-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 01-.287-.375 6.18 6.18 0 01-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.39-.384-.59-.894-.59-1.533 0-.678.24-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272a2.4 2.4 0 01-.28.104.488.488 0 01-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 01.224-.167 4.577 4.577 0 011.005-.36 4.84 4.84 0 011.246-.151c.95 0 1.644.216 2.091.647.44.43.662 1.085.662 1.963v2.586h.016zm-3.24 1.214c.263 0 .534-.048.822-.144a1.78 1.78 0 00.758-.51 1.27 1.27 0 00.272-.512c.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 00-.735-.136 6.02 6.02 0 00-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.41.862c-.144 0-.24-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.586 6.726a1.398 1.398 0 01-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.025.31.08.065.048.113.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.151-.312a.549.549 0 01.32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 01.311-.08h.743c.127 0 .2.065.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 01-.056.2l-1.923 6.17c-.048.16-.104.263-.168.311a.51.51 0 01-.303.08h-.687c-.15 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32L12.32 7.747l-1.23 5.14c-.04.16-.087.264-.15.32-.065.056-.177.08-.32.08l-.686.001zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.223a.563.563 0 01-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.32.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 00.415-.758.777.777 0 00-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 01-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.654.24-.184.51-.32.83-.415.32-.096.655-.136 1.006-.136.175 0 .36.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.144.048.256.096.336.144a.69.69 0 01.24.2.43.43 0 01.071.263v.375c0 .168-.064.256-.184.256a.83.83 0 01-.303-.096 3.652 3.652 0 00-1.532-.311c-.455 0-.815.071-1.062.223-.248.152-.375.383-.375.71 0 .224.08.416.24.567.16.152.454.304.877.44l1.134.358c.574.184.99.44 1.237.767.247.327.367.702.367 1.117 0 .343-.072.655-.207.926a2.157 2.157 0 01-.583.703c-.248.2-.543.343-.886.447-.36.111-.734.167-1.142.167z"}],["path",{"d":"M.378 15.475c3.384 1.963 7.56 3.153 11.877 3.153 2.914 0 6.114-.607 9.06-1.852.44-.2.814.287.383.607-2.626 1.94-6.442 2.969-9.722 2.969-4.598 0-8.74-1.7-11.87-4.526-.247-.223-.024-.527.272-.351zm23.531-.2c.287.36-.08 2.826-1.485 4.007-.215.184-.423.088-.327-.151l.175-.439c.343-.88.802-2.198.52-2.555-.336-.43-2.22-.207-3.074-.103-.255.032-.295-.192-.063-.36 1.5-1.053 3.967-.75 4.254-.399z","fill":"#F90"}]]},
      microsoft: {"slug":"microsoft-color","title":"Azure","paint":{},"nodes":[["path",{"d":"M11.49 2H2v9.492h9.492V2h-.002z","fill":"#F25022"}],["path",{"d":"M22 2h-9.492v9.492H22V2z","fill":"#7FBA00"}],["path",{"d":"M11.49 12.508H2V22h9.492v-9.492h-.002z","fill":"#00A4EF"}],["path",{"d":"M22 12.508h-9.492V22H22v-9.492z","fill":"#FFB900"}]]},
      nvidia: {"slug":"nvidia-color","title":"Nvidia","paint":{},"nodes":[["path",{"d":"M10.212 8.976V7.62c.127-.01.256-.017.388-.021 3.596-.117 5.957 3.184 5.957 3.184s-2.548 3.647-5.282 3.647a3.227 3.227 0 01-1.063-.175v-4.109c1.4.174 1.681.812 2.523 2.258l1.873-1.627a4.905 4.905 0 00-3.67-1.846 6.594 6.594 0 00-.729.044m0-4.476v2.025c.13-.01.259-.019.388-.024 5.002-.174 8.261 4.226 8.261 4.226s-3.743 4.69-7.643 4.69c-.338 0-.675-.031-1.007-.092v1.25c.278.038.558.057.838.057 3.629 0 6.253-1.91 8.794-4.169.421.347 2.146 1.193 2.501 1.564-2.416 2.083-8.048 3.763-11.24 3.763-.308 0-.603-.02-.894-.048V19.5H24v-15H10.21zm0 9.756v1.068c-3.356-.616-4.287-4.21-4.287-4.21a7.173 7.173 0 014.287-2.138v1.172h-.005a3.182 3.182 0 00-2.502 1.178s.615 2.276 2.507 2.931m-5.961-3.3c1.436-1.935 3.604-3.148 5.961-3.336V6.523C5.81 6.887 2 10.723 2 10.723s2.158 6.427 8.21 7.015v-1.166C5.77 16 4.25 10.958 4.25 10.958h-.002z","fill":"#74B71B","fillRule":"nonzero"}]]},
      baidu: {"slug":"baidu-color","title":"Baidu","paint":{},"nodes":[["path",{"d":"M8.859 11.735c1.017-1.71 4.059-3.083 6.202.286 1.579 2.284 4.284 4.397 4.284 4.397s2.027 1.601.73 4.684c-1.24 2.956-5.64 1.607-6.005 1.49l-.024-.009s-1.746-.568-3.776-.112c-2.026.458-3.773.286-3.773.286l-.045-.001c-.328-.01-2.38-.187-3.001-2.968-.675-3.028 2.365-4.687 2.592-4.968.226-.288 1.802-1.37 2.816-3.085zm.986 1.738v2.032h-1.64s-1.64.138-2.213 2.014c-.2 1.252.177 1.99.242 2.148.067.157.596 1.073 1.927 1.342h3.078v-7.514l-1.394-.022zm3.588 2.191l-1.44.024v3.956s.064.985 1.44 1.344h3.541v-5.3h-1.528v3.979h-1.46s-.466-.068-.553-.447v-3.556zM9.82 16.715v3.06H8.58s-.863-.045-1.126-1.049c-.136-.445.02-.959.088-1.16.063-.203.353-.671.951-.85H9.82zm9.525-9.036c2.086 0 2.646 2.06 2.646 2.742 0 .688.284 3.597-2.309 3.655-2.595.057-2.704-1.77-2.704-3.08 0-1.374.277-3.317 2.367-3.317zM4.24 6.08c1.523-.135 2.645 1.55 2.762 2.513.07.625.393 3.486-1.975 4-2.364.515-3.244-2.249-2.984-3.544 0 0 .28-2.797 2.197-2.969zm8.847-1.483c.14-1.31 1.69-3.316 2.931-3.028 1.236.285 2.367 1.944 2.137 3.37-.224 1.428-1.345 3.313-3.095 3.082-1.748-.226-2.143-1.823-1.973-3.424zM9.425 1c1.307 0 2.364 1.519 2.364 3.398 0 1.879-1.057 3.4-2.364 3.4s-2.367-1.521-2.367-3.4C7.058 2.518 8.118 1 9.425 1z","fill":"#2932E1","fillRule":"nonzero"}]]},
      ai21: {"slug":"ai21","title":"AI21","paint":{"fill":"currentColor","fillRule":"evenodd"},"nodes":[["path",{"d":"M6.47 17l-.367-1.189H2.718L2.35 17H0l3.398-9.789h2.026L8.864 17H6.47zm-2.052-6.993l-1.17 4.028H5.56l-1.142-4.028zm4.707-2.796h2.23V17h-2.23V7.211zM11.955 15c.1-.483.277-.946.524-1.37.214-.359.482-.68.795-.951.32-.273.658-.52 1.013-.741.28-.168.54-.33.781-.483.222-.14.433-.296.632-.468.172-.148.317-.325.428-.525.107-.199.16-.423.157-.65 0-.392-.104-.674-.313-.846a1.176 1.176 0 00-.775-.259 1.207 1.207 0 00-.863.329c-.231.219-.347.585-.347 1.098H11.8a3.387 3.387 0 01.224-1.245c.146-.377.371-.716.66-.993.306-.29.667-.514 1.06-.657A4.04 4.04 0 0115.183 7c.42-.002.84.057 1.244.175.376.107.73.287 1.04.531.305.246.55.562.714.923.185.419.275.875.265 1.335.005.39-.084.774-.259 1.12-.167.328-.38.63-.632.894-.246.259-.517.49-.808.693-.29.2-.554.37-.789.51-.326.224-.596.417-.809.58a3.872 3.872 0 00-.51.455 1.229 1.229 0 00-.265.434 1.633 1.633 0 00-.074.517h4.078V17h-6.606a9.24 9.24 0 01.183-2zM18.8 8.93a5.05 5.05 0 001.135-.105c.25-.049.484-.156.686-.314.163-.139.28-.324.34-.532.068-.25.1-.51.095-.77H23V17h-2.243v-6.475H18.8V8.93z"}]]},
      xiaomi: {"slug":"xiaomimimo","title":"XiaomiMiMo","paint":{"fill":"currentColor","fillRule":"evenodd"},"nodes":[["path",{"d":"M.958 15.936a.459.459 0 01.459.44v2.729a.46.46 0 01-.918 0v-2.729a.459.459 0 01.459-.44zm4.814-2.035a.46.46 0 01.553.45v4.754a.458.458 0 11-.918 0V15.48L3.74 17.202a.462.462 0 01-.655.016.462.462 0 01-.065-.082L.628 14.67a.459.459 0 01.658-.637l2.124 2.187 2.127-2.188a.46.46 0 01.235-.13zm2.068.004a.46.46 0 01.458.445v4.755a.46.46 0 01-.458.458.459.459 0 01-.458-.458V14.35a.459.459 0 01.458-.445zm1.973 2.014a.46.46 0 01.46.457v2.729a.46.46 0 01-.784.324.46.46 0 01-.134-.324v-2.729a.46.46 0 01.458-.458zm.002-2.045a.458.458 0 01.328.157l2.127 2.19 2.125-2.19a.459.459 0 01.784.318v4.756a.46.46 0 01-.455.458.46.46 0 01-.458-.458V15.48l-1.667 1.723a.46.46 0 01-.65.008l-.005-.005c0-.002-.002-.002-.004-.003l-2.455-2.534a.46.46 0 01-.008-.667.461.461 0 01.338-.128zm6.797 1.206a.46.46 0 01.53.651A1.966 1.966 0 0019.81 18.4a.462.462 0 01.623.18.46.46 0 01-.181.624 2.863 2.863 0 01-1.38.353l-.142-.004a2.88 2.88 0 01-2.393-4.263.461.461 0 01.274-.21zm.864-.931a2.884 2.884 0 013.915 3.914.46.46 0 01-.402.24l-.057-.004a.458.458 0 01-.164-.055.46.46 0 01-.182-.622 1.967 1.967 0 00-2.669-2.67.459.459 0 11-.441-.803zM9.59 6.368c1.481 0 1.696 1.202 1.696 1.654v2.648h-.917v-.432c-.26.346-.792.535-1.36.535-.133 0-1.289-.03-1.384-1.136-.082-.932.675-1.61 2.053-1.61h.691c0-.563-.367-.886-.983-.886-.44.013-.864.174-1.2.458l-.36-.664c.484-.379 1.012-.567 1.764-.567zm4.427.1c1.263 0 2.082.97 2.083 2.15 0 1.181-.824 2.154-2.083 2.154-1.26 0-2.084-.972-2.084-2.152 0-1.18.82-2.153 2.084-2.153zm6.801.015c.68 0 1.202.465 1.197 1.548v2.642H21.1V8.29c0-.312-.002-.98-.63-.98s-.628.667-.628.838v2.524h-.89V8.148c0-.17-.001-.838-.63-.838-.628 0-.628.668-.628.98v2.383h-.917v-4.03h.917V7a1.22 1.22 0 01.947-.516c.398 0 .76.193.982.686a1.321 1.321 0 011.195-.686zm-18.093.872l1.457-1.772H5.32L3.311 8.07l2.14 2.602H4.24L2.725 8.796 1.21 10.672H0L2.138 8.07.13 5.583h1.138l1.458 1.772zm4.149 3.317h-.916V6.644h.916v4.028zm16.99 0h-.916V6.644h.916v4.028zM9.925 8.71c-1.055 0-1.359.412-1.326.742.032.329.324.537.757.537a1.013 1.013 0 001.014-.968l.002-.31h-.447zM14.018 7.3c-.663 0-1.184.487-1.184 1.32 0 .832.52 1.32 1.184 1.32.662 0 1.182-.49 1.182-1.32 0-.832-.52-1.32-1.182-1.32zM6.417 5.001a.568.568 0 01.587.582.588.588 0 01-1.175 0A.57.57 0 016.417 5zm16.991 0a.57.57 0 01.592.582.588.588 0 01-1.174 0 .57.57 0 01.357-.542.572.572 0 01.225-.04z"}]]},
      iflytek: {"slug":"iflytekcloud-color","title":"iFlyTekCloud","paint":{},"nodes":[["path",{"d":"M20.713 6.655c-.414-1.426-1.748-2.472-3.357-2.472a3.62 3.62 0 00-1.7.423C14.62 3.046 12.804 2 10.735 2 7.77 2 5.31 4.16 4.943 6.944 2.138 7.39 0 9.728 0 12.58c0 3.14 2.62 5.68 5.862 5.68 1.61 0 3.08-.646 4.138-1.671.276-.267.529-.557.736-.89a5.02 5.02 0 01-.713.845 8.998 8.998 0 00-1.77 5.39V22a16.682 16.682 0 018.666-2.717h.046c3.035 0 5.633-1.871 6.621-4.499A6.599 6.599 0 0024 12.445c0-2.427-1.31-4.565-3.287-5.79zM6.966 12.869a.836.836 0 01-.851.824.81.81 0 01-.805-.824v-2.183a.81.81 0 01.805-.824c.46 0 .85.379.85.824v2.183zm3.011 1.069a.86.86 0 01-.874.846.86.86 0 01-.873-.846v-4.9a.86.86 0 01.873-.846.86.86 0 01.874.846v4.9zm3.104-1.047c0 .445-.414.824-.874.824s-.85-.379-.85-.824v-2.227c0-.446.367-.824.85-.824.46 0 .873.378.873.824v2.227zm3.149 1.069a.86.86 0 01-.874.846.86.86 0 01-.873-.846v-4.9a.86.86 0 01.873-.846.86.86 0 01.874.846v4.9zm3.08-1.091a.836.836 0 01-.85.824.81.81 0 01-.805-.824v-2.183a.81.81 0 01.805-.824c.46 0 .85.379.85.824v2.183z","fill":"#2A80E2"}]]},
      sensenova: {"slug":"sensenova-color","title":"SenseNova","paint":{},"nodes":[["path",{"d":"M23 8.333h-7.333v7.334H23V8.333z","fill":"#06FDB7"}],["path",{"d":"M1 1v14.667h7.333V8.333h7.334V1H1z","fill":"#5B2AD8"}],["path",{"d":"M14.038 4.333h.17l1.459 1.456v.17l-1.63-1.626zM13.224 4.333h.17l2.273 2.268v.17l-2.443-2.438zM12.41 4.333h.17l3.087 3.08v.17l-3.257-3.25zM11.596 4.333h.17l3.9 3.892v.108h-.06l-4.01-4zM10.782 4.333h.17l4.01 4h-.17l-4.01-4zM9.968 4.333h.17l4.009 4h-.17l-4.01-4zM9.154 4.333h.17l4.009 4h-.17l-4.01-4zM8.34 4.333h.17l4.01 4h-.17l-4.01-4zM7.521 4.333h.17l4.01 4h-.17l-4.01-4zM6.707 4.333h.17l4.01 4h-.17l-4.01-4zM5.892 4.333h.17l4.009 4h-.17l-4.01-4zM5.077 4.333h.17l4.01 4h-.17l-4.01-4zM4.333 4.403v-.07h.1l4.01 4h-.11v.06l-4-3.99zM4.333 5.215v-.17l4 3.991v.17l-4-3.99zM4.333 6.027v-.17l4 3.991v.17l-4-3.99zM4.333 6.84v-.17l4 3.99v.17l-4-3.99zM4.333 7.652v-.17l4 3.99v.17l-4-3.99zM4.333 8.464v-.17l4 3.99v.17l-4-3.99zM4.333 9.276v-.17l4 3.991v.17l-4-3.991zM4.333 10.088v-.17l4 3.991v.17l-4-3.991zM4.333 10.9v-.17l4 3.991v.17l-4-3.991zM4.333 11.712v-.17l4 3.991v.134h-.036l-3.964-3.955zM4.333 12.526v-.17l3.318 3.31h-.17l-3.148-3.14zM4.333 13.34v-.169l2.502 2.496h-.17L4.333 13.34zM4.333 14.152v-.169l1.688 1.684h-.17l-1.518-1.514zM4.333 14.965v-.17l.874.872h-.17l-.704-.702zM15.667 5.146l-.815-.813h.17l.645.644v.169z","fill":"#06FDB7"}],["path",{"d":"M23 15.667h-7.333V23H23v-7.333z","fill":"#5B2AD8"}],["path",{"d":"M15.667 15.667H8.333V23h7.334v-7.333z","fill":"#06FDB7"}]]},
      meituan: {"slug":"longcat-color","title":"LongCat","paint":{"fill":"currentColor"},"nodes":[["path",{"clipRule":"evenodd","d":"M.507 19.883a.507.507 0 01-.489-.642L4.29 3.745a1.013 1.013 0 011.533-.578l5.622 3.687a1.013 1.013 0 001.11 0L18.2 3.165a1.013 1.013 0 011.532.58l4.25 15.497a.506.506 0 01-.49.64H18.07a6.297 6.297 0 001.53-4.115v-.177a6.09 6.09 0 00-1.513-4.017l-.697-3.495a.438.438 0 00-.694-.266L14.07 9.781a.748.748 0 01-.654.121 5.156 5.156 0 00-2.833 0 .746.746 0 01-.653-.121L7.302 7.81a.435.435 0 00-.688.269l-.675 3.652a5.36 5.36 0 00-1.539 3.76v.333c0 1.474.527 2.9 1.488 4.02l.032.038H.507z","fill":"#29E154","fillRule":"evenodd"}],["path",{"d":"M9.213 16.843h1.52v-3.546h-1.29l-.23 3.546zm5.573 0h-1.52v-3.546h1.29l.23 3.546z"}]]},
      inclusionai: {"slug":"ling-color","title":"Ling","paint":{"fill":"#144DFF","fillRule":"evenodd"},"nodes":[["path",{"d":"M9.561 0.074a0.46 0.46 0 0 1 0.517 0.011l2.848 1.357a0.222 0.222 0 0 1-0.033 0.374C9.008 3.93 6.663 5.994 5.43 7.997c-0.798 1.296-2.264 4.83-0.937 8.02 1.375 3.301 4.49 4.493 6.797 4.493 1.743 0 2.927-0.522 4.13-1.334 3.262-2.204 3.638-6.503 1.21-9.46a10 10 0 0 1 2.2 2.902 6.5 6.5 0 0 0-0.72-1.664c-0.72-1.176-1.688-2.163-3.056-2.849-3.045-1.526-9.397-0.79-10.397 5.78 0.1-4.557 3.127-7.416 5.868-8.3a9.7 9.7 0 0 1 4.654-0.314c2.029-1.639 4.272-2.376 5.075-2.601a0.53 0.53 0 0 1 0.522 0.137c0.23 0.23 0.63 0.632 1.142 1.135h0.003c0.152 0.15 0.073 0.41-0.138 0.45-1.974 0.38-3.322 0.755-4.746 1.412 1.727 0.698 3.206 1.92 4.108 3.606a0.367 0.367 0 0 1-0.199 0.52l-1.207 0.437c1.061 1.8 1.334 4.006 0.813 6.266-0.884 3.843-3.845 6.562-7.626 7.209a9.5 9.5 0 0 1-1.756 0.157 0.37 0.37 0 0 1-0.363-0.341 0.36 0.36 0 0 1-0.043-0.245l0.231-1.295c-1.055-0.074-2.045-0.248-3.036-0.648C2.077 19.094 1.46 13.297 2.304 9.785 3.4 5.23 6.766 1.78 9.561 0.074"}]]},
      arcee: {"slug":"arcee-color","title":"Arcee","paint":{},"nodes":[["path",{"d":"M13.236 2.377L2.751 20.493H0L11.863 0l1.373 2.377zm3.554 6.156l-9.606 11.96H4.13L15.511 6.32l1.279 2.212zm6.908 11.96H14.05l8.406-2.151 1.242 2.15zm-3.42-5.922l-7.843 5.92H8.482l10.597-7.997 1.2 2.077z","fill":"#008C8C"}]]},
      reflection: {"slug":"reflection-color","title":"Reflection","paint":{"fill":"#1E3207"},"nodes":[["path",{"d":"M24 12a5.718 5.718 0 1 1-11.437 0A5.718 5.718 0 0 1 24 12M5.718 6.282a5.718 5.718 0 1 0 0 11.436 5.718 5.718 0 0 0 0-11.436M10.31 12a4.591 4.591 0 1 1-9.182 0 4.591 4.591 0 0 1 9.182 0"}]]},
      perceptron: {"slug":"perceptron","title":"Perceptron","paint":{"fill":"currentColor","fillRule":"evenodd"},"nodes":[["path",{"clipRule":"evenodd","d":"m11.726 16.772 6.644-6.401a.2.2 0 0 1 .16-.053q.045.005.081.029a.2.2 0 0 1 .06.06l3.564 5.798a.94.94 0 0 0 .458.38 1 1 0 0 0 .604.037c.48-.124.78-.583.686-1.052l-1.304-6.531a2.2 2.2 0 0 0-.578-1.094 2.33 2.33 0 0 0-1.093-.632 2.4 2.4 0 0 0-1.033-.036c-.343.064-.666.2-.946.401a.22.22 0 0 1-.3-.039 4.28 4.28 0 0 0-2.319-1.51c-1.42-.365-3.087.061-4.136 1.071L5.63 13.601a.198.198 0 0 1-.302-.037L1.765 7.768a.94.94 0 0 0-.458-.38 1 1 0 0 0-.604-.037c-.48.124-.78.583-.686 1.052l1.304 6.531c.082.41.282.788.577 1.093a2.33 2.33 0 0 0 1.093.633c.338.087.69.099 1.034.036.342-.064.666-.2.946-.401a.22.22 0 0 1 .3.039 4.28 4.28 0 0 0 2.319 1.51c1.581.407 3.008.015 4.136-1.071m-5.36-1.79a.18.18 0 0 0-.03.224l.005.009a2.73 2.73 0 0 0 1.646 1.201c.464.12.952.12 1.416 0a2.76 2.76 0 0 0 1.226-.682l7.003-6.745a.18.18 0 0 0 .03-.224l-.005-.008a2.73 2.73 0 0 0-1.646-1.201 2.84 2.84 0 0 0-1.416 0 2.76 2.76 0 0 0-1.226.682zm15.259-3.38c.04.204-.245.307-.354.13l-1.529-2.488a.18.18 0 0 1 .03-.224l.09-.088a.8.8 0 0 1 .747-.193.8.8 0 0 1 .366.212.73.73 0 0 1 .194.366zm-19.251.767c-.04-.203.245-.307.354-.128l1.529 2.487a.18.18 0 0 1-.03.224l-.09.088a.8.8 0 0 1-.747.193.8.8 0 0 1-.367-.212.73.73 0 0 1-.193-.366z"}]]},
      liquid: {"slug":"liquid","title":"Liquid","paint":{"fill":"currentColor","fillRule":"evenodd"},"nodes":[["path",{"d":"M12.028 8.546l-.008.005 3.03 5.25a3.94 3.94 0 01.643 2.162c0 .754-.212 1.46-.58 2.062l6.173-1.991L11.63 0 9.304 3.872l2.724 4.674zM6.837 24l4.85-4.053h-.013c-2.219 0-4.017-1.784-4.017-3.984 0-.794.235-1.534.64-2.156l2.865-4.976-2.381-4.087L2 16.034 6.83 24h.007zM13.737 19.382h-.001L8.222 24h8.182l4.148-6.769-6.815 2.151z"}]]},
      upstage: {"slug":"upstage-color","title":"Upsate","paint":{},"nodes":[["path",{"d":"M19.763 0l-.373 1.297h2.594L22.354 0h-2.591zM16.192 2.27l-.376 1.298h5.52l.37-1.298h-5.514zM12.897 4.54l-.376 1.298h8.166l.37-1.298h-8.16zM2.85 6.81l-.377 1.298h17.565l.37-1.297H2.848zM3.884 9.081l-.376 1.297H19.39l.37-1.297H3.882zM4.088 24l.376-1.297H1.866L1.5 24h2.588zM7.662 21.73l.376-1.297H2.515L2.15 21.73h5.513zM10.957 19.459l.376-1.297h-8.17l-.366 1.297h8.16zM21.005 17.189l.376-1.297H3.812l-.366 1.297h17.559zM19.967 14.919l.376-1.297H4.461l-.366 1.297h15.872zM18.786 12.649l.376-1.297H4.26l-.366 1.297h14.893z","fill":0}],["defs",{},[["linearGradient",{"gradientUnits":"userSpaceOnUse","id":0,"x1":"11.927","x2":"11.927","y2":"24"},[["stop",{"offset":"0","stopColor":"#AEBCFE"}],["stop",{"offset":"1","stopColor":"#805DFA"}]]]]]]},
      reka: {"slug":"reka","title":"Reka","paint":{"fill":"currentColor","fillRule":"evenodd"},"nodes":[["path",{"d":"M3.662.014C4.347.004 5.052.012 5.74.012h3.9q1.01.006 2.02-.006c-.005.87-.01 1.779 0 2.647-.16-.027-.593-.018-.774-.018H4.943l-1.408.001c-.263.001-.595.01-.852-.004.014 1.216.002 2.455.002 3.673v4.681c0 .185-.008.48.016.656-.834-.039-1.849-.005-2.7-.01.032-.717.008-1.576.008-2.307V3.69c-.001-.44-.023-.812.065-1.246.11-.557.377-1.07.77-1.481A3 3 0 0 1 2.756.03c.245-.022.644-.01.905-.017M23.74 11.641c-.688-.03-1.54-.007-2.237-.007H15.92c-.853.001-1.373.024-2.139-.422a3.02 3.02 0 0 1-1.4-1.842c-.146-.553-.1-1.285-.1-1.863V5.299l-.002-1.535c0-.37-.011-.794.035-1.156.053-.388.183-.763.382-1.1A3.01 3.01 0 0 1 15.102.013c.387-.022.869-.01 1.261-.01l2.224.001h1.607c.88-.001 1.449-.037 2.237.426a3.02 3.02 0 0 1 1.293 1.544c.08.217.12.395.177.615v1.027c-.072.167-.123.472-.227.719a3.04 3.04 0 0 1-1.176 1.375c-.318.204-.74.34-1.098.467l-.951.34-3.181 1.132c-.552.196-1.205.41-1.74.626-.03-.646.008-1.316-.007-1.965-.005-.2-.006-.432.01-.632.463-.189.96-.368 1.43-.547l2.719-1.038c.357-.137.717-.268 1.074-.405.174-.067.352-.135.433-.315.186-.414-.112-.74-.538-.739q-.555 0-1.106.003l-2.161-.002H16.12c-.248 0-.506-.008-.752.018-.124.008-.327.157-.362.28-.07.246-.052.597-.052.852l.003 1.055V7.5c0 .497.01 1.024-.004 1.519.334-.026.816-.01 1.164-.01H18.2c1.825 0 3.726-.027 5.547.004-.023.228-.01.686-.01.93zm-11.272.779h7.626c.361 0 .814-.013 1.165.03a3.04 3.04 0 0 1 2.45 1.907c.084.215.13.419.192.64v6.485c-.052.193-.097.395-.166.58a3.05 3.05 0 0 1-1.352 1.597c-.154.088-.241.13-.404.19-.078.028-.388.124-.43.15h-6.903c-.062-.036-.497-.172-.648-.245A3.05 3.05 0 0 1 12.444 22c-.47-1.365.06-2.953 1.31-3.685.356-.209.745-.33 1.132-.467l1.37-.486c1.465-.52 2.956-1.073 4.424-1.571-.029.83.016 1.742-.005 2.588-.121.057-.337.13-.468.18l-.894.34-2.847 1.085c-.158.06-.327.118-.481.181-.188.098-.73.226-.864.37-.36.388-.097.89.415.887.42-.003.772 0 1.15-.002l1.988.001h1.367c.256 0 .52.008.774-.013.21-.018.393-.228.416-.432.026-.229.018-.458.017-.688l-.001-1.018v-2.639c0-.516-.008-1.054.006-1.568-1.352-.03-2.79-.007-4.148-.007-1.532 0-3.117-.02-4.645.007.015-.292.006-.642.006-.939zm-4.554.015c.33-.021.705-.002 1.04-.008.847-.016 1.738.023 2.582-.002-.195.22-.434.43-.646.637l-1.017 1.002L7.04 16.84c-.435.427-.912.866-1.333 1.304.124.154.418.431.571.585l1.084 1.082 2.176 2.168q1.034 1 2.047 2.022H7.849c-.248-.236-.495-.493-.74-.735l-1.632-1.6q-.595-.569-1.18-1.147c-.27-.268-.57-.541-.775-.86a2.656 2.656 0 0 1 .338-3.262c.21-.22.454-.447.672-.66l1.58-1.548q.611-.612 1.239-1.21c.137-.134.427-.44.564-.543m-7.909-.001c.755-.032 1.53.006 2.286-.008.13-.002.273-.003.403.002-.029.317-.01.988-.01 1.338v2.557L2.686 24H.007l.002-7.917V13.61c0-.34-.018-.847-.003-1.175"}]]},
      ibm: {"slug":"ibm","title":"IBM","paint":{"fill":"currentColor","fillRule":"evenodd"},"nodes":[["path",{"clipRule":"evenodd","d":"M24 16.333V17h-3.158v-.667H24zm-7.579 0V17h-3.158v-.667h3.158zm2.464 0L18.63 17l-.25-.667h.504zm-7.075 0a2.528 2.528 0 01-1.717.667h-5.04v-.667h6.757zm-7.389 0V17H0v-.667h4.421zm12-1.333v.667h-3.158V15h3.158zm2.958 0l-.246.667h-1L17.885 15h1.494zm-6.937 0c-.057.237-.148.46-.265.667H5.053V15h7.39zm-8.02 0v.667H0V15h4.421zM24 15v.667h-3.158V15H24zm-1.263-1.333v.666h-1.895v-.666h1.895zm-6.316 0v.666h-1.895v-.666h1.895zm3.453 0l-.248.666h-1.989l-.25-.666h2.487zm-7.52 0c.056.212.088.435.088.666h-2.337v-.666h2.249zm-4.143 0v.666H6.316v-.666H8.21zm-5.053 0v.666H1.263v-.666h1.895zm19.579-1.334V13h-1.895v-.667h1.895zm-6.316 0V13h-1.895v-.667h1.895zm3.948 0l-.247.667h-2.987l-.245-.667h3.48zm-8.792 0c.218.188.405.414.55.667H6.315v-.667h5.26zm-8.42 0V13H1.264v-.667h1.895zM18.456 11l.177.539.176-.539h3.929v.667h-1.895v-.613l-.215.613H16.63l-.209-.613v.613h-1.895V11h3.929zM3.158 11v.667H1.263V11h1.895zm8.968 0a2.555 2.555 0 01-.55.667h-5.26V11h5.81zm10.61-1.333v.666h-3.709l.224-.666h3.486zm-4.722 0l.224.666h-3.712v-.666h3.488zm-5.572 0c0 .23-.032.454-.088.666h-2.249v-.666h2.337zm-4.231 0v.666H6.316v-.666H8.21zm-5.053 0v.666H1.263v-.666h1.895zm14.419-1.334l.22.667h-4.534v-.667h4.314zm6.423 0V9h-4.536l.229-.667H24zm-11.823 0c.117.206.208.43.265.667h-7.39v-.667h7.125zm-7.756 0V9H0v-.667h4.421zM17.133 7l.224.667h-4.094V7h3.87zM24 7v.667h-4.089L20.13 7H24zM10.093 7c.662 0 1.264.253 1.717.667H5.053V7h5.04zM4.42 7v.667H0V7h4.421z"}]]},
      allenai: {"slug":"ai2-color","title":"Ai2","paint":{},"nodes":[["path",{"d":"M9.553 9.378H4.777V4.835H8.62c.513 0 .932-.42.932-.932V.058h4.544v4.777a4.542 4.542 0 01-4.544 4.543zm-4.776.467H0v4.543h3.845c.512 0 .932.42.932.932v3.845H9.32v-4.777a4.542 4.542 0 00-4.543-4.543zM20.05 9.61a.935.935 0 01-.932-.932V4.835h-4.543V9.61a4.542 4.542 0 004.543 4.544h4.777V9.612H20.05zM9.787 19.166v4.777h4.544v-3.845c0-.513.42-.932.932-.932h3.845V14.62H14.33a4.542 4.542 0 00-4.544 4.544z","fill":"#F0529C"}]]},
      tii: {"slug":"tii-color","title":"Technology Innovation Institute","paint":{},"nodes":[["path",{"d":"M11.098 7.563H4.75V9.77h1.77v6.668h2.807V9.77h1.77V7.563zM14.812 7.563h-2.807v8.875h2.807V7.563zM19.433 7.563h-2.807v8.875h2.807V7.563z","fill":"#6400FF"}],["path",{"d":"M12 24v-1.055c3.01 0 5.613-1.079 7.737-3.208 2.123-2.13 3.209-4.727 3.209-7.737 0-3.009-1.08-5.607-3.209-7.736-2.128-2.13-4.732-3.21-7.736-3.21V0c3.294 0 6.148 1.184 8.482 3.518C22.817 5.852 24 8.706 24 12c0 3.295-1.183 6.155-3.518 8.483C18.147 22.811 15.3 24 12.001 24z","fill":"#6400FF"}]]},
      zeroone: {"slug":"zeroone-color","title":"01.AI","paint":{"fill":"currentColor","fillRule":"evenodd"},"nodes":[["path",{"d":"M18.62 13.927c.611 0 1.107.505 1.107 1.128v5.817c0 .623-.496 1.128-1.108 1.128a1.118 1.118 0 01-1.108-1.128v-5.817c0-.623.496-1.128 1.108-1.128zM16.59 3.052a1.094 1.094 0 011.562-.129c.466.404.522 1.116.126 1.59l-5.938 7.111v9.147c0 .624-.496 1.129-1.108 1.129a1.118 1.118 0 01-1.108-1.129v-9.477l.003-.088.01-.087c.015-.232.102-.462.261-.654l6.192-7.413zM2.906 2.256a1.094 1.094 0 011.559.157l4.387 5.45a1.142 1.142 0 01-.155 1.587 1.094 1.094 0 01-1.559-.157l-4.387-5.45a1.144 1.144 0 01.06-1.498l.095-.09z"}],["ellipse",{"cx":"20.146","cy":"10.692","fill":"#00FF25","rx":"1.354","ry":"1.379"}]]},
      baichuan: {"slug":"baichuan-color","title":"Baichuan","paint":{},"nodes":[["defs",{},[["linearGradient",{"id":0,"x1":"17.764%","x2":"100%","y1":"8.678%","y2":"91.322%"},[["stop",{"offset":"0%","stopColor":"#FEC13E"}],["stop",{"offset":"100%","stopColor":"#FF6933"}]]]]],["path",{"d":"M7.333 2h-3.2l-2 4.333V17.8L0 22h5.2l2.028-4.2L7.333 2zm7.334 0h-5.2v20h5.2V2zM16.8 7.733H22V22h-5.2V7.733zM22 2h-5.2v4.133H22V2z","fill":0,"fillRule":"nonzero"}]]},
      huggingface: {"slug":"huggingface-color","title":"HuggingFace","paint":{},"nodes":[["path",{"d":"M2.25 11.535c0-3.407 1.847-6.554 4.844-8.258a9.822 9.822 0 019.687 0c2.997 1.704 4.844 4.851 4.844 8.258 0 5.266-4.337 9.535-9.687 9.535S2.25 16.8 2.25 11.535z","fill":"#FF9D0B"}],["path",{"d":"M11.938 20.086c4.797 0 8.687-3.829 8.687-8.551 0-4.722-3.89-8.55-8.687-8.55-4.798 0-8.688 3.828-8.688 8.55 0 4.722 3.89 8.55 8.688 8.55z","fill":"#FFD21E"}],["path",{"d":"M11.875 15.113c2.457 0 3.25-2.156 3.25-3.263 0-.576-.393-.394-1.023-.089-.582.283-1.365.675-2.224.675-1.798 0-3.25-1.693-3.25-.586 0 1.107.79 3.263 3.25 3.263h-.003z","fill":"#FF323D"}],["path",{"d":"M14.76 9.21c.32.108.445.753.767.585.447-.233.707-.708.659-1.204a1.235 1.235 0 00-.879-1.059 1.262 1.262 0 00-1.33.394c-.322.384-.377.92-.14 1.36.153.283.638-.177.925-.079l-.002.003zm-5.887 0c-.32.108-.448.753-.768.585a1.226 1.226 0 01-.658-1.204c.048-.495.395-.913.878-1.059a1.262 1.262 0 011.33.394c.322.384.377.92.14 1.36-.152.283-.64-.177-.925-.079l.003.003zm1.12 5.34a2.166 2.166 0 011.325-1.106c.07-.02.144.06.219.171l.192.306c.069.1.139.175.209.175.074 0 .15-.074.223-.172l.205-.302c.08-.11.157-.188.234-.165.537.168.986.536 1.25 1.026.932-.724 1.275-1.905 1.275-2.633 0-.508-.306-.426-.81-.19l-.616.296c-.52.24-1.148.48-1.824.48-.676 0-1.302-.24-1.823-.48l-.589-.283c-.52-.248-.838-.342-.838.177 0 .703.32 1.831 1.187 2.56l.18.14z","fill":"#3A3B45"}],["path",{"d":"M17.812 10.366a.806.806 0 00.813-.8c0-.441-.364-.8-.813-.8a.806.806 0 00-.812.8c0 .442.364.8.812.8zm-11.624 0a.806.806 0 00.812-.8c0-.441-.364-.8-.812-.8a.806.806 0 00-.813.8c0 .442.364.8.813.8zM4.515 13.073c-.405 0-.765.162-1.017.46a1.455 1.455 0 00-.333.925 1.801 1.801 0 00-.485-.074c-.387 0-.737.146-.985.409a1.41 1.41 0 00-.2 1.722 1.302 1.302 0 00-.447.694c-.06.222-.12.69.2 1.166a1.267 1.267 0 00-.093 1.236c.238.533.81.958 1.89 1.405l.24.096c.768.3 1.473.492 1.478.494.89.243 1.808.375 2.732.394 1.465 0 2.513-.443 3.115-1.314.93-1.342.842-2.575-.274-3.763l-.151-.154c-.692-.684-1.155-1.69-1.25-1.912-.195-.655-.71-1.383-1.562-1.383-.46.007-.889.233-1.15.605-.25-.31-.495-.553-.715-.694a1.87 1.87 0 00-.993-.312zm14.97 0c.405 0 .767.162 1.017.46.216.262.333.588.333.925.158-.047.322-.071.487-.074.388 0 .738.146.985.409a1.41 1.41 0 01.2 1.722c.22.178.377.422.445.694.06.222.12.69-.2 1.166.244.37.279.836.093 1.236-.238.533-.81.958-1.889 1.405l-.239.096c-.77.3-1.475.492-1.48.494-.89.243-1.808.375-2.732.394-1.465 0-2.513-.443-3.115-1.314-.93-1.342-.842-2.575.274-3.763l.151-.154c.695-.684 1.157-1.69 1.252-1.912.195-.655.708-1.383 1.56-1.383.46.007.889.233 1.15.605.25-.31.495-.553.718-.694.244-.162.523-.265.814-.3l.176-.012z","fill":"#FF9D0B"}],["path",{"d":"M9.785 20.132c.688-.994.638-1.74-.305-2.667-.945-.928-1.495-2.288-1.495-2.288s-.205-.788-.672-.714c-.468.074-.81 1.25.17 1.971.977.721-.195 1.21-.573.534-.375-.677-1.405-2.416-1.94-2.751-.532-.332-.907-.148-.782.541.125.687 2.357 2.35 2.14 2.707-.218.362-.983-.42-.983-.42S2.953 14.9 2.43 15.46c-.52.558.398 1.026 1.7 1.803 1.308.778 1.41.985 1.225 1.28-.187.295-3.07-2.1-3.34-1.083-.27 1.011 2.943 1.304 2.745 2.006-.2.7-2.265-1.324-2.685-.537-.425.79 2.913 1.718 2.94 1.725 1.075.276 3.813.859 4.77-.522zm4.432 0c-.687-.994-.64-1.74.305-2.667.943-.928 1.493-2.288 1.493-2.288s.205-.788.675-.714c.465.074.807 1.25-.17 1.971-.98.721.195 1.21.57.534.377-.677 1.407-2.416 1.94-2.751.532-.332.91-.148.782.541-.125.687-2.355 2.35-2.137 2.707.215.362.98-.42.98-.42S21.05 14.9 21.57 15.46c.52.558-.395 1.026-1.7 1.803-1.308.778-1.408.985-1.225 1.28.187.295 3.07-2.1 3.34-1.083.27 1.011-2.94 1.304-2.743 2.006.2.7 2.263-1.324 2.685-.537.423.79-2.912 1.718-2.94 1.725-1.077.276-3.815.859-4.77-.522z","fill":"#FFD21E"}]]},
      internlm: {"slug":"internlm-color","title":"InternLM","paint":{},"nodes":[["path",{"d":"M5.54 19.662s2.24-.25 2.365-.29c.125-.042 2.45.082 2.45.082l1.493.374 1.37.498.373.125 2.033-.748 2.45-.373 1.659.041 1.286.166.54.166-.042 2.242-1.12-.291-2.159-.166-1.494.124-1.286.291-1.161.374-.83.332-1.744-.664-2.116-.416H7.158l-1.618.291v-2.158z","fill":"#858599","fillOpacity":".5"}],["path",{"d":"M13.46 23c-3.773-2.078-7.78-.832-7.82-.819l-.453.144v-2.86l.24-.078c.174-.056 4.324-1.354 8.366.871l-.333.607c-3.244-1.786-6.66-1.115-7.58-.885V21.4c1.203-.286 4.595-.834 7.913.993L13.46 23V23z","fill":"#858599"}],["path",{"d":"M13.413 23l-.334-.607c3.319-1.827 6.71-1.279 7.914-.993v-1.419c-.92-.231-4.337-.9-7.58.885l-.334-.607c4.042-2.225 8.192-.927 8.366-.87l.24.077v2.862l-.452-.147c-.04-.013-4.046-1.258-7.82.819z","fill":"#858599"}],["path",{"d":"M17.756 16.476a.904.904 0 00-.264-.651.822.822 0 00-.632-.255.997.997 0 00-.644.293c-.175.212-.26.433-.259.685a.874.874 0 00.256.632c.175.187.39.272.644.255.246 0 .459-.1.633-.293a.97.97 0 00.268-.667l-.002.001zM10.769 17.143a.928.928 0 00.264-.658.993.993 0 00-.262-.679.908.908 0 00-.633-.227 1.089 1.089 0 00-.644.274 1.005 1.005 0 00-.265.685c0 .25.089.465.264.643.17.187.383.271.636.255.26-.008.471-.1.639-.293z","fill":"#858599","fillOpacity":".5"}],["path",{"d":"M13.4 19.65c-.693 0-1.374-.058-1.895-.192-1.403-.36-2.52-1.01-3.413-1.986-.929-1.017-.988-1.996-1.05-3.033-.008-.133-.016-.267-.026-.405-.083-1.147-.626-2.941-.631-2.958l-.043-.141.086-.119A6.966 6.966 0 019.44 8.441c1.128-.47 2.47-.716 4.105-.752 2.721-.159 5.688.973 7.056 2.692l.086.109-.62 2.89c-.006.155-.052.968-.276 2.63-.263 1.947-2.668 3.061-3.903 3.377-.628.162-1.57.262-2.488.262zm-6.41-8.603c.134.46.538 1.912.613 2.944.01.139.018.277.026.412.06 1.01.109 1.809.896 2.672.815.89 1.837 1.484 3.125 1.814 1.092.28 3.061.194 4.091-.071.887-.228 3.24-1.19 3.468-2.889.24-1.786.272-2.593.273-2.6v-.026l.572-2.664c-.9-1.728-1.433-2.082-2.578-2.514-1.206-.455-2.677.075-3.903.148h-.01c-3.126.068-5.418-.935-6.574 2.773h.001z","fill":"#858599"}],["path",{"d":"M19.545 10.862c.223.573.317.86.526 1.386 0 0 .552-.887.727-1.522.175-.641.068-1.458-.07-2.221-.344-1.282-.612-1.381-1.647-2.14a8.668 8.668 0 00-1.565-.84 12.303 12.303 0 00-3.83-.8 12.175 12.175 0 00-3.842.57 8.258 8.258 0 00-1.602.745c-1.075.695-1.823 1.674-2.24 2.932-.112.473-.29.927-.245 1.365.2 2.01 1.512 2.893 1.422 2.409-.117-.625-.042-.994.119-1.592.304-1.13 1.025-1.965 2.163-2.497h.004c.221-.062 1.344-.7 2.834.062.396.17 1.088.629 1.434.618.347-.01.846-.345 1.21-.572.683-.428 1.33-.574 2.184-.303 1.243.39 2.005 1.274 2.418 2.401z","fill":"#858599"}],["path",{"d":"M1.217 9.86l.934.274 1.071-.055.77-.522.825-.742.604-.825.77-.797.741-.467 1.016-.22-.687 1.209-.577.576-1.209 1.676-.549.825-.632.44-.907.604s-.797.165-.879.192c-.081.028-.741.138-.741.138l-.577-.028-.44-.137.412-.825.056-.604v-.714l-.001.002z","fill":"#858599","fillOpacity":".5"}],["path",{"d":"M3.607 5.108l-.083.63-.22.441-.274.412-.688.412.825.412.907.357.934.193.412.028.99-.688 1.043-.934-.357-.11-1.29-.137-.963-.358-.687-.356-.55-.302z","fill":"#858599","fillOpacity":".5"}],["path",{"d":"M1.521 12.399c-.29 0-.596-.018-.917-.051L0 12.278l.298-.19.159-.173c.022-.033.085-.144.19-.377v-.002c.17-.365.228-.975.177-1.813l-.036-.564.435.36c.454.376 1.024.466 1.74.272.64-.182 1.337-.78 2.068-1.774.673-.968 1.64-1.624 2.88-1.952l.116-.031.783.61-.704-.05a2.182 2.182 0 00-.191.206l-.014.017-.018.016c-.404.718-.982 1.426-1.56 2.201l-.008.014c-.089.156-.18.317-.279.477v.009l-.032.051c-.592.962-1.243 1.683-1.935 2.145-.635.445-1.49.67-2.548.67v-.001zm-.5-.505c1.194.077 2.124-.112 2.77-.567l.005-.003c.626-.417 1.223-1.078 1.773-1.964a.244.244 0 01.041-.074c.098-.159.19-.321.28-.48v-.001c.392-.75.842-1.417 1.343-1.988-.748.33-1.341.82-1.8 1.481l-.004.006c-.808 1.101-1.572 1.742-2.333 1.958-.673.182-1.263.15-1.764-.095.01.69-.068 1.207-.237 1.573-.026.058-.05.108-.072.153h-.002z","fill":"#858599"}],["path",{"d":"M1.577 12.399c-.29 0-.596-.018-.917-.051l.05-.486c1.371.145 2.425-.035 3.136-.535l.006-.003c.626-.417 1.222-1.078 1.772-1.963a.277.277 0 01.079-.116l.32.37a.22.22 0 00.072-.141l-.005.058-.03.052c-.592.962-1.243 1.683-1.935 2.145-.636.445-1.49.67-2.548.67zM5.751 7.717a9.381 9.381 0 01-.311.016c-.823.029-1.7-.2-2.615-.682.792-.512 1.013-1.096.982-1.621.189.15.386.281.591.393 1.345.758 2.766.878 5.195.198l-.165-.46c-2.308.637-3.558.532-4.793-.165a3.803 3.803 0 01-.967-.759l-.033-.036-.5-.542.094.697c.014.058.3 1.417-1.01 2.08l-.398.201.383.228c1.073.638 2.114.96 3.094.96l.453-.507v-.001zM11.93 15.21a.405.405 0 01-.366-.253c-.326-.745-.582-1.055-.969-1.525-.39-.474-1.223-1.277-1.36-1.393-.184-.156-.236-.368-.126-.515.055-.072.219-.219.556.005.683.452 2.198 1.812 2.608 2.904.15.397 0 .667-.201.749a.367.367 0 01-.143.028h.001zM14.877 15.23a.37.37 0 01-.146-.03c-.201-.085-.346-.357-.192-.752.424-1.086 1.957-2.427 2.645-2.87.34-.22.502-.072.556.002.109.147.054.358-.131.512-.139.115-.982.905-1.379 1.376-.392.465-.651.772-.988 1.513a.404.404 0 01-.364.25v-.002z","fill":"#858599"}],["path",{"d":"M16.382 3.316c.01-.566-.265-1.054-.827-1.462-.57-.4-1.252-.602-2.045-.608-.792-.006-1.471.189-2.031.587-.563.401-.85.884-.857 1.445.002.176.017.336.04.486 2.1-.676 3.981-.62 5.64.167.045-.21.072-.414.08-.616v.001z","fill":"#858599","fillOpacity":".5"}],["path",{"d":"M7.6 14.716l-.01-.024a1.824 1.824 0 01-.072-.192l-.059-.189-.388.013-.03.326c.002.013.009.044.016.1v.011c.003.02.004.036.008.052a.555.555 0 01-.164.431c-.112.12-.258.172-.45.164-.24-.01-.32-.105-.358-.176-.105-.19-.112-.291-.107-.336.015-.123.04-.254.077-.385.055-.206.013-.444-.126-.708l-.143-.272a1.787 1.787 0 01-.14-.384.974.974 0 01.022-.458.641.641 0 01.264-.374.695.695 0 01.496-.1l.015.002h.015c.192 0 .349.02.469.051a2.208 2.208 0 01-.027-.58 1.5 1.5 0 00-.38-.107H6.52l-.095-.008a1.369 1.369 0 00-.826.189c-.272.16-.456.394-.544.7a1.691 1.691 0 00-.03.815c.008.041.017.09.033.136.043.135.113.285.21.446.148.243.193.323.205.35l.005.009c.018.033.022.084.01.15l-.005.023a7.4 7.4 0 01-.034.172c-.115.298-.127.574-.036.815a.964.964 0 00.486.558c.134.066.288.108.46.125.094.01.192.01.294.005a.957.957 0 00.784-.454 1.13 1.13 0 00.17-.87l-.004-.026H7.6zM21.925 12.059a1.165 1.165 0 00-.556-.697h-.001a1.325 1.325 0 00-.797-.175l-.031.003-.093.011h-.008a1.553 1.553 0 00-.528.197 1.959 1.959 0 01-.016.563l.1-.04c.128-.053.302-.095.532-.13l.013-.002a.567.567 0 01.474.103c.155.113.26.254.32.428.05.164.057.305.022.43a2.77 2.77 0 01-.144.41 9.169 9.169 0 01-.191.383.908.908 0 00-.102.57c.024.176.05.322.078.446a.608.608 0 01-.036.329l-.003.006c-.037.117-.235.18-.35.208-.263.063-.381-.033-.451-.12a.78.78 0 01-.173-.51l.004-.053a.806.806 0 01.014-.093l-.008-.337-.431.01-.046.185a1.285 1.285 0 01-.064.188l-.011.027-.005.029c-.05.307.013.598.187.868l.004.006c.19.274.463.426.787.437.087.005.17.002.25-.004.192-.018.363-.069.509-.15a.992.992 0 00.459-.567c.085-.252.068-.527-.05-.816l-.03-.171-.002-.013a.306.306 0 01.015-.18c.045-.108.106-.233.181-.375.098-.173.162-.32.196-.444a.665.665 0 00.033-.152 1.75 1.75 0 00-.053-.806l.002-.002zM16.59 3.853c.033-.185.053-.359.06-.533.012-.648-.301-1.209-.93-1.667-.609-.427-1.344-.646-2.184-.653-.843-.008-1.575.207-2.176.633-.628.45-.951 1.002-.96 1.643v.006c.002.128.01.256.026.39a.38.38 0 00-.095.23v.01c0 .216.032.433.097.643l.001.006c.09.265.245.518.46.75l.063.068.567.063c.485.282 1.132.433 1.928.447h.103c.587 0 1.1-.072 1.527-.213l.011-.004c.16-.063.316-.138.465-.224.452.043.791-.18.965-.633l.043-.046-.002-.065c.067-.205.184-.608.03-.851h.001zM11.643 2.03c.514-.365 1.149-.547 1.888-.542.74.006 1.38.196 1.903.562.497.361.735.774.727 1.255-.004.089-.01.18-.023.274a6.882 6.882 0 00-2.685-.527c-.816 0-1.67.13-2.558.39a4.038 4.038 0 01-.006-.165c.006-.482.253-.89.754-1.247zm4.513 2.293l-.165.357s-.215.311-.45.272l-.092-.015-.078.049a2.724 2.724 0 01-.454.226c-.397.13-.89.192-1.462.184-.708-.014-1.276-.14-1.688-.38l-.037-.021-.048-.03-.491-.054c-.094-.11-.226-.34-.226-.34l-.135-.392-.008-.204c1.988-.626 3.79-.574 5.355.155.002.029-.02.193-.02.193zm.147.364v-.004l.003.004h-.003z","fill":"#858599"}]]},
      kwaipilot: {"slug":"kwaipilot-color","title":"Kwaipilot","paint":{},"nodes":[["path",{"d":"M11.765.03C5.327.03.108 5.25.108 11.686c0 3.514 1.556 6.665 4.015 8.804L9.89 8.665h6.451L9.31 23.083c.807.173 1.63.26 2.455.26 6.438 0 11.657-5.22 11.657-11.658S18.202.028 11.765.028V.03z","fill":0}],["path",{"d":"M4.123 20.489l6.362-13.046c.017-.036.035-.073.055-.11l.086-.18h.005a6.697 6.697 0 015.913-3.551c2.784 0 5.171 1.7 6.184 4.116-1.622-4.485-5.92-7.69-10.963-7.69C5.327.028.108 5.247.108 11.685c0 3.514 1.556 6.666 4.015 8.804z","fill":1}],["defs",{},[["linearGradient",{"gradientUnits":"userSpaceOnUse","id":0,"x1":"13.469","x2":"12.557","y1":"4.823","y2":"21.302"},[["stop",{"offset":".313","stopColor":"#9EC0E0"}],["stop",{"offset":"1","stopColor":"#fff"}]]],["linearGradient",{"gradientUnits":"userSpaceOnUse","id":1,"x1":"13.739","x2":"5.647","y1":"4.229","y2":"17.386"},[["stop",{"stopColor":"#fff"}],["stop",{"offset":"1","stopColor":"#BCD5EC"}]]]]]]},
      bfl: {"slug":"bfl","title":"Black Forest Labs","paint":{"fill":"currentColor","fillRule":"evenodd"},"nodes":[["path",{"d":"M17.113 10.248H14.56l-2.553-3.616-7.963 11.27h2.558l5.405-7.654h2.552l-5.404 7.653h2.565l5.392-7.653L24 20 19.97 20v-2.091l-2.857-4.044-2.842 4.037V20H0L12.008 3l5.105 7.249z"}]]},
    })

    // Generic placeholder for makers with no verified, redistributable mark. It is
    // deliberately abstract: never an access-provider logo, never a guess.
    const vendorStroke = attrs => ({
      ...attrs,
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.4,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
    })

    function renderBrandNodes(nodes, prefix) {
      return nodes.map(([tag, attrs, children], key) => {
        const props = { ...attrs, key }
        if (typeof props.id === 'number') props.id = `${prefix}-${props.id}`
        if (typeof props.fill === 'number') props.fill = `url(#${prefix}-${props.fill})`
        return children ? h(tag, props, ...renderBrandNodes(children, prefix)) : h(tag, props)
      })
    }

    function ModelVendorIcon({ vendor }) {
      const reactId = React.useId()
      const mark = typeof vendor === 'string' && Object.hasOwn(VENDOR_BRAND_MARKS, vendor)
        ? VENDOR_BRAND_MARKS[vendor] : null
      if (!mark) {
        return h('svg', {
          className: 'dmh-model-vendor',
          'data-vendor': 'generic',
          'data-icon': 'generic',
          width: 14,
          height: 14,
          viewBox: '0 0 16 16',
          focusable: 'false',
          'aria-hidden': 'true',
        },
          h('rect', vendorStroke({ x: 3.4, y: 3.4, width: 9.2, height: 9.2, rx: 2 })),
          h('path', vendorStroke({ d: 'M8 6v4M6 8h4' }))
        )
      }
      // Encode non-alphanumeric characters in React ids for SVG URL fragments.
      const prefix = `dmh-brand-${reactId.replace(/[^a-z0-9-]/gi, ch => `_${ch.codePointAt(0).toString(16)}_`)}`
      return h('svg', {
        className: 'dmh-model-vendor',
        'data-vendor': vendor,
        'data-icon': 'brand',
        width: 14,
        height: 14,
        viewBox: VENDOR_ICON_VIEWBOX,
        ...mark.paint,
        focusable: 'false',
        'aria-hidden': 'true',
      }, ...renderBrandNodes(mark.nodes, prefix))
    }

    const FALLBACK_MODEL_PRICES = Object.freeze({
      // DeepSeek (CNY native; Beijing peak 09:00-12:00 / 14:00-18:00 weekdays, off-peak 50% off)
      flash: { currency: 'CNY', input: 2, cacheHit: 0.04, output: 8, offPeak: { input: 1, cacheHit: 0.02, output: 4 } },
      pro: { currency: 'CNY', input: 9, cacheHit: 0.3, output: 27, offPeak: { input: 4.5, cacheHit: 0.15, output: 13.5 } },
      'deepseek-v3.2': { currency: 'USD', input: 0.28, cacheHit: 0.028, output: 0.42 },
      'deepseek-r1-0528': { currency: 'USD', input: 0.5, cacheHit: 0.35, output: 2.15 },

      // Google Gemini (USD native; official standard price)
      'gemini-4-neon': { currency: 'USD', input: 3, cacheHit: 0.15, output: 15 },
      'gemini-4-hydrogen': { currency: 'USD', input: 1.5, cacheHit: 0.075, output: 7.5 },
      'gemini-4-carbon': { currency: 'USD', input: 4, cacheHit: 0.2, output: 20 },
      'gemini-4-argon': { currency: 'USD', input: 4, cacheHit: 0.2, output: 20 },
      'gemini-3.8-flash': { currency: 'USD', input: 0.75, cacheHit: 0.075, output: 3.75 },
      'gemini-3.7-flash': { currency: 'USD', input: 0.75, cacheHit: 0.075, output: 3.75 },
      'gemini-flash': { currency: 'USD', input: 0.75, cacheHit: 0.075, output: 3.75 },
      'gemini-3.5-flash': { currency: 'USD', input: 1.5, cacheHit: 0.15, output: 9 },
      'gemini-3.5-flash-lite': { currency: 'USD', input: 0.3, cacheHit: 0.03, output: 2.5 },
      'gemini-3.1-pro-preview': { currency: 'USD', input: 2, cacheHit: 0.2, output: 12 },
      'gemini-pro': { currency: 'USD', input: 2, cacheHit: 0.2, output: 12 },
      'gemini-3.1-flash-lite': { currency: 'USD', input: 0.25, cacheHit: 0.025, output: 1.5 },
      'gemini-3.1-flash-lite-preview': { currency: 'USD', input: 0.25, cacheHit: 0.025, output: 1.5 },
      'gemini-3-flash-preview': { currency: 'USD', input: 0.5, cacheHit: 0.05, output: 3 },
      'gemini-2.5-pro': { currency: 'USD', input: 0.75, cacheHit: 0.075, output: 3.75 },
      'gemini-2.5-flash': { currency: 'USD', input: 0.3, cacheHit: 0.03, output: 2.5 },
      'gemini-2.5-flash-lite': { currency: 'USD', input: 0.1, cacheHit: 0.01, output: 0.4 },
      'gemini-flash-latest': { currency: 'USD', input: 0.75, cacheHit: 0.075, output: 3.75 },
      'gemini-flash-lite-latest': { currency: 'USD', input: 0.3, cacheHit: 0.03, output: 2.5 },

      // Anthropic Claude (USD native; official standard price)
      'claude-fable-5-2': { currency: 'USD', input: 8, cacheHit: 0.2, output: 40 },
      'claude-fable-5-1': { currency: 'USD', input: 10, cacheHit: 0.25, output: 50 },
      'claude-fable-5': { currency: 'USD', input: 10, cacheHit: 1, output: 50 },
      'claude-opus-5-5': { currency: 'USD', input: 4, cacheHit: 0.2, output: 20 },
      'claude-sonnet-5-5': { currency: 'USD', input: 2, cacheHit: 0.1, output: 10 },
      'claude-haiku-5-5': { currency: 'USD', input: 0.1, cacheHit: 0.01, output: 0.5 },
      'claude-opus-5': { currency: 'USD', input: 5, cacheHit: 0.5, output: 25 },
      'claude-sonnet-5': { currency: 'USD', input: 2, cacheHit: 0.2, output: 10 },
      'claude-opus-4-8': { currency: 'USD', input: 5, cacheHit: 0.5, output: 25 },
      'claude-opus-4-7': { currency: 'USD', input: 5, cacheHit: 0.5, output: 25 },
      'claude-opus-4-6': { currency: 'USD', input: 5, cacheHit: 0.5, output: 25 },
      'claude-opus-4-5': { currency: 'USD', input: 5, cacheHit: 0.5, output: 25 },
      'claude-sonnet-4-6': { currency: 'USD', input: 3, cacheHit: 0.3, output: 15 },
      'claude-sonnet-4-5': { currency: 'USD', input: 3, cacheHit: 0.3, output: 15 },
      'claude-haiku-4-5': { currency: 'USD', input: 1, cacheHit: 0.1, output: 5 },

      // OpenAI GPT (USD native; official standard price)
      'gpt-6.3-astra': { currency: 'USD', input: 8, cacheHit: 0.4, output: 40 },
      'gpt-6.2-astra': { currency: 'USD', input: 8, cacheHit: 0.4, output: 40 },
      'gpt-6-astra': { currency: 'USD', input: 10, cacheHit: 1, output: 50 },
      'gpt-6.2-sol': { currency: 'USD', input: 2, cacheHit: 0.1, output: 10 },
      'gpt-6.1-sol': { currency: 'USD', input: 2, cacheHit: 0.1, output: 10 },
      'gpt-6-sol': { currency: 'USD', input: 2, cacheHit: 0.2, output: 10 },
      'gpt-6.1-terra': { currency: 'USD', input: 1, cacheHit: 0.05, output: 5 },
      'gpt-6-luna': { currency: 'USD', input: 0.1, cacheHit: 0.01, output: 0.5 },
      'gpt-5.6-sol': { currency: 'USD', input: 5, cacheHit: 0.5, output: 30 },
      'gpt-5.6-terra': { currency: 'USD', input: 2, cacheHit: 0.2, output: 12 },
      'gpt-5.6-luna': { currency: 'USD', input: 0.2, cacheHit: 0.02, output: 1.2 },
      'gpt-5.5': { currency: 'USD', input: 5, cacheHit: 0.5, output: 30 },
      'gpt-5.4': { currency: 'USD', input: 2.5, cacheHit: 0.25, output: 15 },
      'gpt-5.4-mini': { currency: 'USD', input: 0.75, cacheHit: 0.075, output: 4.5 },
      'gpt-5.4-nano': { currency: 'USD', input: 0.2, cacheHit: 0.02, output: 1.25 },
      'gpt-5.3-codex': { currency: 'USD', input: 1.75, cacheHit: 0.175, output: 14 },
      'gpt-5.2': { currency: 'USD', input: 1.75, cacheHit: 0.175, output: 14 },
      'gpt-5.2-codex': { currency: 'USD', input: 1.75, cacheHit: 0.175, output: 14 },
      'gpt-5.1': { currency: 'USD', input: 1.25, cacheHit: 0.125, output: 10 },
      'gpt-5': { currency: 'USD', input: 1.25, cacheHit: 0.125, output: 10 },
      'gpt-5-mini': { currency: 'USD', input: 0.25, cacheHit: 0.025, output: 2 },
      'gpt-5-nano': { currency: 'USD', input: 0.05, cacheHit: 0.005, output: 0.4 },

      // xAI Grok (USD native; official standard price)
      'grok-4.7': { currency: 'USD', input: 2, cacheHit: 0.5, output: 6 },
      'grok-4.6': { currency: 'USD', input: 2, cacheHit: 0.5, output: 6 },
      'grok-4.5': { currency: 'USD', input: 2, cacheHit: 0.3, output: 6 },
      'grok-4.3': { currency: 'USD', input: 1.25, cacheHit: 0.2, output: 2.5 },

      // Zhipu GLM (CNY native)
      'glm-5.4': { currency: 'CNY', input: 8, cacheHit: 2, output: 28 },
      'glm-5.3': { currency: 'CNY', input: 8, cacheHit: 2, output: 28 },
      glm: { currency: 'CNY', input: 8, cacheHit: 2, output: 28 },
      'glm-5.3-flash': { currency: 'CNY', input: 0.8, cacheHit: 0.23, output: 2.8 },
      'glm-5.3-flashx': { currency: 'CNY', input: 2, cacheHit: 0.57, output: 7 },
      'glm-5.1': { currency: 'CNY', input: 6, cacheHit: 1.3, output: 24 },
      'glm-5-turbo': { currency: 'CNY', input: 5, cacheHit: 1.2, output: 22 },
      'glm-5v-turbo': { currency: 'CNY', input: 5, cacheHit: 1.2, output: 22 },
      'glm-5': { currency: 'CNY', input: 4, cacheHit: 1, output: 18 },
      'glm-4.7': { currency: 'CNY', input: 4, cacheHit: 1, output: 16 },
      'glm-4.6': { currency: 'CNY', input: 4, cacheHit: 0.8, output: 16 },
      'glm-4.5-air': { currency: 'CNY', input: 0.8, cacheHit: 0.16, output: 2 },
      'glm-4.7-flash': { currency: 'CNY', input: 0, cacheHit: 0, output: 0 },
      'glm-4.5-flash': { currency: 'CNY', input: 0, cacheHit: 0, output: 0 },

      // Qwen (CNY / USD official)
      'qwen4-max': { currency: 'CNY', input: 10, cacheHit: 0.5, output: 30 },
      'qwen-3.8-max': { currency: 'CNY', input: 12, cacheHit: 1.5, output: 36 },
      'qwen-3.8-flash': { currency: 'CNY', input: 0.8, cacheHit: 0.1, output: 2.7 },
      'qwen-3.8-27b': { currency: 'CNY', input: 3, cacheHit: 0.6, output: 12 },
      'qwen-max': { currency: 'CNY', input: 12, cacheHit: 1.2, output: 36 },
      'qwen3.7-plus': { currency: 'USD', input: 0.4, cacheHit: 0.04, output: 1.6 },
      'qwen-plus': { currency: 'CNY', input: 0.8, cacheHit: 0.08, output: 4.8 },
      'qwen-flash': { currency: 'CNY', input: 0.2, cacheHit: 0.02, output: 2 },

      // Kimi (CNY native)
      'kimi-k3': { currency: 'CNY', input: 20, cacheHit: 2, output: 100 },
      'kimi-k3.1-pro': { currency: 'CNY', input: 13, cacheHit: 1.3, output: 68 },
      'kimi-k3.1-pro-highspeed': { currency: 'CNY', input: 26, cacheHit: 1.3, output: 136 },
      'kimi-k2.8-preview': { currency: 'CNY', input: 6.5, cacheHit: 1.7, output: 27 },
      kimi: { currency: 'CNY', input: 6.5, cacheHit: 1.3, output: 27 },

      // MiniMax / Xiaomi MiMo / Tencent Hunyuan / StepFun / Space Bunny
      'minimax-m4': { currency: 'USD', input: 0.8, cacheHit: 0.05, output: 3.1 },
      'minimax-m3.1-flash': { currency: 'CNY', input: 1, cacheHit: 0.1, output: 4 },
      minimax: { currency: 'CNY', input: 2.1, cacheHit: 0.42, output: 8.4 },
      'minimax-m2.7-highspeed': { currency: 'CNY', input: 4.2, cacheHit: 0.42, output: 16.8 },
      'mimo-v2.6-pro': { currency: 'CNY', input: 3, cacheHit: 0.025, output: 6 },
      'mimo-v2.6-flash': { currency: 'CNY', input: 1, cacheHit: 0.02, output: 2 },
      'mimo-v2.6-pro-ultraspeed': { currency: 'CNY', input: 30, cacheHit: 0.25, output: 60 },
      'hunyuan-hy4': { currency: 'CNY', input: 6, cacheHit: 0.3, output: 18 },
      'hunyuan-hy4-flash': { currency: 'CNY', input: 0.5, cacheHit: 0.02, output: 2 },
      'hy4flash-free': { currency: 'CNY', input: 0, cacheHit: 0, output: 0 },
      'hunyuan-t1': { currency: 'CNY', input: 1, cacheHit: 0.1, output: 4 },
      'step-5': { currency: 'USD', input: 1, cacheHit: 0.1, output: 2.7 },
      'space-bunny': { currency: 'USD', input: 0.15, cacheHit: 0.03, output: 0.6 },
    })

    const FALLBACK_MODEL_ALIASES = Object.freeze({
      'gemini-3.6-flash': 'gemini-flash',
      'gemini-3-6-flash': 'gemini-flash',
      'gemini-3-7-flash': 'gemini-3.7-flash',
      'gemini-3-8-flash': 'gemini-3.8-flash',
      'gemini-pro-latest': 'gemini-pro',
      'gemini-3.1-pro': 'gemini-3.1-pro-preview',
      'gemini-3-flash': 'gemini-3-flash-preview',
      'gemini-pro-orchestrator': 'gemini-4-carbon',
      'gemini-pro-orchestrator-neon': 'gemini-4-neon',
      'gemini-pro-orchestrator-argon': 'gemini-4-argon',
      'gemini-pro-orchestrator-g1-pro': 'gemini-4-argon',
      'deepseek-flash': 'flash',
      'deepseek-v4-flash': 'flash',
      'deepseek-v4.1-flash': 'flash',
      'deepseek-v4.1-flash-1017': 'flash',
      'deepseek-v4.1-flash-1214': 'flash',
      'deepseek-v4.1-flash-sg': 'flash',
      'deepseek-v4.1': 'flash',
      'deepseek-chat': 'flash',
      'deepseek-pro': 'pro',
      'deepseek-v4-pro': 'pro',
      'deepseek-v4-pro-0813': 'pro',
      'deepseek-reasoner': 'pro',
      'claude-fable': 'claude-fable-5-1',
      'glm-5.2': 'glm',
      'glm-5-4': 'glm-5.4',
      'qwen3.8-max': 'qwen-3.8-max',
      'qwen3.8-flash': 'qwen-3.8-flash',
      'qwen3.8-27b': 'qwen-3.8-27b',
      'qwen3.7-max': 'qwen-max',
      'qwen3.5-plus': 'qwen-plus',
      'qwen3.5-flash': 'qwen-flash',
      'kimi-k3-1': 'kimi-k3.1-pro',
      'kimi-for-coding': 'kimi-k2.8-preview',
      'kimi-k2.7-code': 'kimi',
      'minimax-m3': 'minimax',
      'minimax-m2.7': 'minimax',
      'minimax/m4': 'minimax-m4',
      m4: 'minimax-m4',
      hy4: 'hunyuan-hy4',
      hy4std: 'hunyuan-hy4',
      'hy4-flash': 'hunyuan-hy4-flash',
      'hy4-flash-free': 'hy4flash-free',
      'step-5-preview': 'step-5',
    })

    // Only DeepSeek officially bills by time-of-day peak/off-peak tiers.
    // Other providers' batch/Flex tiers are separate service levels, not peak pricing.
    const OFFICIAL_PEAK_MODEL_KEYS = new Set(['flash', 'pro'])

    function resolvePricingLookup(pricingDoc, userPrices) {
      const rate = typeof pricingDoc?.rate === 'number' && Number.isFinite(pricingDoc.rate) && pricingDoc.rate > 0
        ? pricingDoc.rate
        : null
      const map = new Map()
      const aliases = new Map(Object.entries(FALLBACK_MODEL_ALIASES))
      for (const [k, v] of Object.entries(FALLBACK_MODEL_PRICES)) {
        map.set(k, v)
      }
      if (pricingDoc?.aliases && typeof pricingDoc.aliases === 'object') {
        for (const [k, v] of Object.entries(pricingDoc.aliases)) {
          if (typeof k === 'string' && typeof v === 'string' && k.trim() && v.trim()) {
            aliases.set(k.trim().toLowerCase(), v.trim().toLowerCase())
          }
        }
      }
      const isRuntimeLive = pricingDoc?.source === 'live'
      const resolveKnownFallback = rawKey => {
        const tail = rawKey.includes('/') ? rawKey.slice(rawKey.lastIndexOf('/') + 1) : rawKey
        const aliased = aliases.get(rawKey) || aliases.get(tail)
        return FALLBACK_MODEL_PRICES[rawKey] || FALLBACK_MODEL_PRICES[tail] || (aliased ? FALLBACK_MODEL_PRICES[aliased] : undefined)
      }
      if (Array.isArray(pricingDoc?.catalog)) {
        for (const row of pricingDoc.catalog) {
          if (row && typeof row.key === 'string' && row.price && typeof row.price === 'object') {
            const key = row.key.trim().toLowerCase()
            const fallback = resolveKnownFallback(key)
            // Official DeepSeek peak/off-peak entries follow the host's maintained catalog;
            // everything else prefers our newer first-party live/fallback prices.
            if (isRuntimeLive && fallback && !OFFICIAL_PEAK_MODEL_KEYS.has(key)) continue
            map.set(key, row.price)
          }
        }
      }
      // Billing's live prices and extraModels mix gateways without provider IDs.
      // Only accept the legacy non-live price map as a default catalog.
      if (!isRuntimeLive && pricingDoc?.prices && typeof pricingDoc.prices === 'object') {
        for (const [k, v] of Object.entries(pricingDoc.prices)) {
          if (!v || typeof v !== 'object') continue
          const key = k.trim().toLowerCase()
          if (map.get(key)?.offPeak && !v.offPeak) continue
          map.set(key, { ...v, currency: v.currency || map.get(key)?.currency || 'USD' })
        }
      }
      if (pricingDoc?.livePrices && typeof pricingDoc.livePrices === 'object') {
        for (const [k, v] of Object.entries(pricingDoc.livePrices)) {
          if (v && typeof v === 'object') {
            const key = k.trim().toLowerCase()
            const prev = map.get(key) || resolveKnownFallback(key)
            if (prev?.currency === 'CNY' && v.currency !== 'CNY') continue
            map.set(key, {
              ...v,
              currency: v.currency || 'USD',
              ...(!v.offPeak && prev?.offPeak ? { offPeak: prev.offPeak } : {}),
            })
          }
        }
      }
      // Strip non-official peak/off-peak tiers (e.g. Gemini Flex "offPeak" or batch prices)
      // so only DeepSeek's real time-of-day peak pricing shows two rows.
      for (const [key, price] of map.entries()) {
        if (price && typeof price === 'object' && price.offPeak && !OFFICIAL_PEAK_MODEL_KEYS.has(key)) {
          const { offPeak: _offPeak, ...flat } = price
          map.set(key, flat)
        }
      }
      if (Array.isArray(userPrices)) {
        for (const entry of userPrices) {
          if (!entry || typeof entry.key !== 'string' || !entry.key.trim() || entry.origin) continue
          const key = entry.key.trim().toLowerCase()
          map.set(key, { ...entry, userPriced: true })
        }
      }
      return { rate, map, aliases, providerPrices: pricingDoc?.providerPrices, userPrices }
    }

    function providerPrice(lookup, providerId, model) {
      const id = String(model.id || '').trim().toLowerCase()
      const provider = String(providerId || '').trim().toLowerCase()
      const fallback = lookupModelPrice(lookup.map, id, lookup.aliases)
      if (!provider || !id) return fallback
      const origin = 'direct:' + provider
      const custom = Array.isArray(lookup.userPrices) && lookup.userPrices.find(e =>
        (e?.origin === origin || e?.origin === provider) && e.key?.toLowerCase() === id)
      if (custom) return { ...custom, userPriced: true }
      const rows = lookup.providerPrices?.[provider]
      const cost = model.cost
      const valid = v => Number.isFinite(v) && v >= 0
      const offer = valid(cost?.input) && valid(cost?.output) ? cost : rows?.[id]
      if (!valid(offer?.input) || !valid(offer?.output)) return fallback
      const hit = offer.cacheHit ?? offer.cacheRead ?? offer.cache_read
      return { ...offer, currency: offer.currency === 'CNY' ? 'CNY' : 'USD',
        cacheHit: valid(hit) ? hit : undefined, providerPriced: true }
    }

    function modelIdCandidates(modelId) {
      if (!modelId) return []
      const raw = String(modelId).trim().toLowerCase()
      if (!raw) return []
      const slash = raw.lastIndexOf('/')
      const base = slash >= 0 ? raw.slice(slash + 1) : raw
      const norm = base.replace(/-\d{8}$/, '')
      const noEffort = norm.replace(/-(?:low|medium|high|max|ultra|xhigh|minimal|off)$/, '')
      const dashed = noEffort.replace(/\./g, '-')
      return [...new Set([raw, base, norm, noEffort, `${noEffort}-preview`, dashed, `${dashed}-preview`].filter(Boolean))]
    }

    function lookupModelPrice(map, modelId, aliases) {
      if (!modelId || map.size === 0) return null
      for (const candidate of modelIdCandidates(modelId)) {
        const direct = map.get(candidate)
        const aliased = aliases?.get(candidate)
        const aliasedPrice = aliased ? map.get(aliased) : undefined
        // A user's explicit custom price for this exact id wins; otherwise an official
        // alias (e.g. deepseek-chat -> flash CNY peak/off-peak) beats a flat third-party entry.
        if (direct?.userPriced) return direct
        if (aliasedPrice) return aliasedPrice
        if (direct) return direct
      }
      return null
    }

    function resolvePriceStorageKey(modelId, aliases, map) {
      const candidates = modelIdCandidates(modelId)
      if (candidates.length === 0) return ''
      for (const candidate of candidates) {
        const aliased = aliases?.get(candidate)
        if (aliased) return aliased
        if (map?.has(candidate)) return candidate
      }
      return candidates[candidates.length - 1] === `${candidates[0]}-preview` ? candidates[0] : (candidates[2] || candidates[0])
    }

    function convertPriceUnit(value, fromCurrency, toCurrency, rate) {
      const n = Number(value)
      if (!Number.isFinite(n) || n < 0) return null
      const from = fromCurrency === 'CNY' ? 'CNY' : 'USD'
      const to = toCurrency === 'CNY' || toCurrency === 'USD' ? toCurrency : from
      if (from === to) return n
      const fx = typeof rate === 'number' && Number.isFinite(rate) && rate > 0 ? rate : DEFAULT_USD_TO_CNY
      return from === 'USD' ? n * fx : n / fx
    }

    function formatPriceUnit(value, converted) {
      const n = Number(value)
      if (!Number.isFinite(n) || n < 0) return null
      if (!converted) return Number(n.toFixed(4)).toString()
      if (n === 0) return '0'
      if (n >= 0.1) return Number(n.toFixed(2)).toString()
      if (n >= 0.01) return Number(n.toFixed(3)).toString()
      return Number(n.toFixed(4)).toString()
    }

    function formatModelPriceLine(price, t, displayCurrency, rate) {
      if (!price || typeof price !== 'object') return null
      const nativeCurrency = price.currency === 'CNY' ? 'CNY' : 'USD'
      const targetCurrency = displayCurrency === 'CNY' || displayCurrency === 'USD' ? displayCurrency : nativeCurrency
      const converted = nativeCurrency !== targetCurrency
      const fmtVal = raw => {
        const val = convertPriceUnit(raw, nativeCurrency, targetCurrency, rate)
        return val === null ? null : formatPriceUnit(val, converted)
      }
      const inp = fmtVal(price.input)
      const hit = fmtVal(price.cacheHit)
      const out = fmtVal(price.output)
      if (inp === null || out === null) return null
      const sym = targetCurrency === 'CNY' ? '¥' : '$'
      const hitText = hit === null ? '—' : sym + hit
      const off = price.offPeak && typeof price.offPeak === 'object' ? price.offPeak : null
      const offInp = off ? fmtVal(off.input) : null
      const offHit = off ? fmtVal(off.cacheHit) : null
      const offOut = off ? fmtVal(off.output) : null
      const hasValley = offInp !== null && offHit !== null && offOut !== null
      const suffix = price.userPriced ? ` · ${t('priceSourceCustom')}` : price.providerPriced ? ` · ${t('priceSourceProvider')}` : ''
      const missLabel = t('priceRowMiss')
      const hitLabel = t('priceRowHit')
      const outLabel = t('priceRowOut')
      if (hasValley) {
        const vLabel = t('priceRowValley')
        const pLabel = t('priceRowPeak')
        const lines = [
          `${pLabel} · ${missLabel} ${sym}${inp} · ${hitLabel} ${hitText} · ${outLabel} ${sym}${out}`,
          `${vLabel} · ${missLabel} ${sym}${offInp} · ${hitLabel} ${sym}${offHit} · ${outLabel} ${sym}${offOut}`,
        ]
        const title = `${t('priceInputMiss')} / ${t('priceInputHit')} / ${t('priceOutput')} (${t('pricePerMillion')}): ${pLabel} ${sym}${inp} / ${sym}${hit} / ${sym}${out} · ${vLabel} ${sym}${offInp} / ${sym}${offHit} / ${sym}${offOut}${suffix}`
        return { text: lines.join('\n'), lines, title }
      }
      const line = `${missLabel} ${sym}${inp} · ${hitLabel} ${hitText} · ${outLabel} ${sym}${out}`
      const title = `${t('priceInputMiss')} ${sym}${inp} · ${t('priceInputHit')} ${hitText} · ${t('priceOutput')} ${sym}${out} (${t('pricePerMillion')})${suffix}`
      return { text: line, lines: [line], title }
    }

    // Single source of truth for "how much did this cost": both the stacked chart
    // and the per-model detail list price usage rows through this helper, so the
    // detail view can never disagree with the chart above it.
    function createUsagePricer(usageDoc, pricingDoc, userPrices, displayCurrency) {
      const lookup = resolvePricingLookup(pricingDoc, userPrices)
      const { rate, map } = lookup
      const modelsById = new Map((pricingDoc?.providerModels || []).map(m => [m.id, m]))
      const effectiveRate = rate !== null ? rate : DEFAULT_USD_TO_CNY
      const targetCurrency = displayCurrency === 'CNY' || displayCurrency === 'USD'
        ? displayCurrency
        : (rate !== null ? 'CNY' : 'USD')
      const symbol = targetCurrency === 'CNY' ? '¥' : '$'
      const cnyToDisplay = raw => (targetCurrency === 'CNY' ? raw : raw / effectiveRate)
      const usdToDisplay = raw => (targetCurrency === 'CNY' ? raw * effectiveRate : raw)
      // Returns null when neither a resolvable price nor a reported cost exists,
      // so an unknown cost stays unknown instead of being invented as 0.
      const priceModelRow = (modelId, m) => {
        const inp = Number(m?.input) || 0
        const cr = Number(m?.cacheRead) || 0
        const cw = Number(m?.cacheWrite) || 0
        const out = Number(m?.output) || 0
        const p = providerPrice(lookup, usageDoc.providerId, modelsById.get(modelId) || { id: modelId })
        if (p) {
          const cwPrice = typeof p.cacheWrite === 'number' && Number.isFinite(p.cacheWrite) ? p.cacheWrite : (Number(p.input) || 0)
          const conv = p.currency === 'CNY' ? cnyToDisplay : usdToDisplay
          return {
            miss: conv((inp * (Number(p.input) || 0)) / 1e6),
            hit: conv((cr * (p.cacheHit ?? p.input) + cw * cwPrice) / 1e6),
            out: conv((out * (Number(p.output) || 0)) / 1e6),
          }
        }
        if (typeof m?.costUsd === 'number' && Number.isFinite(m.costUsd) && m.costUsd > 0) {
          const d = usdToDisplay(m.costUsd)
          const totalPart = inp + cr + cw + out
          if (totalPart > 0) {
            return {
              miss: d * (inp / totalPart),
              hit: d * ((cr + cw) / totalPart),
              out: d * (out / totalPart),
            }
          }
          return { miss: d, hit: 0, out: 0 }
        }
        return null
      }
      return { lookup, map, modelsById, symbol, priceModelRow, cnyToDisplay, usdToDisplay }
    }

    function enrichUsageView(usageDoc, pricingDoc, userPrices, displayCurrency) {
      if (!usageDoc || typeof usageDoc !== 'object') return null
      const pricer = createUsagePricer(usageDoc, pricingDoc, userPrices, displayCurrency)
      const { map, symbol, priceModelRow, usdToDisplay } = pricer
      const enrichBucket = b => {
        const tokens = typeof b?.tokens === 'number' && Number.isFinite(b.tokens) ? b.tokens : 0
        const rawIn = Number(b?.input) || 0
        const rawCr = Number(b?.cacheRead) || 0
        const rawCw = Number(b?.cacheWrite) || 0
        const rawOut = Number(b?.output) || 0
        const rawPartSum = rawIn + rawCr + rawCw + rawOut
        const missTokens = rawPartSum > 0 ? rawIn : tokens
        const hitTokens = rawCr + rawCw
        const outputTokens = rawOut

        let missCost = 0
        let hitCost = 0
        let outputCost = 0
        const addFallbackCost = (usd, mInp, mCr, mCw, mOut) => {
          const d = usdToDisplay(usd)
          const totalPart = mInp + mCr + mCw + mOut
          if (totalPart > 0) {
            missCost += d * (mInp / totalPart)
            hitCost += d * ((mCr + mCw) / totalPart)
            outputCost += d * (mOut / totalPart)
          } else {
            missCost += d
          }
        }
        const models = b?.models && typeof b.models === 'object' ? Object.entries(b.models) : []
        if (models.length > 0 && map.size > 0) {
          for (const [modelId, m] of models) {
            const priced = priceModelRow(modelId, m)
            if (priced) {
              missCost += priced.miss
              hitCost += priced.hit
              outputCost += priced.out
            }
          }
        } else if (typeof b?.costUsd === 'number' && Number.isFinite(b.costUsd) && b.costUsd > 0) {
          addFallbackCost(b.costUsd, rawIn, rawCr, rawCw, rawOut)
        }
        const cost = missCost + hitCost + outputCost
        return {
          key: String(b?.key ?? ''),
          label: String(b?.label ?? b?.key ?? ''),
          tokens,
          missTokens,
          hitTokens,
          outputTokens,
          cost,
          missCost,
          hitCost,
          outputCost,
        }
      }
      const days = (Array.isArray(usageDoc.days) ? usageDoc.days : []).map(enrichBucket)
      const days7 = days.slice(-7)
      const hours = (Array.isArray(usageDoc.hours) ? usageDoc.hours : []).map(enrichBucket)
      const total30dTokens = days.reduce((s, d) => s + d.tokens, 0)
      const total7dTokens = days7.reduce((s, d) => s + d.tokens, 0)
      const totalTodayTokens = hours.reduce((s, h) => s + h.tokens, 0)
      const total30dCost = days.reduce((s, d) => s + d.cost, 0)
      const total7dCost = days7.reduce((s, d) => s + d.cost, 0)
      const totalTodayCost = hours.reduce((s, h) => s + h.cost, 0)
      const hasAnyUsage = Boolean(usageDoc.hasAnyUsage || total30dTokens > 0 || totalTodayTokens > 0)
      return {
        providerId: usageDoc.providerId,
        symbol,
        days,
        days7,
        hours,
        total30dTokens,
        total7dTokens,
        totalTodayTokens,
        total30dCost,
        total7dCost,
        totalTodayCost,
        hasAnyUsage,
      }
    }

    function usageBucketsForRange(usageDoc, rangeMode) {
      if (!usageDoc || typeof usageDoc !== 'object') return []
      const days = Array.isArray(usageDoc.days) ? usageDoc.days : []
      const hours = Array.isArray(usageDoc.hours) ? usageDoc.hours : []
      if (rangeMode === '24h') return hours
      if (rangeMode === '30d') return days
      return days.slice(-7)
    }

    // Per-model usage for the selected range, ordered by raw total tokens
    // (descending) with the model id as a stable secondary key. Display strings
    // and costs never take part in the ordering.
    function buildUsageDetailRows(usageDoc, pricingDoc, userPrices, displayCurrency, rangeMode) {
      if (!usageDoc || typeof usageDoc !== 'object') return { rows: [], symbol: '¥' }
      const pricer = createUsagePricer(usageDoc, pricingDoc, userPrices, displayCurrency)
      const byId = new Map()
      for (const bucket of usageBucketsForRange(usageDoc, rangeMode)) {
        const models = bucket?.models && typeof bucket.models === 'object' ? bucket.models : null
        if (!models) continue
        for (const [modelId, m] of Object.entries(models)) {
          if (typeof modelId !== 'string' || modelId.trim() === '') continue
          const partSum = (Number(m?.input) || 0) + (Number(m?.cacheRead) || 0) +
            (Number(m?.cacheWrite) || 0) + (Number(m?.output) || 0)
          const tokens = partSum > 0
            ? partSum
            : (typeof m?.tokens === 'number' && Number.isFinite(m.tokens) ? m.tokens : 0)
          const priced = pricer.priceModelRow(modelId, m)
          if (tokens <= 0 && !priced) continue
          let row = byId.get(modelId)
          if (!row) {
            const catalogModel = pricer.modelsById.get(modelId)
            const displayName = typeof catalogModel?.name === 'string' && catalogModel.name.trim()
              ? catalogModel.name.trim()
              : modelId
            row = { modelId, name: displayName, tokens: 0, cost: 0, costKnown: true }
            byId.set(modelId, row)
          }
          row.tokens += tokens
          if (priced) row.cost += priced.miss + priced.hit + priced.out
          else row.costKnown = false
        }
      }
      const rows = [...byId.values()].sort((a, b) => {
        if (b.tokens !== a.tokens) return b.tokens - a.tokens
        if (a.modelId === b.modelId) return 0
        return a.modelId < b.modelId ? -1 : 1
      })
      return { rows, symbol: pricer.symbol }
    }


    function formatAxisValue(val, isCost, symbol) {
      const n = typeof val === 'number' && Number.isFinite(val) && val > 0 ? val : 0
      if (n === 0) return '0'
      if (isCost) {
        const sym = symbol === '$' ? '$' : '¥'
        if (n < 0.01) return `${sym}${n.toFixed(3).replace(/0+$/, '').replace(/\.$/, '')}`
        if (n < 10) return `${sym}${n.toFixed(2)}`
        return `${sym}${n.toFixed(1)}`
      }
      if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`
      if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`
      return String(Math.round(n))
    }

    function formatDayAxisTick(row) {
      const key = typeof row?.key === 'string' ? row.key : ''
      if (/^\d{4}-\d{2}-\d{2}$/.test(key)) return key.slice(5)
      const label = typeof row?.label === 'string' ? row.label : ''
      return label.replace('/', '-')
    }

    function UsageChartPanel({
      providerId,
      usageState,
      pricingDoc,
      userPrices,
      displayCurrency,
      rangeMode,
      metricMode,
      onSelectRange,
      onSelectMetric,
      onToggleRange,
      onToggleMetric,
      t,
    }) {
      const [hoveredIdx, setHoveredIdx] = React.useState(null)
      React.useEffect(() => {
        setHoveredIdx(null)
      }, [providerId, rangeMode, metricMode])
      const view = usageState?.providerId === providerId && usageState.data
        ? enrichUsageView(usageState.data, pricingDoc, userPrices, displayCurrency)
        : null
      const blankRow = (key, label) => ({
        key,
        label,
        tokens: 0,
        missTokens: 0,
        hitTokens: 0,
        outputTokens: 0,
        cost: 0,
        missCost: 0,
        hitCost: 0,
        outputCost: 0,
      })
      const rows = view
        ? (rangeMode === '24h' ? view.hours : (rangeMode === '30d' ? view.days : view.days7))
        : (rangeMode === '24h'
          ? Array.from({ length: 24 }, (_, idx) => blankRow(String(idx).padStart(2, '0'), String(idx).padStart(2, '0')))
          : (rangeMode === '30d'
            ? Array.from({ length: 30 }, (_, idx) => blankRow(String(idx), ''))
            : Array.from({ length: 7 }, (_, idx) => blankRow(String(idx), ''))))
      const isCost = metricMode === 'cost'
      const symbol = view?.symbol ?? '¥'
      const values = rows.map(r => (isCost ? r.cost : r.tokens))
      const maxVal = values.reduce((m, v) => (v > m ? v : m), 0)
      const totalVal = rangeMode === '24h'
        ? (isCost ? (view?.totalTodayCost ?? 0) : (view?.totalTodayTokens ?? 0))
        : (rangeMode === '30d'
          ? (isCost ? (view?.total30dCost ?? 0) : (view?.total30dTokens ?? 0))
          : (isCost ? (view?.total7dCost ?? 0) : (view?.total7dTokens ?? 0)))
      const summaryText = isCost
        ? formatCompactCost(totalVal, symbol)
        : formatCompactTokens(totalVal)
      const titleText = rangeMode === '24h'
        ? (isCost ? t('usageTodayCost') : t('usageTodayToken'))
        : (isCost ? t('usageDailyCost') : t('usageDailyToken'))

      const handleRangeClick = target => {
        if (typeof onSelectRange === 'function') onSelectRange(target)
        else if (typeof onToggleRange === 'function' && target !== rangeMode) onToggleRange()
      }
      const handleMetricClick = target => {
        if (typeof onSelectMetric === 'function') onSelectMetric(target)
        else if (typeof onToggleMetric === 'function' && target !== metricMode) onToggleMetric()
      }

      const rangePos = rangeMode === '24h' ? '0' : (rangeMode === '30d' ? '2' : '1')
      const density = rangeMode === '24h' ? '24' : (rangeMode === '30d' ? '30' : '7')
      const yTop = maxVal > 0 ? formatAxisValue(maxVal, isCost, symbol) : ''
      const yMid = maxVal > 0 ? formatAxisValue(maxVal / 2, isCost, symbol) : ''
      const xTicks = rangeMode === '24h'
        ? ['00', '04', '08', '12', '16', '20', '23']
        : (rangeMode === '30d'
          ? [0, 7, 14, 21, rows.length - 1]
            .filter((idx, pos, arr) => idx >= 0 && idx < rows.length && arr.indexOf(idx) === pos)
            .map(idx => formatDayAxisTick(rows[idx]))
          : rows.map(formatDayAxisTick))

      const hoveredRow = hoveredIdx !== null && hoveredIdx >= 0 && hoveredIdx < rows.length ? rows[hoveredIdx] : null
      const hoveredRatio = hoveredRow && rows.length > 1 ? hoveredIdx / (rows.length - 1) : 0.5
      const hoveredAlign = hoveredRatio <= 0.25 ? 'left' : (hoveredRatio >= 0.75 ? 'right' : 'center')
      const hoveredTooltipStyle = hoveredAlign === 'center' ? { left: `${Math.round(hoveredRatio * 100)}%` } : undefined
      const hoveredTitle = hoveredRow
        ? (rangeMode === '24h'
          ? `${hoveredRow.label}:00`
          : (hoveredRow.key && /^\d{4}-\d{2}-\d{2}$/.test(hoveredRow.key) ? hoveredRow.key : formatDayAxisTick(hoveredRow)))
        : ''

      return h('section', { className: 'dmh-usage-half', 'aria-label': t('usageTitle') },
        h('div', { className: 'dmh-usage-head' },
          h('div', {
            className: 'dmh-usage-title-wrap',
            title: `${titleText}: ${summaryText}`,
          },
            h('span', { className: 'dmh-usage-title' }, titleText),
            h('span', { className: 'dmh-usage-summary' }, summaryText)
          ),
          h('div', { className: 'dmh-usage-toggles' },
            h('div', {
              className: 'dmh-usage-seg',
              role: 'group',
              'data-seg': 'range',
              'data-count': '3',
              'data-pos': rangePos,
              'aria-label': t('usageToggleRangeAria'),
            },
              h('span', { className: 'dmh-usage-seg-thumb', 'aria-hidden': 'true' }),
              h('button', {
                type: 'button',
                className: 'dmh-usage-toggle',
                'data-toggle': 'range',
                'data-value': '24h',
                'data-active': rangeMode === '24h' ? 'true' : undefined,
                'aria-pressed': rangeMode === '24h' ? 'true' : 'false',
                onClick: () => handleRangeClick('24h'),
              }, t('usageRange24h')),
              h('button', {
                type: 'button',
                className: 'dmh-usage-toggle',
                'data-toggle': 'range',
                'data-value': '7d',
                'data-active': rangeMode !== '24h' && rangeMode !== '30d' ? 'true' : undefined,
                'aria-pressed': rangeMode !== '24h' && rangeMode !== '30d' ? 'true' : 'false',
                onClick: () => handleRangeClick('7d'),
              }, t('usageRange7d')),
              h('button', {
                type: 'button',
                className: 'dmh-usage-toggle',
                'data-toggle': 'range',
                'data-value': '30d',
                'data-active': rangeMode === '30d' ? 'true' : undefined,
                'aria-pressed': rangeMode === '30d' ? 'true' : 'false',
                onClick: () => handleRangeClick('30d'),
              }, t('usageRange30d'))
            ),
            h('div', {
              className: 'dmh-usage-seg',
              role: 'group',
              'data-seg': 'metric',
              'data-count': '2',
              'data-pos': isCost ? '1' : '0',
              'aria-label': t('usageToggleMetricAria'),
            },
              h('span', { className: 'dmh-usage-seg-thumb', 'aria-hidden': 'true' }),
              h('button', {
                type: 'button',
                className: 'dmh-usage-toggle',
                'data-toggle': 'metric',
                'data-value': 'tokens',
                'data-active': !isCost ? 'true' : undefined,
                'aria-pressed': !isCost ? 'true' : 'false',
                onClick: () => handleMetricClick('tokens'),
              }, t('usageMetricTokens')),
              h('button', {
                type: 'button',
                className: 'dmh-usage-toggle',
                'data-toggle': 'metric',
                'data-value': 'cost',
                'data-active': isCost ? 'true' : undefined,
                'aria-pressed': isCost ? 'true' : 'false',
                onClick: () => handleMetricClick('cost'),
              }, t('usageMetricCost'))
            )
          )
        ),
        h('div', { className: 'dmh-usage-chart' },
          h('div', { className: 'dmh-usage-yaxis', 'aria-hidden': 'true' },
            h('span', null, yTop),
            h('span', null, yMid),
            h('span', null, '0')
          ),
          h('div', {
            className: 'dmh-usage-plot',
            onMouseLeave: () => setHoveredIdx(null),
          },
            h('div', { className: 'dmh-usage-grid', 'aria-hidden': 'true' },
              h('span', { className: 'dmh-usage-gridline' }),
              h('span', { className: 'dmh-usage-gridline' }),
              h('span', { className: 'dmh-usage-gridline' })
            ),
            h('div', {
              className: 'dmh-usage-bars',
              'data-density': density,
            },
              rows.map((row, idx) => {
                const v = values[idx]
                const pct = maxVal > 0 && v > 0 ? Math.max(3, Math.round((v / maxVal) * 1000) / 10) : 0
                const missVal = isCost ? row.missCost : row.missTokens
                const hitVal = isCost ? row.hitCost : row.hitTokens
                const outVal = isCost ? row.outputCost : row.outputTokens
                return h('div', {
                  className: 'dmh-usage-bar-slot',
                  key: row.key || idx,
                  tabIndex: 0,
                  'data-hovered': hoveredIdx === idx ? 'true' : undefined,
                  onMouseEnter: () => setHoveredIdx(idx),
                  onFocus: () => setHoveredIdx(idx),
                  onBlur: () => setHoveredIdx(prev => (prev === idx ? null : prev)),
                },
                  h('div', {
                    className: 'dmh-usage-bar',
                    'data-nonzero': v > 0 ? 'true' : undefined,
                    'data-peak': maxVal > 0 && v === maxVal ? 'true' : undefined,
                    style: { height: `${pct}%` },
                  },
                    missVal > 0 ? h('span', { className: 'dmh-usage-seg-miss', style: { flexGrow: missVal } }) : null,
                    hitVal > 0 ? h('span', { className: 'dmh-usage-seg-hit', style: { flexGrow: hitVal } }) : null,
                    outVal > 0 ? h('span', { className: 'dmh-usage-seg-out', style: { flexGrow: outVal } }) : null
                  )
                )
              })
            ),
            hoveredRow ? h('div', {
              className: 'dmh-usage-tooltip',
              role: 'status',
              'data-align': hoveredAlign,
              style: hoveredTooltipStyle,
            },
              h('div', { className: 'dmh-usage-tooltip-head' },
                h('span', null, hoveredTitle),
                h('span', null, isCost ? formatCompactCost(hoveredRow.cost, symbol) : formatCompactTokens(hoveredRow.tokens))
              ),
              h('div', { className: 'dmh-usage-tooltip-row' },
                h('span', { className: 'dmh-usage-tooltip-key' },
                  h('span', { className: 'dmh-usage-legend-dot', 'data-kind': 'miss', 'aria-hidden': 'true' }),
                  t('usageLegendMiss')
                ),
                h('span', { className: 'dmh-usage-tooltip-val' },
                  isCost ? formatCompactCost(hoveredRow.missCost, symbol) : formatCompactTokens(hoveredRow.missTokens)
                )
              ),
              h('div', { className: 'dmh-usage-tooltip-row' },
                h('span', { className: 'dmh-usage-tooltip-key' },
                  h('span', { className: 'dmh-usage-legend-dot', 'data-kind': 'hit', 'aria-hidden': 'true' }),
                  t('usageLegendHit')
                ),
                h('span', { className: 'dmh-usage-tooltip-val' },
                  isCost ? formatCompactCost(hoveredRow.hitCost, symbol) : formatCompactTokens(hoveredRow.hitTokens)
                )
              ),
              h('div', { className: 'dmh-usage-tooltip-row' },
                h('span', { className: 'dmh-usage-tooltip-key' },
                  h('span', { className: 'dmh-usage-legend-dot', 'data-kind': 'out', 'aria-hidden': 'true' }),
                  t('usageLegendOut')
                ),
                h('span', { className: 'dmh-usage-tooltip-val' },
                  isCost ? formatCompactCost(hoveredRow.outputCost, symbol) : formatCompactTokens(hoveredRow.outputTokens)
                )
              ),
              h('div', { className: 'dmh-usage-tooltip-foot' },
                h('span', null, isCost ? t('usageMetricTokens') : t('usageMetricCost')),
                h('span', null, isCost ? formatCompactTokens(hoveredRow.tokens) : formatCompactCost(hoveredRow.cost, symbol))
              )
            ) : null
          ),
          h('div', {
            className: 'dmh-usage-axis',
            'data-density': density,
            'aria-hidden': 'true',
          },
            xTicks.map((tick, idx) => h('span', { className: 'dmh-usage-axis-tick', key: idx }, tick))
          )
        ),
        h('div', { className: 'dmh-usage-legend' },
          h('span', { className: 'dmh-usage-legend-item' },
            h('span', { className: 'dmh-usage-legend-dot', 'data-kind': 'miss', 'aria-hidden': 'true' }),
            t('usageLegendMiss')
          ),
          h('span', { className: 'dmh-usage-legend-item' },
            h('span', { className: 'dmh-usage-legend-dot', 'data-kind': 'hit', 'aria-hidden': 'true' }),
            t('usageLegendHit')
          ),
          h('span', { className: 'dmh-usage-legend-item' },
            h('span', { className: 'dmh-usage-legend-dot', 'data-kind': 'out', 'aria-hidden': 'true' }),
            t('usageLegendOut')
          )
        )
      )
    }

    function visibleQuotaView(quotaState) {
      if (!quotaState?.providerId || !quotaState.data) return null
      const view = extractQuotaView(quotaState.data, quotaState.providerId)
      const creditBalance = formatDecimalTwoPlaces(view.credits?.balance)
      if (!view.fiveHour && !view.weekly && !view.monthly && !view.extraWindows?.length &&
          !view.credits?.unlimited && creditBalance === null && !view.balances.length) return null
      return { ...view, creditBalance }
    }

    function hasQuotaData(quotaState) {
      return visibleQuotaView(quotaState) !== null
    }

    // Title row shared by every lower-half mode: 「配额余额 [刷新余额] [配额/详情]」.
    // It is rendered exactly once, inside the constant sidebar shell, so switching
    // modes never remounts it and a focused toggle button keeps its focus.
    // The refresh button always follows the *quota* state (support + in-flight),
    // whichever mode is showing.
    function quotaHeadElements({ providerName, supported, loading, onRefresh, mode, onSelectMode, t }) {
      const showToggle = typeof onSelectMode === 'function'
      const refreshBtn = h('button', {
        type: 'button',
        className: 'dmh-btn',
        'data-action': 'quota-refresh',
        disabled: !supported || Boolean(loading),
        'aria-busy': loading ? 'true' : undefined,
        onClick: onRefresh,
      }, loading ? t('refreshing') : t('quotaRefresh'))
      if (!showToggle) {
        return [
          h('span', { className: 'dmh-quota-title', key: 'title', title: providerName }, t('quotaTitle')),
          refreshBtn,
        ]
      }
      return [
        h('span', { className: 'dmh-quota-title', key: 'title', title: providerName }, t('quotaTitle')),
        h('span', { className: 'dmh-quota-head-actions', key: 'actions' },
          refreshBtn,
          h('div', {
            className: 'dmh-quota-seg',
            role: 'group',
            'data-seg': 'mode',
            'data-count': '2',
            'data-pos': mode === 'detail' ? '1' : '0',
            'aria-label': t('quotaModeToggleAria'),
          },
            h('span', { className: 'dmh-quota-seg-thumb', 'aria-hidden': 'true' }),
            h('button', {
              type: 'button',
              className: 'dmh-quota-seg-btn',
              'data-toggle': 'mode',
              'data-value': 'quota',
              'data-active': mode !== 'detail' ? 'true' : undefined,
              'aria-pressed': mode !== 'detail' ? 'true' : 'false',
              onClick: () => onSelectMode('quota'),
            }, t('quotaModeQuota')),
            h('button', {
              type: 'button',
              className: 'dmh-quota-seg-btn',
              'data-toggle': 'mode',
              'data-value': 'detail',
              'data-active': mode === 'detail' ? 'true' : undefined,
              'aria-pressed': mode === 'detail' ? 'true' : 'false',
              onClick: () => onSelectMode('detail'),
            }, t('quotaModeDetail'))
          )
        ),
      ]
    }

    // Content only — the title row lives in the constant shell above it.
    function QuotaPanel({ providerId, quotaState, locale, t }) {
      const view = visibleQuotaView(quotaState)
      if (!view || providerId !== quotaState.providerId) return null

      const renderPercentRow = (key, label, win) => {
        if (!win) return null
        const pct = Math.round((100 - win.usedPercent) * 10) / 10
        const remaining = formatTemplate(t('remainingPercent'), { value: formatPercent(pct, locale) })
        const resetFormatted = formatResetTime(win.resetsAt, locale)
        const resetText = resetFormatted ? formatTemplate(t('resetsAt'), { time: resetFormatted }) : null
        const danger = pct <= 10
        const warn = !danger && pct <= 25
        return h('div', { className: 'dmh-quota-row', key },
          h('div', { className: 'dmh-quota-row-top' },
            h('span', { className: 'dmh-quota-row-label-wrap' },
              h('span', { className: 'dmh-quota-row-label' }, label),
              resetText ? h('span', { className: 'dmh-quota-reset' }, resetText) : null
            ),
            h('span', { className: 'dmh-quota-row-value' }, remaining)
          ),
          h('div', {
            className: 'dmh-quota-bar',
            role: 'progressbar',
            'aria-label': label,
            'aria-valuemin': 0,
            'aria-valuemax': 100,
            'aria-valuenow': pct,
            'aria-valuetext': remaining,
          }, h('div', {
            className: 'dmh-quota-bar-fill',
            'data-warn': warn ? 'true' : undefined,
            'data-danger': danger ? 'true' : undefined,
            style: { width: `${pct}%` },
          }))
        )
      }

      const creditsValue = view.credits?.unlimited ? t('unlimited') : view.creditBalance
      const subtitle = [quotaState.data?.familyLabel, quotaState.data?.accountLabel].filter(Boolean).join(' · ')

      return h('section', { className: 'dmh-quota', 'aria-label': t('quotaTitle') },
        subtitle ? h('div', { className: 'dmh-quota-note' }, subtitle) : null,
        h('div', { className: 'dmh-quota-rows' },
          renderPercentRow('5h', t('quota5h'), view.fiveHour),
          renderPercentRow('weekly', t('quotaWeekly'), view.weekly),
          renderPercentRow('monthly', t('quotaMonthly'), view.monthly),
          ...(view.extraWindows ?? []).map((win, idx) =>
            renderPercentRow(`extra-${idx}`, win.label || t('quotaTitle'), win)
          ),
          creditsValue !== null ? h('div', { className: 'dmh-quota-row', key: 'credits' },
            h('div', { className: 'dmh-quota-row-top' },
              h('span', { className: 'dmh-quota-row-label' }, t('quotaCredits')),
              h('span', { className: 'dmh-quota-row-value' }, creditsValue)
            )
          ) : null,
          view.balances.length > 0 ? h('div', { className: 'dmh-quota-row', key: 'balance' },
            h('div', { className: 'dmh-quota-row-top' },
              h('span', { className: 'dmh-quota-row-label' }, t('quotaBalance')),
              h('span', { className: 'dmh-quota-wallets' },
                view.balances.map((wallet, idx) =>
                  h('span', { className: 'dmh-quota-wallet', key: `${wallet.kind}-${wallet.currency}-${idx}` },
                    `${wallet.kind === 'bonus' ? `${t('walletBonus')} ` : ''}${wallet.currency} ${formatDecimalTwoPlaces(wallet.balance)}`
                  )
                )
              )
            )
          ) : null
        )
      )
    }

    // Content only for the "no quota data at all" fallback.
    function QuotaUnavailablePanel({ t }) {
      return h('section', { className: 'dmh-quota', 'aria-label': t('quotaTitle') },
        h('div', { className: 'dmh-quota-note' }, t('unavailable'))
      )
    }

    // Per-model usage rows for the range selected on the chart above. Costs reuse
    // the chart's pricing rules; an unpriced model stays "unknown" instead of 0.
    // Content only — the title row lives in the constant shell above it.
    function UsageDetailPanel({
      providerId,
      usageState,
      pricingDoc,
      userPrices,
      displayCurrency,
      rangeMode,
      onRetryUsage,
      t,
    }) {
      const matched = usageState && usageState.providerId === providerId ? usageState : null
      const data = matched?.data ?? null
      const loading = Boolean(matched?.loading)
      const failed = Boolean(matched?.error)
      const detail = data
        ? buildUsageDetailRows(data, pricingDoc, userPrices, displayCurrency, rangeMode)
        : { rows: [], symbol: '¥' }

      // Terminal states get their own usage retry: the shared title-row refresh
      // follows the quota rules and stays disabled without a quota source.
      const retryBtn = typeof onRetryUsage === 'function'
        ? h('button', {
          type: 'button',
          className: 'dmh-btn',
          'data-action': 'usage-retry',
          disabled: loading,
          'aria-busy': loading ? 'true' : undefined,
          onClick: onRetryUsage,
        }, loading ? t('refreshing') : t('usageDetailRetry'))
        : null

      let body
      if (!data && loading) {
        body = h('div', { className: 'dmh-usage-detail-note', role: 'status' }, t('usageDetailLoading'))
      } else if (!data && failed) {
        body = h('div', { className: 'dmh-usage-detail-note', 'data-tone': 'error', role: 'alert' },
          h('span', null, t('usageDetailError')),
          retryBtn
        )
      } else if (!data) {
        body = h('div', { className: 'dmh-usage-detail-note' },
          h('span', null, t('usageDetailUnavailable')),
          retryBtn
        )
      } else if (detail.rows.length === 0) {
        body = h('div', { className: 'dmh-usage-detail-note', role: 'status' }, t('usageDetailEmpty'))
      } else {
        body = h('div', { className: 'dmh-usage-detail-list', role: 'list' },
          detail.rows.map(row =>
            h('div', { className: 'dmh-usage-detail-row', key: row.modelId, role: 'listitem' },
              h('span', { className: 'dmh-usage-detail-name', title: row.modelId }, row.name),
              h('span', {
                className: 'dmh-usage-detail-value',
                'data-unknown': row.costKnown ? undefined : 'true',
              },
                row.costKnown
                  ? `${formatCompactTokens(row.tokens)} / ${formatCompactCost(row.cost, detail.symbol)}`
                  : `${formatCompactTokens(row.tokens)} / ${t('usageDetailCostUnknown')}`
              )
            )
          )
        )
      }

      return h('section', { className: 'dmh-quota', 'aria-label': t('quotaTitle') },
        h('div', { className: 'dmh-usage-detail' }, body)
      )
    }


    function EffortSlider({ model, value, onChange, disabled, t }) {
      const efforts = Array.isArray(model?.reasoning?.efforts) ? model.reasoning.efforts : []
      const effortById = new Map()
      for (const item of efforts) {
        if (item && typeof item.id === 'string' && item.id !== '') {
          effortById.set(item.id, item)
        }
      }
      const advertisedIds = new Set(effortById.keys())
      const hasAnyReasoning = efforts.length > 0
      const hasAnyStop = EFFORT_STOPS.some(stop => advertisedIds.has(stop.id))
      const extraEfforts = efforts.filter(item => item && !EFFORT_STOP_IDS.has(item.id))

      const trackRef = React.useRef(null)
      const dragRef = React.useRef(null)
      const pendingDragRef = React.useRef(null)
      const rafRef = React.useRef(null)
      const [dragState, setDragState] = React.useState(null)

      const cancelRaf = React.useCallback(() => {
        if (rafRef.current !== null && typeof cancelAnimationFrame === 'function') {
          cancelAnimationFrame(rafRef.current)
        }
        rafRef.current = null
        pendingDragRef.current = null
      }, [])

      React.useEffect(() => {
        cancelRaf()
        dragRef.current = null
        setDragState(null)
      }, [model?.id, cancelRaf])

      React.useEffect(() => () => cancelRaf(), [cancelRaf])

      const activeEffort = dragState !== null ? dragState.stopId : value
      const activeStopIndex = EFFORT_STOPS.findIndex(stop => stop.id === activeEffort && advertisedIds.has(stop.id))
      const activeStop = activeStopIndex >= 0 ? EFFORT_STOPS[activeStopIndex] : null
      const activeEffortObj = typeof activeEffort === 'string' ? effortById.get(activeEffort) : null
      const activeExtraTone = !activeStop && activeEffortObj ? extraEffortTone(activeEffortObj.id) : undefined
      const displayLabel = !hasAnyReasoning
        ? t('effortUnsupportedModel')
        : activeEffortObj
          ? localizeEffort(activeEffortObj, t)
          : t('effortNoneSelected')

      const sliderInteractive = !disabled && hasAnyReasoning && hasAnyStop

      const ratioFromPointer = event => {
        const el = trackRef.current
        if (!el) return 0
        const rect = el.getBoundingClientRect()
        if (!rect || rect.width <= 0) return 0
        const inset = rect.width > 12 ? 6 : 0
        const innerWidth = Math.max(1, rect.width - inset * 2)
        return clamp01((event.clientX - (rect.left + inset)) / innerWidth)
      }

      const cancelDrag = () => {
        cancelRaf()
        if (!dragRef.current) return
        dragRef.current = null
        setDragState(null)
      }

      const onPointerDown = event => {
        if (!sliderInteractive || event.button > 0) return
        event.preventDefault()
        cancelRaf()
        const el = trackRef.current
        try { el?.setPointerCapture?.(event.pointerId) } catch {}
        const ratio = ratioFromPointer(event)
        const snapped = snapEffortFromRatio(ratio, advertisedIds)
        dragRef.current = { pointerId: event.pointerId, rollback: value }
        if (snapped !== null) {
          setDragState({ ratio, stopId: snapped })
        }
      }

      const onPointerMove = event => {
        const drag = dragRef.current
        if (!drag || drag.pointerId !== event.pointerId) return
        const ratio = ratioFromPointer(event)
        const snapped = snapEffortFromRatio(ratio, advertisedIds)
        if (snapped === null) return
        const nextDrag = { ratio, stopId: snapped }
        if (typeof requestAnimationFrame === 'function') {
          pendingDragRef.current = nextDrag
          if (rafRef.current === null) {
            rafRef.current = requestAnimationFrame(() => {
              rafRef.current = null
              const latest = pendingDragRef.current
              pendingDragRef.current = null
              if (latest && dragRef.current) setDragState(latest)
            })
          }
        } else {
          setDragState(nextDrag)
        }
      }

      const onPointerUp = event => {
        const drag = dragRef.current
        if (!drag || drag.pointerId !== event.pointerId) return
        try { trackRef.current?.releasePointerCapture?.(event.pointerId) } catch {}
        const pendingStop = pendingDragRef.current?.stopId
        cancelRaf()
        const snapped = snapEffortFromRatio(ratioFromPointer(event), advertisedIds)
        const next = snapped !== null ? snapped : (pendingStop ?? dragState?.stopId ?? null)
        dragRef.current = null
        setDragState(null)
        if (next && advertisedIds.has(next)) onChange(next)
      }

      const onPointerCancel = event => {
        const drag = dragRef.current
        if (!drag || drag.pointerId !== event.pointerId) return
        cancelDrag()
      }

      const onKeyDown = event => {
        if (!sliderInteractive) return
        let next = null
        if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = nextSupportedStop(activeEffort, 1, advertisedIds)
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = nextSupportedStop(activeEffort, -1, advertisedIds)
        else if (event.key === 'Home') next = nextSupportedStop(activeEffort, 'home', advertisedIds)
        else if (event.key === 'End') next = nextSupportedStop(activeEffort, 'end', advertisedIds)
        if (next) {
          event.preventDefault()
          onChange(next)
        }
      }

      const visualStop = dragState !== null ? visualStopFromRatio(dragState.ratio) : activeStop
      const hasVisualFill = Boolean(visualStop || activeStop)
      const fillPct = dragState !== null ? Math.round(dragState.ratio * 1000) / 10 : (activeStop ? activeStop.pct : 0)
      const fillRatio = hasVisualFill ? Math.round((fillPct / 100) * 10000) / 10000 : 0

      return h('div', { className: 'dmh-effort' },
        h('div', { className: 'dmh-effort-head' },
          h('span', { className: 'dmh-effort-title' }, t('effortTitle')),
          h('span', {
            className: 'dmh-effort-value',
            'data-stop': activeStop ? activeStop.id : undefined,
            'data-extra': activeExtraTone,
          }, displayLabel)
        ),
        !hasAnyReasoning
          ? h('div', { className: 'dmh-effort-disabled-note' }, t('effortUnsupportedModel'))
          : null,
        h('div', { className: 'dmh-slider-wrap' },
          h('div', {
            ref: trackRef,
            className: 'dmh-slider-track',
            role: 'slider',
            tabIndex: sliderInteractive ? 0 : -1,
            'aria-label': t('effortSliderAria'),
            'aria-disabled': sliderInteractive ? undefined : 'true',
            'aria-valuemin': 0,
            'aria-valuemax': EFFORT_STOPS.length - 1,
            'aria-valuenow': activeStopIndex >= 0 ? activeStopIndex : undefined,
            'aria-valuetext': displayLabel,
            'data-dragging': dragState !== null ? 'true' : undefined,
            'data-stop': visualStop ? visualStop.id : undefined,
            'data-fill': hasVisualFill ? '1' : '0',
            style: { '--dmh-ratio': String(fillRatio) },
            onPointerDown,
            onPointerMove,
            onPointerUp,
            onPointerCancel,
            onLostPointerCapture: cancelDrag,
            onKeyDown,
          },
            h('div', { className: 'dmh-slider-ticks', 'aria-hidden': 'true' },
              EFFORT_STOPS.map(stop => {
                const isSupported = advertisedIds.has(stop.id)
                const isActive = (visualStop ?? activeStop)?.id === stop.id
                return h('span', {
                  key: stop.id,
                  className: 'dmh-slider-tick',
                  'data-supported': isSupported ? 'true' : undefined,
                  'data-active': isActive ? 'true' : undefined,
                  style: { left: `${stop.pct}%` },
                })
              })
            ),
            hasVisualFill
              ? h('div', { className: 'dmh-slider-thumb-area', 'aria-hidden': 'true' },
                h('div', {
                  className: 'dmh-slider-thumb',
                  'data-stop': (visualStop ?? activeStop).id,
                  style: { left: `${fillPct}%` },
                })
              )
              : null
          ),
          extraEfforts.length > 0
            ? h('div', { className: 'dmh-effort-extras', role: 'group', 'aria-label': t('effortOtherOptions') },
              h('span', { className: 'dmh-effort-extras-label' }, `${t('effortOtherOptions')}:`),
              extraEfforts.map(item => {
                const selected = activeEffort === item.id
                const tone = extraEffortTone(item.id)
                return h('button', {
                  key: item.id,
                  type: 'button',
                  className: 'dmh-extra-btn',
                  'data-extra': tone,
                  disabled: Boolean(disabled),
                  'aria-pressed': selected ? 'true' : 'false',
                  onClick: () => {
                    if (!disabled) onChange(item.id)
                  },
                },
                  h('span', { className: 'dmh-extra-dot', 'aria-hidden': 'true' }),
                  h('span', null, localizeEffort(item, t))
                )
              })
            )
            : null
        )
      )
    }

    function ModelPriceEditor({
      groups,
      initialProviderId,
      initialModelId,
      pricingDoc,
      userPrices,
      onSave,
      onCancel,
      t,
    }) {
      const lookup = resolvePricingLookup(pricingDoc, userPrices)
      const modelOptions = []
      const safeGroups = Array.isArray(groups) ? groups : []
      for (const g of safeGroups) {
        if (!g || !Array.isArray(g.models) || g.models.length === 0) continue
        modelOptions.push({
          providerId: g.id,
          providerName: g.name || g.id,
          models: g.models.filter(m => m && m.id),
        })
      }
      const optionId = (provider, id) => JSON.stringify([provider, id])
      const initGroup = modelOptions.find(g => g.providerId === initialProviderId) || modelOptions[0]
      const initModel = initGroup?.models.find(m => m.id === initialModelId) || initGroup?.models[0]
      const [chosen, setSelection] = React.useState(null)
      const selection = chosen || optionId(initGroup?.providerId, initModel?.id)
      const [provider, selectedId] = JSON.parse(selection)
      const priceFor = value => {
        const [pid, id] = JSON.parse(value)
        const model = modelOptions.find(g => g.providerId === pid)?.models.find(m => m.id === id)
        return model ? providerPrice(lookup, pid, model) : null
      }
      const seedDraft = value => {
        const current = priceFor(value)
        const off = current?.offPeak && typeof current.offPeak === 'object' ? current.offPeak : null
        const fmt = v => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? String(Number(v.toFixed(4))) : '')
        return {
          currency: current?.currency === 'USD' ? 'USD' : 'CNY',
          hasOffPeak: Boolean(off),
          input: fmt(current?.input),
          cacheHit: fmt(current?.cacheHit),
          output: fmt(current?.output),
          offInput: fmt(off?.input),
          offCacheHit: fmt(off?.cacheHit),
          offOutput: fmt(off?.output),
        }
      }

      const [draft, setDraft] = React.useState(() => seedDraft(selection))
      const [errKey, setErrKey] = React.useState(null)

      const handleSelectModel = nextId => {
        setSelection(nextId)
        setDraft(seedDraft(nextId))
        setErrKey(null)
      }

      const storageKey = selectedId?.trim().toLowerCase()
      const origin = 'direct:' + provider?.toLowerCase()
      const safeUserPrices = Array.isArray(userPrices) ? userPrices : []
      const matches = e => (e.origin === origin || e.origin === provider) && e.key?.toLowerCase() === storageKey
      const hasCustom = safeUserPrices.some(matches)
      const current = priceFor(selection)
      const badgeLabel = current?.userPriced ? t('priceSourceCustom') : current?.providerPriced
        ? t('priceSourceProvider') : current ? t('priceSourceCatalog') : t('priceSourceUnset')

      const parseNum = raw => {
        const text = String(raw ?? '').trim()
        if (text === '') return null
        const num = Number(text)
        return Number.isFinite(num) && num >= 0 ? num : null
      }

      const handleSave = event => {
        if (event && typeof event.preventDefault === 'function') event.preventDefault()
        if (!storageKey) return
        const input = parseNum(draft.input)
        const cacheHit = parseNum(draft.cacheHit)
        const output = parseNum(draft.output)
        if (input === null || cacheHit === null || output === null) {
          setErrKey('priceInvalidErr')
          return
        }
        let offPeak
        if (draft.hasOffPeak) {
          const oi = parseNum(draft.offInput)
          const oh = parseNum(draft.offCacheHit)
          const oo = parseNum(draft.offOutput)
          if (oi === null || oh === null || oo === null) {
            setErrKey('priceInvalidErr')
            return
          }
          offPeak = { input: oi, cacheHit: oh, output: oo }
        }
        const nextEntry = {
          key: storageKey, origin,
          currency: draft.currency === 'USD' ? 'USD' : 'CNY',
          input,
          cacheHit,
          output,
          ...(offPeak ? { offPeak } : {}),
        }
        const kept = safeUserPrices.filter(e => !matches(e))
        onSave([...kept, nextEntry])
      }

      const handleReset = () => {
        const kept = safeUserPrices.filter(e => !matches(e))
        onSave(kept)
      }

      const curPos = draft.currency === 'USD' ? '1' : '0'
      const updateField = (field, val) => {
        setErrKey(null)
        setDraft(prev => ({ ...prev, [field]: val }))
      }

      return h('form', { className: 'dmh-price-editor', onSubmit: handleSave },
        h('div', { className: 'dmh-price-body' },
          h('div', { className: 'dmh-price-field' },
            h('div', { className: 'dmh-price-head-row' },
              h('span', { className: 'dmh-price-label' }, t('priceEditorTitle')),
              h('span', { className: 'dmh-price-badge', 'data-custom': hasCustom ? 'true' : undefined }, badgeLabel)
            ),
            h('select', {
              className: 'dmh-price-select',
              'aria-label': t('priceModelLabel'),
              value: selection,
              onChange: e => handleSelectModel(e.target.value),
            },
              modelOptions.map(group =>
                h('optgroup', { key: group.providerId, label: group.providerName },
                  group.models.map(m =>
                    h('option', { key: `${group.providerId}:${m.id}`, value: optionId(group.providerId, m.id) },
                      m.name && m.name !== m.id ? `${m.name} (${m.id})` : (m.name || m.id)
                    )
                  )
                )
              )
            )
          ),
          h('div', { className: 'dmh-price-row-split' },
            h('div', { className: 'dmh-usage-seg', 'data-count': '2', 'data-pos': curPos, role: 'group', 'aria-label': t('priceCurrencyLabel') },
              h('span', { className: 'dmh-usage-seg-thumb', 'aria-hidden': 'true' }),
              ['CNY', 'USD'].map(cur =>
                h('button', {
                  key: cur,
                  type: 'button',
                  className: 'dmh-usage-toggle',
                  'data-active': draft.currency === cur ? 'true' : undefined,
                  'aria-pressed': draft.currency === cur ? 'true' : 'false',
                  onClick: () => updateField('currency', cur),
                }, cur === 'CNY' ? 'CNY ¥' : 'USD $')
              )
            ),
            h('label', { className: 'dmh-price-check-label' },
              h('input', {
                type: 'checkbox',
                className: 'dmh-price-check',
                checked: draft.hasOffPeak,
                onChange: e => updateField('hasOffPeak', Boolean(e.target.checked)),
              }),
              h('span', null, t('pricePeakSplitLabel'))
            )
          ),
          h('div', { className: 'dmh-price-band' },
            h('div', { className: 'dmh-price-band-title' }, draft.hasOffPeak ? t('pricePeakBand') : t('priceFlatBand')),
            h('div', { className: 'dmh-price-grid' },
              [
                ['input', t('priceInputMiss')],
                ['cacheHit', t('priceInputHit')],
                ['output', t('priceOutput')],
              ].map(([field, label]) =>
                h('label', { key: field, className: 'dmh-price-input-group' },
                  h('span', { className: 'dmh-price-input-label', title: label }, label),
                  h('input', {
                    type: 'number',
                    step: 'any',
                    min: '0',
                    className: 'dmh-price-input',
                    value: draft[field],
                    placeholder: '0',
                    onChange: e => updateField(field, e.target.value),
                  })
                )
              )
            )
          ),
          draft.hasOffPeak
            ? h('div', { className: 'dmh-price-band' },
              h('div', { className: 'dmh-price-band-title' }, t('priceOffPeakBand')),
              h('div', { className: 'dmh-price-grid' },
                [
                  ['offInput', t('priceInputMiss')],
                  ['offCacheHit', t('priceInputHit')],
                  ['offOutput', t('priceOutput')],
                ].map(([field, label]) =>
                  h('label', { key: field, className: 'dmh-price-input-group' },
                    h('span', { className: 'dmh-price-input-label', title: label }, label),
                    h('input', {
                      type: 'number',
                      step: 'any',
                      min: '0',
                      className: 'dmh-price-input',
                      value: draft[field],
                      placeholder: '0',
                      onChange: e => updateField(field, e.target.value),
                    })
                  )
                )
              )
            )
            : null,
          errKey ? h('p', { className: 'dmh-price-err', role: 'alert' }, t(errKey)) : null
        ),
        h('div', { className: 'dmh-price-footer' },
          hasCustom
            ? h('button', { type: 'button', className: 'dmh-btn', onClick: handleReset }, t('priceReset'))
            : null,
          h('div', { className: 'dmh-price-footer-right' },
            h('button', { type: 'button', className: 'dmh-btn', onClick: onCancel }, t('cancel')),
            h('button', { type: 'submit', className: 'dmh-btn dmh-btn-primary', disabled: !selectedId }, t('priceSave'))
          )
        )
      )
    }

    // useSyncExternalStore compares snapshots by identity, including on subagent seats.
    const EMPTY_DIR_SNAPSHOT = Object.freeze({
      groups: Object.freeze([]),
      failures: Object.freeze([]),
      current: null,
      retainedEffort: undefined,
      routable: null,
      status: 'idle',
      pending: null,
      error: null,
    })

    // Keep the model columns above the trigger as a quota column comes and goes.
    function pickerPosition(anchor, width, height, vw, vh) {
      const left = Math.max(12, Math.min(anchor.right - Math.min(width, 360), vw - width - 12))
      const above = anchor.top - 8 - height
      const desired = above < 12 && anchor.bottom + 8 + height <= vh - 12 ? anchor.bottom + 8 : above
      return { left, top: Math.max(12, Math.min(desired, vh - height - 12)) }
    }

    const QUOTA_CACHE_FRESH_MS = 60000
    const QUOTA_CACHE_STALE_MS = 300000

    function raceSignal(promise, signal) {
      if (!signal) return promise
      if (signal.aborted) return Promise.resolve({ ok: false, error: { code: 'ABORTED', message: 'Aborted', details: {} } })
      return new Promise((resolve, reject) => {
        const onAbort = () => resolve({ ok: false, error: { code: 'ABORTED', message: 'Aborted', details: {} } })
        signal.addEventListener('abort', onAbort, { once: true })
        promise.then(
          val => { signal.removeEventListener('abort', onAbort); resolve(val) },
          err => { signal.removeEventListener('abort', onAbort); reject(err) }
        )
      })
    }

    const usePositionEffect = React.useLayoutEffect || React.useEffect

    function createHubSeat({
      activeLocale,
      fetchHubQuota,
      fetchCodexQuota,
      fetchAgyQuota,
      fetchWorkBuddyQuota,
      fetchChannelPackQuota,
      fetchAggregatedQuota,
      fetchProviderUsage,
      fetchBillingPricing,
      subscribeCredentials,
      subscribeReset,
      fallbackT,
      quotaCache: injectedQuotaCache,
      quotaInFlight: injectedQuotaInFlight,
      usageCache: injectedUsageCache,
      usageInFlight: injectedUsageInFlight,
    }) {
      const quotaCache = injectedQuotaCache ?? new Map()
      const quotaInFlight = injectedQuotaInFlight ?? new Map()
      const usageCache = injectedUsageCache ?? new Map()
      const usageInFlight = injectedUsageInFlight ?? new Map()

      return function HubSeat({ locked, sid, dir, t: propT }) {
        const slotT = typeof propT === 'function' ? propT : fallbackT
        const [langOverride, setLangOverride] = React.useState(() => readStoredLocale())
        const t = React.useCallback(key => {
          if (langOverride === 'zh') return dictionaries.zh[key] ?? dictionaries.en[key] ?? slotT(key)
          if (langOverride === 'en') return dictionaries.en[key] ?? slotT(key)
          return slotT(key)
        }, [langOverride, slotT])
        const store = dir?.store
        const subscribeStore = React.useCallback(
          cb => (store?.subscribe ? store.subscribe(cb) : () => {}),
          [store]
        )
        const getSnapshot = React.useCallback(
          () => (store?.getSnapshot ? store.getSnapshot() : EMPTY_DIR_SNAPSHOT),
          [store]
        )
        const snap = React.useSyncExternalStore(subscribeStore, getSnapshot, getSnapshot)

        const [open, setOpen] = React.useState(false)
        const [priceEditorOpen, setPriceEditorOpen] = React.useState(false)
        const [draftProviderId, setDraftProviderId] = React.useState(null)
        const [draftModelId, setDraftModelId] = React.useState(null)
        const [draftEffort, setDraftEffort] = React.useState(undefined)
        const [query, setQuery] = React.useState('')
        const [submitting, setSubmitting] = React.useState(false)
        const [submitErrorKey, setSubmitErrorKey] = React.useState(null)
        const [usageRange, setUsageRange] = React.useState('7d')
        const [usageMetric, setUsageMetric] = React.useState('tokens')
        const [sideMode, setSideMode] = React.useState('quota')
        // Per-provider latch: once a provider's sidebar entry has appeared, it stays
        // for that provider. Visibility must never be decided by the current
        // 配额/详情 mode, so switching modes only swaps the body inside the shell.
        const [sideEntryIds, setSideEntryIds] = React.useState(() => ({}))
        const [pricingDoc, setPricingDoc] = React.useState(null)
        const [userPrices, setUserPrices] = React.useState(() => readUserPrices())
        const [displayCurrency, setDisplayCurrency] = React.useState(() => readStoredCurrency())
        const [usageState, setUsageState] = React.useState({
          providerId: null,
          loading: false,
          data: null,
          error: false,
        })
        const [quotaState, setQuotaState] = React.useState({
          providerId: null,
          loading: false,
          data: null,
          errorCode: null,
        })

        const selectionRef = React.useRef(null)
        const dialogRef = React.useRef(null)
        const triggerRef = React.useRef(null)
        const quotaAbortRef = React.useRef(null)
        const quotaSeqRef = React.useRef(0)
        const usageAbortRef = React.useRef(null)
        const usageSeqRef = React.useRef(0)
        const mountedRef = React.useRef(true)
        const openRef = React.useRef(false)
        const draftProviderRef = React.useRef(null)
        const dialogId = React.useId()
        const titleId = `${dialogId}-title`

        openRef.current = open
        draftProviderRef.current = draftProviderId

        const abortQuota = React.useCallback(() => {
          quotaSeqRef.current += 1
          if (quotaAbortRef.current) {
            quotaAbortRef.current.abort()
            quotaAbortRef.current = null
          }
          usageSeqRef.current += 1
          if (usageAbortRef.current) {
            usageAbortRef.current.abort()
            usageAbortRef.current = null
          }
        }, [])

        const fetchProviderQuotaRaw = React.useCallback(async (targetProviderId, force, signal) => {
          let res
          if (HUB_QUOTA_PROVIDER_IDS.has(targetProviderId)) {
            res = await fetchHubQuota(targetProviderId, Boolean(force), signal)
          } else if (targetProviderId === 'openai-codex') {
            res = await fetchCodexQuota(Boolean(force), signal)
          } else if (isAgyProvider(targetProviderId)) {
            res = typeof fetchAgyQuota === 'function'
              ? await fetchAgyQuota(targetProviderId, Boolean(force), signal)
              : { ok: false, error: { code: 'UNAVAILABLE', message: 'Unavailable', details: {} } }
          } else if (WORKBUDDY_PROVIDER_IDS.has(targetProviderId)) {
            res = typeof fetchWorkBuddyQuota === 'function'
              ? await fetchWorkBuddyQuota(targetProviderId, Boolean(force), signal)
              : { ok: false, error: { code: 'UNAVAILABLE', message: 'Unavailable', details: {} } }
          } else if (Object.hasOwn(CHANNEL_PACK_PROVIDER_MAP, targetProviderId)) {
            res = typeof fetchChannelPackQuota === 'function'
              ? await fetchChannelPackQuota(targetProviderId, signal)
              : { ok: false, error: { code: 'UNAVAILABLE', message: 'Unavailable', details: {} } }
          } else {
            const aggPromise = typeof fetchAggregatedQuota === 'function'
              ? fetchAggregatedQuota(targetProviderId, Boolean(force), signal).catch(() => null)
              : Promise.resolve(null)
            const hubRes = await fetchHubQuota(targetProviderId, Boolean(force), signal).catch(() => null)
            if (hubRes?.ok === true) return hubRes
            const aggRes = await aggPromise
            if (aggRes?.ok === true) return aggRes
            return hubRes ?? { ok: false, error: { code: 'UNAVAILABLE', message: 'Unavailable', details: {} } }
          }
          if (res?.ok !== true && res?.error?.code !== 'ABORTED' && typeof fetchAggregatedQuota === 'function') {
            const aggRes = await fetchAggregatedQuota(targetProviderId, Boolean(force), signal).catch(() => null)
            if (aggRes?.ok === true) return aggRes
          }
          return res
        }, [fetchAgyQuota, fetchAggregatedQuota, fetchChannelPackQuota, fetchCodexQuota, fetchHubQuota, fetchWorkBuddyQuota])

        const runDeduplicatedQuota = React.useCallback((targetProviderId, force, signal) => {
          if (!force && quotaInFlight.has(targetProviderId)) {
            return raceSignal(quotaInFlight.get(targetProviderId), signal)
          }
          const controller = new AbortController()
          const timer = setTimeout(() => controller.abort(), QUOTA_TIMEOUT_MS)
          const task = fetchProviderQuotaRaw(targetProviderId, force, controller.signal)
            .then(res => {
              if (res?.ok === true && res.value?.providerId === targetProviderId) {
                quotaCache.set(targetProviderId, { data: res.value, fetchedAt: Date.now() })
              }
              return res
            })
            .catch(() => ({
              ok: false,
              error: { code: controller.signal.aborted ? 'ABORTED' : 'UPSTREAM_FAILED', message: 'Unavailable', details: {} },
            }))
            .finally(() => {
              clearTimeout(timer)
              if (quotaInFlight.get(targetProviderId) === task) quotaInFlight.delete(targetProviderId)
            })
          quotaInFlight.set(targetProviderId, task)
          return raceSignal(task, signal)
        }, [fetchProviderQuotaRaw])

        const runDeduplicatedUsage = React.useCallback((targetProviderId, force, signal) => {
          if (typeof fetchProviderUsage !== 'function') {
            return Promise.resolve({ ok: false, error: { code: 'UNAVAILABLE', message: 'Unavailable', details: {} } })
          }
          if (!force && usageInFlight.has(targetProviderId)) {
            return raceSignal(usageInFlight.get(targetProviderId), signal)
          }
          const controller = new AbortController()
          const timer = setTimeout(() => controller.abort(), QUOTA_TIMEOUT_MS)
          const task = Promise.resolve()
            .then(() => fetchProviderUsage(targetProviderId, Boolean(force), controller.signal))
            .then(res => {
              if (res?.ok === true && res.value?.providerId === targetProviderId) {
                usageCache.set(targetProviderId, { ok: true, data: res.value, fetchedAt: Date.now() })
              } else if (res?.error?.code !== 'ABORTED') {
                usageCache.set(targetProviderId, { ok: false, data: null, fetchedAt: Date.now() })
              }
              return res
            })
            .catch(() => ({ ok: false, error: { code: 'UPSTREAM_FAILED', message: 'Unavailable', details: {} } }))
            .finally(() => {
              clearTimeout(timer)
              if (usageInFlight.get(targetProviderId) === task) usageInFlight.delete(targetProviderId)
            })
          usageInFlight.set(targetProviderId, task)
          return raceSignal(task, signal)
        }, [fetchProviderUsage])

        const prefetchQuotas = React.useCallback((groupList, excludeProviderId) => {
          if (!Array.isArray(groupList)) return
          const now = Date.now()
          for (const g of groupList) {
            const id = g?.id
            if (!id || id === excludeProviderId) continue
            if (hasQuotaSource(id)) {
              const cached = quotaCache.get(id)
              if (!cached || now - cached.fetchedAt >= QUOTA_CACHE_FRESH_MS) {
                runDeduplicatedQuota(id, false, undefined).catch(() => {})
              }
            }
            if (typeof fetchProviderUsage === 'function') {
              const uCached = usageCache.get(id)
              if (!uCached || now - uCached.fetchedAt >= QUOTA_CACHE_FRESH_MS) {
                runDeduplicatedUsage(id, false, undefined).catch(() => {})
              }
            }
          }
        }, [fetchProviderUsage, runDeduplicatedQuota, runDeduplicatedUsage])

        const loadUsage = React.useCallback((targetProviderId, force) => {
          if (!targetProviderId || typeof fetchProviderUsage !== 'function') {
            setUsageState({ providerId: targetProviderId || null, loading: false, data: null, error: false })
            return
          }
          if (typeof fetchBillingPricing === 'function') {
            fetchBillingPricing().then(doc => {
              if (mountedRef.current && doc) setPricingDoc(doc)
            }).catch(() => {})
          }
          const cached = !force ? usageCache.get(targetProviderId) : null
          const cacheAge = cached ? Date.now() - cached.fetchedAt : Infinity
          if (cached && cacheAge < (cached.ok ? 30000 : 15000)) {
            setUsageState({
              providerId: targetProviderId,
              loading: false,
              data: cached.data,
              error: !cached.ok && !cached.data,
            })
            return
          }
          const seq = ++usageSeqRef.current
          const requestSid = sid
          const controller = new AbortController()
          usageAbortRef.current = controller
          // Never keep the previous provider's rows on screen while loading.
          setUsageState(prev => ({
            providerId: targetProviderId,
            loading: true,
            data: cached?.ok ? cached.data : (prev.providerId === targetProviderId ? prev.data : null),
            error: false,
          }))
          runDeduplicatedUsage(targetProviderId, Boolean(force), controller.signal).then(res => {
            if (!mountedRef.current || usageSeqRef.current !== seq || sid !== requestSid) return
            if (res?.ok === true && res.value?.providerId === targetProviderId) {
              setUsageState({ providerId: targetProviderId, loading: false, data: res.value, error: false })
            } else {
              const stale = cached?.ok ? cached.data : null
              setUsageState({ providerId: targetProviderId, loading: false, data: stale, error: !stale })
            }
          }).catch(() => {
            if (!mountedRef.current || usageSeqRef.current !== seq || sid !== requestSid) return
            const stale = cached?.ok ? cached.data : null
            setUsageState({ providerId: targetProviderId, loading: false, data: stale, error: !stale })
          }).finally(() => {
            if (usageAbortRef.current === controller) usageAbortRef.current = null
          })
        }, [fetchBillingPricing, fetchProviderUsage, runDeduplicatedUsage, sid])

        const loadQuota = React.useCallback((targetProviderId, force) => {
          abortQuota()
          if (!targetProviderId) {
            setQuotaState({ providerId: null, loading: false, data: null, errorCode: null })
            return
          }
          const cached = !force ? quotaCache.get(targetProviderId) : null
          const cacheAge = cached ? Date.now() - cached.fetchedAt : Infinity
          if (cached && cacheAge < QUOTA_CACHE_FRESH_MS) {
            setQuotaState({
              providerId: targetProviderId,
              loading: false,
              data: cached.data,
              errorCode: null,
            })
            return
          }

          const hasStale = Boolean(cached && cacheAge < QUOTA_CACHE_STALE_MS)
          if (!hasQuotaSource(targetProviderId) && !hasStale && !force && typeof fetchAggregatedQuota !== 'function') {
            setQuotaState({ providerId: targetProviderId, loading: false, data: null, errorCode: null })
            return
          }

          const seq = ++quotaSeqRef.current
          const requestSid = sid
          const controller = new AbortController()
          quotaAbortRef.current = controller

          // Show cached data immediately while revalidating; keep column during manual refresh.
          setQuotaState(prev => ({
            providerId: targetProviderId,
            loading: true,
            data: hasStale ? cached.data : (prev.providerId === targetProviderId ? prev.data : null),
            errorCode: null,
          }))

          const run = async () => {
            try {
              const res = await runDeduplicatedQuota(targetProviderId, Boolean(force), controller.signal)
              if (!mountedRef.current || quotaSeqRef.current !== seq || sid !== requestSid) return
              if (res?.ok === true && res.value?.providerId === targetProviderId) {
                setQuotaState({
                  providerId: targetProviderId,
                  loading: false,
                  data: res.value,
                  errorCode: null,
                })
              } else {
                const code = res?.ok === false && typeof res.error?.code === 'string'
                  ? res.error.code
                  : 'UPSTREAM_FAILED'
                setQuotaState({
                  providerId: targetProviderId,
                  loading: false,
                  data: hasStale ? cached.data : null,
                  errorCode: hasStale ? null : code,
                })
              }
            } catch {
              if (!mountedRef.current || quotaSeqRef.current !== seq || sid !== requestSid) return
              setQuotaState({
                providerId: targetProviderId,
                loading: false,
                data: hasStale ? cached.data : null,
                errorCode: hasStale ? null : (controller.signal.aborted ? 'ABORTED' : 'UPSTREAM_FAILED'),
              })
            } finally {
              if (quotaAbortRef.current === controller) quotaAbortRef.current = null
            }
          }
          run()
        }, [abortQuota, fetchAggregatedQuota, runDeduplicatedQuota, sid])

        const closePicker = React.useCallback(restoreFocus => {
          openRef.current = false
          selectionRef.current = null
          abortQuota()
          setOpen(false)
          setPriceEditorOpen(false)
          setSubmitting(false)
          setSubmitErrorKey(null)
          setQuery('')
          if (restoreFocus && !locked) {
            queueMicrotask(() => triggerRef.current?.focus?.())
          }
        }, [abortQuota, locked])

        React.useEffect(() => {
          mountedRef.current = true
          return () => {
            mountedRef.current = false
            abortQuota()
          }
        }, [abortQuota])

        React.useEffect(() => {
          if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return undefined
          const onStorage = ev => {
            if (ev?.key === USER_PRICES_STORAGE_KEY) setUserPrices(readUserPrices())
            else if (ev?.key === LOCALE_STORAGE_KEY) setLangOverride(readStoredLocale())
            else if (ev?.key === CURRENCY_STORAGE_KEY) setDisplayCurrency(readStoredCurrency())
          }
          const onCurrencyPref = () => setDisplayCurrency(readStoredCurrency())
          window.addEventListener('storage', onStorage)
          window.addEventListener(CURRENCY_EVENT_NAME, onCurrencyPref)
          return () => {
            window.removeEventListener('storage', onStorage)
            window.removeEventListener(CURRENCY_EVENT_NAME, onCurrencyPref)
          }
        }, [])

        React.useEffect(() => {
          if (dir?.load) dir.load().catch(() => {})
        }, [dir, sid])

        React.useEffect(() => {
          if (open || snap.status !== 'ready' || !Array.isArray(snap.groups) || snap.groups.length === 0) return undefined
          const timer = setTimeout(() => {
            prefetchQuotas(snap.groups, null)
          }, 150)
          return () => clearTimeout(timer)
        }, [open, snap.status, snap.groups, prefetchQuotas])

        React.useEffect(() => {
          selectionRef.current = null
          abortQuota()
          setOpen(false)
          setPriceEditorOpen(false)
          setQuery('')
          setSubmitting(false)
          setSubmitErrorKey(null)
          setDraftProviderId(null)
          setDraftModelId(null)
          setDraftEffort(undefined)
          setQuotaState({ providerId: null, loading: false, data: null, errorCode: null })
          // A new session/directory starts from scratch: no provider is latched yet.
          setSideEntryIds({})
        }, [sid, dir, abortQuota])

        React.useEffect(() => {
          if (locked && openRef.current) closePicker(false)
        }, [locked, closePicker])

        usePositionEffect(() => {
          const el = dialogRef.current
          const trigger = triggerRef.current
          if (!open || !el || !trigger) return
          const doc = el.ownerDocument
          const win = doc.defaultView
          const position = () => {
            const { left, top } = pickerPosition(trigger.getBoundingClientRect(), el.offsetWidth, el.offsetHeight, win.innerWidth, win.innerHeight)
            el.style.left = left + 'px'
            el.style.top = top + 'px'
          }
          const outside = event => {
            const path = event.composedPath()
            if (!path.includes(el) && !path.includes(trigger)) closePicker(false)
          }
          const escape = event => {
            if (event.key !== 'Escape' || event.isComposing) return
            event.preventDefault()
            event.stopPropagation()
            closePicker(true)
          }
          el.showPopover?.()
          position()
          const observer = win.ResizeObserver && new win.ResizeObserver(position)
          observer?.observe(el)
          observer?.observe(trigger)
          win.addEventListener('resize', position)
          win.addEventListener('scroll', position, true)
          doc.addEventListener('pointerdown', outside, true)
          doc.addEventListener('keydown', escape, true)
          el.querySelector('.dmh-search-input')?.focus({ preventScroll: true })
          return () => {
            observer?.disconnect()
            win.removeEventListener('resize', position)
            win.removeEventListener('scroll', position, true)
            doc.removeEventListener('pointerdown', outside, true)
            doc.removeEventListener('keydown', escape, true)
            if (el.isConnected) el.hidePopover?.()
          }
        }, [open, closePicker])

        React.useEffect(() => {
          if (typeof subscribeCredentials !== 'function') return undefined
          return subscribeCredentials(() => {
            setQuotaState(prev => ({ ...prev, data: null, errorCode: null }))
            if (openRef.current && draftProviderRef.current) {
              loadQuota(draftProviderRef.current, true)
            }
          })
        }, [subscribeCredentials, loadQuota])

        React.useEffect(() => {
          if (typeof subscribeReset !== 'function') return undefined
          return subscribeReset(() => {
            if (openRef.current) closePicker(false)
            setDraftProviderId(null)
            setDraftModelId(null)
            setDraftEffort(undefined)
          })
        }, [subscribeReset, closePicker])

        // Re-validate draft whenever live directory groups change while open
        React.useEffect(() => {
          if (!open) return
          const groups = Array.isArray(snap.groups) ? snap.groups : []
          const g = groups.find(item => item.id === draftProviderId)
          if (!g) {
            const fallback = findDraftSelection(groups, snap.current)
            setDraftProviderId(fallback.providerId)
            setDraftModelId(fallback.modelId)
            setDraftEffort(fallback.effortId)
            loadQuota(fallback.providerId, false)
            return
          }
          if (draftModelId !== null) {
            const m = g.models?.find(item => item.id === draftModelId)
            if (!m) {
              setDraftModelId(null)
              setDraftEffort(undefined)
              return
            }
            const efforts = Array.isArray(m.reasoning?.efforts) ? m.reasoning.efforts : []
            if (draftEffort !== undefined && !efforts.some(e => e?.id === draftEffort)) {
              setDraftEffort(resolveCandidateEffort(m, snap.current, g.id))
            }
          }
        }, [open, snap.groups, snap.current, draftProviderId, draftModelId, draftEffort, loadQuota])

        if (!dir) return null

        const groups = Array.isArray(snap.groups) ? snap.groups : []
        const failures = Array.isArray(snap.failures) ? snap.failures : []

        let currentGroup = null
        let currentModel = null
        if (snap.current && snap.status !== 'error' && snap.routable !== false) {
          currentGroup = groups.find(g => g.id === snap.current.provider) ?? null
          currentModel = currentGroup?.models?.find(m => m.id === snap.current.model) ?? null
        }

        const triggerModelLabel = currentModel?.name || currentModel?.id || t('selectModel')
        const currentReasoning = currentModel?.reasoning
        const effectiveCurrentEffortId = currentReasoning
          ? (snap.current?.reasoningEffort ?? currentReasoning.defaultEffort)
          : undefined
        const effectiveCurrentEffortObj = effectiveCurrentEffortId !== undefined && currentReasoning?.efforts
          ? currentReasoning.efforts.find(e => e?.id === effectiveCurrentEffortId)
          : undefined
        const triggerEffortLabel = effectiveCurrentEffortObj
          ? localizeEffort(effectiveCurrentEffortObj, t)
          : null
        const triggerAriaLabel = triggerEffortLabel
          ? `${triggerModelLabel} · ${triggerEffortLabel}`
          : triggerModelLabel

        const selectedGroup = groups.find(g => g.id === draftProviderId) ?? null
        const selectedModel = selectedGroup?.models?.find(m => m.id === draftModelId) ?? null
        // A new catalog may arrive one render before the draft is reconciled.
        const catalogStatus = !selectedGroup && groups.length && snap.status === 'ready'
          ? 'loading' : snap.status
        const catalogLoading = catalogStatus === 'loading' || catalogStatus === 'idle'

        const needle = query.trim().toLocaleLowerCase()
        const groupModels = Array.isArray(selectedGroup?.models) ? selectedGroup.models : []
        const filteredModels = needle === ''
          ? groupModels
          : groupModels.filter(model => [model.name, model.id, model.description].some(
            text => typeof text === 'string' && text.toLocaleLowerCase().includes(needle)
          ))

        const effectiveQuotaState = resolveQuotaStateForModel(quotaState, selectedModel?.id)
        const withQuota = Boolean(selectedGroup && effectiveQuotaState.providerId === selectedGroup.id && hasQuotaData(effectiveQuotaState))
        const withUsage = Boolean(selectedGroup && usageState.providerId === selectedGroup.id && usageState.data?.hasAnyUsage)
        const sideProviderId = selectedGroup?.id ?? null
        // When this provider's sidebar entry first appears: on its own merits (quota
        // or usage data), or because the user asked for 详情 and there is an
        // explicit state to report — usage still loading, failed, or loaded but
        // empty. Providers that never reached either condition stay without an entry.
        const sideEntryVisible = Boolean(sideProviderId) &&
          (withQuota || withUsage || (sideMode === 'detail' && Boolean(selectedGroup)))
        // Once the entry has appeared it is latched for this provider, so the visible
        // sidebar is never decided by the current 配额/详情 mode: switching modes only
        // swaps the body inside the constant shell. Providers whose entry never
        // appeared are not affected by the latch.
        if (sideEntryVisible && sideEntryIds[sideProviderId] !== true) {
          setSideEntryIds(prev => (prev[sideProviderId] === true ? prev : { ...prev, [sideProviderId]: true }))
        }
        const sideLatched = Boolean(sideProviderId) && sideEntryIds[sideProviderId] === true
        const withSidePanel = sideEntryVisible || sideLatched
        // The lower half is the only thing the 配额/详情 switch touches; the chart
        // above and the picker on the left keep their layout either way.
        const sideProviderName = selectedGroup ? (selectedGroup.name || selectedGroup.id) : ''
        const sideUsageState = usageState.providerId === sideProviderId
          ? usageState
          : { providerId: sideProviderId, loading: false, data: null, error: false }
        const sideQuotaState = effectiveQuotaState.providerId === sideProviderId
          ? effectiveQuotaState
          : { providerId: sideProviderId, loading: false, data: null, errorCode: null }
        const sidePricingDoc = { ...pricingDoc, providerModels: groupModels }
        const showDetail = sideMode === 'detail'
        // One refresh state and one rule set for both modes: the button follows the
        // quota rules (has a quota source / already has data) and stays disabled while
        // a quota request is in flight, so switching views never changes whether or
        // how often 「刷新余额」 can be triggered.
        const sideQuotaSupported = Boolean(sideProviderId) &&
          (hasQuotaSource(sideProviderId) || Boolean(sideQuotaState.data))
        const refreshSide = () => {
          if (selectedGroup?.id) {
            loadQuota(selectedGroup.id, true)
            loadUsage(selectedGroup.id, true)
          }
        }
        // Semantically separate retry for usage only, so a provider without any quota
        // source can still re-read its detail rows without reopening the quota path.
        const retryUsage = () => {
          if (selectedGroup?.id) loadUsage(selectedGroup.id, true)
        }

        const openPicker = () => {
          if (locked) return
          if (open) {
            closePicker(true)
            return
          }
          const initial = findDraftSelection(groups, snap.current)
          setDraftProviderId(initial.providerId)
          setDraftModelId(initial.modelId)
          setDraftEffort(initial.effortId)
          setPriceEditorOpen(false)
          setQuery('')
          setSubmitErrorKey(null)
          setOpen(true)
          if (dir.load) dir.load().catch(() => {})
          if (typeof fetchBillingPricing === 'function') {
            fetchBillingPricing().then(doc => {
              if (mountedRef.current && doc) setPricingDoc(doc)
            }).catch(() => {})
          }
          loadQuota(initial.providerId, false)
          loadUsage(initial.providerId, false)
          prefetchQuotas(groups, initial.providerId)
        }

        const selectProvider = group => {
          if (group.id === draftProviderId) return
          setQuery('')
          setSubmitErrorKey(null)
          setDraftProviderId(group.id)
          const nextModel = (snap.current?.provider === group.id
            ? group.models?.find(m => m.id === snap.current.model)
            : null) ?? group.models?.[0] ?? null
          setDraftModelId(nextModel ? nextModel.id : null)
          setDraftEffort(nextModel ? resolveCandidateEffort(nextModel, snap.current, group.id) : undefined)
          loadQuota(group.id, false)
          loadUsage(group.id, false)
        }

        // Browsing providers never submits. Only a model click or committed effort does.
        const commit = async (modelId, effort) => {
          if (!openRef.current || locked || selectionRef.current || draftProviderRef.current !== draftProviderId) return
          const latest = getSnapshot()
          if (latest.status === 'selecting' || latest.pending) return
          const group = latest.groups?.find(g => g.id === draftProviderId)
          const model = group?.models?.find(m => m.id === modelId)
          if (!model) return setSubmitErrorKey('errInvalidCandidate')
          if (effort !== undefined && !model.reasoning?.efforts?.some(item => item.id === effort)) {
            return setSubmitErrorKey('errUnsupportedEffort')
          }
          setDraftModelId(modelId)
          setDraftEffort(effort)
          setSubmitErrorKey(null)
          if (latest.current?.provider === group.id && latest.current.model === modelId &&
              (latest.current.reasoningEffort ?? model.reasoning?.defaultEffort) === effort) return
          const payload = { provider: group.id, model: modelId, ...(effort ? { reasoningEffort: effort } : {}) }
          selectionRef.current = payload
          setSubmitting(true)
          let error
          try {
            const result = await dir.select(payload)
            if (!result?.ok) error = selectErrorKey(result, false)
          } catch {
            error = selectErrorKey(null, true)
          }
          if (!mountedRef.current || selectionRef.current !== payload) return
          selectionRef.current = null
          setSubmitting(false)
          if (error && draftProviderRef.current === group.id) {
            setDraftModelId(draftModelId)
            setDraftEffort(draftEffort)
            setSubmitErrorKey(error)
          }
        }

        const hostLocale = activeLocale()
        const locale = langOverride || hostLocale
        const isZh = typeof locale === 'string' && locale.toLowerCase().startsWith('zh')
        const toggleLanguage = () => {
          const next = isZh ? 'en' : 'zh'
          setLangOverride(next)
          writeStoredLocale(next)
        }
        const toggleCurrency = () => {
          const next = displayCurrency === 'USD' ? 'CNY' : 'USD'
          setDisplayCurrency(next)
          writeStoredCurrency(next)
        }
        const saveUserPrices = nextEntries => {
          writeUserPrices(nextEntries)
          setUserPrices(readUserPrices())
          setPriceEditorOpen(false)
        }
        const pricingLookup = resolvePricingLookup(pricingDoc, userPrices)
        const busy = submitting || snap.status === 'selecting' || Boolean(snap.pending)

        return h('div', { className: 'dmh-seat' },
          h('button', {
            ref: triggerRef,
            type: 'button',
            className: 'dmh-trigger',
            disabled: Boolean(locked),
            'aria-label': triggerAriaLabel,
            title: triggerAriaLabel,
            'aria-haspopup': 'dialog',
            'aria-expanded': open ? 'true' : 'false',
            'aria-controls': open ? dialogId : undefined,
            onClick: openPicker,
          },
            h('span', { className: 'dmh-trigger-label' }, triggerModelLabel),
            triggerEffortLabel ? h('span', { className: 'dmh-trigger-effort' }, triggerEffortLabel) : null,
            h(ChevronDownIcon)
          ),
          open ? h('div', {
            ref: dialogRef,
            id: dialogId,
            role: 'dialog',
            popover: 'manual',
            className: 'dmh-dialog',
            'data-quota': withSidePanel ? 'true' : undefined,
            'aria-labelledby': titleId,
            'aria-busy': busy,
          },
            h('div', { className: 'dmh-shell' },
              h('div', { className: 'dmh-picker-card' },
                h('header', { className: 'dmh-header' },
                  h('div', { className: 'dmh-header-title-wrap' },
                    h('h2', { id: titleId, className: 'dmh-title', title: triggerAriaLabel }, triggerModelLabel)
                  ),
                  h('div', { className: 'dmh-header-actions' },
                    h('button', {
                      type: 'button',
                      className: 'dmh-btn dmh-currency-btn',
                      'data-currency': displayCurrency,
                      'aria-label': t('toggleCurrencyAria'),
                      title: t('toggleCurrencyAria'),
                      onClick: toggleCurrency,
                    },
                      h('span', { className: 'dmh-lang-part', 'data-active': displayCurrency === 'CNY' ? 'true' : undefined }, 'CNY'),
                      h('span', { className: 'dmh-lang-sep', 'aria-hidden': 'true' }, '/'),
                      h('span', { className: 'dmh-lang-part', 'data-active': displayCurrency === 'USD' ? 'true' : undefined }, 'USD')
                    ),
                    h('button', {
                      type: 'button',
                      className: 'dmh-btn dmh-lang-btn',
                      'data-lang': isZh ? 'zh' : 'en',
                      'aria-label': t('toggleLangAria'),
                      title: t('toggleLangAria'),
                      onClick: toggleLanguage,
                    },
                      h('span', { className: 'dmh-lang-part', 'data-active': isZh ? 'true' : undefined }, 'ZH'),
                      h('span', { className: 'dmh-lang-sep', 'aria-hidden': 'true' }, '/'),
                      h('span', { className: 'dmh-lang-part', 'data-active': !isZh ? 'true' : undefined }, 'EN')
                    ),
                    h('button', {
                      type: 'button',
                      className: 'dmh-icon-btn dmh-square-btn',
                      'aria-label': t('editPriceAria'),
                      title: t('editPriceAria'),
                      'aria-pressed': priceEditorOpen ? 'true' : 'false',
                      'data-active': priceEditorOpen ? 'true' : undefined,
                      onClick: () => setPriceEditorOpen(prev => !prev),
                    }, h(PriceEditIcon)),
                    h('button', {
                      type: 'button',
                      className: 'dmh-btn',
                      disabled: snap.status === 'loading',
                      onClick: () => {
                        if (dir.load) dir.load().catch(() => {})
                        if (typeof fetchBillingPricing === 'function') {
                          fetchBillingPricing(true).then(doc => {
                            if (mountedRef.current && doc) setPricingDoc(doc)
                          }).catch(() => {})
                        }
                        if (draftProviderId) {
                          loadQuota(draftProviderId, true)
                          loadUsage(draftProviderId, true)
                        }
                      },
                    }, snap.status === 'loading' ? t('refreshing') : t('refresh')),
                    h('button', {
                      type: 'button',
                      className: 'dmh-icon-btn',
                      'aria-label': t('close'),
                      onClick: () => closePicker(true),
                    }, '×')
                  )
                ),
                priceEditorOpen
                  ? h(ModelPriceEditor, {
                    groups,
                    initialProviderId: selectedGroup?.id ?? null,
                    initialModelId: draftModelId,
                    pricingDoc,
                    userPrices,
                    onSave: saveUserPrices,
                    onCancel: () => setPriceEditorOpen(false),
                    t,
                  })
                  : h('div', { className: 'dmh-panes' },
                  h('div', {
                    className: 'dmh-rail',
                    role: 'listbox',
                    'aria-label': t('providersAria'),
                  },
                    snap.status === 'loading' && groups.length === 0 && failures.length === 0
                      ? h('div', { className: 'dmh-empty' }, t('loadingCatalog'))
                      : null,
                    snap.status === 'ready' && groups.length === 0 && failures.length === 0
                      ? h('div', { className: 'dmh-empty' }, t('noProviders'))
                      : null,
                    groups.map(group => {
                      const selected = group.id === draftProviderId
                      const isCurrentProvider = currentModel && currentGroup === group
                      const count = Array.isArray(group.models) ? group.models.length : 0
                      return h('button', {
                        key: `group:${group.id}`,
                        type: 'button',
                        role: 'option',
                        className: 'dmh-provider',
                        title: group.name && group.name !== group.id ? `${group.name} · ${group.id}` : group.id,
                        'aria-selected': selected ? 'true' : 'false',
                        onClick: () => selectProvider(group),
                      },
                        h('div', { className: 'dmh-provider-top' },
                          h('span', { className: 'dmh-provider-name' }, group.name || group.id),
                          h('span', { className: 'dmh-provider-badges' },
                            isCurrentProvider ? h('span', { className: 'dmh-provider-dot', 'aria-hidden': 'true' }) : null,
                            h('span', { className: 'dmh-provider-count' }, String(count))
                          )
                        ),
                        h('span', { className: 'dmh-provider-sub' }, group.id)
                      )
                    }),
                    failures.map(failure =>
                      h('button', {
                        key: `failure:${failure.id}`,
                        type: 'button',
                        role: 'option',
                        className: 'dmh-provider',
                        disabled: true,
                        'aria-disabled': 'true',
                        'aria-selected': 'false',
                        title: failure.message || t('providerFailed'),
                      },
                        h('div', { className: 'dmh-provider-top' },
                          h('span', { className: 'dmh-provider-name' }, failure.name || failure.id),
                          h('span', { className: 'dmh-provider-sub dmh-provider-err' }, t('providerFailed'))
                        ),
                        failure.message
                          ? h('span', { className: 'dmh-provider-sub dmh-provider-err' }, failure.message)
                          : null
                      )
                    )
                  ),
                  h('div', { className: 'dmh-main', id: `${dialogId}-right` },
                    snap.error
                      ? h('div', { className: 'dmh-banner', role: 'alert' },
                        h('span', null, t('catalogError')),
                        h('button', {
                          type: 'button',
                          className: 'dmh-btn',
                          onClick: () => dir.load?.().catch(() => {}),
                        }, t('retry'))
                      )
                      : null,
                    h('div', { className: 'dmh-search-row' },
                      h('input', {
                        type: 'search',
                        className: 'dmh-search-input',
                        value: query,
                        placeholder: t('searchPlaceholder'),
                        'aria-label': t('searchAria'),
                        onChange: event => setQuery(event.target.value),
                      })
                    ),
                    h('div', {
                      className: 'dmh-models',
                      role: 'listbox',
                      'aria-label': t('modelsAria'),
                    },
                      groupModels.length === 0 && catalogLoading
                        ? h('div', { className: 'dmh-empty', role: 'status' }, t('loadingCatalog'))
                        : groupModels.length === 0
                          ? catalogStatus === 'ready'
                            ? h('div', { className: 'dmh-empty' }, t(selectedGroup ? 'providerNoModels' : 'noProviders'))
                            : null
                          : filteredModels.length === 0
                            ? h('div', { className: 'dmh-empty' }, t('searchEmpty'))
                            : filteredModels.map(model => {
                              const isCurrent = currentGroup === selectedGroup && currentModel === model
                              const isDraft = draftModelId === model.id
                              const modelPrice = providerPrice(pricingLookup, selectedGroup.id, model)
                              const priceSummary = formatModelPriceLine(modelPrice, t, displayCurrency, pricingLookup.rate)
                              // Maker icon, not access provider: an OpenCode Go account
                              // can serve GPT, Gemini and Claude side by side.
                              const vendor = resolveModelVendor(model)
                              return h('button', {
                                key: model.id,
                                type: 'button',
                                role: 'option',
                                className: 'dmh-model',
                                title: [model.name, model.id !== model.name && model.id, priceSummary?.title, model.description].filter(Boolean).join(' · '),
                                'aria-selected': isDraft ? 'true' : 'false',
                                'data-draft': isDraft ? 'true' : undefined,
                                disabled: busy || locked,
                                onClick: () => commit(model.id, resolveCandidateEffort(model, snap.current, selectedGroup.id)),
                              },
                                h('span', { className: 'dmh-model-copy' },
                                  h('span', { className: 'dmh-model-title-row' },
                                    h('span', { className: 'dmh-model-name-row' },
                                      h(ModelVendorIcon, { vendor }),
                                      h('span', { className: 'dmh-model-name' }, model.name || model.id)
                                    ),
                                    model.name && model.name !== model.id ? h('span', { className: 'dmh-model-id' }, model.id) : null
                                  ),
                                  priceSummary
                                    ? h('span', {
                                      className: 'dmh-model-price',
                                      'data-custom': modelPrice?.userPriced ? 'true' : undefined,
                                    }, ...priceSummary.lines.map((line, i) => h('span', { key: i, className: 'dmh-model-price-line' }, line)))
                                    : null,
                                  model.description
                                    ? h('span', { className: 'dmh-model-desc' }, model.description)
                                    : null
                                ),
                                h('span', { className: 'dmh-model-marks' },
                                  isCurrent ? h('span', { className: 'dmh-model-active-tag' }, t('currentLabel')) : null,
                                  isCurrent ? h('span', { className: 'dmh-model-check' }, h(CheckIcon)) : null
                                )
                              )
                            })
                    )
                  )
                ),
                !priceEditorOpen
                  ? h('footer', { className: 'dmh-footer' },
                    h(EffortSlider, {
                      model: selectedModel,
                      value: draftEffort,
                      onChange: next => commit(draftModelId, next),
                      disabled: Boolean(locked) || busy || !selectedModel,
                      t,
                    }),
                    submitErrorKey ? h('p', { className: 'dmh-submit-err', role: 'alert' }, t(submitErrorKey)) : null
                  )
                  : null
              ),
              withSidePanel ? h('aside', { className: 'dmh-quota-col', key: sideProviderId, 'aria-label': t('quotaTitle') },
                h(UsageChartPanel, {
                  providerId: sideProviderId,
                  usageState: sideUsageState,
                  pricingDoc: sidePricingDoc,
                  userPrices,
                  displayCurrency,
                  rangeMode: usageRange,
                  metricMode: usageMetric,
                  onSelectRange: setUsageRange,
                  onSelectMetric: setUsageMetric,
                  t,
                }),
                // Constant shell: the title row and its buttons are rendered once here
                // and only the content area below switches with the mode, so a focused
                // 配额/详情 button is never unmounted and keeps keyboard focus.
                h('div', { className: 'dmh-quota-half' },
                  h('div', { className: 'dmh-quota-head' },
                    ...quotaHeadElements({
                      providerName: sideProviderName,
                      supported: sideQuotaSupported,
                      loading: sideQuotaState.loading,
                      onRefresh: refreshSide,
                      mode: sideMode,
                      onSelectMode: setSideMode,
                      t,
                    })
                  ),
                  h('div', { className: 'dmh-quota-body' },
                    showDetail
                      ? h(UsageDetailPanel, {
                        providerId: sideProviderId,
                        usageState: sideUsageState,
                        pricingDoc: sidePricingDoc,
                        userPrices,
                        displayCurrency,
                        rangeMode: usageRange,
                        onRetryUsage: retryUsage,
                        t,
                      })
                      : withQuota
                        ? h(QuotaPanel, {
                          providerId: sideProviderId,
                          quotaState: sideQuotaState,
                          locale,
                          t,
                        })
                        : h(QuotaUnavailablePanel, { t })
                  )
                )
              ) : null
            )
          ) : null
        )
      }
    }

    const inject = ['slots', 'locale', 'sessions', 'modelDirectories', 'connection', 'remote']

    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, dictionaries), 'dsh-model-hub: locale')

      ctx.effect(() => {
        if (typeof document === 'undefined' || !document.head) return undefined
        const style = document.createElement('style')
        style.dataset.plugin = 'dsh-model-hub'
        style.textContent = CSS_TEXT
        document.head.append(style)
        return () => style.remove()
      }, 'dsh-model-hub: style')

      const credentialListeners = new Set()
      const resetListeners = new Set()

      const quotaCache = new Map()
      const quotaInFlight = new Map()
      const usageCache = new Map()
      const usageInFlight = new Map()
      const routeProbeState = { billingDisabledUntil: 0, statsDisabledUntil: 0, pricingDoc: null, pricingFetchedAt: 0, pricingFailedUntil: 0, pricingInFlight: null }

      ctx.effect(() => {
        const onCred = () => {
          quotaCache.clear()
          for (const fn of credentialListeners) fn()
        }
        const onReset = () => {
          quotaCache.clear()
          routeProbeState.billingDisabledUntil = 0
          routeProbeState.statsDisabledUntil = 0
          routeProbeState.pricingFetchedAt = 0
          routeProbeState.pricingFailedUntil = 0
          for (const fn of resetListeners) fn()
        }
        const off1 = ctx.remote?.$on?.('credentials/record-updated', onCred)
        const off2 = ctx.remote?.$on?.('credentials/reference-updated', onCred)
        const off3 = ctx.on?.('connection/reset', onReset)
        return () => {
          off1?.()
          off2?.()
          off3?.()
          credentialListeners.clear()
          resetListeners.clear()
          quotaCache.clear()
        }
      }, 'dsh-model-hub: events')

      const activeLocale = () => {
        const snap = ctx.locale.getSnapshot?.()
        if (snap && typeof snap.active === 'string' && snap.active.trim()) return snap.active
        if (typeof document !== 'undefined' && document.documentElement?.lang) return document.documentElement.lang
        return 'en'
      }

      const fetchHubQuota = async (providerId, force, signal) => {
        const client = buildClientContext(activeLocale())
        return ctx.connection.rpc.call('/api', 'dsh-model-hub/quota', {
          providerId,
          client,
          ...(force ? { force: true } : {}),
        }, signal)
      }

      const fetchCodexQuota = async (force, signal) => {
        const [statusRes, usageRes] = await Promise.all([
          ctx.connection.rpc.call('/api', 'codex-subscription/status', {}, signal).catch(() => null),
          ctx.connection.rpc.call('/api', 'codex-subscription/usage', { force: Boolean(force) }, signal).catch(() => null),
        ])
        if (signal?.aborted) {
          return { ok: false, error: { code: 'ABORTED', message: 'Aborted', details: {} } }
        }
        if (statusRes && statusRes.ok === true && statusRes.value?.authenticated !== true) {
          return {
            ok: false,
            error: { code: 'SIGNED_OUT', message: 'Unavailable', details: {} },
          }
        }
        if (!statusRes && (!usageRes || usageRes.ok !== true)) {
          return {
            ok: false,
            error: { code: 'UNAVAILABLE', message: 'Unavailable', details: {} },
          }
        }
        if (!usageRes || usageRes.ok !== true) {
          return {
            ok: false,
            error: {
              code: usageRes?.error?.code || 'UPSTREAM_FAILED',
              message: 'Unavailable',
              details: {},
            },
          }
        }
        const normalized = normalizeCodexUsage(usageRes.value)
        if (!normalized) {
          return {
            ok: false,
            error: { code: 'UPSTREAM_FAILED', message: 'Unavailable', details: {} },
          }
        }
        return { ok: true, value: normalized }
      }

      const fetchAgyQuota = async (providerId, force, signal) => {
        if (typeof fetch !== 'function') {
          return { ok: false, error: { code: 'UNAVAILABLE', message: 'Unavailable', details: {} } }
        }
        const origin = typeof window !== 'undefined' && window.location?.origin ? window.location.origin : ''
        if (force) {
          try {
            await fetch(`${origin}/plugins/agy-link/pool/refresh-quota`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: '{}',
              signal,
            })
          } catch {
            if (signal?.aborted) {
              return { ok: false, error: { code: 'ABORTED', message: 'Aborted', details: {} } }
            }
          }
        }
        const res = await fetch(`${origin}/plugins/agy-link/status`, { signal })
        if (!res || !res.ok) {
          return {
            ok: false,
            error: {
              code: res?.status === 401 || res?.status === 403 ? 'SIGNED_OUT' : 'UNAVAILABLE',
              message: 'Unavailable',
              details: {},
            },
          }
        }
        const status = await res.json().catch(() => null)
        if (!status || typeof status !== 'object') {
          return { ok: false, error: { code: 'UPSTREAM_FAILED', message: 'Unavailable', details: {} } }
        }
        if (status.authMode === 'gemini_api_key' || status.dormantReason) {
          return { ok: false, error: { code: 'UNAVAILABLE', message: 'Unavailable', details: {} } }
        }
        const accounts = Array.isArray(status.pool?.accounts) ? status.pool.accounts : []
        if (accounts.length === 0) {
          return { ok: false, error: { code: 'SIGNED_OUT', message: 'Unavailable', details: {} } }
        }
        const normalized = normalizeAgyStatus(status, undefined, providerId)
        if (!normalized) {
          return { ok: false, error: { code: 'UNAVAILABLE', message: 'Unavailable', details: {} } }
        }
        return { ok: true, value: normalized }
      }

      const fetchWorkBuddyQuota = async (providerId, force, signal) => {
        if (typeof fetch !== 'function') {
          return { ok: false, error: { code: 'UNAVAILABLE', message: 'Unavailable', details: {} } }
        }
        const origin = typeof window !== 'undefined' && window.location?.origin ? window.location.origin : ''
        let res = await fetch(`${origin}/plugins/dsh-workbuddy-connect/status`, { signal })
        if (!res || !res.ok) {
          return { ok: false, error: { code: 'UNAVAILABLE', message: 'Unavailable', details: {} } }
        }
        let doc = await res.json().catch(() => null)
        const variantKey = resolveWorkBuddyVariantKey(doc, providerId)
        if (force && doc?.modelsKey && doc?.variants?.[variantKey]) {
          try {
            await fetch(`${origin}/plugins/dsh-workbuddy-connect/models`, {
              method: 'POST',
              headers: {
                'content-type': 'application/json',
                'x-dsh-workbuddy-connect-key': doc.modelsKey,
              },
              body: JSON.stringify({ action: 'refresh', provider: variantKey }),
              signal,
            })
            res = await fetch(`${origin}/plugins/dsh-workbuddy-connect/status`, { signal })
            if (res?.ok) doc = await res.json().catch(() => doc)
          } catch {
            if (signal?.aborted) return { ok: false, error: { code: 'ABORTED', message: 'Aborted', details: {} } }
          }
        }
        const variant = doc?.variants?.[variantKey]
        if (!variant) return { ok: false, error: { code: 'UNAVAILABLE', message: 'Unavailable', details: {} } }
        if (variant.auth?.state !== 'signed-in') return { ok: false, error: { code: 'SIGNED_OUT', message: 'Signed out', details: {} } }
        const normalized = normalizeWorkBuddyStatus(doc, providerId)
        if (!normalized) return { ok: false, error: { code: 'UNAVAILABLE', message: 'Unavailable', details: {} } }
        return { ok: true, value: normalized }
      }

      const fetchChannelPackQuota = async (providerId, signal) => {
        const channelId = CHANNEL_PACK_PROVIDER_MAP[providerId]
        if (!channelId) return { ok: false, error: { code: 'UNAVAILABLE', message: 'Unavailable', details: {} } }
        const call = (method, payload) => ctx.connection.rpc.call('/api', 'channel-pack', { method, payload }, signal)
        const [accountsRes, balancesRes, clineQuotaRes] = await Promise.all([
          call('account.list', { provider: channelId }).catch(() => null),
          call('credits.balances', { provider: channelId }).catch(() => null),
          channelId === 'cline' ? call('cline.quota', { provider: channelId }).catch(() => null) : Promise.resolve(null),
        ])
        if (signal?.aborted) return { ok: false, error: { code: 'ABORTED', message: 'Aborted', details: {} } }
        if (!balancesRes || balancesRes.ok !== true) {
          return { ok: false, error: { code: balancesRes?.error?.code || 'UNAVAILABLE', message: 'Unavailable', details: {} } }
        }
        const normalized = normalizeChannelPackQuota(providerId, channelId, accountsRes, balancesRes, clineQuotaRes)
        if (!normalized) return { ok: false, error: { code: 'UNAVAILABLE', message: 'Unavailable', details: {} } }
        return { ok: true, value: normalized }
      }

      const fetchJsonSafe = async (url, signal) => {
        try {
          const res = await fetch(url, { signal })
          if (!res) return { status: 0, doc: null }
          if (!res.ok) return { status: res.status, doc: null }
          return { status: res.status, doc: await res.json().catch(() => null) }
        } catch {
          return { status: 0, doc: null }
        }
      }

      const fetchAggregatedQuota = async (providerId, force, signal) => {
        if (typeof fetch !== 'function') {
          return { ok: false, error: { code: 'UNAVAILABLE', message: 'Unavailable', details: {} } }
        }
        const origin = typeof window !== 'undefined' && window.location?.origin ? window.location.origin : ''
        const now = Date.now()
        const tryBilling = force || now >= routeProbeState.billingDisabledUntil
        const tryStats = force || now >= routeProbeState.statsDisabledUntil

        const billingTask = tryBilling
          ? Promise.all([
            fetchJsonSafe(`${origin}/api/billing/subscriptions`, signal),
            fetchJsonSafe(`${origin}/api/billing/balance`, signal),
            fetchJsonSafe(`${origin}/api/billing/relay-quotas`, signal),
          ]).then(([subs, bal, relay]) => {
            if (subs.status === 404 && bal.status === 404 && relay.status === 404) {
              routeProbeState.billingDisabledUntil = Date.now() + 300000
              return null
            }
            return normalizeBillingQuota(providerId, subs.doc, bal.doc, relay.doc)
          })
          : Promise.resolve(null)

        const statsTask = tryStats
          ? Promise.all([
            fetchJsonSafe(`${origin}/api/dsh-usage-stats/provider-quotas?provider=${encodeURIComponent(providerId)}${force ? '&fresh=1' : ''}`, signal),
            fetchJsonSafe(`${origin}/api/dsh-usage-stats/account-quotas`, signal),
          ]).then(([pq, aq]) => {
            if (pq.status === 404 && aq.status === 404) {
              routeProbeState.statsDisabledUntil = Date.now() + 300000
              return null
            }
            return normalizeUsageStatsQuota(providerId, pq.doc, aq.doc)
          })
          : Promise.resolve(null)

        const [billingNormalized, statsNormalized] = await Promise.all([billingTask, statsTask])
        if (signal?.aborted) return { ok: false, error: { code: 'ABORTED', message: 'Aborted', details: {} } }
        const picked = billingNormalized ?? statsNormalized
        if (!picked) return { ok: false, error: { code: 'UNAVAILABLE', message: 'Unavailable', details: {} } }
        return { ok: true, value: picked }
      }

      const fetchProviderUsage = async (providerId, force, signal) => {
        const res = await ctx.connection.rpc.call('/api', 'dsh-model-hub/usage', {
          providerId,
          timezoneOffsetSeconds: -new Date().getTimezoneOffset() * 60,
          ...(force ? { force: true } : {}),
        }, signal).catch(() => null)
        if (res?.ok === true && res.value?.providerId === providerId) return res
        return { ok: false, error: { code: res?.error?.code || 'UNAVAILABLE', message: 'Unavailable', details: {} } }
      }

      const fetchBillingPricing = async force => {
        const now = Date.now()
        if (!force && routeProbeState.pricingDoc && now - routeProbeState.pricingFetchedAt < 300000) {
          return routeProbeState.pricingDoc
        }
        if (!force && !routeProbeState.pricingDoc && now < routeProbeState.pricingFailedUntil) {
          return null
        }
        if (!force && routeProbeState.pricingInFlight) return routeProbeState.pricingInFlight
        const origin = typeof window !== 'undefined' && window.location?.origin ? window.location.origin : ''
        const hubTask = ctx.connection?.rpc?.call
          ? ctx.connection.rpc.call('/api', 'dsh-model-hub/pricing', force ? { force: true } : {}).catch(() => null)
          : Promise.resolve(null)
        const billingTask = typeof fetch === 'function' && (force || now >= routeProbeState.billingDisabledUntil)
          ? fetchJsonSafe(`${origin}/api/billing/pricing`, undefined).then(({ status, doc }) => {
            if (status === 404) {
              routeProbeState.billingDisabledUntil = Date.now() + 300000
              return null
            }
            return doc && typeof doc === 'object' ? doc : null
          })
          : Promise.resolve(null)
        const task = Promise.all([hubTask, billingTask]).then(([hubRes, billingDoc]) => {
          const hubDoc = hubRes?.ok === true && hubRes.value && typeof hubRes.value === 'object' ? hubRes.value : null
          if (!hubDoc && !billingDoc) {
            routeProbeState.pricingFailedUntil = Date.now() + 60000
            return null
          }
          const merged = {
            ...(billingDoc || {}),
            ...(hubDoc?.source === 'live' ? { source: 'live' } : {}),
            ...(hubDoc?.providerPrices ? { providerPrices: hubDoc.providerPrices } : {}),
            ...(hubDoc?.prices && Object.keys(hubDoc.prices).length > 0 ? { livePrices: hubDoc.prices } : {}),
            ...(typeof hubDoc?.rate === 'number' && hubDoc.rate > 0 ? { rate: hubDoc.rate } : {}),
          }
          routeProbeState.pricingFailedUntil = 0
          routeProbeState.pricingDoc = merged
          routeProbeState.pricingFetchedAt = Date.now()
          return merged
        }).finally(() => {
          if (routeProbeState.pricingInFlight === task) routeProbeState.pricingInFlight = null
        })
        routeProbeState.pricingInFlight = task
        return task
      }

      const subscribeCredentials = fn => {
        credentialListeners.add(fn)
        return () => credentialListeners.delete(fn)
      }

      const subscribeReset = fn => {
        resetListeners.add(fn)
        return () => resetListeners.delete(fn)
      }

      const fallbackT = ctx.locale.bind?.(NS) ?? (key => dictionaries.en[key] ?? key)

      const HubSeat = createHubSeat({
        activeLocale,
        fetchHubQuota,
        fetchCodexQuota,
        fetchAgyQuota,
        fetchWorkBuddyQuota,
        fetchChannelPackQuota,
        fetchAggregatedQuota,
        fetchProviderUsage,
        fetchBillingPricing,
        subscribeCredentials,
        subscribeReset,
        fallbackT,
        quotaCache,
        quotaInFlight,
        usageCache,
        usageInFlight,
      })

      ctx.slots.inject(SLOT_NAME, () => ctx.slots.register({
        name: SLOT_NAME,
        priority: SLOT_PRIORITY,
        locale: NS,
        inject: sessionId => ({
          sid: sessionId,
          dir: ctx.sessions.subagentAddress(sessionId) === undefined
            ? ctx.modelDirectories.directoryFor(sessionId)
            : null,
        }),
      }, HubSeat))
    }

    exports.inject = inject
    exports.apply = apply
    exports.__internals = {
      QuotaPanel, QuotaUnavailablePanel, UsageDetailPanel, UsageChartPanel, ModelPriceEditor,
      ModelVendorIcon, quotaHeadElements,
      hasQuotaData, pickerPosition,
      NS,
      SLOT_NAME,
      SLOT_PRIORITY,
      EFFORT_STOPS,
      CSS_TEXT,
      dictionaries,
      extractQuotaView,
      formatDecimalTwoPlaces,
      formatCompactTokens,
      formatCompactCost,
      formatModelPriceLine,
      resolvePricingLookup,
      lookupModelPrice,
      providerPrice,
      resolvePriceStorageKey,
      readUserPrices,
      writeUserPrices,
      enrichUsageView,
      buildUsageDetailRows,
      createUsagePricer,
      resolveModelVendor,
      VENDOR_BRAND_MARKS,
      VENDOR_ICON_VIEWBOX,
      extraEffortTone,
      normalizeCodexUsage,
      normalizeAgyStatus,
      normalizeWorkBuddyStatus,
      normalizeChannelPackQuota,
      normalizeUsageStatsQuota,
      normalizeBillingQuota,
      resolveQuotaStateForModel,
      hasQuotaSource,
      resolveCandidateEffort,
      findDraftSelection,
      snapEffortFromRatio,
      nextSupportedStop,
      createHubSeat,
    }
    return module.exports
  },
})
