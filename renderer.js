const chineseNumbers = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
const weekNames = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
const monthNames = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
const earthlyHours = ['子时', '丑时', '寅时', '卯时', '辰时', '巳时', '午时', '未时', '申时', '酉时', '戌时', '亥时'];
const heavenlyStems = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const earthlyBranches = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

const defaultSettings = {
  name: '我的时钟',
  note: '今天也要准时',
  opacity: 78,
  calendarMode: 'lunar',
  alwaysOnTop: false,
  showSeconds: true,
  showMinutes: true,
  showHours: true,
  use12Hour: false,
  showCulture: true,
  showSolarTerms: true,
  showDate: true,
  showMonths: true,
  showYear: true,
  showCenter: true,
  showAlmanac: true
};

const baguaItems = [
  { trigram: '乾', nature: '天', element: '金' },
  { trigram: '兑', nature: '泽', element: '金' },
  { trigram: '离', nature: '火', element: '火' },
  { trigram: '震', nature: '雷', element: '木' },
  { trigram: '巽', nature: '风', element: '木' },
  { trigram: '坎', nature: '水', element: '水' },
  { trigram: '艮', nature: '山', element: '土' },
  { trigram: '坤', nature: '地', element: '土' }
];

const solarTerms = [
  { name: '立春', month: 2, day: 3, range: '2月3-5日', text: '春气始建，万物复苏，阳气渐升。' },
  { name: '雨水', month: 2, day: 18, range: '2月18-20日', text: '降雨渐多，冰雪消融，草木萌动。' },
  { name: '惊蛰', month: 3, day: 5, range: '3月5-7日', text: '春雷始鸣，蛰虫惊醒，万物生发。' },
  { name: '春分', month: 3, day: 20, range: '3月20-22日', text: '昼夜平分，春色正中，天气转暖。' },
  { name: '清明', month: 4, day: 4, range: '4月4-6日', text: '气清景明，草木繁盛，适合踏青祭扫。' },
  { name: '谷雨', month: 4, day: 19, range: '4月19-21日', text: '雨生百谷，春雨增多，利于播种生长。' },
  { name: '立夏', month: 5, day: 5, range: '5月5-7日', text: '夏季开始，万物渐盛，气温明显升高。' },
  { name: '小满', month: 5, day: 20, range: '5月20-22日', text: '麦类渐满未熟，雨水增多，暑意初显。' },
  { name: '芒种', month: 6, day: 5, range: '6月5-7日', text: '有芒作物成熟，农事繁忙，仲夏将至。' },
  { name: '夏至', month: 6, day: 21, range: '6月21-22日', text: '白昼最长，阳气至盛，盛夏由此深入。' },
  { name: '小暑', month: 7, day: 6, range: '7月6-8日', text: '暑热开始加重，雷雨增多，尚未最热。' },
  { name: '大暑', month: 7, day: 22, range: '7月22-24日', text: '一年最热时段，湿热交蒸，暑气鼎盛。' },
  { name: '立秋', month: 8, day: 7, range: '8月7-9日', text: '秋季开始，暑热未尽，万物趋向成熟。' },
  { name: '处暑', month: 8, day: 22, range: '8月22-24日', text: '暑热渐止，早晚转凉，秋意慢慢显现。' },
  { name: '白露', month: 9, day: 7, range: '9月7-9日', text: '昼夜温差增大，清晨露水渐白。' },
  { name: '秋分', month: 9, day: 22, range: '9月22-24日', text: '昼夜再次平分，秋色正浓，天气转凉。' },
  { name: '寒露', month: 10, day: 8, range: '10月8-9日', text: '露水更寒，秋意渐深，昼短夜长。' },
  { name: '霜降', month: 10, day: 23, range: '10月23-24日', text: '天气渐冷，初霜出现，秋季将尽。' },
  { name: '立冬', month: 11, day: 7, range: '11月7-8日', text: '冬季开始，万物收藏，寒意渐起。' },
  { name: '小雪', month: 11, day: 22, range: '11月22-23日', text: '寒潮增多，降水渐成雪，雪量未大。' },
  { name: '大雪', month: 12, day: 6, range: '12月6-8日', text: '天气更冷，降雪可能增多，仲冬已近。' },
  { name: '冬至', month: 12, day: 21, range: '12月21-23日', text: '白昼最短，阴极阳生，寒冬正式深入。' },
  { name: '小寒', month: 1, day: 5, range: '1月5-7日', text: '寒气积久，天气严寒，进入隆冬。' },
  { name: '大寒', month: 1, day: 20, range: '1月20-21日', text: '一年寒气最盛，过后春意渐近。' }
];

