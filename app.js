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

// ===== 十神系统 =====
// 十神名称
const SHISHEN_NAMES = ['比肩', '劫财', '食神', '伤官', '偏财', '正财', '七杀', '正官', '偏印', '正印'];

// 十神关系表：以日主天干为基准，其他天干与日主的关系
// 索引 = (其他天干索引 - 日主天干索引 + 10) % 10
const SHISHEN_RELATION = {
    0: '比肩',  // 同我者
    1: '劫财',  // 同我异性
    2: '食神',  // 我生者同性
    3: '伤官',  // 我生者异性
    4: '偏财',  // 我克者同性
    5: '正财',  // 我克者异性
    6: '七杀',  // 克我者同性
    7: '正官',  // 克我者异性
    8: '偏印',  // 生我者同性
    9: '正印'   // 生我者异性
};

// 十神特性描述
const SHISHEN_DESC = {
    '比肩': { emoji: '👥', meaning: '同辈、朋友、竞争', trait: '独立自主、自尊心强' },
    '劫财': { emoji: '⚔️', meaning: '兄弟、争夺、冲动', trait: '果断积极、争强好胜' },
    '食神': { emoji: '🍀', meaning: '才华、口福、子女', trait: '温和宽厚、才思敏捷' },
    '伤官': { emoji: '💫', meaning: '聪明、叛逆、创新', trait: '才华横溢、个性鲜明' },
    '偏财': { emoji: '💵', meaning: '横财、父亲、慷慨', trait: '为人大方、善于交际' },
    '正财': { emoji: '💰', meaning: '稳定收入、妻子', trait: '勤俭持家、踏实可靠' },
    '七杀': { emoji: '🗡️', meaning: '压力、魄力、权威', trait: '刚毅果断、有领导力' },
    '正官': { emoji: '👔', meaning: '正职、名声、丈夫', trait: '正直守法、有责任心' },
    '偏印': { emoji: '📚', meaning: '偏门学问、继母', trait: '思维独特、多才多艺' },
    '正印': { emoji: '🎓', meaning: '学业、母亲、贵人', trait: '仁慈博爱、重视名誉' }
};

// 地支藏干表
const DIZHI_CANGGAN = {
    '子': ['癸'],
    '丑': ['己', '癸', '辛'],
    '寅': ['甲', '丙', '戊'],
    '卯': ['乙'],
    '辰': ['戊', '乙', '癸'],
    '巳': ['丙', '戊', '庚'],
    '午': ['丁', '己'],
    '未': ['己', '丁', '乙'],
    '申': ['庚', '壬', '戊'],
    '酉': ['辛'],
    '戌': ['戊', '辛', '丁'],
    '亥': ['壬', '甲']
};

// ===== 纳音五行 =====
// 六十甲子纳音表
const NAYIN = {
    '甲子': '海中金', '乙丑': '海中金',
    '丙寅': '炉中火', '丁卯': '炉中火',
    '戊辰': '大林木', '己巳': '大林木',
    '庚午': '路旁土', '辛未': '路旁土',
    '壬申': '剑锋金', '癸酉': '剑锋金',
    '甲戌': '山头火', '乙亥': '山头火',
    '丙子': '涧下水', '丁丑': '涧下水',
    '戊寅': '城头土', '己卯': '城头土',
    '庚辰': '白蜡金', '辛巳': '白蜡金',
    '壬午': '杨柳木', '癸未': '杨柳木',
    '甲申': '泉中水', '乙酉': '泉中水',
    '丙戌': '屋上土', '丁亥': '屋上土',
    '戊子': '霹雳火', '己丑': '霹雳火',
    '庚寅': '松柏木', '辛卯': '松柏木',
    '壬辰': '长流水', '癸巳': '长流水',
    '甲午': '砂中金', '乙未': '砂中金',
    '丙申': '山下火', '丁酉': '山下火',
    '戊戌': '平地木', '己亥': '平地木',
    '庚子': '壁上土', '辛丑': '壁上土',
    '壬寅': '金箔金', '癸卯': '金箔金',
    '甲辰': '覆灯火', '乙巳': '覆灯火',
    '丙午': '天河水', '丁未': '天河水',
    '戊申': '大驿土', '己酉': '大驿土',
    '庚戌': '钗钏金', '辛亥': '钗钏金',
    '壬子': '桑柘木', '癸丑': '桑柘木',
    '甲寅': '大溪水', '乙卯': '大溪水',
    '丙辰': '砂中土', '丁巳': '砂中土',
    '戊午': '天上火', '己未': '天上火',
    '庚申': '石榴木', '辛酉': '石榴木',
    '壬戌': '大海水', '癸亥': '大海水'
};

