/**
 * 玄机命理 - 八字算命应用
 * 基于中国传统命理学
 */

// ===== 基础数据定义 =====

// 十天干
const TIANGAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];

// 十二地支
const DIZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

// 十二生肖
const SHENGXIAO = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'];

// 生肖emoji
const SHENGXIAO_EMOJI = ['🐭', '🐂', '🐯', '🐰', '🐉', '🐍', '🐴', '🐑', '🐵', '🐔', '🐶', '🐷'];

// 春节日期表（公历），用于准确计算生肖
// 格式：年份: [月, 日]
const SPRING_FESTIVAL = {
    1940: [2, 8], 1941: [1, 27], 1942: [2, 15], 1943: [2, 5], 1944: [1, 25],
    1945: [2, 13], 1946: [2, 2], 1947: [1, 22], 1948: [2, 10], 1949: [1, 29],
    1950: [2, 17], 1951: [2, 6], 1952: [1, 27], 1953: [2, 14], 1954: [2, 3],
    1955: [1, 24], 1956: [2, 12], 1957: [1, 31], 1958: [2, 18], 1959: [2, 8],
    1960: [1, 28], 1961: [2, 15], 1962: [2, 5], 1963: [1, 25], 1964: [2, 13],
    1965: [2, 2], 1966: [1, 21], 1967: [2, 9], 1968: [1, 30], 1969: [2, 17],
    1970: [2, 6], 1971: [1, 27], 1972: [2, 15], 1973: [2, 3], 1974: [1, 23],
    1975: [2, 11], 1976: [1, 31], 1977: [2, 18], 1978: [2, 7], 1979: [1, 28],
    1980: [2, 16], 1981: [2, 5], 1982: [1, 25], 1983: [2, 13], 1984: [2, 2],
    1985: [2, 20], 1986: [2, 9], 1987: [1, 29], 1988: [2, 17], 1989: [2, 6],
    1990: [1, 27], 1991: [2, 15], 1992: [2, 4], 1993: [1, 23], 1994: [2, 10],
    1995: [1, 31], 1996: [2, 19], 1997: [2, 7], 1998: [1, 28], 1999: [2, 16],
    2000: [2, 5], 2001: [1, 24], 2002: [2, 12], 2003: [2, 1], 2004: [1, 22],
    2005: [2, 9], 2006: [1, 29], 2007: [2, 18], 2008: [2, 7], 2009: [1, 26],
    2010: [2, 14], 2011: [2, 3], 2012: [1, 23], 2013: [2, 10], 2014: [1, 31],
    2015: [2, 19], 2016: [2, 8], 2017: [1, 28], 2018: [2, 16], 2019: [2, 5],
    2020: [1, 25], 2021: [2, 12], 2022: [2, 1], 2023: [1, 22], 2024: [2, 10],
    2025: [1, 29], 2026: [2, 17], 2027: [2, 6], 2028: [1, 26], 2029: [2, 13],
    2030: [2, 3]
};

// 天干五行
const TIANGAN_WUXING = {
    '甲': '木', '乙': '木',
    '丙': '火', '丁': '火',
    '戊': '土', '己': '土',
    '庚': '金', '辛': '金',
    '壬': '水', '癸': '水'
};

// 地支五行
const DIZHI_WUXING = {
    '子': '水', '丑': '土',
    '寅': '木', '卯': '木',
    '辰': '土', '巳': '火',
    '午': '火', '未': '土',
    '申': '金', '酉': '金',
    '戌': '土', '亥': '水'
};

// 五行相生相克
const WUXING_SHENG = { '木': '火', '火': '土', '土': '金', '金': '水', '水': '木' };
const WUXING_KE = { '木': '土', '土': '水', '水': '火', '火': '金', '金': '木' };

// 五行颜色类名
const WUXING_CLASS = {
    '木': 'wuxing-wood',
    '火': 'wuxing-fire',
    '土': 'wuxing-earth',
    '金': 'wuxing-metal',
    '水': 'wuxing-water'
};