const rings = {
  seconds: document.getElementById('secondsRing'),
  minutes: document.getElementById('minutesRing'),
  culture: document.getElementById('cultureRing'),
  solar: document.getElementById('solarRing'),
  month: document.getElementById('monthRing'),
  hours: document.getElementById('hoursRing'),
  date: document.getElementById('dateRing'),
  year: document.getElementById('yearRing')
};

const digitalTime = document.getElementById('digitalTime');
const dateLabel = document.getElementById('dateLabel');
const weekLabel = document.getElementById('weekLabel');
const userName = document.getElementById('userName');
const userNote = document.getElementById('userNote');
const centerPanel = document.getElementById('centerPanel');
const settingsPanel = document.getElementById('settingsPanel');
const settingsButton = document.getElementById('settingsButton');
const nameInput = document.getElementById('nameInput');
const noteInput = document.getElementById('noteInput');
const opacityInput = document.getElementById('opacityInput');
const calendarInput = document.getElementById('calendarInput');
const secondsInput = document.getElementById('secondsInput');
const minutesInput = document.getElementById('minutesInput');
const hoursInput = document.getElementById('hoursInput');
const topInput = document.getElementById('topInput');
const hourModeInput = document.getElementById('hourModeInput');
const cultureInput = document.getElementById('cultureInput');
const solarInput = document.getElementById('solarInput');
const monthInput = document.getElementById('monthInput');
const dateInput = document.getElementById('dateInput');
const yearInput = document.getElementById('yearInput');
const centerInput = document.getElementById('centerInput');
const almanacInput = document.getElementById('almanacInput');
const fortuneButton = document.getElementById('fortuneButton');

let settings = loadSettings();
let activeSolarTerm = null;
let isDraggingWindow = false;
let lastSecond = -1;
let almanacInfo = null;
let almanacLoadingDate = '';
let almanacUnavailableDate = '';
let centerHovering = false;
let fortuneDraw = loadFortuneDraw();
let fortuneSpin = {
  active: false,
  stopping: false,
  startTime: 0,
  stopStartTime: 0,
  stopDuration: 2600,
  startAngles: {},
  targetAngles: {},
  selection: null
};
const currentYear = new Date().getFullYear();
const yearLabelYears = Array.from({ length: 12 }, (_item, index) => currentYear - 5 + index);
const stemBranchMonthLabels = getStemBranchMonthsForYear(currentYear);
const solarYearLabels = yearLabelYears.map((year) => `${year}年`);
const solarMonthLabels = monthNames;
const solarDateLabels = Array.from({ length: 31 }, (_item, index) => `${index + 1}日`);
const lunarMonthLabels = ['正月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '冬月', '腊月'];
const lunarDateLabels = [
  '初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
  '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
  '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'
];

const ringOrder = [
  { key: 'seconds', setting: 'showSeconds' },
  { key: 'minutes', setting: 'showMinutes' },
  { key: 'hours', setting: 'showHours' },
  { key: 'culture', setting: 'showCulture' },
  { key: 'date', setting: 'showDate' },
  { key: 'solar', setting: 'showSolarTerms' },
  { key: 'month', setting: 'showMonths' },
  { key: 'year', setting: 'showYear' }
];

const radiusSlots = ['43vmin', '37.5vmin', '33.5vmin', '29.5vmin', '25.5vmin', '21.5vmin', '17.5vmin', '13.5vmin'];

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem('clockWidgetSettings') || '{}');
    const merged = { ...defaultSettings, ...saved };
    merged.opacity = Math.min(100, Math.max(30, Number(merged.opacity) || defaultSettings.opacity));
    return merged;
  } catch {
    return { ...defaultSettings };
  }
}

function saveSettings() {
  localStorage.setItem('clockWidgetSettings', JSON.stringify(settings));
}

function loadFortuneDraw() {
  try {
    return JSON.parse(localStorage.getItem('clockWidgetFortune') || 'null');
  } catch {
    return null;
  }
}

function saveFortuneDraw(draw) {
  fortuneDraw = draw;
  localStorage.setItem('clockWidgetFortune', JSON.stringify(draw));
}

function twoDigit(value) {
  return String(value).padStart(2, '0');
}

function toDateKey(now) {
  return `${now.getFullYear()}-${twoDigit(now.getMonth() + 1)}-${twoDigit(now.getDate())}`;
}

function trimAlmanacItems(items, count = 4) {
  return (Array.isArray(items) ? items : [])
    .slice(0, count)
    .join(' ');
}

function hasTodayFortune(now = new Date()) {
  return fortuneDraw?.dateKey === toDateKey(now);
}

