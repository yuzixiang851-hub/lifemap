"use client";

import { useMemo, useState } from "react";

type Tag =
  | "coast"
  | "mountain"
  | "megaCity"
  | "smallTown"
  | "lowBudget"
  | "highBudget"
  | "nightlife"
  | "safety"
  | "food"
  | "culture"
  | "remoteWork"
  | "startup"
  | "slowLife"
  | "adventure"
  | "social"
  | "quiet"
  | "romance"
  | "nature"
  | "freedom"
  | "stability"
  | "family"
  | "career"
  | "warm"
  | "english"
  | "art";

type PersonaId =
  | "coastalHealer"
  | "urbanWanderer"
  | "mountainHermit"
  | "globalNomad"
  | "creativeSoul"
  | "opportunitySeeker"
  | "slowLivingDreamer"
  | "adventurePioneer"
  | "minimalist"
  | "curiousExplorer"
  | "quietThinker"
  | "nightOwl"
  | "sunshineChaser"
  | "hiddenGemHunter"
  | "islandLover"
  | "cultureCollector"
  | "natureEscapist"
  | "romanticWanderer"
  | "digitalNomad"
  | "freeSpirit";

type Weighted<T extends string> = Partial<Record<T, number>>;

type Option = {
  label: "A" | "B" | "C" | "D";
  text: string;
  tags: Weighted<Tag>;
  personas: Weighted<PersonaId>;
};

type Question = {
  dimension: string;
  title: string;
  options: Option[];
};

type City = {
  name: string;
  country: string;
  emoji: string;
  description: string;
  keywords: string[];
  safety: number;
  food: number;
  rent: number;
  nightlife: number;
  nomad: number;
  english: number;
  weather: number;
  suitablePersonas: PersonaId[];
  notFor: string;
  shareText: string;
  tags: Weighted<Tag>;
};

type RankedCity = City & {
  score: number;
  match: number;
  reason: string;
};

const tagNames: Record<Tag, string> = {
  coast: "海边",
  mountain: "山林",
  megaCity: "大城市",
  smallTown: "小镇",
  lowBudget: "低预算",
  highBudget: "高预算",
  nightlife: "夜生活",
  safety: "安全",
  food: "美食",
  culture: "文化",
  remoteWork: "远程办公",
  startup: "创业",
  slowLife: "慢生活",
  adventure: "冒险",
  social: "社交",
  quiet: "安静",
  romance: "浪漫",
  nature: "自然",
  freedom: "自由",
  stability: "稳定",
  family: "家庭",
  career: "事业",
  warm: "温暖",
  english: "英语环境",
  art: "艺术",
};

const personas: Record<PersonaId, { name: string; vibe: string }> = {
  coastalHealer: { name: "🌊 Coastal Healer 海岸疗愈者", vibe: "靠近海风，情绪会自动归位。" },
  urbanWanderer: { name: "☕ Urban Wanderer 都市漫游家", vibe: "在街角咖啡和城市灯光里找灵感。" },
  mountainHermit: { name: "🌲 Mountain Hermit 山野隐居者", vibe: "需要山、树和一段没人打扰的时间。" },
  globalNomad: { name: "🌍 Global Nomad 世界探索者", vibe: "人生地图越展开，你越知道自己是谁。" },
  creativeSoul: { name: "🎨 Creative Soul 文艺生活家", vibe: "你适合被美术馆、书店和旧街区滋养。" },
  opportunitySeeker: { name: "💼 Opportunity Seeker 机会猎人", vibe: "哪里有机会和能量，哪里就会吸引你。" },
  slowLivingDreamer: { name: "🌅 Slow Living Dreamer 慢活梦想家", vibe: "你想要的不是躺平，是把日子过慢一点。" },
  adventurePioneer: { name: "🚀 Adventure Pioneer 冒险开拓者", vibe: "未知感会让你的眼睛亮起来。" },
  minimalist: { name: "🍃 Minimalist 极简生活者", vibe: "低负担、少噪音，是你的幸福入口。" },
  curiousExplorer: { name: "🧭 Curious Explorer 好奇探索者", vibe: "你会为一条小巷、一种味道出发。" },
  quietThinker: { name: "📚 Quiet Thinker 安静思考者", vibe: "你的理想城市要允许你安静地深呼吸。" },
  nightOwl: { name: "🌃 Night Owl 夜猫旅行家", vibe: "夜晚的城市，才是你真正的游乐场。" },
  sunshineChaser: { name: "🌞 Sunshine Chaser 阳光追逐者", vibe: "阳光、海岸和松弛感会把你点亮。" },
  hiddenGemHunter: { name: "🛤 Hidden Gem Hunter 小众城市收藏家", vibe: "你不爱标准答案，更爱只有自己懂的宝藏地。" },
  islandLover: { name: "🏝 Island Lover 海岛爱好者", vibe: "你的人生需要一点潮汐感和椰子树。" },
  cultureCollector: { name: "🏛 Culture Collector 文化体验家", vibe: "历史、建筑和日常烟火都会被你认真收藏。" },
  natureEscapist: { name: "🏕 Nature Escapist 自然逃离者", vibe: "城市太吵时，你会本能地向自然撤退。" },
  romanticWanderer: { name: "🎭 Romantic Wanderer 浪漫漫游者", vibe: "你相信生活需要一点电影感。" },
  digitalNomad: { name: "💻 Digital Nomad 数字游民", vibe: "一台电脑、一张机票，就能开启第二人生。" },
  freeSpirit: { name: "🌈 Free Spirit 自由灵魂", vibe: "你最怕被固定，最爱随心流动。" },
};