// ===== 神煞系统 =====
// 天乙贵人查法：以日干查
const TIANYI_GUIREN = {
    '甲': ['丑', '未'], '戊': ['丑', '未'],
    '乙': ['子', '申'], '己': ['子', '申'],
    '丙': ['亥', '酉'], '丁': ['亥', '酉'],
    '庚': ['丑', '未'], '辛': ['寅', '午'],
    '壬': ['卯', '巳'], '癸': ['卯', '巳']
};

// 文昌贵人：以日干查
const WENCHANG = {
    '甲': '巳', '乙': '午', '丙': '申', '丁': '酉',
    '戊': '申', '己': '酉', '庚': '亥', '辛': '子',
    '壬': '寅', '癸': '卯'
};

// 驿马：以年支或日支查
const YIMA = {
    '寅': '申', '午': '申', '戌': '申',
    '申': '寅', '子': '寅', '辰': '寅',
    '巳': '亥', '酉': '亥', '丑': '亥',
    '亥': '巳', '卯': '巳', '未': '巳'
};

// 桃花（咸池）：以年支或日支查
const TAOHUA = {
    '寅': '卯', '午': '卯', '戌': '卯',
    '申': '酉', '子': '酉', '辰': '酉',
    '巳': '午', '酉': '午', '丑': '午',
    '亥': '子', '卯': '子', '未': '子'
};

// 华盖：以年支查
const HUAGAI = {
    '寅': '戌', '午': '戌', '戌': '戌',
    '申': '辰', '子': '辰', '辰': '辰',
    '巳': '丑', '酉': '丑', '丑': '丑',
    '亥': '未', '卯': '未', '未': '未'
};

// 将星：以年支查
const JIANGXING = {
    '寅': '午', '午': '午', '戌': '午',
    '申': '子', '子': '子', '辰': '子',
    '巳': '酉', '酉': '酉', '丑': '酉',
    '亥': '卯', '卯': '卯', '未': '卯'
};

// 羊刃：以日干查
const YANGREN = {
    '甲': '卯', '乙': '寅', '丙': '午', '丁': '巳',
    '戊': '午', '己': '巳', '庚': '酉', '辛': '申',
    '壬': '子', '癸': '亥'
};

// 禄神：以日干查
const LUSHEN = {
    '甲': '寅', '乙': '卯', '丙': '巳', '丁': '午',
    '戊': '巳', '己': '午', '庚': '申', '辛': '酉',
    '壬': '亥', '癸': '子'
};

// ===== 地支关系 =====
// 地支六合
const DIZHI_LIUHE = {
    '子': '丑', '丑': '子',
    '寅': '亥', '亥': '寅',
    '卯': '戌', '戌': '卯',
    '辰': '酉', '酉': '辰',
    '巳': '申', '申': '巳',
    '午': '未', '未': '午'
};

// 地支三合局
const DIZHI_SANHE = {
    '申子辰': '水局',
    '寅午戌': '火局',
    '巳酉丑': '金局',
    '亥卯未': '木局'
};

// 地支三会局
const DIZHI_SANHUI = {
    '寅卯辰': '木局',
    '巳午未': '火局',
    '申酉戌': '金局',
    '亥子丑': '水局'
};

// 地支相冲
const DIZHI_CHONG = {
    '子': '午', '午': '子',
    '丑': '未', '未': '丑',
    '寅': '申', '申': '寅',
    '卯': '酉', '酉': '卯',
    '辰': '戌', '戌': '辰',
    '巳': '亥', '亥': '巳'
};

// 地支相害
const DIZHI_HAI = {
    '子': '未', '未': '子',
    '丑': '午', '午': '丑',
    '寅': '巳', '巳': '寅',
    '卯': '辰', '辰': '卯',
    '申': '亥', '亥': '申',
    '酉': '戌', '戌': '酉'
};