function toChineseNumber(value) {
  if (value <= 10) return chineseNumbers[value];
  if (value < 20) return `十${chineseNumbers[value - 10]}`;
  const ten = Math.floor(value / 10);
  const one = value % 10;
  return `${chineseNumbers[ten]}十${one ? chineseNumbers[one] : ''}`;
}

function getEarthlyHourInfo(now) {
  const hoursSmooth = now.getHours() + (now.getMinutes() + (now.getSeconds() + now.getMilliseconds() / 1000) / 60) / 60;
  const value = ((hoursSmooth + 1) / 2) % earthlyHours.length;
  const index = Math.floor(value) % earthlyHours.length;
  const progress = value - Math.floor(value);
  const quarterIndex = Math.min(7, Math.floor(progress * 8));
  return {
    name: earthlyHours[index],
    quarter: `${chineseNumbers[quarterIndex + 1]}刻`
  };
}

function ganzhi(index) {
  return `${heavenlyStems[((index % 10) + 10) % 10]}${earthlyBranches[((index % 12) + 12) % 12]}`;
}

function ganzhiIndex(value) {
  const stemIndex = heavenlyStems.indexOf(value[0]);
  const branchIndex = earthlyBranches.indexOf(value[1]);
  for (let index = 0; index < 60; index += 1) {
    if (index % 10 === stemIndex && index % 12 === branchIndex) return index;
  }
  return 0;
}

function getSolarTermByName(name) {
  return solarTerms.find((term) => term.name === name);
}

function getStemBranchYear(now) {
  const year = now.getFullYear();
  const lichun = getSolarTermByName('立春');
  const passedLichun = dateKey(now.getMonth() + 1, now.getDate()) >= dateKey(lichun.month, lichun.day);
  const ganzhiYear = passedLichun ? year : year - 1;
  return ganzhi(ganzhiYear - 1984);
}

function getStemBranchMonth(now) {
  const monthStartTerms = ['立春', '惊蛰', '清明', '立夏', '芒种', '小暑', '立秋', '白露', '寒露', '立冬', '大雪'];
  const starts = monthStartTerms.map((name, index) => {
    const term = getSolarTermByName(name);
    return { branchIndex: (2 + index) % 12, key: dateKey(term.month, term.day) };
  });
  const today = dateKey(now.getMonth() + 1, now.getDate());
  let branchIndex = 1;

  starts.forEach((start) => {
    if (today >= start.key) {
      branchIndex = start.branchIndex;
    }
  });

  const xiaohan = getSolarTermByName('小寒');
  const lichun = getSolarTermByName('立春');
  if (today >= dateKey(xiaohan.month, xiaohan.day) && today < dateKey(lichun.month, lichun.day)) {
    branchIndex = 1;
  }

  const yearStemIndex = heavenlyStems.indexOf(getStemBranchYear(now)[0]);
  const yinMonthStemMap = [2, 4, 6, 8, 0, 2, 4, 6, 8, 0];
  const monthOffsetFromYin = (branchIndex - 2 + 12) % 12;
  const stemIndex = (yinMonthStemMap[yearStemIndex] + monthOffsetFromYin) % 10;
  return `${heavenlyStems[stemIndex]}${earthlyBranches[branchIndex]}`;
}

function getStemBranchDay(now) {
  const utcDays = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  return ganzhi(utcDays + 17);
}

function getGanzhiDate(now) {
  return {
    year: getStemBranchYear(now),
    month: getStemBranchMonth(now),
    day: getStemBranchDay(now)
  };
}

function getStemBranchMonthsForYear(year) {
  const sample = new Date(year, 4, 6);
  const yearStemIndex = heavenlyStems.indexOf(getStemBranchYear(sample)[0]);
  const yinMonthStemMap = [2, 4, 6, 8, 0, 2, 4, 6, 8, 0];
  return Array.from({ length: 12 }, (_item, index) => {
    const stemIndex = (yinMonthStemMap[yearStemIndex] + index) % 10;
    const branchIndex = (2 + index) % 12;
    return `${heavenlyStems[stemIndex]}${earthlyBranches[branchIndex]}月`;
  });
}

function getLunarDateInfo(now) {
  const parts = new Intl.DateTimeFormat('zh-CN-u-ca-chinese', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).formatToParts(now);
  const rawMonth = parts.find((part) => part.type === 'month')?.value || '正月';
  const day = Number(parts.find((part) => part.type === 'day')?.value || 1);
  const monthText = rawMonth.replace('闰', '');
  const monthIndex = Math.max(0, lunarMonthLabels.indexOf(monthText));

  return {
    monthIndex,
    monthText: rawMonth,
    day,
    dayText: lunarDateLabels[Math.max(0, Math.min(lunarDateLabels.length - 1, day - 1))]
  };
}

