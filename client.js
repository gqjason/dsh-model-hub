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
        quotaTitle: '配额与余额',
        showQuota: '配额',
        backToModels: '返回模型',
        quotaRefresh: '刷新额度',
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
        quotaTitle: 'Quota & balance',
        showQuota: 'Quota',
        backToModels: 'Models',
        quotaRefresh: 'Refresh quota',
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
      '.dmh-quota-half{display:flex;flex-direction:column;flex:1 1 50%;min-height:0;min-width:0;overflow-y:auto;overflow-x:hidden;scrollbar-width:thin;scrollbar-color:var(--dsw-alias-scrollbar-bg-l2) transparent}',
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
      '.dmh-quota{display:flex;flex-direction:column;gap:4px;background:var(--dsw-alias-bg-layer-1)}',
      '.dmh-quota-head{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0}',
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

    function enrichUsageView(usageDoc, pricingDoc, userPrices, displayCurrency) {
      if (!usageDoc || typeof usageDoc !== 'object') return null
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
            const inp = Number(m?.input) || 0
            const cr = Number(m?.cacheRead) || 0
            const cw = Number(m?.cacheWrite) || 0
            const out = Number(m?.output) || 0
            const p = providerPrice(lookup, usageDoc.providerId, modelsById.get(modelId) || { id: modelId })
            if (p) {
              const cwPrice = typeof p.cacheWrite === 'number' && Number.isFinite(p.cacheWrite) ? p.cacheWrite : (Number(p.input) || 0)
              const conv = p.currency === 'CNY' ? cnyToDisplay : usdToDisplay
              missCost += conv((inp * (Number(p.input) || 0)) / 1e6)
              hitCost += conv((cr * (p.cacheHit ?? p.input) + cw * cwPrice) / 1e6)
              outputCost += conv((out * (Number(p.output) || 0)) / 1e6)
            } else if (typeof m?.costUsd === 'number' && Number.isFinite(m.costUsd) && m.costUsd > 0) {
              addFallbackCost(m.costUsd, inp, cr, cw, out)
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

    function QuotaPanel({ providerId, providerName, quotaState, onRefresh, locale, t }) {
      const view = visibleQuotaView(quotaState)
      if (!view || providerId !== quotaState.providerId) return null
      const supported = hasQuotaSource(providerId) || Boolean(quotaState.data)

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
        h('div', { className: 'dmh-quota-head' },
          h('span', { className: 'dmh-quota-title', title: providerName }, t('quotaTitle')),
          h('button', {
            type: 'button',
            className: 'dmh-btn',
            disabled: !supported || quotaState.loading,
            'aria-busy': quotaState.loading ? 'true' : undefined,
            onClick: onRefresh,
          }, quotaState.loading ? t('refreshing') : t('quotaRefresh'))
        ),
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
        const [pricingDoc, setPricingDoc] = React.useState(null)
        const [userPrices, setUserPrices] = React.useState(() => readUserPrices())
        const [displayCurrency, setDisplayCurrency] = React.useState(() => readStoredCurrency())
        const [usageState, setUsageState] = React.useState({
          providerId: null,
          loading: false,
          data: null,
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
            setUsageState({ providerId: targetProviderId || null, loading: false, data: null })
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
            setUsageState({ providerId: targetProviderId, loading: false, data: cached.data })
            return
          }
          const seq = ++usageSeqRef.current
          const requestSid = sid
          const controller = new AbortController()
          usageAbortRef.current = controller
          setUsageState(prev => ({
            providerId: targetProviderId,
            loading: true,
            data: cached?.ok ? cached.data : (prev.providerId === targetProviderId ? prev.data : null),
          }))
          runDeduplicatedUsage(targetProviderId, Boolean(force), controller.signal).then(res => {
            if (!mountedRef.current || usageSeqRef.current !== seq || sid !== requestSid) return
            if (res?.ok === true && res.value?.providerId === targetProviderId) {
              setUsageState({ providerId: targetProviderId, loading: false, data: res.value })
            } else {
              setUsageState({ providerId: targetProviderId, loading: false, data: cached?.ok ? cached.data : null })
            }
          }).catch(() => {
            if (!mountedRef.current || usageSeqRef.current !== seq || sid !== requestSid) return
            setUsageState({ providerId: targetProviderId, loading: false, data: cached?.ok ? cached.data : null })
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
        const withSidePanel = withQuota || withUsage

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
                                    h('span', { className: 'dmh-model-name' }, model.name || model.id),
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
              withSidePanel ? h('aside', { className: 'dmh-quota-col', key: selectedGroup?.id, 'aria-label': t('quotaTitle') },
                h(UsageChartPanel, {
                  providerId: selectedGroup?.id ?? null,
                  usageState: usageState.providerId === (selectedGroup?.id ?? null)
                    ? usageState
                    : { providerId: selectedGroup?.id ?? null, loading: false, data: null },
                  pricingDoc: { ...pricingDoc, providerModels: groupModels },
                  userPrices,
                  displayCurrency,
                  rangeMode: usageRange,
                  metricMode: usageMetric,
                  onSelectRange: setUsageRange,
                  onSelectMetric: setUsageMetric,
                  t,
                }),
                h('div', { className: 'dmh-quota-half' },
                  withQuota
                    ? h(QuotaPanel, {
                      catalogStatus,
                      providerId: selectedGroup?.id ?? null,
                      providerName: selectedGroup ? (selectedGroup.name || selectedGroup.id) : '',
                      quotaState: effectiveQuotaState.providerId === (selectedGroup?.id ?? null)
                        ? effectiveQuotaState
                        : { providerId: selectedGroup?.id ?? null, loading: false, data: null, errorCode: null },
                      onRefresh: () => {
                        if (selectedGroup?.id) {
                          loadQuota(selectedGroup.id, true)
                          loadUsage(selectedGroup.id, true)
                        }
                      },
                      locale,
                      t,
                    })
                    : h('section', { className: 'dmh-quota', 'aria-label': t('quotaTitle') },
                      h('div', { className: 'dmh-quota-head' },
                        h('span', { className: 'dmh-quota-title' }, t('quotaTitle'))
                      ),
                      h('div', { className: 'dmh-quota-note' }, t('unavailable'))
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
      QuotaPanel, UsageChartPanel, ModelPriceEditor, hasQuotaData, pickerPosition,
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