// 地支相刑
const DIZHI_XING = {
    '寅巳申': '无恩之刑',
    '丑戌未': '恃势之刑',
    '子卯': '无礼之刑',
    '辰辰': '自刑',
    '午午': '自刑',
    '酉酉': '自刑',
    '亥亥': '自刑'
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

// ===== 命理计算函数 =====

/**
 * 计算十神
 */
function calculateShiShen(dayGan, targetGan) {
    const dayIndex = TIANGAN.indexOf(dayGan);
    const targetIndex = TIANGAN.indexOf(targetGan);
    const diff = (targetIndex - dayIndex + 10) % 10;
    return SHISHEN_RELATION[diff];
}

/**
 * 获取地支藏干的十神
 */
function getZhiCangGanShiShen(dayGan, zhi) {
    const cangGan = DIZHI_CANGGAN[zhi] || [];
    return cangGan.map(gan => ({
        gan: gan,
        shishen: calculateShiShen(dayGan, gan)
    }));
}

/**
 * 分析八字十神
 */
function analyzeShiShen(bazi, dayGan) {
    const result = {
        year: null,
        month: null,
        day: null,
        hour: null,
        canggan: [],
        summary: {}
    };
    
    // 初始化十神统计
    SHISHEN_NAMES.forEach(name => {
        result.summary[name] = 0;
    });
    
    // 年柱十神
    if (bazi[0]) {
        result.year = {
            gan: calculateShiShen(dayGan, bazi[0].gan),
            zhi: getZhiCangGanShiShen(dayGan, bazi[0].zhi)
        };
        result.summary[result.year.gan]++;
        result.year.zhi.forEach(item => result.summary[item.shishen]++);
    }
    
    // 月柱十神
    if (bazi[1]) {
        result.month = {
            gan: calculateShiShen(dayGan, bazi[1].gan),
            zhi: getZhiCangGanShiShen(dayGan, bazi[1].zhi)
        };
        result.summary[result.month.gan]++;
        result.month.zhi.forEach(item => result.summary[item.shishen]++);
    }
    
    // 日柱（日干为命主本身，地支为配偶宫）
    if (bazi[2]) {
        result.day = {
            gan: '日主',
            zhi: getZhiCangGanShiShen(dayGan, bazi[2].zhi)
        };
        result.day.zhi.forEach(item => result.summary[item.shishen]++);
    }
    
    // 时柱十神
    if (bazi[3]) {
        result.hour = {
            gan: calculateShiShen(dayGan, bazi[3].gan),
            zhi: getZhiCangGanShiShen(dayGan, bazi[3].zhi)
        };
        result.summary[result.hour.gan]++;
        result.hour.zhi.forEach(item => result.summary[item.shishen]++);
    }
    
    return result;
}

/**
 * 获取纳音五行
 */
function getNaYin(gan, zhi) {
    const ganzhi = gan + zhi;
    return NAYIN[ganzhi] || '未知';
}

/**
 * 分析四柱纳音
 */
function analyzeNaYin(bazi) {
    return bazi.map(pillar => {
        if (!pillar) return null;
        return getNaYin(pillar.gan, pillar.zhi);
    });
}

/**
 * 分析神煞
 */
function analyzeShenSha(bazi, dayGan) {
    const result = [];
    const allZhi = bazi.filter(p => p).map(p => p.zhi);
    const yearZhi = bazi[0]?.zhi;
    const dayZhi = bazi[2]?.zhi;
    
    // 天乙贵人
    const tianyiZhi = TIANYI_GUIREN[dayGan] || [];
    allZhi.forEach(zhi => {
        if (tianyiZhi.includes(zhi)) {
            result.push({ name: '天乙贵人', emoji: '🌟', zhi: zhi, desc: '逢凶化吉，贵人相助' });
        }
    });
    
    // 文昌贵人
    const wenchangZhi = WENCHANG[dayGan];
    if (allZhi.includes(wenchangZhi)) {
        result.push({ name: '文昌贵人', emoji: '📖', zhi: wenchangZhi, desc: '聪明好学，利于考试' });
    }
    
    // 驿马
    if (yearZhi) {
        const yimaZhi = YIMA[yearZhi];
        if (allZhi.includes(yimaZhi)) {
            result.push({ name: '驿马', emoji: '🐎', zhi: yimaZhi, desc: '奔波劳碌，利于外出' });
        }
    }
    
    // 桃花
    if (yearZhi) {
        const taohuaZhi = TAOHUA[yearZhi];
        if (allZhi.includes(taohuaZhi)) {
            result.push({ name: '桃花', emoji: '🌸', zhi: taohuaZhi, desc: '人缘好，异性缘旺' });
        }
    }
    
    // 华盖
    if (yearZhi) {
        const huagaiZhi = HUAGAI[yearZhi];
        if (allZhi.includes(huagaiZhi)) {
            result.push({ name: '华盖', emoji: '🎭', zhi: huagaiZhi, desc: '聪明孤傲，利于艺术宗教' });
        }
    }
    
    // 将星
    if (yearZhi) {
        const jiangxingZhi = JIANGXING[yearZhi];
        if (allZhi.includes(jiangxingZhi)) {
            result.push({ name: '将星', emoji: '⭐', zhi: jiangxingZhi, desc: '有领导才能，利于仕途' });
        }
    }
    
    // 禄神
    const lushenZhi = LUSHEN[dayGan];
    if (allZhi.includes(lushenZhi)) {
        result.push({ name: '禄神', emoji: '💎', zhi: lushenZhi, desc: '衣食无忧，福禄双全' });
    }
    
    // 羊刃
    const yangrenZhi = YANGREN[dayGan];
    if (allZhi.includes(yangrenZhi)) {
        result.push({ name: '羊刃', emoji: '🔪', zhi: yangrenZhi, desc: '性格刚烈，需防意外' });
    }
    
    return result;
}

/**
 * 分析地支关系
 */
function analyzeDiZhiRelation(bazi) {
    const result = {
        liuhe: [],   // 六合
        sanhe: [],   // 三合
        chong: [],   // 相冲
        hai: [],     // 相害
        xing: []     // 相刑
    };
    
    const allZhi = bazi.filter(p => p).map(p => p.zhi);
    
    // 检查六合
    for (let i = 0; i < allZhi.length; i++) {
        for (let j = i + 1; j < allZhi.length; j++) {
            if (DIZHI_LIUHE[allZhi[i]] === allZhi[j]) {
                result.liuhe.push({ zhi1: allZhi[i], zhi2: allZhi[j], desc: '六合' });
            }
        }
    }
    
    // 检查三合
    const zhiStr = allZhi.sort().join('');
    for (const [key, value] of Object.entries(DIZHI_SANHE)) {
        const sanheZhi = key.split('');
        const matches = sanheZhi.filter(z => allZhi.includes(z));
        if (matches.length >= 2) {
            result.sanhe.push({ zhi: matches, type: value, full: matches.length === 3 });
        }
    }
    
    // 检查相冲
    for (let i = 0; i < allZhi.length; i++) {
        for (let j = i + 1; j < allZhi.length; j++) {
            if (DIZHI_CHONG[allZhi[i]] === allZhi[j]) {
                result.chong.push({ zhi1: allZhi[i], zhi2: allZhi[j], desc: '相冲' });
            }
        }
    }
    
    // 检查相害
    for (let i = 0; i < allZhi.length; i++) {
        for (let j = i + 1; j < allZhi.length; j++) {
            if (DIZHI_HAI[allZhi[i]] === allZhi[j]) {
                result.hai.push({ zhi1: allZhi[i], zhi2: allZhi[j], desc: '相害' });
            }
        }
    }
    
    return result;
}

/**
 * 计算大运
 */
function calculateDaYun(year, month, day, gender, bazi) {
    const result = [];
    const yearGan = bazi[0]?.gan;
    const monthGan = bazi[1]?.gan;
    const monthZhi = bazi[1]?.zhi;
    
    if (!yearGan || !monthGan || !monthZhi) return result;
    
    // 判断顺逆
    // 阳年男命、阴年女命顺行；阴年男命、阳年女命逆行
    const yearGanIndex = TIANGAN.indexOf(yearGan);
    const isYangYear = yearGanIndex % 2 === 0;
    const isMale = gender === 'male';
    const isShun = (isYangYear && isMale) || (!isYangYear && !isMale);
    
    // 计算起运年龄（简化：统一使用8岁起运）
    const startAge = 8;
    
    // 生成10步大运
    let ganIndex = TIANGAN.indexOf(monthGan);
    let zhiIndex = DIZHI.indexOf(monthZhi);
    
    for (let i = 0; i < 10; i++) {
        if (isShun) {
            ganIndex = (ganIndex + 1) % 10;
            zhiIndex = (zhiIndex + 1) % 12;
        } else {
            ganIndex = (ganIndex - 1 + 10) % 10;
            zhiIndex = (zhiIndex - 1 + 12) % 12;
        }
        
        const age = startAge + i * 10;
        result.push({
            gan: TIANGAN[ganIndex],
            zhi: DIZHI[zhiIndex],
            startAge: age,
            endAge: age + 9,
            nayin: getNaYin(TIANGAN[ganIndex], DIZHI[zhiIndex])
        });
    }
    
    return result;
}

/**
 * 获取当前流年
 */
function getCurrentLiuNian() {
    const currentYear = new Date().getFullYear();
    const ganZhi = getYearGanZhi(currentYear);
    return {
        year: currentYear,
        gan: ganZhi.gan,
        zhi: ganZhi.zhi,
        nayin: getNaYin(ganZhi.gan, ganZhi.zhi)
    };
}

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
    const dayGan = dayPillar.gan;
    
    // 十神分析
    const shishenAnalysis = analyzeShiShen(bazi, dayGan);
    
    // 纳音分析
    const nayinAnalysis = analyzeNaYin(bazi);
    
    // 神煞分析
    const shenshaAnalysis = analyzeShenSha(bazi, dayGan);
    
    // 地支关系分析
    const dizhiRelation = analyzeDiZhiRelation(bazi);
    
    // 大运计算
    const dayun = calculateDaYun(year, month, day, gender, bazi);
    
    // 流年
    const liunian = getCurrentLiuNian();
    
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
        dayGan,
        shishenAnalysis,
        nayinAnalysis,
        shenshaAnalysis,
        dizhiRelation,
        dayun,
        liunian,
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
    // 显示八字命盘（含纳音）
    displayBazi(result.bazi, result.nayinAnalysis);
    
    // 显示生肖星座
    displayZodiac(result.shengxiao, result.zodiac);
    
    // 显示十神分析
    displayShiShen(result.shishenAnalysis, result.bazi, result.dayGan);
    
    // 显示五行分析（罗盘）
    displayWuXing(result.wuxingCount, result.wuxingAnalysis, result.dayMaster);
    
    // 显示神煞分析
    displayShenSha(result.shenshaAnalysis, result.dizhiRelation);
    
    // 显示大运流年
    displayDaYun(result.dayun, result.liunian, result.dayGan);
    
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
function displayBazi(bazi, nayinAnalysis) {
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
                    <div class="pillar-nayin">-</div>
                </div>
            `;
        }
        
        const ganWuxing = TIANGAN_WUXING[pillar.gan];
        const zhiWuxing = DIZHI_WUXING[pillar.zhi];
        const nayin = nayinAnalysis ? nayinAnalysis[index] : '';
        
        return `
            <div class="bazi-pillar">
                <div class="pillar-label">${labels[index]}</div>
                <div class="pillar-tiangan">${pillar.gan}</div>
                <div class="pillar-dizhi">${pillar.zhi}</div>
                <div class="pillar-wuxing">
                    <span class="${WUXING_CLASS[ganWuxing]}">${ganWuxing}</span>
                    <span class="${WUXING_CLASS[zhiWuxing]}">${zhiWuxing}</span>
                </div>
                <div class="pillar-nayin">${nayin || ''}</div>
            </div>
        `;
    }).join('');
}

/**
 * 显示十神分析
 */
function displayShiShen(shishenAnalysis, bazi, dayGan) {
    const container = document.getElementById('shishenAnalysis');
    const labels = ['年柱', '月柱', '日柱', '时柱'];
    const pillars = [shishenAnalysis.year, shishenAnalysis.month, shishenAnalysis.day, shishenAnalysis.hour];
    
    // 十神命盘
    const gridHtml = `
        <div class="shishen-grid">
            ${pillars.map((pillar, index) => {
                if (!pillar) {
                    return `
                        <div class="shishen-pillar">
                            <div class="shishen-label">${labels[index]}</div>
                            <div class="shishen-gan">-</div>
                            <div class="shishen-zhi">-</div>
                        </div>
                    `;
                }
                
                const ganShishen = pillar.gan;
                const ganDesc = SHISHEN_DESC[ganShishen] || { emoji: '', meaning: '' };
                const zhiCanggan = pillar.zhi || [];
                
                return `
                    <div class="shishen-pillar">
                        <div class="shishen-label">${labels[index]}</div>
                        <div class="shishen-gan">
                            <span class="shishen-name">${ganShishen}</span>
                            <span class="shishen-emoji">${ganDesc.emoji || ''}</span>
                        </div>
                        <div class="shishen-zhi">
                            ${zhiCanggan.map(item => `
                                <span class="canggan-item" title="${item.shishen}">${item.gan}(${item.shishen.substring(0,1)})</span>
                            `).join('')}
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
    
    // 十神统计
    const summary = shishenAnalysis.summary;
    const sortedShishen = Object.entries(summary)
        .filter(([_, count]) => count > 0)
        .sort((a, b) => b[1] - a[1]);
    
    const summaryHtml = `
        <div class="shishen-summary">
            <h4>十神分布</h4>
            <div class="shishen-tags">
                ${sortedShishen.map(([name, count]) => {
                    const desc = SHISHEN_DESC[name] || {};
                    return `
                        <span class="shishen-tag" title="${desc.meaning || ''}">
                            ${desc.emoji || ''} ${name} ×${count}
                        </span>
                    `;
                }).join('')}
            </div>
            ${sortedShishen.length > 0 ? `
                <p class="shishen-analysis-text">
                    命局以<strong>${sortedShishen[0][0]}</strong>为主，${SHISHEN_DESC[sortedShishen[0][0]]?.trait || ''}
                </p>
            ` : ''}
        </div>
    `;
    
    container.innerHTML = gridHtml + summaryHtml;
}

/**
 * 显示神煞分析
 */
function displayShenSha(shenshaAnalysis, dizhiRelation) {
    const container = document.getElementById('shenshaAnalysis');
    
    // 神煞列表
    const shenshaHtml = shenshaAnalysis.length > 0 ? `
        <div class="shensha-list">
            ${shenshaAnalysis.map(item => `
                <div class="shensha-item">
                    <span class="shensha-emoji">${item.emoji}</span>
                    <div class="shensha-info">
                        <span class="shensha-name">${item.name}</span>
                        <span class="shensha-zhi">(${item.zhi})</span>
                    </div>
                    <span class="shensha-desc">${item.desc}</span>
                </div>
            `).join('')}
        </div>
    ` : '<p class="no-shensha">命局中无明显神煞</p>';
    
    // 地支关系
    let relationHtml = '<div class="dizhi-relation">';
    
    if (dizhiRelation.liuhe.length > 0) {
        relationHtml += `
            <div class="relation-item good">
                <span class="relation-icon">💑</span>
                <span class="relation-name">六合</span>
                <span class="relation-detail">${dizhiRelation.liuhe.map(r => `${r.zhi1}${r.zhi2}`).join('、')}</span>
            </div>
        `;
    }
    
    if (dizhiRelation.sanhe.length > 0) {
        relationHtml += `
            <div class="relation-item good">
                <span class="relation-icon">🤝</span>
                <span class="relation-name">三合</span>
                <span class="relation-detail">${dizhiRelation.sanhe.map(r => `${r.zhi.join('')}(${r.type}${r.full ? '全' : '半'})`).join('、')}</span>
            </div>
        `;
    }
    
    if (dizhiRelation.chong.length > 0) {
        relationHtml += `
            <div class="relation-item bad">
                <span class="relation-icon">⚡</span>
                <span class="relation-name">相冲</span>
                <span class="relation-detail">${dizhiRelation.chong.map(r => `${r.zhi1}${r.zhi2}`).join('、')}</span>
            </div>
        `;
    }
    
    if (dizhiRelation.hai.length > 0) {
        relationHtml += `
            <div class="relation-item bad">
                <span class="relation-icon">💔</span>
                <span class="relation-name">相害</span>
                <span class="relation-detail">${dizhiRelation.hai.map(r => `${r.zhi1}${r.zhi2}`).join('、')}</span>
            </div>
        `;
    }
    
    relationHtml += '</div>';
    
    container.innerHTML = shenshaHtml + relationHtml;
}

/**
 * 显示大运流年
 */
function displayDaYun(dayun, liunian, dayGan) {
    const container = document.getElementById('dayunAnalysis');
    
    // 当前流年
    const liunianHtml = `
        <div class="liunian-section">
            <h4>📅 ${liunian.year}年流年</h4>
            <div class="liunian-info">
                <span class="liunian-ganzhi">${liunian.gan}${liunian.zhi}年</span>
                <span class="liunian-nayin">${liunian.nayin}</span>
                <span class="liunian-shishen">${calculateShiShen(dayGan, liunian.gan)}</span>
            </div>
        </div>
    `;
    
    // 大运列表
    const dayunHtml = `
        <div class="dayun-section">
            <h4>🌊 十步大运</h4>
            <div class="dayun-list">
                ${dayun.map((dy, index) => `
                    <div class="dayun-item ${index === 0 ? 'current' : ''}">
                        <div class="dayun-age">${dy.startAge}-${dy.endAge}岁</div>
                        <div class="dayun-ganzhi">${dy.gan}${dy.zhi}</div>
                        <div class="dayun-nayin">${dy.nayin}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    container.innerHTML = liunianHtml + dayunHtml;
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