function getCalendarDisplay(now) {
  const yearIndex = Math.max(0, yearLabelYears.indexOf(now.getFullYear()));
  const yearValue = yearIndex + getYearProgress(now);

  if (settings.calendarMode === 'solar') {
    const day = now.getDate();
    const monthIndex = now.getMonth();
    return {
      centerLineOne: `${now.getFullYear()}年${monthIndex + 1}月${day}日`,
      centerLineTwo: `${twoDigit(now.getHours())}点${twoDigit(now.getMinutes())}分${twoDigit(now.getSeconds())}秒`,
      dateCount: 31,
      dateIndex: day - 1,
      dateValue: day - 1 + getDayProgress(now),
      monthIndex,
      monthValue: monthIndex + getMonthProgress(now),
      yearIndex,
      yearValue
    };
  }

  const lunar = getLunarDateInfo(now);
  const ganzhiDate = getGanzhiDate(now);
  const earthlyHour = getEarthlyHourInfo(now);
  const dayGanzhiIndex = ganzhiIndex(ganzhiDate.day);
  return {
    centerLineOne: `${ganzhiDate.year}年 ${ganzhiDate.month}月 ${ganzhiDate.day}日`,
    centerLineTwo: `${earthlyHour.name} ${earthlyHour.quarter}`,
    dateCount: 60,
    dateIndex: dayGanzhiIndex,
    dateValue: dayGanzhiIndex + getDayProgress(now),
    monthIndex: lunar.monthIndex,
    monthValue: lunar.monthIndex + (lunar.day - 1 + getDayProgress(now)) / 30,
    yearIndex,
    yearValue
  };
}

function requestAlmanac(now) {
  if (!settings.showAlmanac || !window.clockWidget?.getAlmanac) return;

  const dateKey = toDateKey(now);
  if (almanacInfo?.dateKey === dateKey || almanacLoadingDate === dateKey || almanacUnavailableDate === dateKey) return;

  almanacLoadingDate = dateKey;
  window.clockWidget.getAlmanac(dateKey)
    .then((response) => {
      if (response?.ok && response.data) {
        almanacInfo = response.data;
        almanacUnavailableDate = '';
      } else {
        almanacUnavailableDate = dateKey;
      }
    })
    .catch(() => {
      almanacUnavailableDate = dateKey;
    })
    .finally(() => {
      if (almanacLoadingDate === dateKey) almanacLoadingDate = '';
      lastSecond = -1;
      updateClock();
    });
}

function updateCenterAlmanac(dateKey) {
  const hasAlmanac = settings.showAlmanac && almanacInfo?.dateKey === dateKey;
  const suit = hasAlmanac ? trimAlmanacItems(almanacInfo.suit) : '';
  const taboo = hasAlmanac ? trimAlmanacItems(almanacInfo.taboo) : '';

  if (!centerPanel.classList.contains('fortune-mode')) {
    centerPanel.classList.toggle('has-almanac', Boolean(suit || taboo));
  }

  if (suit || taboo) {
    weekLabel.textContent = suit ? `宜 ${suit}` : '';
    userNote.textContent = taboo ? `忌 ${taboo}` : settings.note.trim();
    return;
  }

  weekLabel.textContent = '';
  userNote.textContent = settings.note.trim();
}

function setCenterFortuneMode(enabled) {
  centerPanel.classList.toggle('fortune-mode', enabled);
  if (enabled) {
    centerPanel.classList.remove('has-almanac');
  }
}

function showFortuneButton() {
  setCenterFortuneMode(false);
  centerPanel.classList.add('show-fortune-button');
  fortuneButton.disabled = false;
  fortuneButton.textContent = '今日运势';
}

function hideFortuneButton() {
  centerPanel.classList.remove('show-fortune-button');
  fortuneButton.disabled = true;
}

function showFortuneSpinning() {
  setCenterFortuneMode(true);
  centerPanel.classList.add('show-fortune-button');
  userName.textContent = '今日运势';
  digitalTime.textContent = '星盘流转中';
  dateLabel.textContent = fortuneSpin.stopping ? '正在缓慢落定' : '再点停止抽取';
  weekLabel.textContent = '';
  userNote.textContent = fortuneSpin.stopping ? '等高亮停稳' : '观其所停';
  fortuneButton.textContent = fortuneSpin.stopping ? '抽取中' : '停止抽取';
  fortuneButton.disabled = fortuneSpin.stopping;
}

function showFortuneResult() {
  if (!hasTodayFortune()) return;
  setCenterFortuneMode(true);
  hideFortuneButton();
  showFortuneRings(fortuneDraw.selection);
  userName.textContent = fortuneDraw.title;
  digitalTime.textContent = fortuneDraw.lineOne;
  dateLabel.textContent = fortuneDraw.lineTwo;
  weekLabel.textContent = fortuneDraw.lineThree;
  userNote.textContent = fortuneDraw.lineFour;
}