// 西方星座
const ZODIAC_SIGNS = [
    { name: '摩羯座', emoji: '♑', start: [1, 1], end: [1, 19] },
    { name: '水瓶座', emoji: '♒', start: [1, 20], end: [2, 18] },
    { name: '双鱼座', emoji: '♓', start: [2, 19], end: [3, 20] },
    { name: '白羊座', emoji: '♈', start: [3, 21], end: [4, 19] },
    { name: '金牛座', emoji: '♉', start: [4, 20], end: [5, 20] },
    { name: '双子座', emoji: '♊', start: [5, 21], end: [6, 21] },
    { name: '巨蟹座', emoji: '♋', start: [6, 22], end: [7, 22] },
    { name: '狮子座', emoji: '♌', start: [7, 23], end: [8, 22] },
    { name: '处女座', emoji: '♍', start: [8, 23], end: [9, 22] },
    { name: '天秤座', emoji: '♎', start: [9, 23], end: [10, 23] },
    { name: '天蝎座', emoji: '♏', start: [10, 24], end: [11, 22] },
    { name: '射手座', emoji: '♐', start: [11, 23], end: [12, 21] },
    { name: '摩羯座', emoji: '♑', start: [12, 22], end: [12, 31] }
];

// 命理解读模板
const FORTUNE_TEMPLATES = {
    personality: {
        '木': [
            '您性格仁慈善良，富有同情心，善于包容他人。',
            '具有很强的生命力和进取心，如同春天的树木般生机勃勃。',
            '为人正直坦率，有着君子般的品格，重情重义。'
        ],
        '火': [
            '您热情开朗，充满活力，是天生的乐观主义者。',
            '性格果断勇敢，敢于挑战，有着强烈的领导欲望。',
            '待人真诚热情，能够感染身边的每一个人。'
        ],
        '土': [
            '您为人诚实稳重，脚踏实地，值得信赖。',
            '具有很强的责任心和耐心，做事认真负责。',
            '性格宽厚包容，能够给人安全感和依靠。'
        ],
        '金': [
            '您性格刚毅果断，意志坚强，有着很强的原则性。',
            '做事雷厉风行，追求完美，有着很高的标准。',
            '为人公正严明，言出必行，值得尊敬。'
        ],
        '水': [
            '您聪明睿智，善于思考，有着很强的洞察力。',
            '性格灵活变通，适应能力强，善于随机应变。',
            '内心丰富细腻，富有想象力和创造力。'
        ]
    },
    career: {
        '木': [
            '适合从事教育、医疗、园艺、设计等行业。',
            '在需要创新和成长的领域能够大展身手。',
            '建议发展与人打交道的事业，您的亲和力是优势。'
        ],
        '火': [
            '适合从事销售、演艺、餐饮、能源等行业。',
            '在需要热情和感染力的岗位上能够出类拔萃。',
            '创业精神强，可考虑自主创业发展。'
        ],
        '土': [
            '适合从事房地产、建筑、农业、金融等行业。',
            '在需要稳定和信任的岗位上能够发挥所长。',
            '管理能力强，适合担任中高层管理职位。'
        ],
        '金': [
            '适合从事金融、法律、机械、IT等行业。',
            '在需要精确和严谨的领域能够表现出色。',
            '专业技术能力强，可往专家方向发展。'
        ],
        '水': [
            '适合从事咨询、传媒、物流、旅游等行业。',
            '在需要沟通和变通的岗位上能够如鱼得水。',
            '策划能力强，适合从事幕后策划工作。'
        ]
    },
    wealth: {
        '木': [
            '财运稳中有升，适合长期投资和稳健理财。',
            '正财运较好，通过努力工作能够积累财富。',
            '注意不要过于慷慨，学会合理规划开支。'
        ],
        '火': [
            '财运波动较大，偏财运时有惊喜。',
            '适合把握机会，在风险中寻求收益。',
            '建议保持冷静，避免冲动消费和投资。'
        ],
        '土': [
            '财运稳定持久，属于积少成多类型。',
            '正财运强，通过踏实努力能够富足。',
            '适合投资不动产等保值增值的项目。'
        ],
        '金': [
            '财运较好，有贵人相助的机会。',
            '投资眼光独到，能够发现好的机会。',
            '建议做好财务规划，避免过度追求。'
        ],
        '水': [
            '财运灵活多变，善于发现商机。',
            '偏财运不错，可适当尝试投资理财。',
            '注意财来财去，学会积累和储蓄。'
        ]
    },
    relationship: {
        '木': [
            '感情上温柔体贴，容易获得异性好感。',
            '对待感情认真负责，是很好的伴侣人选。',
            '建议主动表达，不要过于含蓄内敛。'
        ],
        '火': [
            '感情热烈奔放，容易一见钟情。',
            '爱情中充满激情，但需要注意保持长久。',
            '建议学会控制情绪，多给对方空间。'
        ],
        '土': [
            '感情稳定踏实，是可靠的伴侣。',
            '对待感情忠诚专一，重视家庭。',
            '建议多一些浪漫，增添生活情趣。'
        ],
        '金': [
            '感情上有原则，追求高质量的关系。',
            '对伴侣忠诚可靠，但表达方式较为含蓄。',
            '建议学会柔情，多表达内心的感受。'
        ],
        '水': [
            '感情丰富细腻，善于理解对方。',
            '魅力十足，异性缘好。',
            '建议保持专一，避免三心二意。'
        ]
    },
    health: {
        '木': [
            '注意肝胆方面的保养，保持心情舒畅。',
            '建议多接触自然，散步郊游对身心有益。',
            '春季尤其要注意作息规律。'
        ],
        '火': [
            '注意心脏和血压方面的保养。',
            '避免过度劳累和情绪激动。',
            '夏季注意防暑降温，保持清淡饮食。'
        ],
        '土': [
            '注意脾胃方面的保养，饮食要规律。',
            '避免过度思虑，保持轻松心态。',
            '换季时节特别注意身体调养。'
        ],
        '金': [
            '注意肺部和呼吸系统的保养。',
            '多进行有氧运动，增强肺活量。',
            '秋季注意润燥，多补充水分。'
        ],
        '水': [
            '注意肾脏和泌尿系统的保养。',
            '保持充足的睡眠，避免熬夜。',
            '冬季注意保暖，适当进补。'
        ]
    }
};