const questions: Question[] = [
  {
    dimension: "性格",
    title: "不用工作，你最想在哪里醒来？",
    options: [
      { label: "A", text: "海边", tags: { coast: 4, warm: 2, slowLife: 2 }, personas: { coastalHealer: 3, islandLover: 2, sunshineChaser: 2 } },
      { label: "B", text: "山里", tags: { mountain: 4, nature: 3, quiet: 2 }, personas: { mountainHermit: 3, natureEscapist: 2, quietThinker: 1 } },
      { label: "C", text: "大城市", tags: { megaCity: 4, career: 2, nightlife: 2 }, personas: { urbanWanderer: 3, opportunitySeeker: 2, nightOwl: 1 } },
      { label: "D", text: "欧洲小镇", tags: { smallTown: 3, culture: 3, romance: 2 }, personas: { romanticWanderer: 3, cultureCollector: 2, slowLivingDreamer: 1 } },
    ],
  },
  {
    dimension: "性格",
    title: "别人最常评价你？",
    options: [
      { label: "A", text: "外向", tags: { social: 4, nightlife: 2 }, personas: { nightOwl: 2, urbanWanderer: 2, freeSpirit: 1 } },
      { label: "B", text: "温柔", tags: { slowLife: 2, romance: 2, family: 2 }, personas: { coastalHealer: 2, romanticWanderer: 2 } },
      { label: "C", text: "冷静", tags: { safety: 2, stability: 3, quiet: 2 }, personas: { quietThinker: 3, minimalist: 2 } },
      { label: "D", text: "有趣", tags: { adventure: 2, social: 2, culture: 1 }, personas: { curiousExplorer: 3, hiddenGemHunter: 2 } },
    ],
  },
  {
    dimension: "性格",
    title: "你更喜欢？",
    options: [
      { label: "A", text: "热闹", tags: { social: 3, nightlife: 3, megaCity: 1 }, personas: { nightOwl: 3, urbanWanderer: 2 } },
      { label: "B", text: "安静", tags: { quiet: 4, slowLife: 2, nature: 1 }, personas: { quietThinker: 3, mountainHermit: 2 } },
      { label: "C", text: "平衡", tags: { stability: 3, safety: 2, slowLife: 1 }, personas: { slowLivingDreamer: 2, minimalist: 2 } },
      { label: "D", text: "随机", tags: { freedom: 4, adventure: 3 }, personas: { freeSpirit: 3, adventurePioneer: 2 } },
    ],
  },
  {
    dimension: "性格",
    title: "你更容易？",
    options: [
      { label: "A", text: "冲动", tags: { adventure: 3, social: 2, nightlife: 1 }, personas: { adventurePioneer: 3, freeSpirit: 2 } },
      { label: "B", text: "犹豫", tags: { safety: 2, quiet: 2, stability: 2 }, personas: { quietThinker: 2, coastalHealer: 1 } },
      { label: "C", text: "理性", tags: { career: 2, stability: 3, remoteWork: 1 }, personas: { opportunitySeeker: 2, minimalist: 2 } },
      { label: "D", text: "感性", tags: { romance: 3, art: 2, culture: 1 }, personas: { romanticWanderer: 3, creativeSoul: 2 } },
    ],
  },
  {
    dimension: "性格",
    title: "你最看重？",
    options: [
      { label: "A", text: "自由", tags: { freedom: 4, remoteWork: 2, adventure: 1 }, personas: { freeSpirit: 3, digitalNomad: 2 } },
      { label: "B", text: "安全", tags: { safety: 4, stability: 2 }, personas: { minimalist: 2, quietThinker: 2 } },
      { label: "C", text: "财富", tags: { career: 4, startup: 2, highBudget: 1 }, personas: { opportunitySeeker: 3 } },
      { label: "D", text: "爱", tags: { romance: 3, family: 3, slowLife: 1 }, personas: { romanticWanderer: 3, coastalHealer: 1 } },
    ],
  },
  {
    dimension: "生活方式",
    title: "你理想的起床时间？",
    options: [
      { label: "A", text: "早上7点前", tags: { stability: 3, career: 2, nature: 1 }, personas: { minimalist: 2, opportunitySeeker: 1 } },
      { label: "B", text: "早上9点左右", tags: { slowLife: 2, stability: 2 }, personas: { slowLivingDreamer: 2 } },
      { label: "C", text: "中午自然醒", tags: { nightlife: 3, freedom: 2 }, personas: { nightOwl: 3, freeSpirit: 1 } },
      { label: "D", text: "看当天心情", tags: { freedom: 3, remoteWork: 2 }, personas: { digitalNomad: 2, freeSpirit: 2 } },
    ],
  },
  {
    dimension: "生活方式",
    title: "你更喜欢的日常？",
    options: [
      { label: "A", text: "健身、工作、规律生活", tags: { stability: 3, career: 2, safety: 1 }, personas: { opportunitySeeker: 2, minimalist: 2 } },
      { label: "B", text: "咖啡馆、散步、慢生活", tags: { slowLife: 4, art: 2, smallTown: 1 }, personas: { slowLivingDreamer: 3, creativeSoul: 2 } },
      { label: "C", text: "探店、社交、活动很多", tags: { food: 2, social: 3, nightlife: 2 }, personas: { urbanWanderer: 3, nightOwl: 2 } },
      { label: "D", text: "在家、看剧、安静充电", tags: { quiet: 4, safety: 2 }, personas: { quietThinker: 3, mountainHermit: 1 } },
    ],
  },
  {
    dimension: "生活方式",
    title: "你喜欢自己做饭吗？",
    options: [
      { label: "A", text: "很喜欢", tags: { lowBudget: 2, family: 2, slowLife: 1 }, personas: { minimalist: 2, slowLivingDreamer: 1 } },
      { label: "B", text: "偶尔做", tags: { stability: 1, food: 1 }, personas: { slowLivingDreamer: 1, urbanWanderer: 1 } },
      { label: "C", text: "基本不做", tags: { food: 2, megaCity: 2, highBudget: 1 }, personas: { urbanWanderer: 2, nightOwl: 1 } },
      { label: "D", text: "更喜欢外食", tags: { food: 4, social: 1, nightlife: 1 }, personas: { curiousExplorer: 2, urbanWanderer: 2 } },
    ],
  },
  {
    dimension: "生活方式",
    title: "你更能接受哪种生活节奏？",
    options: [
      { label: "A", text: "快节奏，有机会", tags: { megaCity: 3, career: 3, startup: 2 }, personas: { opportunitySeeker: 3 } },
      { label: "B", text: "慢节奏，舒服", tags: { slowLife: 4, quiet: 2 }, personas: { slowLivingDreamer: 3, coastalHealer: 1 } },
      { label: "C", text: "中等节奏，平衡", tags: { stability: 3, safety: 2 }, personas: { minimalist: 2 } },
      { label: "D", text: "不固定，越自由越好", tags: { freedom: 4, remoteWork: 3 }, personas: { digitalNomad: 3, freeSpirit: 2 } },
    ],
  },
  {
    dimension: "生活方式",
    title: "你最需要的生活环境是？",
    options: [
      { label: "A", text: "安全稳定", tags: { safety: 4, stability: 3, family: 1 }, personas: { quietThinker: 2, minimalist: 2 } },
      { label: "B", text: "自由开放", tags: { freedom: 4, social: 1, art: 1 }, personas: { freeSpirit: 3, digitalNomad: 1 } },
      { label: "C", text: "成本低", tags: { lowBudget: 4, remoteWork: 1 }, personas: { minimalist: 3, digitalNomad: 1 } },
      { label: "D", text: "有趣好玩", tags: { nightlife: 3, social: 3, adventure: 1 }, personas: { curiousExplorer: 2, nightOwl: 2 } },
    ],
  },
  {
    dimension: "旅行偏好",
    title: "你最想去的地区？",
    options: [
      { label: "A", text: "日本/韩国", tags: { safety: 2, food: 2, culture: 2, megaCity: 1 }, personas: { urbanWanderer: 2, cultureCollector: 2 } },
      { label: "B", text: "欧洲", tags: { culture: 4, art: 2, romance: 2 }, personas: { cultureCollector: 3, romanticWanderer: 2 } },
      { label: "C", text: "东南亚", tags: { lowBudget: 3, warm: 3, coast: 2 }, personas: { digitalNomad: 2, sunshineChaser: 2 } },
      { label: "D", text: "美洲/大洋洲", tags: { adventure: 3, english: 3, nature: 2 }, personas: { globalNomad: 3, adventurePioneer: 2 } },
    ],
  },
  {
    dimension: "旅行偏好",
    title: "旅行时你最在意？",
    options: [
      { label: "A", text: "美食", tags: { food: 4, social: 1 }, personas: { curiousExplorer: 2, urbanWanderer: 1 } },
      { label: "B", text: "风景", tags: { nature: 3, coast: 1, mountain: 1 }, personas: { natureEscapist: 3, coastalHealer: 1 } },
      { label: "C", text: "文化", tags: { culture: 4, art: 2 }, personas: { cultureCollector: 3, creativeSoul: 1 } },
      { label: "D", text: "社交", tags: { social: 4, nightlife: 2 }, personas: { nightOwl: 2, freeSpirit: 1 } },
    ],
  },
  {
    dimension: "旅行偏好",
    title: "你一年理想旅行次数？",
    options: [
      { label: "A", text: "1-2次", tags: { stability: 3, family: 1 }, personas: { minimalist: 2 } },
      { label: "B", text: "3-5次", tags: { culture: 1, food: 1, stability: 1 }, personas: { curiousExplorer: 1, urbanWanderer: 1 } },
      { label: "C", text: "每个月都想去", tags: { freedom: 2, remoteWork: 2, adventure: 1 }, personas: { globalNomad: 2, digitalNomad: 2 } },
      { label: "D", text: "随时出发", tags: { freedom: 4, adventure: 3, remoteWork: 2 }, personas: { freeSpirit: 3, adventurePioneer: 2 } },
    ],
  },
  {
    dimension: "旅行偏好",
    title: "你更喜欢住？",
    options: [
      { label: "A", text: "精品酒店", tags: { highBudget: 3, safety: 1, art: 1 }, personas: { urbanWanderer: 2, romanticWanderer: 1 } },
      { label: "B", text: "Airbnb公寓", tags: { remoteWork: 2, slowLife: 2, stability: 1 }, personas: { digitalNomad: 2, slowLivingDreamer: 1 } },
      { label: "C", text: "青年旅舍", tags: { lowBudget: 3, social: 3, adventure: 1 }, personas: { globalNomad: 2, curiousExplorer: 2 } },
      { label: "D", text: "海边/山里民宿", tags: { coast: 2, mountain: 2, nature: 3, quiet: 1 }, personas: { coastalHealer: 2, natureEscapist: 2 } },
    ],
  },
  {
    dimension: "旅行偏好",
    title: "你最不能接受？",
    options: [
      { label: "A", text: "太贵", tags: { lowBudget: 4 }, personas: { minimalist: 2 } },
      { label: "B", text: "太无聊", tags: { nightlife: 2, social: 2, adventure: 2 }, personas: { adventurePioneer: 2, nightOwl: 2 } },
      { label: "C", text: "太危险", tags: { safety: 4, stability: 2 }, personas: { quietThinker: 2, minimalist: 1 } },
      { label: "D", text: "太不方便", tags: { megaCity: 2, stability: 2, career: 1 }, personas: { urbanWanderer: 2, opportunitySeeker: 1 } },
    ],
  },
  {
    dimension: "消费习惯",
    title: "拿到一笔奖金，你会？",
    options: [
      { label: "A", text: "投资", tags: { career: 3, startup: 2, stability: 1 }, personas: { opportunitySeeker: 3 } },
      { label: "B", text: "旅行", tags: { freedom: 2, adventure: 2, culture: 1 }, personas: { globalNomad: 3, freeSpirit: 1 } },
      { label: "C", text: "买衣服/电子产品", tags: { highBudget: 2, megaCity: 1, art: 1 }, personas: { urbanWanderer: 2, creativeSoul: 1 } },
      { label: "D", text: "存起来", tags: { safety: 2, stability: 3, lowBudget: 1 }, personas: { minimalist: 2, quietThinker: 1 } },
    ],
  },
  {
    dimension: "消费习惯",
    title: "你最愿意为哪件事花钱？",
    options: [
      { label: "A", text: "好吃的", tags: { food: 4 }, personas: { curiousExplorer: 2, urbanWanderer: 1 } },
      { label: "B", text: "好住的", tags: { highBudget: 3, safety: 1, stability: 1 }, personas: { romanticWanderer: 1, urbanWanderer: 1 } },
      { label: "C", text: "体验活动", tags: { adventure: 3, social: 2, culture: 1 }, personas: { adventurePioneer: 3, curiousExplorer: 1 } },
      { label: "D", text: "学习成长", tags: { career: 3, culture: 1, remoteWork: 1 }, personas: { opportunitySeeker: 2, quietThinker: 1 } },
    ],
  },
  {
    dimension: "消费习惯",
    title: "你喜欢的消费场景？",
    options: [
      { label: "A", text: "精品咖啡店", tags: { art: 2, slowLife: 2, highBudget: 1 }, personas: { creativeSoul: 2, urbanWanderer: 1 } },
      { label: "B", text: "商场和品牌店", tags: { megaCity: 2, highBudget: 2, career: 1 }, personas: { urbanWanderer: 2, opportunitySeeker: 1 } },
      { label: "C", text: "夜市和小店", tags: { food: 3, lowBudget: 2, social: 1 }, personas: { hiddenGemHunter: 2, curiousExplorer: 2 } },
      { label: "D", text: "美术馆和书店", tags: { culture: 3, art: 3, quiet: 1 }, personas: { creativeSoul: 3, cultureCollector: 2 } },
    ],
  },
  {
    dimension: "消费习惯",
    title: "你对房租的态度？",
    options: [
      { label: "A", text: "越低越好", tags: { lowBudget: 4 }, personas: { minimalist: 3, digitalNomad: 1 } },
      { label: "B", text: "可以接受中等", tags: { stability: 2, safety: 1 }, personas: { slowLivingDreamer: 1 } },
      { label: "C", text: "贵一点但要舒服", tags: { highBudget: 3, safety: 1, slowLife: 1 }, personas: { urbanWanderer: 1, romanticWanderer: 1 } },
      { label: "D", text: "地段比价格重要", tags: { megaCity: 2, career: 2, highBudget: 1 }, personas: { opportunitySeeker: 2, urbanWanderer: 1 } },
    ],
  },
  {
    dimension: "消费习惯",
    title: "你每月理想生活预算？",
    options: [
      { label: "A", text: "低预算也能快乐", tags: { lowBudget: 4, freedom: 1 }, personas: { minimalist: 3, freeSpirit: 1 } },
      { label: "B", text: "中等预算最舒服", tags: { stability: 2, slowLife: 1 }, personas: { slowLivingDreamer: 1 } },
      { label: "C", text: "高一点换品质", tags: { highBudget: 3, safety: 1, food: 1 }, personas: { urbanWanderer: 1, romanticWanderer: 1 } },
      { label: "D", text: "预算不是核心问题", tags: { highBudget: 2, freedom: 2, adventure: 1 }, personas: { globalNomad: 2, freeSpirit: 1 } },
    ],
  },
  {
    dimension: "未来规划",
    title: "35岁时你希望自己？",
    options: [
      { label: "A", text: "事业成功", tags: { career: 4, startup: 2, megaCity: 1 }, personas: { opportunitySeeker: 3 } },
      { label: "B", text: "财富自由", tags: { career: 3, freedom: 2, highBudget: 1 }, personas: { opportunitySeeker: 2, freeSpirit: 1 } },
      { label: "C", text: "到处旅行", tags: { freedom: 3, remoteWork: 3, adventure: 2 }, personas: { digitalNomad: 3, globalNomad: 2 } },
      { label: "D", text: "有稳定家庭", tags: { family: 4, safety: 2, stability: 2 }, personas: { slowLivingDreamer: 2, coastalHealer: 1 } },
    ],
  },
  {
    dimension: "未来规划",
    title: "你更想要？",
    options: [
      { label: "A", text: "稳定工作", tags: { stability: 4, safety: 2, career: 1 }, personas: { minimalist: 2, quietThinker: 1 } },
      { label: "B", text: "远程办公", tags: { remoteWork: 4, freedom: 2 }, personas: { digitalNomad: 3 } },
      { label: "C", text: "自由职业", tags: { freedom: 3, art: 1, remoteWork: 2 }, personas: { freeSpirit: 2, creativeSoul: 1 } },
      { label: "D", text: "创业", tags: { startup: 4, career: 3, megaCity: 1 }, personas: { opportunitySeeker: 3, adventurePioneer: 1 } },
    ],
  },
  {
    dimension: "未来规划",
    title: "收入和自由之间，你会选？",
    options: [
      { label: "A", text: "收入更重要", tags: { career: 4, highBudget: 1 }, personas: { opportunitySeeker: 3 } },
      { label: "B", text: "自由更重要", tags: { freedom: 4, remoteWork: 2 }, personas: { freeSpirit: 3, digitalNomad: 2 } },
      { label: "C", text: "两者平衡", tags: { stability: 2, freedom: 2, slowLife: 1 }, personas: { slowLivingDreamer: 2 } },
      { label: "D", text: "看人生阶段", tags: { stability: 2, adventure: 1, career: 1 }, personas: { curiousExplorer: 1, quietThinker: 1 } },
    ],
  },
  {
    dimension: "未来规划",
    title: "你对未来的态度？",
    options: [
      { label: "A", text: "要提前规划", tags: { stability: 3, career: 2, safety: 1 }, personas: { opportunitySeeker: 2, quietThinker: 1 } },
      { label: "B", text: "顺其自然", tags: { slowLife: 3, freedom: 2 }, personas: { slowLivingDreamer: 2, freeSpirit: 1 } },
      { label: "C", text: "越刺激越好", tags: { adventure: 4, nightlife: 1, startup: 1 }, personas: { adventurePioneer: 3, freeSpirit: 1 } },
      { label: "D", text: "稳一点最好", tags: { safety: 3, stability: 3 }, personas: { minimalist: 2, quietThinker: 1 } },
    ],
  },
  {
    dimension: "未来规划",
    title: "你最想拥有？",
    options: [
      { label: "A", text: "自己的事业", tags: { startup: 4, career: 3 }, personas: { opportunitySeeker: 3 } },
      { label: "B", text: "一段稳定关系", tags: { romance: 3, family: 3, stability: 1 }, personas: { romanticWanderer: 2, coastalHealer: 1 } },
      { label: "C", text: "环游世界的经历", tags: { freedom: 3, adventure: 3, culture: 1 }, personas: { globalNomad: 3, adventurePioneer: 1 } },
      { label: "D", text: "一个舒服的家", tags: { slowLife: 3, safety: 2, family: 2 }, personas: { slowLivingDreamer: 2, mountainHermit: 1 } },
    ],
  },
  {
    dimension: "人生观",
    title: "你更相信？",
    options: [
      { label: "A", text: "努力", tags: { career: 3, stability: 1 }, personas: { opportunitySeeker: 2 } },
      { label: "B", text: "运气", tags: { adventure: 2, freedom: 1 }, personas: { adventurePioneer: 2, freeSpirit: 1 } },
      { label: "C", text: "缘分", tags: { romance: 3, slowLife: 1 }, personas: { romanticWanderer: 2, coastalHealer: 1 } },
      { label: "D", text: "天赋", tags: { art: 2, culture: 1, freedom: 1 }, personas: { creativeSoul: 2, quietThinker: 1 } },
    ],
  },
  {
    dimension: "人生观",
    title: "如果重新开始人生，你会？",
    options: [
      { label: "A", text: "留在熟悉的地方", tags: { stability: 3, safety: 2, family: 1 }, personas: { minimalist: 2, slowLivingDreamer: 1 } },
      { label: "B", text: "去国外生活", tags: { culture: 2, english: 2, adventure: 2 }, personas: { globalNomad: 3, cultureCollector: 1 } },
      { label: "C", text: "成为数字游民", tags: { remoteWork: 4, freedom: 3, lowBudget: 1 }, personas: { digitalNomad: 3, freeSpirit: 1 } },
      { label: "D", text: "找个安静地方隐居", tags: { quiet: 4, nature: 3, mountain: 2 }, personas: { mountainHermit: 3, natureEscapist: 2 } },
    ],
  },
  {
    dimension: "人生观",
    title: "你认为理想人生最重要的是？",
    options: [
      { label: "A", text: "自由", tags: { freedom: 4, remoteWork: 1 }, personas: { freeSpirit: 3, digitalNomad: 1 } },
      { label: "B", text: "爱", tags: { romance: 3, family: 3 }, personas: { romanticWanderer: 2, coastalHealer: 1 } },
      { label: "C", text: "成就", tags: { career: 4, startup: 2 }, personas: { opportunitySeeker: 3 } },
      { label: "D", text: "平静", tags: { quiet: 3, slowLife: 3, safety: 1 }, personas: { quietThinker: 3, mountainHermit: 1 } },
    ],
  },
  {
    dimension: "人生观",
    title: "如果给你一张永久免费机票，登机前你最想带走什么感觉？",
    options: [
      { label: "A", text: "像走进一台精密又发光的城市机器", tags: { megaCity: 3, food: 2, culture: 2, safety: 1 }, personas: { urbanWanderer: 3, cultureCollector: 1 } },
      { label: "B", text: "像误入一部有咖啡香的浪漫电影", tags: { romance: 3, art: 3, culture: 2 }, personas: { romanticWanderer: 3, creativeSoul: 2 } },
      { label: "C", text: "像把日程表丢进海风里，整个人松下来", tags: { coast: 3, warm: 3, slowLife: 2 }, personas: { islandLover: 3, sunshineChaser: 2 } },
      { label: "D", text: "像去世界尽头，安静地重启一次自己", tags: { nature: 4, adventure: 2, quiet: 2 }, personas: { natureEscapist: 3, hiddenGemHunter: 1 } },
    ],
  },
  {
    dimension: "人生观",
    title: "最接近你的一句话是？",
    options: [
      { label: "A", text: "世界很大，我想看看", tags: { adventure: 3, culture: 2, freedom: 2 }, personas: { globalNomad: 3, curiousExplorer: 2 } },
      { label: "B", text: "生活不需要太赶", tags: { slowLife: 4, quiet: 1 }, personas: { slowLivingDreamer: 3, coastalHealer: 1 } },
      { label: "C", text: "我要去更大的地方", tags: { megaCity: 3, career: 3, startup: 1 }, personas: { opportunitySeeker: 3, urbanWanderer: 1 } },
      { label: "D", text: "找到舒服的地方就好", tags: { safety: 2, stability: 2, slowLife: 2 }, personas: { minimalist: 2, quietThinker: 1 } },
    ],
  },
];