function restoreCenterNormal() {
  if (fortuneSpin.active) return;
  setCenterFortuneMode(false);
  hideFortuneButton();
  lastSecond = -1;
  updateClock();
}

function startFortuneSpin() {
  if (hasTodayFortune()) {
    showFortuneResult();
    return;
  }

  fortuneSpin = {
    active: true,
    stopping: false,
    startTime: performance.now(),
    stopStartTime: 0,
    stopDuration: 2600,
    startAngles: {},
    targetAngles: {},
    selection: null
  };
  showFortuneSpinning();
}

function stopFortuneSpin() {
  const now = new Date();
  const selection = createFortuneSelection(now);
  const elapsed = performance.now() - fortuneSpin.startTime;

  fortuneSpin.stopping = true;
  fortuneSpin.stopStartTime = performance.now();
  fortuneSpin.selection = selection;
  fortuneSpin.targetAngles = getFortuneTargetAngles(selection);
  fortuneSpin.startAngles = Object.fromEntries(ringOrder.map((ring) => [
    ring.key,
    getSpinAngle(ring.key, elapsed)
  ]));
  showFortuneSpinning();
}

function renderCalendarRings() {
  if (settings.calendarMode === 'solar') {
    createRing(rings.month, 12, (i) => solarMonthLabels[i]);
    createRing(rings.date, 31, (i) => solarDateLabels[i]);
    createRing(rings.year, 12, (i) => solarYearLabels[i]);
  } else {
    createRing(rings.month, 12, (i) => stemBranchMonthLabels[i]);
    createRing(rings.date, 60, (i) => `${ganzhi(i)}日`);
    createRing(rings.year, 12, (i) => `${ganzhi(yearLabelYears[i] - 1984)}年`);
  }
}

function createRing(element, count, labelFactory) {
  element.replaceChildren();
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i += 1) {
    const item = document.createElement('li');
    const angle = i * (360 / count);
    item.dataset.index = String(i);
    item.textContent = labelFactory(i);
    item.dataset.angle = String(angle);
    fragment.appendChild(item);
  }
  element.appendChild(fragment);
}

function setRingRadius(element, radius) {
  element.querySelectorAll('li').forEach((item) => {
    item.style.transform = `rotate(${item.dataset.angle}deg) translateX(${radius})`;
  });
}

function setActive(element, index) {
  element.querySelectorAll('.active').forEach((item) => item.classList.remove('active'));
  const active = element.querySelector(`[data-index="${index}"]`);
  if (active) active.classList.add('active');
}

function rotateRing(element, value, count) {
  element.style.transform = `rotate(${-value * (360 / count)}deg)`;
}

function setRingAngle(element, angle) {
  element.style.transform = `rotate(${angle}deg)`;
}

function getRingText(element, index) {
  return element.querySelector(`[data-index="${index}"]`)?.textContent || '';
}

function getFortuneCounts(now) {
  const calendarDisplay = getCalendarDisplay(now);
  return {
    seconds: 60,
    minutes: 60,
    hours: earthlyHours.length,
    culture: baguaItems.length,
    solar: solarTerms.length,
    month: 12,
    date: calendarDisplay.dateCount,
    year: yearLabelYears.length
  };
}

function createFortuneSelection(now) {
  const counts = getFortuneCounts(now);
  const pick = (count) => Math.floor(Math.random() * count);
  const indexes = {
    seconds: pick(counts.seconds),
    minutes: pick(counts.minutes),
    hours: pick(counts.hours),
    culture: pick(counts.culture),
    solar: pick(counts.solar),
    month: pick(counts.month),
    date: pick(counts.date),
    year: pick(counts.year)
  };
  const culture = baguaItems[indexes.culture];

  return {
    indexes,
    counts,
    year: getRingText(rings.year, indexes.year),
    month: getRingText(rings.month, indexes.month),
    date: getRingText(rings.date, indexes.date),
    hour: getRingText(rings.hours, indexes.hours),
    minute: getRingText(rings.minutes, indexes.minutes),
    second: getRingText(rings.seconds, indexes.seconds),
    solar: solarTerms[indexes.solar].name,
    culture: `${culture.trigram}${culture.nature}${culture.element}`,
    element: culture.element,
    trigram: culture.trigram
  };
}