// 开运建议数据
const LUCKY_DATA = {
    color: {
        '木': ['绿色', '青色'],
        '火': ['红色', '紫色'],
        '土': ['黄色', '棕色'],
        '金': ['白色', '金色'],
        '水': ['黑色', '蓝色']
    },
    number: {
        '木': ['3', '8'],
        '火': ['2', '7'],
        '土': ['5', '10'],
        '金': ['4', '9'],
        '水': ['1', '6']
    },
    direction: {
        '木': '东方',
        '火': '南方',
        '土': '中央',
        '金': '西方',
        '水': '北方'
    },
    flower: {
        '木': '兰花、竹子',
        '火': '玫瑰、向日葵',
        '土': '菊花、牡丹',
        '金': '百合、桂花',
        '水': '荷花、梅花'
    }
};

// ===== 工具函数 =====

/**
 * 获取农历年的天干地支
 */
function getYearGanZhi(year) {
    // 以1984年甲子年为基准
    const offset = year - 1984;
    const ganIndex = ((offset % 10) + 10) % 10;
    const zhiIndex = ((offset % 12) + 12) % 12;
    return {
        gan: TIANGAN[ganIndex],
        zhi: DIZHI[zhiIndex]
    };
}

/**
 * 获取月柱（简化算法）
 */
function getMonthGanZhi(year, month) {
    // 月柱天干由年干推算
    const yearGan = getYearGanZhi(year).gan;
    const yearGanIndex = TIANGAN.indexOf(yearGan);
    
    // 月支从寅开始，正月为寅
    const zhiIndex = (month + 1) % 12;
    
    // 月干计算：年干*2 + 月份
    const ganIndex = (yearGanIndex * 2 + month) % 10;
    
    return {
        gan: TIANGAN[ganIndex],
        zhi: DIZHI[zhiIndex]
    };
}

/**
 * 获取日柱（简化算法）
 */
function getDayGanZhi(year, month, day) {
    // 使用简化的日柱计算方法
    const baseDate = new Date(1900, 0, 31); // 1900年1月31日是甲子日
    const targetDate = new Date(year, month - 1, day);
    const diffDays = Math.floor((targetDate - baseDate) / (24 * 60 * 60 * 1000));
    
    const ganIndex = ((diffDays % 10) + 10) % 10;
    const zhiIndex = ((diffDays % 12) + 12) % 12;
    
    return {
        gan: TIANGAN[ganIndex],
        zhi: DIZHI[zhiIndex]
    };
}

/**
 * 获取时柱
 */