function city(data: City): City {
  return data;
}

const cities: City[] = [
  city({ name: "东京", country: "日本", emoji: "🇯🇵", description: "秩序、效率和细节美学叠满的大都会，适合在便利生活里继续野心。", keywords: ["高效", "美食", "潮流", "安全"], safety: 5, food: 5, rent: 2, nightlife: 4, nomad: 4, english: 3, weather: 3, suitablePersonas: ["urbanWanderer", "opportunitySeeker", "cultureCollector"], notFor: "如果你很介意高房租和通勤密度，东京可能会让你有压力。", shareText: "我的灵魂城市是东京：一边保持清醒，一边在巨大城市里发光。", tags: { megaCity: 5, safety: 5, food: 5, culture: 4, career: 4, nightlife: 4, highBudget: 3 } }),
  city({ name: "福冈", country: "日本", emoji: "🇯🇵", description: "城市刚刚好，海风也刚刚好，是日本生活里更松弛的那一面。", keywords: ["海边", "宜居", "拉面", "松弛"], safety: 5, food: 5, rent: 4, nightlife: 3, nomad: 3, english: 2, weather: 4, suitablePersonas: ["coastalHealer", "slowLivingDreamer", "minimalist"], notFor: "如果你追求超强事业机会和高强度夜生活，福冈会显得温和。", shareText: "我的灵魂城市是福冈：海边、拉面和刚刚好的生活节奏。", tags: { coast: 4, food: 5, safety: 5, slowLife: 4, lowBudget: 2, stability: 4 } }),
  city({ name: "京都", country: "日本", emoji: "🇯🇵", description: "把四季、古寺、茶室和日常秩序都过成艺术的城市。", keywords: ["古都", "审美", "安静", "文化"], safety: 5, food: 4, rent: 3, nightlife: 2, nomad: 3, english: 3, weather: 3, suitablePersonas: ["creativeSoul", "cultureCollector", "quietThinker"], notFor: "如果你需要强社交和全天候刺激，京都的慢热可能不够尽兴。", shareText: "我的灵魂城市是京都：适合把人生过成一首很慢的诗。", tags: { culture: 5, art: 5, quiet: 4, safety: 5, slowLife: 4, romance: 3 } }),
  city({ name: "首尔", country: "韩国", emoji: "🇰🇷", description: "审美、效率、社交和消费欲都很在线，适合想变漂亮也想变强的人。", keywords: ["潮流", "咖啡", "社交", "机会"], safety: 4, food: 5, rent: 2, nightlife: 5, nomad: 4, english: 3, weather: 3, suitablePersonas: ["urbanWanderer", "nightOwl", "opportunitySeeker"], notFor: "如果你讨厌快节奏和比较感，首尔可能让你有点紧绷。", shareText: "我的灵魂城市是首尔：白天搞事业，晚上把生活过亮。", tags: { megaCity: 5, nightlife: 5, food: 5, social: 4, career: 4, highBudget: 3 } }),
  city({ name: "釜山", country: "韩国", emoji: "🇰🇷", description: "比首尔更靠近海，也更有人情味，适合一边生活一边回血。", keywords: ["海港", "烟火气", "美食", "轻松"], safety: 4, food: 5, rent: 3, nightlife: 3, nomad: 3, english: 2, weather: 4, suitablePersonas: ["coastalHealer", "sunshineChaser", "curiousExplorer"], notFor: "如果你想要国际化职场和大量英文环境，釜山不是最强选项。", shareText: "我的灵魂城市是釜山：海风和热汤饭都很会安慰人。", tags: { coast: 5, food: 5, slowLife: 3, social: 2, safety: 4, warm: 2 } }),
  city({ name: "清迈", country: "泰国", emoji: "🇹🇭", description: "低成本、咖啡馆、山景和远程办公氛围，让人很容易慢下来。", keywords: ["低预算", "数字游民", "慢生活", "山城"], safety: 4, food: 4, rent: 5, nightlife: 2, nomad: 5, english: 3, weather: 4, suitablePersonas: ["digitalNomad", "slowLivingDreamer", "mountainHermit"], notFor: "如果你需要大城市的强机会和奢华消费，清迈会太轻。", shareText: "我的灵魂城市是清迈：把电脑打开，也把人生调慢。", tags: { mountain: 3, lowBudget: 5, remoteWork: 5, slowLife: 5, quiet: 3, warm: 4 } }),
  city({ name: "曼谷", country: "泰国", emoji: "🇹🇭", description: "热、亮、好吃、好逛，永远有下一家店和下一场夜晚。", keywords: ["夜生活", "美食", "热带", "能量"], safety: 3, food: 5, rent: 4, nightlife: 5, nomad: 5, english: 3, weather: 3, suitablePersonas: ["nightOwl", "curiousExplorer", "digitalNomad"], notFor: "如果你怕热、怕堵车、怕混乱，曼谷会消耗你。", shareText: "我的灵魂城市是曼谷：快乐很具体，通常是一碗粉和一个夜晚。", tags: { megaCity: 4, nightlife: 5, food: 5, lowBudget: 4, social: 4, warm: 5, remoteWork: 4 } }),
  city({ name: "岘港", country: "越南", emoji: "🇻🇳", description: "海滩、低成本和松弛生活的组合，适合想给自己降噪的人。", keywords: ["海边", "低成本", "阳光", "轻旅居"], safety: 4, food: 4, rent: 5, nightlife: 2, nomad: 4, english: 3, weather: 4, suitablePersonas: ["coastalHealer", "sunshineChaser", "minimalist"], notFor: "如果你需要丰富文化活动和成熟国际职场，岘港会偏简单。", shareText: "我的灵魂城市是岘港：低成本快乐，也可以很有质感。", tags: { coast: 5, lowBudget: 5, warm: 5, slowLife: 4, remoteWork: 3, quiet: 2 } }),
  city({ name: "胡志明", country: "越南", emoji: "🇻🇳", description: "混合着创业气、摩托车声和咖啡香，适合敢闯的生活玩家。", keywords: ["创业", "咖啡", "烟火气", "活力"], safety: 3, food: 5, rent: 5, nightlife: 4, nomad: 4, english: 3, weather: 3, suitablePersonas: ["opportunitySeeker", "adventurePioneer", "digitalNomad"], notFor: "如果你需要高度秩序和安静街区，胡志明可能太热闹。", shareText: "我的灵魂城市是胡志明：混乱里藏着机会，也藏着很好吃的生活。", tags: { megaCity: 3, startup: 4, lowBudget: 5, food: 5, nightlife: 4, adventure: 3, warm: 5 } }),
  city({ name: "吉隆坡", country: "马来西亚", emoji: "🇲🇾", description: "性价比、英文环境和都市便利度平衡得很好，适合稳稳开启海外生活。", keywords: ["英文", "性价比", "都市", "多元"], safety: 4, food: 5, rent: 4, nightlife: 3, nomad: 5, english: 4, weather: 3, suitablePersonas: ["digitalNomad", "minimalist", "opportunitySeeker"], notFor: "如果你追求强烈城市个性和四季变化，吉隆坡会比较务实。", shareText: "我的灵魂城市是吉隆坡：预算友好，但生活不将就。", tags: { megaCity: 4, lowBudget: 4, food: 5, remoteWork: 5, english: 4, safety: 4, warm: 5 } }),
  city({ name: "槟城", country: "马来西亚", emoji: "🇲🇾", description: "美食、海风、老街和慢生活在这里都不需要用力。", keywords: ["美食", "老城", "海边", "慢生活"], safety: 4, food: 5, rent: 5, nightlife: 2, nomad: 4, english: 4, weather: 4, suitablePersonas: ["hiddenGemHunter", "slowLivingDreamer", "cultureCollector"], notFor: "如果你非常需要大型商业机会，槟城更适合作为生活基地。", shareText: "我的灵魂城市是槟城：一边吃，一边把日子过慢。", tags: { coast: 3, food: 5, culture: 4, lowBudget: 5, slowLife: 5, english: 4 } }),
  city({ name: "巴厘岛", country: "印度尼西亚", emoji: "🇮🇩", description: "海岛、瑜伽、咖啡馆和数字游民社区，像一场长期的身心重启。", keywords: ["海岛", "疗愈", "远程办公", "阳光"], safety: 3, food: 4, rent: 4, nightlife: 3, nomad: 5, english: 4, weather: 5, suitablePersonas: ["islandLover", "digitalNomad", "sunshineChaser"], notFor: "如果你无法接受交通不便和游客密度，巴厘岛会有落差。", shareText: "我的灵魂城市是巴厘岛：把人生暂时交给海浪和太阳。", tags: { coast: 5, warm: 5, remoteWork: 5, slowLife: 4, social: 3, freedom: 3, nature: 3 } }),
  city({ name: "新加坡", country: "新加坡", emoji: "🇸🇬", description: "安全、高效、国际化，是很适合认真生活和积累资源的城市。", keywords: ["安全", "高效", "国际化", "事业"], safety: 5, food: 5, rent: 1, nightlife: 4, nomad: 4, english: 5, weather: 3, suitablePersonas: ["opportunitySeeker", "urbanWanderer", "minimalist"], notFor: "如果你不能接受高房租和规则感，新加坡会让预算紧张。", shareText: "我的灵魂城市是新加坡：清醒、稳定，也很贵得明明白白。", tags: { megaCity: 5, safety: 5, english: 5, career: 5, startup: 4, highBudget: 5, food: 5 } }),
  city({ name: "波尔图", country: "葡萄牙", emoji: "🇵🇹", description: "河岸、酒窖、旧城和温柔物价，很适合文艺又务实的人。", keywords: ["小城", "浪漫", "低成本", "文化"], safety: 4, food: 4, rent: 4, nightlife: 3, nomad: 4, english: 3, weather: 4, suitablePersonas: ["creativeSoul", "romanticWanderer", "hiddenGemHunter"], notFor: "如果你需要一线城市机会，波尔图的节奏会偏慢。", shareText: "我的灵魂城市是波尔图：不张扬，但每条街都有余味。", tags: { smallTown: 4, culture: 4, romance: 4, lowBudget: 3, slowLife: 4, art: 3 } }),
  city({ name: "里斯本", country: "葡萄牙", emoji: "🇵🇹", description: "阳光、坡路、海风和远程办公社区，让自由感变得很日常。", keywords: ["阳光", "远程办公", "海边", "自由"], safety: 4, food: 4, rent: 2, nightlife: 4, nomad: 5, english: 4, weather: 5, suitablePersonas: ["digitalNomad", "freeSpirit", "sunshineChaser"], notFor: "如果你对房租上涨非常敏感，里斯本需要谨慎规划。", shareText: "我的灵魂城市是里斯本：阳光很足，自由也很具体。", tags: { coast: 4, warm: 5, remoteWork: 5, social: 3, culture: 4, highBudget: 2, freedom: 4 } }),
  city({ name: "瓦伦西亚", country: "西班牙", emoji: "🇪🇸", description: "海滩、公园、阳光和生活性价比，适合追求平衡感的人。", keywords: ["海边", "宜居", "阳光", "平衡"], safety: 4, food: 4, rent: 4, nightlife: 3, nomad: 4, english: 3, weather: 5, suitablePersonas: ["sunshineChaser", "slowLivingDreamer", "coastalHealer"], notFor: "如果你想每天都在顶级大都市中心，瓦伦西亚会更生活化。", shareText: "我的灵魂城市是瓦伦西亚：海边和城市之间，刚好住着理想生活。", tags: { coast: 5, warm: 5, slowLife: 4, lowBudget: 3, safety: 4, food: 4 } }),
  city({ name: "巴塞罗那", country: "西班牙", emoji: "🇪🇸", description: "建筑、海滩、夜晚和创造力都很浓，是热爱表达的人的能量场。", keywords: ["艺术", "海边", "夜生活", "社交"], safety: 3, food: 4, rent: 2, nightlife: 5, nomad: 5, english: 4, weather: 5, suitablePersonas: ["creativeSoul", "nightOwl", "freeSpirit"], notFor: "如果你非常在意治安和低预算，巴塞罗那需要更强边界感。", shareText: "我的灵魂城市是巴塞罗那：连转角都像在提醒我热爱生活。", tags: { coast: 4, art: 5, culture: 5, nightlife: 5, social: 4, remoteWork: 4, highBudget: 3 } }),
  city({ name: "佛罗伦萨", country: "意大利", emoji: "🇮🇹", description: "艺术史和日常生活交织，适合把美感当作精神刚需的人。", keywords: ["艺术", "古城", "浪漫", "审美"], safety: 4, food: 4, rent: 3, nightlife: 2, nomad: 3, english: 3, weather: 4, suitablePersonas: ["creativeSoul", "cultureCollector", "romanticWanderer"], notFor: "如果你不爱游客和慢节奏办事，佛罗伦萨会有点磨人。", shareText: "我的灵魂城市是佛罗伦萨：审美不是装饰，是生活方式。", tags: { art: 5, culture: 5, romance: 4, smallTown: 3, slowLife: 3, highBudget: 2 } }),
  city({ name: "巴黎", country: "法国", emoji: "🇫🇷", description: "浪漫、艺术、锋利和自由并存，适合有审美也有主见的人。", keywords: ["浪漫", "艺术", "时尚", "文化"], safety: 3, food: 5, rent: 1, nightlife: 4, nomad: 4, english: 3, weather: 3, suitablePersonas: ["romanticWanderer", "creativeSoul", "cultureCollector"], notFor: "如果你不能接受高成本和城市情绪波动，巴黎会让人又爱又累。", shareText: "我的灵魂城市是巴黎：生活要有态度，也要有一点电影感。", tags: { megaCity: 4, romance: 5, art: 5, culture: 5, food: 5, highBudget: 5, nightlife: 4 } }),
  city({ name: "阿姆斯特丹", country: "荷兰", emoji: "🇳🇱", description: "开放、自由、骑行和创意行业氛围浓，适合边界清楚的自由派。", keywords: ["开放", "骑行", "英文", "创意"], safety: 4, food: 3, rent: 1, nightlife: 4, nomad: 5, english: 5, weather: 2, suitablePersonas: ["freeSpirit", "digitalNomad", "creativeSoul"], notFor: "如果你怕阴雨和高房租，阿姆斯特丹会挑战耐心。", shareText: "我的灵魂城市是阿姆斯特丹：自由有边界，生活有风。", tags: { freedom: 5, english: 5, remoteWork: 5, art: 4, social: 3, highBudget: 5, safety: 4 } }),
  city({ name: "布拉格", country: "捷克", emoji: "🇨🇿", description: "童话感、历史感和相对友好的成本，适合喜欢旧世界气质的人。", keywords: ["古城", "小众", "文化", "浪漫"], safety: 4, food: 3, rent: 4, nightlife: 3, nomad: 4, english: 3, weather: 3, suitablePersonas: ["hiddenGemHunter", "cultureCollector", "romanticWanderer"], notFor: "如果你追求海边阳光和强国际职场，布拉格不算对口。", shareText: "我的灵魂城市是布拉格：像把日子住进一张复古明信片。", tags: { culture: 5, romance: 4, smallTown: 3, lowBudget: 3, art: 3, quiet: 2 } }),
  city({ name: "布达佩斯", country: "匈牙利", emoji: "🇭🇺", description: "温泉、夜景、低成本和欧洲质感兼具，是高性价比的浪漫选择。", keywords: ["低成本", "夜景", "温泉", "欧洲"], safety: 4, food: 3, rent: 5, nightlife: 4, nomad: 4, english: 3, weather: 3, suitablePersonas: ["hiddenGemHunter", "nightOwl", "minimalist"], notFor: "如果你需要海岸线和温暖天气，布达佩斯会偏内陆和冷感。", shareText: "我的灵魂城市是布达佩斯：用不高的预算，过很有画面感的生活。", tags: { lowBudget: 5, culture: 4, nightlife: 4, romance: 3, remoteWork: 3, safety: 4 } }),
  city({ name: "第比利斯", country: "格鲁吉亚", emoji: "🇬🇪", description: "小众、自由、低成本又带点野性，适合不想走常规路线的人。", keywords: ["小众", "低预算", "自由", "山景"], safety: 3, food: 4, rent: 5, nightlife: 3, nomad: 4, english: 2, weather: 3, suitablePersonas: ["hiddenGemHunter", "adventurePioneer", "digitalNomad"], notFor: "如果你需要成熟基础设施和高英文环境，第比利斯需要适应期。", shareText: "我的灵魂城市是第比利斯：不主流，但很像一次真正的重新开始。", tags: { lowBudget: 5, mountain: 3, adventure: 4, freedom: 4, culture: 3, remoteWork: 3 } }),
  city({ name: "伊斯坦布尔", country: "土耳其", emoji: "🇹🇷", description: "横跨欧亚的巨大烟火气，适合对历史、食物和复杂性着迷的人。", keywords: ["文化", "美食", "市集", "历史"], safety: 3, food: 5, rent: 4, nightlife: 4, nomad: 4, english: 3, weather: 4, suitablePersonas: ["cultureCollector", "curiousExplorer", "adventurePioneer"], notFor: "如果你只想要简单安静的秩序生活，伊斯坦布尔会太浓烈。", shareText: "我的灵魂城市是伊斯坦布尔：一半古老，一半热烈，刚好装下我的好奇心。", tags: { culture: 5, food: 5, adventure: 3, social: 3, lowBudget: 3, nightlife: 4, megaCity: 4 } }),
  city({ name: "墨尔本", country: "澳大利亚", emoji: "🇦🇺", description: "咖啡、艺术、英文环境和宜居感强，适合把生活品质放在前面的人。", keywords: ["咖啡", "艺术", "英文", "宜居"], safety: 4, food: 4, rent: 2, nightlife: 4, nomad: 4, english: 5, weather: 3, suitablePersonas: ["creativeSoul", "urbanWanderer", "quietThinker"], notFor: "如果你预算很紧或不喜欢多变天气，墨尔本需要取舍。", shareText: "我的灵魂城市是墨尔本：咖啡很认真，生活也可以很认真。", tags: { art: 5, english: 5, food: 4, culture: 4, safety: 4, highBudget: 4, slowLife: 2 } }),
  city({ name: "悉尼", country: "澳大利亚", emoji: "🇦🇺", description: "海港、阳光、事业机会和户外生活都在线，是高能量海边都市。", keywords: ["海港", "事业", "阳光", "户外"], safety: 4, food: 4, rent: 1, nightlife: 4, nomad: 4, english: 5, weather: 5, suitablePersonas: ["sunshineChaser", "opportunitySeeker", "coastalHealer"], notFor: "如果你无法承受高房租，悉尼的快乐会很贵。", shareText: "我的灵魂城市是悉尼：海风很自由，账单也很真实。", tags: { coast: 5, english: 5, career: 4, highBudget: 5, warm: 4, safety: 4, social: 3 } }),
  city({ name: "奥克兰", country: "新西兰", emoji: "🇳🇿", description: "自然、英文环境和稳定生活感很强，适合想降低人生噪音的人。", keywords: ["自然", "稳定", "英文", "家庭"], safety: 5, food: 3, rent: 2, nightlife: 2, nomad: 3, english: 5, weather: 4, suitablePersonas: ["natureEscapist", "quietThinker", "slowLivingDreamer"], notFor: "如果你渴望高密度社交和夜生活，奥克兰会偏安静。", shareText: "我的灵魂城市是奥克兰：把生活放回自然里，心也会变宽。", tags: { nature: 5, safety: 5, english: 5, family: 4, slowLife: 4, quiet: 3, highBudget: 3 } }),
  city({ name: "温哥华", country: "加拿大", emoji: "🇨🇦", description: "山海之间的温柔大城市，适合又要自然又要国际化的人。", keywords: ["山海", "安全", "英文", "宜居"], safety: 5, food: 4, rent: 1, nightlife: 3, nomad: 4, english: 5, weather: 3, suitablePersonas: ["natureEscapist", "coastalHealer", "quietThinker"], notFor: "如果你怕阴雨和高房租，温哥华会让你纠结。", shareText: "我的灵魂城市是温哥华：山和海都在，适合慢慢成为自己。", tags: { coast: 3, mountain: 4, nature: 5, safety: 5, english: 5, highBudget: 5, slowLife: 3 } }),
  city({ name: "圣地亚哥", country: "美国", emoji: "🇺🇸", description: "阳光、海滩、英语环境和轻松户外感，是热爱蓝天的人生版本。", keywords: ["阳光", "海边", "英文", "户外"], safety: 4, food: 4, rent: 1, nightlife: 3, nomad: 4, english: 5, weather: 5, suitablePersonas: ["sunshineChaser", "coastalHealer", "freeSpirit"], notFor: "如果你预算有限，圣地亚哥的租金会很现实。", shareText: "我的灵魂城市是圣地亚哥：阳光是日常，不是奖励。", tags: { coast: 5, warm: 5, english: 5, nature: 3, highBudget: 5, slowLife: 3, safety: 4 } }),
  city({ name: "墨西哥城", country: "墨西哥", emoji: "🇲🇽", description: "艺术、美食、街区和创造力爆棚，是大胆生活者的灵感池。", keywords: ["艺术", "美食", "社交", "创造力"], safety: 2, food: 5, rent: 4, nightlife: 5, nomad: 5, english: 3, weather: 5, suitablePersonas: ["creativeSoul", "curiousExplorer", "nightOwl"], notFor: "如果你对安全感要求很高，墨西哥城需要更谨慎的生活半径。", shareText: "我的灵魂城市是墨西哥城：热烈、好吃、有灵感，像生活重新开机。", tags: { art: 5, food: 5, nightlife: 5, social: 4, lowBudget: 3, adventure: 3, remoteWork: 4 } }),
];