function getFortuneTheme(selection) {
  const elementThemes = {
    金: '适合收束、确认和做决定',
    木: '适合启动新事、沟通推进',
    水: '适合观察、复盘和顺势调整',
    火: '适合表达、展示和快速行动',
    土: '适合稳住节奏、处理细节'
  };
  const trigramTips = {
    乾: '主动一点，贵在定方向',
    兑: '多说清楚，关系会顺',
    离: '看清重点，不被热闹带偏',
    震: '先动起来，机会在行动里',
    巽: '柔一点推进，阻力会变小',
    坎: '慢一点判断，先守后进',
    艮: '该停则停，留下余地',
    坤: '稳住承接，越稳越有力'
  };

  return {
    main: elementThemes[selection.element] || '适合顺着当下节奏处理事务',
    tip: trigramTips[selection.trigram] || '按自己的节奏走，别急着定论'
  };
}

function buildFortuneDraw(selection, now) {
  const theme = getFortuneTheme(selection);
  return {
    dateKey: toDateKey(now),
    selection,
    title: '今日运势',
    lineOne: `${selection.year} ${selection.month} ${selection.date}`,
    lineTwo: `${selection.hour} ${selection.minute} ${selection.second} ${selection.solar} ${selection.culture}`,
    lineThree: theme.main,
    lineFour: theme.tip
  };
}

function setFortuneActive(selection) {
  Object.entries(selection.indexes).forEach(([key, index]) => {
    setActive(rings[key], index);
  });
}

function getFortuneTargetAngles(selection) {
  return Object.fromEntries(Object.entries(selection.indexes).map(([key, index]) => {
    const count = selection.counts[key];
    return [key, -index * (360 / count)];
  }));
}

function showFortuneRings(selection) {
  if (!selection) return;
  const targetAngles = getFortuneTargetAngles(selection);

  ringOrder.forEach((ring) => {
    setRingAngle(rings[ring.key], targetAngles[ring.key] || 0);
  });
  setFortuneActive(selection);
}

function getSpinAngle(key, elapsed) {
  const speeds = {
    seconds: 1560,
    minutes: -1320,
    hours: 960,
    culture: -820,
    date: 700,
    solar: -560,
    month: 420,
    year: -300
  };
  return (elapsed / 1000) * speeds[key];
}

function easeOutCubic(value) {
  return 1 - Math.pow(1 - value, 3);
}

function updateFortuneSpin() {
  if (!fortuneSpin.active) return false;

  const nowMs = performance.now();
  const elapsed = nowMs - fortuneSpin.startTime;

  if (!fortuneSpin.stopping) {
    ringOrder.forEach((ring) => {
      setRingAngle(rings[ring.key], getSpinAngle(ring.key, elapsed));
    });
    return true;
  }

  const progress = Math.min(1, (nowMs - fortuneSpin.stopStartTime) / fortuneSpin.stopDuration);
  const eased = easeOutCubic(progress);

  ringOrder.forEach((ring) => {
    const start = fortuneSpin.startAngles[ring.key] || 0;
    const target = fortuneSpin.targetAngles[ring.key] || 0;
    const extraTurn = ring.key === 'seconds' || ring.key === 'minutes' ? 720 : 360;
    setRingAngle(rings[ring.key], start + (target - start + extraTurn) * eased);
  });

  if (fortuneSpin.selection) {
    setFortuneActive(fortuneSpin.selection);
  }

  if (progress >= 1) {
    const draw = buildFortuneDraw(fortuneSpin.selection, new Date());
    saveFortuneDraw(draw);
    fortuneSpin.active = false;
    fortuneSpin.stopping = false;
    if (centerHovering) {
      showFortuneResult();
    } else {
      restoreCenterNormal();
    }
  }

  return true;
}

function layoutVisibleRings() {
  const visibleRings = ringOrder.filter((ring) => settings[ring.setting]);
  const firstSlot = radiusSlots.length - visibleRings.length;

  ringOrder.forEach((ring) => {
    rings[ring.key].classList.toggle('is-hidden', !settings[ring.setting]);
  });

  visibleRings.forEach((ring, index) => {
    setRingRadius(rings[ring.key], radiusSlots[firstSlot + index]);
  });
}

function dateKey(month, day) {
  return month * 100 + day;
}

function getCurrentSolarTermIndex(now) {
  const today = dateKey(now.getMonth() + 1, now.getDate());
  const chronologicalTerms = solarTerms
    .map((term, index) => ({ index, key: dateKey(term.month, term.day) }))
    .sort((a, b) => a.key - b.key);
  let current = chronologicalTerms[chronologicalTerms.length - 1].index;

  chronologicalTerms.forEach((term) => {
    if (today >= term.key) {
      current = term.index;
    }
  });

  return current;
}

function getDayProgress(now) {
  return (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds() + now.getMilliseconds() / 1000) / 86400;
}