function getHourGanZhi(dayGan, hour) {
    if (hour === null || hour === undefined || hour === '') {
        return null;
    }
    
    const dayGanIndex = TIANGAN.indexOf(dayGan);
    const zhiIndex = parseInt(hour);
    
    // 时干计算：日干*2 + 时支
    const ganIndex = (dayGanIndex * 2 + zhiIndex) % 10;
    
    return {
        gan: TIANGAN[ganIndex],
        zhi: DIZHI[zhiIndex]
    };
}

/**
 * 获取生肖（根据农历春节判断）
 */
function getShengXiao(year, month, day) {
    // 判断是否在春节之前
    let lunarYear = year;
    
    if (SPRING_FESTIVAL[year]) {
        const [springMonth, springDay] = SPRING_FESTIVAL[year];
        // 如果出生日期在春节之前，则属于上一年的生肖
        if (month < springMonth || (month === springMonth && day < springDay)) {
            lunarYear = year - 1;
        }
    }
    
    const index = (lunarYear - 1900) % 12;
    return {
        name: SHENGXIAO[index],
        emoji: SHENGXIAO_EMOJI[index]
    };
}

/**
 * 获取星座
 */
function getZodiacSign(month, day) {
    for (const sign of ZODIAC_SIGNS) {
        const [startMonth, startDay] = sign.start;
        const [endMonth, endDay] = sign.end;
        
        if (month === startMonth && day >= startDay) {
            return sign;
        }
        if (month === endMonth && day <= endDay) {
            return sign;
        }
    }
    return ZODIAC_SIGNS[0]; // 默认摩羯座
}

/**
 * 分析五行分布
 */
function analyzeWuXing(bazi) {
    const count = { '木': 0, '火': 0, '土': 0, '金': 0, '水': 0 };
    
    // 统计天干五行
    bazi.forEach(pillar => {
        if (pillar) {
            count[TIANGAN_WUXING[pillar.gan]]++;
            count[DIZHI_WUXING[pillar.zhi]]++;
        }
    });
    
    return count;
}

/**
 * 获取日主五行
 */
function getDayMasterElement(dayGan) {
    return TIANGAN_WUXING[dayGan];
}

/**
 * 分析五行强弱
 */
function analyzeWuXingStrength(wuxingCount) {
    const total = Object.values(wuxingCount).reduce((a, b) => a + b, 0);
    const avg = total / 5;
    
    const strong = [];
    const weak = [];
    const missing = [];
    
    for (const [element, count] of Object.entries(wuxingCount)) {
        if (count === 0) {
            missing.push(element);
        } else if (count > avg) {
            strong.push(element);
        } else if (count < avg) {
            weak.push(element);
        }
    }
    
    return { strong, weak, missing };
}

/**
 * 随机选择数组元素
 */