const emptyTagScores = Object.fromEntries(
  Object.keys(tagNames).map((key) => [key, 0]),
) as Record<Tag, number>;

const emptyPersonaScores = Object.fromEntries(
  Object.keys(personas).map((key) => [key, 0]),
) as Record<PersonaId, number>;

function addWeighted<T extends string>(
  base: Record<T, number>,
  weights: Weighted<T>,
) {
  const next = { ...base };
  (Object.keys(weights) as T[]).forEach((key) => {
    next[key] += weights[key] ?? 0;
  });
  return next;
}

function scoreCity(userTags: Record<Tag, number>, cityTags: Weighted<Tag>) {
  return (Object.keys(cityTags) as Tag[]).reduce(
    (sum, tag) => sum + (userTags[tag] ?? 0) * (cityTags[tag] ?? 0),
    0,
  );
}

function getSharedReason(userTags: Record<Tag, number>, cityTags: Weighted<Tag>) {
  const shared = (Object.keys(cityTags) as Tag[])
    .map((tag) => ({ tag, score: (userTags[tag] ?? 0) * (cityTags[tag] ?? 0) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => tagNames[item.tag]);

  return shared.length > 0
    ? `与你的${shared.join("、")}偏好高度重合`
    : "与你的生活想象有微妙共振";
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function getDominantTags(userTags: Record<Tag, number>) {
  return (Object.keys(userTags) as Tag[])
    .sort((a, b) => userTags[b] - userTags[a])
    .slice(0, 5)
    .map((tag) => tagNames[tag]);
}

function ratingLabel(value: number) {
  return "★★★★★".slice(0, value) + "☆☆☆☆☆".slice(0, 5 - value);
}

function getCityMood(cityItem: City) {
  const strongest = Object.entries(cityItem.tags)
    .sort(([, a], [, b]) => (b ?? 0) - (a ?? 0))
    .slice(0, 3)
    .map(([tag]) => tagNames[tag as Tag]);

  return `${strongest.join(" + ")}型城市`;
}

function buildFirstDayPlan(cityItem: City, personaName: string) {
  const morning = cityItem.tags.coast
    ? "早上先去海边散步，让风把脑子里的待办事项吹散一半"
    : cityItem.tags.mountain || cityItem.tags.nature
      ? "早上找一条绿意很多的路慢慢走，把手机通知先关掉"
      : cityItem.tags.megaCity
        ? "早上从一杯咖啡开始，观察这座城市如何高速运转"
        : "早上去老街区晃一圈，用很慢的速度给自己定位";

  const afternoon = cityItem.tags.culture || cityItem.tags.art
    ? "下午留给美术馆、书店或老建筑，给审美充一次电"
    : cityItem.tags.food
      ? "下午把胃交给本地小店，认真完成一场城市味觉采样"
      : "下午找一家舒服的咖啡馆坐下，假装自己已经在这里生活很久";

  const night = cityItem.nightlife >= 4
    ? "晚上去人多的街区走走，顺便确认这座城市的夜晚是不是也懂你"
    : "晚上早点回住处，洗个热水澡，把今天的心动瞬间写下来";

  return `${morning}；${afternoon}；${night}。这不是旅游攻略，更像${personaName}抵达新人生的第一集。`;
}

function buildNotFor(cityItem: City, userTags: Record<Tag, number>) {
  const notes = [cityItem.notFor];

  if (cityItem.rent <= 2 || cityItem.tags.highBudget) {
    notes.push("预算提醒：这座城市的快乐通常不便宜，房租、交通和“随便买点东西”都会悄悄加戏。建议先做 3 个月生活预算，再谈长期心动。");
  }

  if (cityItem.safety <= 3 && userTags.safety > 6) {
    notes.push("安全感提醒：你对安全和稳定的需求偏高，初到这里最好先选择成熟街区，夜间出行和租房位置都要更谨慎。");
  }

  if (cityItem.nightlife <= 2 && userTags.social + userTags.nightlife > 8) {
    notes.push("热闹度提醒：如果你需要高频社交、展览派对和说走就走的夜生活，这里可能会让你觉得“太适合养生”。");
  }

  if (cityItem.english <= 2 && userTags.english > 4) {
    notes.push("沟通提醒：英文环境不是它的强项，办卡、租房、看病这类现实环节，最好提前准备翻译工具和本地联系人。");
  }

  if (cityItem.weather <= 2 || cityItem.weather >= 5) {
    notes.push(cityItem.weather >= 5
      ? "天气提醒：阳光很多，但也可能很晒、很热或很需要防晒。喜欢冷感天气的人要先试住，不要被滤镜直接带走。"
      : "天气提醒：这里的天气不总是明信片模式，阴雨、湿冷或季节变化可能会影响情绪续航。");
  }

  if (notes.length === 1) {
    notes.push("现实提醒：再适配的城市也有磨合期。建议先短住 2 到 4 周，看看菜市场、通勤、租房和孤独感是不是都能接受。");
  }

  return notes.slice(0, 4);
}

function buildSuitcase(cityItem: City, personaName: string) {
  const items = ["一双能暴走的鞋", "一份备用预算", "一个不赶时间的下午"];

  if (cityItem.tags.coast || cityItem.tags.warm) {
    items.push("高倍防晒和松弛感");
  } else if (cityItem.tags.culture || cityItem.tags.art) {
    items.push("空白笔记本和审美雷达");
  } else if (cityItem.tags.remoteWork) {
    items.push("稳定网络和降噪耳机");
  } else {
    items.push("随时改变计划的勇气");
  }

  return `${personaName}的灵魂行李：${items.join("、")}。`;
}

export default function Home() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState<(Option | null)[]>(
    Array.from({ length: questions.length }, () => null),
  );
  const [copied, setCopied] = useState(false);

  const answeredCount = answers.filter(Boolean).length;
  const progress = finished
    ? 100
    : Math.round((answeredCount / questions.length) * 100);

  const { tagScores, personaScores } = useMemo(() => {
    return answers.reduce(
      (scores, answer) => {
        if (!answer) {
          return scores;
        }

        return {
          tagScores: addWeighted(scores.tagScores, answer.tags),
          personaScores: addWeighted(scores.personaScores, answer.personas),
        };
      },
      {
        tagScores: emptyTagScores,
        personaScores: emptyPersonaScores,
      },
    );
  }, [answers]);

  const primaryPersonaId = useMemo(() => {
    return (Object.keys(personaScores) as PersonaId[]).reduce((best, key) =>
      personaScores[key] > personaScores[best] ? key : best,
    "coastalHealer");
  }, [personaScores]);

  const rankedCities = useMemo<RankedCity[]>(() => {
    const raw = cities
      .map((cityItem) => ({
        ...cityItem,
        score: scoreCity(tagScores, cityItem.tags),
      }))
      .sort((a, b) => b.score - a.score);

    const topScore = raw[0]?.score || 1;
    const thirdScore = raw[2]?.score || topScore;

    return raw.slice(0, 3).map((cityItem, index) => {
      const spread = topScore === thirdScore
        ? 1
        : (cityItem.score - thirdScore) / (topScore - thirdScore);
      const base = 84 + Math.round(spread * 15) - index;
      return {
        ...cityItem,
        match: clamp(base, 82, 99),
        reason: getSharedReason(tagScores, cityItem.tags),
      };
    });
  }, [tagScores]);

  const topCity = rankedCities[0];
  const primaryPersona = personas[primaryPersonaId];
  const dominantTags = getDominantTags(tagScores);
  const cityMood = topCity ? getCityMood(topCity) : "";
  const firstDayPlan = topCity
    ? buildFirstDayPlan(topCity, primaryPersona.name)
    : "";
  const notForNotes = topCity ? buildNotFor(topCity, tagScores) : [];
  const suitcase = topCity ? buildSuitcase(topCity, primaryPersona.name) : "";

  const analysis = topCity
    ? `你的答案里有一条很明显的暗线：你不是单纯想“出去玩”，你是在寻找一个能让自己重新长出来的生活现场。${dominantTags.join("、")}是你的高频关键词，所以系统把你投递到了${topCity.emoji} ${topCity.name}。这座城市对你来说像一间刚刚好的试衣间：既能试穿新的生活节奏，也不会立刻把人生改得面目全非。${topCity.keywords.slice(0, 3).join("、")}会成为你的日常开关，心累时它负责回血，想上进时它也不会拖你后腿。你的旅行人格是${primaryPersona.name}，这意味着你适合带着一点理想主义出发，但落地后又会很认真地比较房租、咖啡、通勤和孤独感。最妙的是，${topCity.name}不会要求你变成另一个人，它更像在说：先住下来，慢慢把真正的自己找回来。`
    : "";

  const shareText = topCity
    ? `我测出的灵魂城市是${topCity.emoji} ${topCity.name}，匹配度${topCity.match}%！旅行人格：${primaryPersona.name}。${topCity.shareText} 我的城市气质是「${cityMood}」，感觉已经想订机票了。#灵魂城市测试 #旅居目的地 #小红书测试`
    : "";

  function chooseOption(option: Option) {
    setAnswers((prev) => {
      const next = [...prev];
      next[current] = option;
      return next;
    });
    setCopied(false);

    if (current === questions.length - 1) {
      setFinished(true);
      return;
    }

    setCurrent((value) => value + 1);
  }

  function goBack() {
    if (finished) {
      setFinished(false);
      setCurrent(questions.length - 1);
      return;
    }

    setCurrent((value) => Math.max(0, value - 1));
  }

  function restart() {
    setStarted(false);
    setCurrent(0);
    setFinished(false);
    setCopied(false);
    setAnswers(Array.from({ length: questions.length }, () => null));
  }

  async function copyShareText() {
    if (!shareText) {
      return;
    }

    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main className="min-h-dvh overflow-hidden bg-[#fff7f4] text-[#3f2a34]">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_18%_8%,rgba(255,135,178,0.28),transparent_28%),radial-gradient(circle_at_88%_12%,rgba(199,177,255,0.24),transparent_30%),linear-gradient(180deg,#fff7f4_0%,#fff1f7_46%,#f7f0ff_100%)]" />

      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-6 sm:max-w-lg">
        {!started && (
          <section className="flex flex-1 flex-col justify-between">
            <div>
              <div className="mb-6 flex items-center justify-between">
                <span className="rounded-full bg-white/80 px-4 py-2 text-sm font-bold text-[#d84f86] shadow-sm shadow-pink-100">
                  Soul City Lab
                </span>
                <span className="rounded-full bg-[#fff0f6] px-3 py-2 text-xs font-bold text-[#9a6075]">
                  30题 · 即时匹配
                </span>
              </div>

              <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/75 p-5 shadow-2xl shadow-rose-100/80 backdrop-blur">
                <div className="absolute right-5 top-5 rounded-full bg-[#f9dce8] px-3 py-1 text-xs font-black text-[#d84f86]">
                  旅居版
                </div>
                <div className="mb-7 grid h-52 place-items-center overflow-hidden rounded-[1.6rem] bg-[linear-gradient(135deg,#ffe1eb,#ffffff_45%,#e9defd)]">
                  <div className="relative h-36 w-36 animate-[floatSoft_4s_ease-in-out_infinite]">
                    <span className="absolute left-4 top-9 h-20 w-20 rounded-full bg-[#ff79aa] shadow-xl shadow-pink-200" />
                    <span className="absolute right-4 top-3 h-24 w-24 rounded-full bg-[#c8b6ff]" />
                    <span className="absolute bottom-2 left-10 h-20 w-20 rounded-full bg-white/90 shadow-2xl shadow-purple-100" />
                    <span className="absolute left-14 top-13 text-5xl">✈️</span>
                  </div>
                </div>

                <p className="mb-3 text-sm font-black text-[#d84f86]">
                  找到你的第二人生坐标
                </p>
                <h1 className="text-4xl font-black leading-tight tracking-normal text-[#33202a]">
                  你的灵魂属于哪座城市？
                </h1>
                <p className="mt-5 text-base leading-7 text-[#765364]">
                  回答30个问题，找到世界上最适合你的第二人生。
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-3xl bg-[#fff7fb] p-4">
                    <p className="text-xs font-bold text-[#a17285]">预计用时</p>
                    <p className="mt-1 text-lg font-black text-[#3f2a34]">3分钟</p>
                  </div>
                  <div className="rounded-3xl bg-[#fff7fb] p-4">
                    <p className="text-xs font-bold text-[#a17285]">完成人数</p>
                    <p className="mt-1 text-lg font-black text-[#3f2a34]">186,324</p>
                  </div>
                </div>

                <div className="mt-4 rounded-3xl bg-[#33202a] p-4 text-white">
                  <p className="text-xs font-black text-[#ffd3e4]">完成后你会得到</p>
                  <div className="mt-3 grid gap-2 text-sm font-bold leading-6">
                    <p>· Top 3 灵魂旅居城市</p>
                    <p>· 一份可截图分享的城市人格报告</p>
                    <p>· 抵达第一天剧本和现实避坑提醒</p>
                  </div>
                </div>
              </div>
            </div>

            <button
              className="mt-8 h-14 w-full rounded-full bg-gradient-to-r from-[#ff6fa8] via-[#ff8ab8] to-[#b99cff] text-lg font-black text-white shadow-xl shadow-pink-200 transition duration-200 active:scale-[0.98]"
              onClick={() => setStarted(true)}
              type="button"
            >
              立即开始
            </button>
          </section>
        )}

        {started && !finished && (
          <section className="flex flex-1 flex-col">
            <div className="sticky top-0 z-20 -mx-5 mb-5 bg-[#fff7f4]/80 px-5 pb-3 pt-1 backdrop-blur">
              <div className="mb-3 flex items-center justify-between text-sm font-black text-[#9a6075]">
                <button
                  className="rounded-full bg-white/80 px-4 py-2 shadow-sm shadow-rose-100 disabled:opacity-40"
                  disabled={current === 0}
                  onClick={goBack}
                  type="button"
                >
                  上一题
                </button>
                <span>第 {current + 1} / {questions.length} 题</span>
              </div>
              <div className="h-2 rounded-full bg-white shadow-inner">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#ff6fa8] to-[#b99cff] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div
              className="animate-[questionIn_240ms_ease-out] rounded-[2rem] border border-white/80 bg-white/80 p-5 shadow-xl shadow-rose-100/70"
              key={current}
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="rounded-full bg-[#fff0f6] px-3 py-1 text-xs font-black text-[#d84f86]">
                  {questions[current].dimension}
                </span>
                <span className="text-xs font-bold text-[#aa7487]">
                  {answers[current] ? `已选 ${answers[current]?.label}` : "凭直觉选择"}
                </span>
              </div>
              <h2 className="text-2xl font-black leading-9 text-[#33202a]">
                {questions[current].title}
              </h2>
              <p className="mt-4 rounded-2xl bg-[#fff7fb] px-4 py-3 text-sm font-bold leading-6 text-[#9a6075]">
                城市雷达正在扫描：不用想太久，第一反应通常最诚实。
              </p>
            </div>

            <div className="mt-5 grid gap-3 pb-6">
              {questions[current].options.map((option) => {
                const selected = answers[current]?.label === option.label;

                return (
                  <button
                    className={`min-h-16 rounded-3xl border px-5 py-4 text-left text-base font-bold leading-6 shadow-sm transition duration-200 active:scale-[0.99] ${
                      selected
                        ? "border-[#ff7eae] bg-[#fff0f6] text-[#d84f86] shadow-pink-100"
                        : "border-white bg-white/90 text-[#5d3b49] shadow-rose-100"
                    }`}
                    key={option.label}
                    onClick={() => chooseOption(option)}
                    type="button"
                  >
                    <span className="mr-3 inline-grid h-8 w-8 place-items-center rounded-full bg-white text-sm text-[#d84f86] shadow-sm">
                      {option.label}
                    </span>
                    {option.text}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {started && finished && topCity && (
          <section className="pb-8">
            <div className="mb-5 rounded-[2rem] bg-gradient-to-br from-[#ff6fa8] via-[#f59bc4] to-[#b99cff] p-5 text-white shadow-2xl shadow-pink-200">
              <p className="mb-3 text-sm font-black opacity-95">你的灵魂城市是……</p>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 className="text-4xl font-black leading-tight tracking-normal">
                    {topCity.emoji} {topCity.name}
                  </h2>
                  <p className="mt-2 text-base font-bold opacity-95">
                    {topCity.country} · {topCity.description}
                  </p>
                </div>
                <div className="shrink-0 rounded-3xl bg-white/20 px-4 py-3 text-center backdrop-blur">
                  <p className="text-xs font-bold opacity-90">匹配度</p>
                  <p className="text-3xl font-black">{topCity.match}%</p>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 text-sm font-black">
                <div className="rounded-3xl bg-white/18 p-4 backdrop-blur">
                  <p className="text-xs opacity-80">城市气质</p>
                  <p className="mt-1">{cityMood}</p>
                </div>
                <div className="rounded-3xl bg-white/18 p-4 backdrop-blur">
                  <p className="text-xs opacity-80">截图指数</p>
                  <p className="mt-1">适合发小红书</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <section className="rounded-3xl bg-white/85 p-5 shadow-sm shadow-rose-100">
                <p className="text-sm font-black text-[#d84f86]">旅行人格</p>
                <h3 className="mt-2 text-2xl font-black text-[#33202a]">
                  {primaryPersona.name}
                </h3>
                <p className="mt-2 text-base leading-7 text-[#765364]">
                  {primaryPersona.vibe}
                </p>
              </section>

              <section className="rounded-3xl bg-[#33202a] p-5 text-white shadow-xl shadow-rose-100">
                <p className="text-sm font-black text-[#ffd3e4]">你的灵魂行李</p>
                <p className="mt-3 text-base font-bold leading-7">{suitcase}</p>
              </section>

              <section className="rounded-3xl bg-white/85 p-5 shadow-sm shadow-rose-100">
                <h3 className="mb-3 text-lg font-black text-[#33202a]">结果分析：为什么是它</h3>
                <p className="text-base leading-8 text-[#765364]">{analysis}</p>
              </section>

              <section className="rounded-3xl bg-white/85 p-5 shadow-sm shadow-rose-100">
                <h3 className="mb-3 text-lg font-black text-[#33202a]">
                  抵达第一天剧本
                </h3>
                <p className="text-base leading-8 text-[#765364]">
                  {firstDayPlan}
                </p>
              </section>

              <section className="rounded-3xl bg-white/85 p-5 shadow-sm shadow-rose-100">
                <h3 className="mb-3 text-lg font-black text-[#33202a]">生活关键词</h3>
                <div className="flex flex-wrap gap-2">
                  {topCity.keywords.map((keyword) => (
                    <span
                      className="rounded-full bg-[#fff0f6] px-4 py-2 text-sm font-black text-[#d84f86]"
                      key={keyword}
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </section>

              <section className="rounded-3xl bg-white/85 p-5 shadow-sm shadow-rose-100">
                <h3 className="mb-4 text-lg font-black text-[#33202a]">城市评分</h3>
                <div className="grid gap-3">
                  {[
                    ["安全", topCity.safety],
                    ["美食", topCity.food],
                    ["房租", topCity.rent],
                    ["夜生活", topCity.nightlife],
                    ["数字游民", topCity.nomad],
                    ["英语环境", topCity.english],
                    ["天气", topCity.weather],
                  ].map(([name, value]) => (
                    <div
                      className="flex items-center justify-between rounded-2xl bg-[#fff7fb] px-4 py-3 text-sm"
                      key={name}
                    >
                      <span className="font-bold text-[#5d3b49]">{name}</span>
                      <span className="font-black text-[#d84f86]">
                        {ratingLabel(Number(value))}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-3xl bg-white/85 p-5 shadow-sm shadow-rose-100">
                <h3 className="mb-3 text-lg font-black text-[#33202a]">你的 Top 3 城市</h3>
                <div className="grid gap-3">
                  {rankedCities.map((cityItem, index) => (
                    <div
                      className="rounded-3xl bg-[#fff7fb] p-4"
                      key={cityItem.name}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs font-black text-[#d84f86]">
                            TOP {index + 1}
                          </p>
                          <p className="mt-1 text-lg font-black text-[#33202a]">
                            {cityItem.emoji} {cityItem.name}
                          </p>
                        </div>
                        <span className="rounded-full bg-white px-3 py-2 text-sm font-black text-[#d84f86]">
                          {cityItem.match}%
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-[#765364]">
                        {cityItem.reason}，属于{getCityMood(cityItem)}。如果把它当成一段旅居关系，
                        它最吸引你的会是{cityItem.keywords.slice(0, 3).join("、")}。
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-3xl bg-white/85 p-5 shadow-sm shadow-rose-100">
                <h3 className="mb-3 text-lg font-black text-[#33202a]">
                  不适合提醒：先心动，再看现实
                </h3>
                <div className="grid gap-3">
                  {notForNotes.map((note, index) => (
                    <div
                      className="rounded-2xl bg-[#fff7fb] p-4 text-base leading-7 text-[#765364]"
                      key={note}
                    >
                      <span className="mb-1 block text-sm font-black text-[#d84f86]">
                        提醒 {index + 1}
                      </span>
                      {note}
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-3xl bg-white/85 p-5 shadow-sm shadow-rose-100">
                <h3 className="mb-3 text-lg font-black text-[#33202a]">小红书分享文案</h3>
                <p className="rounded-2xl bg-[#fff7fb] p-4 text-base font-semibold leading-7 text-[#765364]">
                  {shareText}
                </p>
                <button
                  className="mt-4 h-12 w-full rounded-full bg-gradient-to-r from-[#ff6fa8] to-[#b99cff] text-base font-black text-white shadow-lg shadow-pink-100 active:scale-[0.98]"
                  onClick={copyShareText}
                  type="button"
                >
                  {copied ? "已复制" : "复制分享文案"}
                </button>
              </section>
            </div>

            <button
              className="mt-6 h-13 w-full rounded-full bg-[#33202a] text-base font-black text-white shadow-lg shadow-rose-100 active:scale-[0.98]"
              onClick={restart}
              type="button"
            >
              重新测试
            </button>
          </section>
        )}
      </div>
    </main>
  );
}