function getMonthProgress(now) {
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  return (now.getDate() - 1 + getDayProgress(now)) / daysInMonth;
}

function getYearProgress(now) {
  const start = new Date(now.getFullYear(), 0, 1).getTime();
  const end = new Date(now.getFullYear() + 1, 0, 1).getTime();
  return (now.getTime() - start) / (end - start);
}

function updateClock() {
  const now = new Date();
  const hours24 = now.getHours();
  const secondsSmooth = now.getSeconds() + now.getMilliseconds() / 1000;
  const minutesSmooth = now.getMinutes() + secondsSmooth / 60;
  const hoursSmooth = hours24 + minutesSmooth / 60;
  const earthlyHourValue = ((hoursSmooth + 1) / 2) % earthlyHours.length;
  const earthlyHourIndex = Math.floor(earthlyHourValue) % earthlyHours.length;
  const baguaValue = (hoursSmooth / 3) % baguaItems.length;
  const baguaIndex = Math.floor(baguaValue) % baguaItems.length;
  const solarIndex = getCurrentSolarTermIndex(now);
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const calendarDisplay = getCalendarDisplay(now);
  const dateKey = toDateKey(now);
  const showingFortune = centerHovering && (fortuneSpin.active || hasTodayFortune(now));

  requestAlmanac(now);

  if (!activeSolarTerm && !showingFortune && seconds !== lastSecond) {
    userName.textContent = settings.name.trim();
    digitalTime.textContent = calendarDisplay.centerLineOne;
    dateLabel.textContent = calendarDisplay.centerLineTwo;
    updateCenterAlmanac(dateKey);
    lastSecond = seconds;
  }

  rotateRing(rings.seconds, secondsSmooth, 60);
  rotateRing(rings.minutes, minutesSmooth, 60);
  rotateRing(rings.culture, baguaValue, baguaItems.length);
  rotateRing(rings.solar, solarIndex, solarTerms.length);
  rotateRing(rings.month, calendarDisplay.monthValue, 12);
  rotateRing(rings.hours, earthlyHourValue, earthlyHours.length);
  rotateRing(rings.date, calendarDisplay.dateValue, calendarDisplay.dateCount);
  rotateRing(rings.year, calendarDisplay.yearValue, yearLabelYears.length);

  setActive(rings.seconds, seconds);
  setActive(rings.minutes, minutes);
  setActive(rings.culture, baguaIndex);
  setActive(rings.solar, solarIndex);
  setActive(rings.month, calendarDisplay.monthIndex);
  setActive(rings.hours, earthlyHourIndex);
  setActive(rings.date, calendarDisplay.dateIndex);
  setActive(rings.year, calendarDisplay.yearIndex);

  if (updateFortuneSpin()) {
    if (centerHovering && fortuneSpin.active) showFortuneSpinning();
  } else if (centerHovering && hasTodayFortune(now)) {
    showFortuneRings(fortuneDraw.selection);
  }
}

function applySettings() {
  nameInput.value = settings.name;
  noteInput.value = settings.note;
  opacityInput.value = settings.opacity;
  calendarInput.value = settings.calendarMode;
  secondsInput.checked = settings.showSeconds;
  minutesInput.checked = settings.showMinutes;
  hoursInput.checked = settings.showHours;
  topInput.checked = settings.alwaysOnTop;
  hourModeInput.checked = settings.use12Hour;
  cultureInput.checked = settings.showCulture;
  solarInput.checked = settings.showSolarTerms;
  monthInput.checked = settings.showMonths;
  dateInput.checked = settings.showDate;
  yearInput.checked = settings.showYear;
  centerInput.checked = settings.showCenter;
  almanacInput.checked = settings.showAlmanac;

  renderCalendarRings();
  layoutVisibleRings();
  centerPanel.classList.toggle('is-hidden', !settings.showCenter);
  document.documentElement.style.setProperty('--widget-alpha', String(settings.opacity / 100));
  window.clockWidget.setOpacity(settings.opacity / 100);
  window.clockWidget.setAlwaysOnTop(settings.alwaysOnTop);
  if (!settings.showAlmanac) {
    centerPanel.classList.remove('has-almanac');
  }
  lastSecond = -1;
  updateClock();
}

function updateSetting(key, value) {
  if (key === 'showAlmanac' && value) {
    almanacUnavailableDate = '';
  }
  if (key === 'opacity') {
    value = Math.min(100, Math.max(30, Number(value) || defaultSettings.opacity));
  }
  settings = { ...settings, [key]: value };
  saveSettings();
  applySettings();
}

function getPointerPoint(event) {
  return {
    screenX: event.screenX,
    screenY: event.screenY
  };
}

function isControlTarget(target) {
  return Boolean(target.closest('.window-actions, .settings-panel, button, input, label'));
}