function randomChoice(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * 生成命理解读
 */
function generateFortuneReading(dayMaster, wuxingAnalysis) {
    const readings = [];
    
    // 性格分析
    readings.push({
        title: '性格特质',
        icon: '🎭',
        content: randomChoice(FORTUNE_TEMPLATES.personality[dayMaster])
    });
    
    // 事业分析
    readings.push({
        title: '事业发展',
        icon: '💼',
        content: randomChoice(FORTUNE_TEMPLATES.career[dayMaster])
    });
    
    // 财运分析
    readings.push({
        title: '财富运势',
        icon: '💰',
        content: randomChoice(FORTUNE_TEMPLATES.wealth[dayMaster])
    });
    
    // 感情分析
    readings.push({
        title: '感情姻缘',
        icon: '💕',
        content: randomChoice(FORTUNE_TEMPLATES.relationship[dayMaster])
    });
    
    // 健康分析
    readings.push({
        title: '健康提示',
        icon: '🏥',
        content: randomChoice(FORTUNE_TEMPLATES.health[dayMaster])
    });
    
    return readings;
}

/**
 * 生成开运建议
 */
function generateLuckyAdvice(dayMaster, wuxingAnalysis) {
    // 找出需要补充的五行
    let luckyElement = dayMaster;
    if (wuxingAnalysis.missing.length > 0) {
        luckyElement = wuxingAnalysis.missing[0];
    } else if (wuxingAnalysis.weak.length > 0) {
        luckyElement = wuxingAnalysis.weak[0];
    }
    
    return {
        color: LUCKY_DATA.color[luckyElement].join('、'),
        number: LUCKY_DATA.number[luckyElement].join('、'),
        direction: LUCKY_DATA.direction[luckyElement],
        flower: LUCKY_DATA.flower[luckyElement],
        element: luckyElement
    };
}

// ===== DOM 操作 =====

document.addEventListener('DOMContentLoaded', function() {
    initForm();
    setupEventListeners();
});

/**
 * 初始化表单选项
 */
function initForm() {
    const yearSelect = document.getElementById('birthYear');
    const monthSelect = document.getElementById('birthMonth');
    const daySelect = document.getElementById('birthDay');
    
    // 填充年份（1940-2025）
    const currentYear = new Date().getFullYear();
    for (let year = currentYear; year >= 1940; year--) {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = `${year}年`;
        yearSelect.appendChild(option);
    }
    
    // 填充月份
    for (let month = 1; month <= 12; month++) {
        const option = document.createElement('option');
        option.value = month;
        option.textContent = `${month}月`;
        monthSelect.appendChild(option);
    }
    
    // 填充日期
    for (let day = 1; day <= 31; day++) {
        const option = document.createElement('option');
        option.value = day;
        option.textContent = `${day}日`;
        daySelect.appendChild(option);
    }
}

/**
 * 设置事件监听
 */
function setupEventListeners() {
    const form = document.getElementById('birthForm');
    const resetBtn = document.getElementById('resetBtn');
    
    form.addEventListener('submit', handleSubmit);
    resetBtn.addEventListener('click', handleReset);
    
    // 月份变化时更新日期选项
    document.getElementById('birthMonth').addEventListener('change', updateDayOptions);
    document.getElementById('birthYear').addEventListener('change', updateDayOptions);
}

/**
 * 更新日期选项
 */
function updateDayOptions() {
    const year = parseInt(document.getElementById('birthYear').value);
    const month = parseInt(document.getElementById('birthMonth').value);
    const daySelect = document.getElementById('birthDay');
    const currentDay = parseInt(daySelect.value);
    
    if (!year || !month) return;
    
    // 计算该月天数
    const daysInMonth = new Date(year, month, 0).getDate();
    
    // 保存当前选择
    daySelect.innerHTML = '<option value="">选择日期</option>';
    
    for (let day = 1; day <= daysInMonth; day++) {
        const option = document.createElement('option');
        option.value = day;
        option.textContent = `${day}日`;
        if (day === currentDay && currentDay <= daysInMonth) {
            option.selected = true;
        }
        daySelect.appendChild(option);
    }
}

/**
 * 处理表单提交
 */
function handleSubmit(e) {
    e.preventDefault();
    
    const year = parseInt(document.getElementById('birthYear').value);
    const month = parseInt(document.getElementById('birthMonth').value);
    const day = parseInt(document.getElementById('birthDay').value);
    const hour = document.getElementById('birthHour').value;
    const gender = document.getElementById('gender').value;
    
    // 计算八字
    const result = calculateBazi(year, month, day, hour, gender);
    
    // 显示结果
    displayResult(result);
}

/**
 * 计算八字
 */
function calculateBazi(year, month, day, hour, gender) {
    // 计算四柱
    const yearPillar = getYearGanZhi(year);
    const monthPillar = getMonthGanZhi(year, month);
    const dayPillar = getDayGanZhi(year, month, day);
    const hourPillar = hour ? getHourGanZhi(dayPillar.gan, hour) : null;
    
    const bazi = [yearPillar, monthPillar, dayPillar, hourPillar];
    
    // 获取生肖和星座
    const shengxiao = getShengXiao(year, month, day);
    const zodiac = getZodiacSign(month, day);
    
    // 分析五行
    const wuxingCount = analyzeWuXing(bazi);
    const wuxingAnalysis = analyzeWuXingStrength(wuxingCount);
    
    // 获取日主
    const dayMaster = getDayMasterElement(dayPillar.gan);
    
    // 生成命理解读
    const fortuneReading = generateFortuneReading(dayMaster, wuxingAnalysis);
    
    // 生成开运建议
    const luckyAdvice = generateLuckyAdvice(dayMaster, wuxingAnalysis);
    
    // 计算多维度分析
    const dimensions = calculateDimensions(bazi, wuxingCount, wuxingAnalysis, dayMaster, gender);
    
    return {
        bazi,
        shengxiao,
        zodiac,
        wuxingCount,
        wuxingAnalysis,
        dayMaster,
        fortuneReading,
        luckyAdvice,
        dimensions,
        gender
    };
}

/**
 * 显示结果
 */
function displayResult(result) {
    // 显示八字命盘
    displayBazi(result.bazi);
    
    // 显示生肖星座
    displayZodiac(result.shengxiao, result.zodiac);
    
    // 显示五行分析（罗盘）
    displayWuXing(result.wuxingCount, result.wuxingAnalysis, result.dayMaster);
    
    // 显示多维度分析
    displayDimensionAnalysis(result.dimensions);
    
    // 显示命理解读
    displayFortuneReading(result.fortuneReading);
    
    // 显示开运建议
    displayLuckyAdvice(result.luckyAdvice);
    
    // 显示结果区域
    document.getElementById('resultSection').classList.remove('hidden');
    
    // 滚动到结果区域
    setTimeout(() => {
        document.getElementById('resultSection').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }, 100);
}

/**
 * 显示八字命盘
 */
function displayBazi(bazi) {
    const labels = ['年柱', '月柱', '日柱', '时柱'];
    const grid = document.getElementById('baziGrid');
    
    grid.innerHTML = bazi.map((pillar, index) => {
        if (!pillar) {
            return `
                <div class="bazi-pillar">
                    <div class="pillar-label">${labels[index]}</div>
                    <div class="pillar-tiangan">-</div>
                    <div class="pillar-dizhi">-</div>
                    <div class="pillar-wuxing">未知</div>
                </div>
            `;
        }
        
        const ganWuxing = TIANGAN_WUXING[pillar.gan];
        const zhiWuxing = DIZHI_WUXING[pillar.zhi];
        
        return `
            <div class="bazi-pillar">
                <div class="pillar-label">${labels[index]}</div>
                <div class="pillar-tiangan">${pillar.gan}</div>
                <div class="pillar-dizhi">${pillar.zhi}</div>
                <div class="pillar-wuxing">
                    <span class="${WUXING_CLASS[ganWuxing]}">${ganWuxing}</span>
                    <span class="${WUXING_CLASS[zhiWuxing]}">${zhiWuxing}</span>
                </div>
            </div>
        `;
    }).join('');
}

/**
 * 显示生肖星座
 */
function displayZodiac(shengxiao, zodiac) {
    const container = document.getElementById('zodiacInfo');
    
    container.innerHTML = `
        <div class="zodiac-item">
            <span class="zodiac-icon">${shengxiao.emoji}</span>
            <div class="zodiac-text">
                <h3>生肖${shengxiao.name}</h3>
                <p>中国传统十二生肖</p>
            </div>
        </div>
        <div class="zodiac-item">
            <span class="zodiac-icon">${zodiac.emoji}</span>
            <div class="zodiac-text">
                <h3>${zodiac.name}</h3>
                <p>西方十二星座</p>
            </div>
        </div>
    `;
}

/**
 * 显示五行分析
 */
function displayWuXing(wuxingCount, wuxingAnalysis, dayMaster) {
    const container = document.getElementById('wuxingAnalysis');
    const total = Object.values(wuxingCount).reduce((a, b) => a + b, 0);
    const maxCount = Math.max(...Object.values(wuxingCount), 1);
    
    const elements = [
        { name: '木', class: 'wood', char: '木' },
        { name: '火', class: 'fire', char: '火' },
        { name: '土', class: 'earth', char: '土' },
        { name: '金', class: 'metal', char: '金' },
        { name: '水', class: 'water', char: '水' }
    ];
    
    // 罗盘HTML
    const luopanHtml = `
        <div class="luopan-container">
            <div class="luopan-outer"></div>
            <div class="luopan-middle"></div>
            <div class="luopan-center">☯</div>
            ${elements.map(el => `
                <div class="wuxing-element ${el.class}">
                    <div class="element-icon ${el.class}">${el.char}</div>
                    <span class="element-count">${wuxingCount[el.name]}</span>
                </div>
            `).join('')}
        </div>
    `;
    
    // 五行强度条
    const strengthHtml = `
        <div class="wuxing-strength-bar">
            ${elements.map(el => `
                <div class="strength-item">
                    <span class="strength-label" style="color: var(--${el.class}-color)">${el.char}</span>
                    <div class="strength-bar-container">
                        <div class="strength-bar-fill ${el.class}" 
                             style="width: ${total > 0 ? (wuxingCount[el.name] / total) * 100 : 0}%">
                        </div>
                    </div>
                    <span class="strength-value">${wuxingCount[el.name]}</span>
                </div>
            `).join('')}
        </div>
    `;
    
    // 五行总结
    let summaryText = `您的日主为<strong>${dayMaster}</strong>，`;
    
    if (wuxingAnalysis.strong.length > 0) {
        summaryText += `五行中<strong>${wuxingAnalysis.strong.join('、')}</strong>较旺，`;
    }
    if (wuxingAnalysis.weak.length > 0) {
        summaryText += `<strong>${wuxingAnalysis.weak.join('、')}</strong>较弱，`;
    }
    if (wuxingAnalysis.missing.length > 0) {
        summaryText += `缺<strong>${wuxingAnalysis.missing.join('、')}</strong>，`;
    }
    
    summaryText += `建议通过颜色、方位等方式补充所缺五行。`;
    
    const summaryHtml = `
        <div class="wuxing-summary">
            <h4>五行解析</h4>
            <p>${summaryText}</p>
        </div>
    `;
    
    container.innerHTML = luopanHtml + strengthHtml + summaryHtml;
}

/**
 * 计算多维度命盘分析
 */
function calculateDimensions(bazi, wuxingCount, wuxingAnalysis, dayMaster, gender) {
    // 基于五行和八字计算各维度得分
    const total = Object.values(wuxingCount).reduce((a, b) => a + b, 0);
    
    // 计算各维度得分（0-100）
    const dimensions = {
        career: calculateCareerScore(wuxingCount, dayMaster),
        wealth: calculateWealthScore(wuxingCount, dayMaster),
        health: calculateHealthScore(wuxingCount, wuxingAnalysis),
        relationship: calculateRelationshipScore(wuxingCount, dayMaster, gender),
        wisdom: calculateWisdomScore(wuxingCount, dayMaster),
        fortune: calculateFortuneScore(wuxingCount, wuxingAnalysis)
    };
    
    return dimensions;
}

function calculateCareerScore(wuxingCount, dayMaster) {
    // 事业运：金水旺则利事业
    let score = 50;
    score += wuxingCount['金'] * 8;
    score += wuxingCount['水'] * 6;
    score += wuxingCount['木'] * 4;
    if (dayMaster === '金' || dayMaster === '水') score += 10;
    return Math.min(Math.max(score, 20), 95);
}

function calculateWealthScore(wuxingCount, dayMaster) {
    // 财运：土金旺则利财
    let score = 50;
    score += wuxingCount['土'] * 8;
    score += wuxingCount['金'] * 7;
    score += wuxingCount['火'] * 3;
    if (dayMaster === '土') score += 10;
    return Math.min(Math.max(score, 20), 95);
}

function calculateHealthScore(wuxingCount, wuxingAnalysis) {
    // 健康：五行平衡则健康
    let score = 70;
    score -= wuxingAnalysis.missing.length * 15;
    score -= Math.abs(wuxingAnalysis.strong.length - wuxingAnalysis.weak.length) * 5;
    const values = Object.values(wuxingCount);
    const variance = values.reduce((acc, val) => acc + Math.pow(val - 1.6, 2), 0) / 5;
    score -= variance * 5;
    return Math.min(Math.max(score, 25), 95);
}

function calculateRelationshipScore(wuxingCount, dayMaster, gender) {
    // 感情运：水木旺则利感情
    let score = 50;
    score += wuxingCount['水'] * 7;
    score += wuxingCount['木'] * 6;
    score += wuxingCount['火'] * 5;
    if (dayMaster === '水' || dayMaster === '木') score += 8;
    return Math.min(Math.max(score, 25), 95);
}

function calculateWisdomScore(wuxingCount, dayMaster) {
    // 智慧：水木旺则智慧高
    let score = 50;
    score += wuxingCount['水'] * 10;
    score += wuxingCount['木'] * 6;
    score += wuxingCount['金'] * 4;
    if (dayMaster === '水') score += 12;
    return Math.min(Math.max(score, 30), 98);
}

function calculateFortuneScore(wuxingCount, wuxingAnalysis) {
    // 总体运势：综合评估
    let score = 60;
    const total = Object.values(wuxingCount).reduce((a, b) => a + b, 0);
    score -= wuxingAnalysis.missing.length * 10;
    if (wuxingAnalysis.strong.length > 0 && wuxingAnalysis.weak.length > 0) {
        score += 5; // 有强有弱说明有特点
    }
    score += Math.min(total, 8) * 2;
    return Math.min(Math.max(score, 30), 95);
}

function getScoreLevel(score) {
    if (score >= 80) return { text: '极佳', class: 'level-high' };
    if (score >= 60) return { text: '良好', class: 'level-medium' };
    return { text: '平稳', class: 'level-low' };
}

/**
 * 显示多维度分析
 */
function displayDimensionAnalysis(dimensions) {
    const container = document.getElementById('dimensionAnalysis');
    
    const dimensionInfo = [
        { key: 'career', name: '事业运', icon: '💼' },
        { key: 'wealth', name: '财富运', icon: '💰' },
        { key: 'health', name: '健康运', icon: '❤️' },
        { key: 'relationship', name: '感情运', icon: '💕' },
        { key: 'wisdom', name: '智慧值', icon: '🧠' },
        { key: 'fortune', name: '综合运', icon: '🌟' }
    ];
    
    // 维度网格
    const gridHtml = `
        <div class="dimension-grid">
            ${dimensionInfo.map(dim => {
                const score = dimensions[dim.key];
                const level = getScoreLevel(score);
                return `
                    <div class="dimension-item">
                        <div class="dimension-icon">${dim.icon}</div>
                        <div class="dimension-name">${dim.name}</div>
                        <div class="dimension-score">${score}</div>
                        <div class="dimension-level ${level.class}">${level.text}</div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
    
    // 计算总评分
    const avgScore = Math.round(
        Object.values(dimensions).reduce((a, b) => a + b, 0) / Object.keys(dimensions).length
    );
    const overallLevel = getScoreLevel(avgScore);
    
    let overallDesc = '';
    if (avgScore >= 80) {
        overallDesc = '命格上佳，诸事顺遂，贵人相助，前途光明';
    } else if (avgScore >= 70) {
        overallDesc = '命格良好，稳中求进，把握机遇，大有可为';
    } else if (avgScore >= 60) {
        overallDesc = '命格平稳，勤能补拙，脚踏实地，必有所成';
    } else {
        overallDesc = '命格需补，逆境磨炼，心态为上，否极泰来';
    }
    
    const overallHtml = `
        <div class="overall-assessment">
            <div class="overall-title">🏆 命盘总评</div>
            <div class="overall-score">${avgScore}分</div>
            <div class="overall-desc">${overallDesc}</div>
        </div>
    `;
    
    container.innerHTML = gridHtml + overallHtml;
}

/**
 * 显示命理解读
 */
function displayFortuneReading(readings) {
    const container = document.getElementById('fortuneReading');
    
    container.innerHTML = readings.map(reading => `
        <div class="fortune-item">
            <h4><span>${reading.icon}</span> ${reading.title}</h4>
            <p>${reading.content}</p>
        </div>
    `).join('');
}

/**
 * 显示开运建议
 */
function displayLuckyAdvice(advice) {
    const container = document.getElementById('adviceContent');
    
    container.innerHTML = `
        <div class="advice-item">
            <div class="advice-icon">🎨</div>
            <div class="advice-label">幸运颜色</div>
            <div class="advice-value">${advice.color}</div>
        </div>
        <div class="advice-item">
            <div class="advice-icon">🔢</div>
            <div class="advice-label">幸运数字</div>
            <div class="advice-value">${advice.number}</div>
        </div>
        <div class="advice-item">
            <div class="advice-icon">🧭</div>
            <div class="advice-label">吉利方位</div>
            <div class="advice-value">${advice.direction}</div>
        </div>
        <div class="advice-item">
            <div class="advice-icon">🌸</div>
            <div class="advice-label">开运花卉</div>
            <div class="advice-value">${advice.flower}</div>
        </div>
    `;
}

/**
 * 重置表单
 */
function handleReset() {
    document.getElementById('birthForm').reset();
    document.getElementById('resultSection').classList.add('hidden');
    
    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