createRing(rings.seconds, 60, (i) => `${toChineseNumber(i)}秒`);
createRing(rings.minutes, 60, (i) => `${toChineseNumber(i)}分`);
createRing(rings.culture, 8, (i) => {
  const item = baguaItems[i];
  return `${item.trigram}${item.nature} ${item.element}`;
});
createRing(rings.solar, 24, (i) => solarTerms[i].name);
createRing(rings.hours, 12, (i) => earthlyHours[i]);

rings.solar.querySelectorAll('li').forEach((item) => {
  item.addEventListener('mouseenter', () => {
    activeSolarTerm = solarTerms[Number(item.dataset.index)];
    centerPanel.classList.add('solar-mode');
    centerPanel.classList.remove('has-almanac');
    userName.textContent = '二十四节气';
    digitalTime.textContent = activeSolarTerm.name;
    dateLabel.textContent = activeSolarTerm.range;
    weekLabel.textContent = '';
    userNote.textContent = activeSolarTerm.text;
    centerPanel.classList.remove('is-hidden');
  });

  item.addEventListener('mouseleave', () => {
    activeSolarTerm = null;
    centerPanel.classList.remove('solar-mode');
    centerPanel.classList.toggle('is-hidden', !settings.showCenter);
    updateClock();
  });
});

centerPanel.addEventListener('mouseenter', () => {
  centerHovering = true;
  if (activeSolarTerm) return;
  if (fortuneSpin.active) {
    showFortuneSpinning();
  } else if (hasTodayFortune()) {
    showFortuneResult();
  } else {
    showFortuneButton();
  }
});

centerPanel.addEventListener('mouseleave', () => {
  centerHovering = false;
  if (activeSolarTerm) return;
  restoreCenterNormal();
});

fortuneButton.addEventListener('click', (event) => {
  event.stopPropagation();
  if (fortuneSpin.active) {
    if (!fortuneSpin.stopping) stopFortuneSpin();
    return;
  }
  startFortuneSpin();
});

settingsButton.addEventListener('click', () => {
  settingsPanel.classList.toggle('open');
});

document.querySelector('.clock').addEventListener('mousedown', (event) => {
  if (event.button !== 0 || isControlTarget(event.target)) return;
  isDraggingWindow = true;
  window.clockWidget.dragStart(getPointerPoint(event));
  event.preventDefault();
});

window.addEventListener('mousemove', (event) => {
  if (!isDraggingWindow) return;
  window.clockWidget.dragMove(getPointerPoint(event));
});

window.addEventListener('mouseup', () => {
  if (!isDraggingWindow) return;
  isDraggingWindow = false;
  window.clockWidget.dragEnd();
});

window.addEventListener('mouseleave', () => {
  if (!isDraggingWindow) return;
  isDraggingWindow = false;
  window.clockWidget.dragEnd();
});

nameInput.addEventListener('input', () => updateSetting('name', nameInput.value));
noteInput.addEventListener('input', () => updateSetting('note', noteInput.value));
opacityInput.addEventListener('input', () => updateSetting('opacity', Number(opacityInput.value)));
calendarInput.addEventListener('change', () => updateSetting('calendarMode', calendarInput.value));
secondsInput.addEventListener('change', () => updateSetting('showSeconds', secondsInput.checked));
minutesInput.addEventListener('change', () => updateSetting('showMinutes', minutesInput.checked));
hoursInput.addEventListener('change', () => updateSetting('showHours', hoursInput.checked));
topInput.addEventListener('change', () => updateSetting('alwaysOnTop', topInput.checked));
hourModeInput.addEventListener('change', () => updateSetting('use12Hour', hourModeInput.checked));
cultureInput.addEventListener('change', () => updateSetting('showCulture', cultureInput.checked));
solarInput.addEventListener('change', () => updateSetting('showSolarTerms', solarInput.checked));
monthInput.addEventListener('change', () => updateSetting('showMonths', monthInput.checked));
dateInput.addEventListener('change', () => updateSetting('showDate', dateInput.checked));
yearInput.addEventListener('change', () => updateSetting('showYear', yearInput.checked));
centerInput.addEventListener('change', () => updateSetting('showCenter', centerInput.checked));
almanacInput.addEventListener('change', () => updateSetting('showAlmanac', almanacInput.checked));

document.getElementById('minimizeButton').addEventListener('click', () => {
  window.clockWidget.minimize();
});

document.getElementById('closeButton').addEventListener('click', () => {
  window.clockWidget.close();
});

applySettings();

function animateClock() {
  updateClock();
  requestAnimationFrame(animateClock);
}

requestAnimationFrame(animateClock);
