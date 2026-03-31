/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Brain, 
  Users, 
  Copy, 
  RefreshCw, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  AlertCircle
} from 'lucide-react';

// --- Types ---
type CardType = '行动卡' | '共鸣卡' | '社交卡';
type ColorTheme = 'orange' | 'blue' | 'green' | 'purple';

interface Card {
  id: number;
  type: CardType;
  title: string;
  content: string;
  group_action_text: string;
  color_theme: ColorTheme;
}

// --- Card Pool Data (Built-in) ---
const CARD_POOL: Card[] = [
  // 行动卡 (18)
  { id: 1, type: '行动卡', title: '深蹲觉醒', content: '原地完成 10 个深蹲，感受血液涌向大脑的瞬间。', group_action_text: '在群里发个“深蹲完成”，唤醒大家！', color_theme: 'orange' },
  { id: 2, type: '行动卡', title: '指尖律动', content: '双手快速交替点指 30 秒，激活你的运动皮层。', group_action_text: '发个“指尖起舞”，看看谁的手速最快。', color_theme: 'orange' },
  { id: 3, type: '行动卡', title: '单脚平衡', content: '闭眼单脚站立 20 秒，挑战你的小脑平衡力。', group_action_text: '在群里分享你坚持了多少秒。', color_theme: 'orange' },
  { id: 4, type: '行动卡', title: '扩胸深呼吸', content: '用力扩胸并深呼吸 5 次，为大脑输送充足氧气。', group_action_text: '发个“氧气满满”，带大家一起呼吸。', color_theme: 'orange' },
  { id: 5, type: '行动卡', title: '颈部拉伸', content: '缓慢旋转颈部左右各 3 圈，释放久坐压力。', group_action_text: '发个“脖子舒服了”，提醒群友动动脖子。', color_theme: 'orange' },
  { id: 6, type: '行动卡', title: '原地慢跑', content: '原地小跑 1 分钟，让心率微微提升。', group_action_text: '发个“心跳加速”，感受多巴胺的释放。', color_theme: 'orange' },
  { id: 7, type: '行动卡', title: '高抬腿挑战', content: '尽力完成 15 个高抬腿，激活全身能量。', group_action_text: '发个“能量爆发”，给群里加点火。', color_theme: 'orange' },
  { id: 8, type: '行动卡', title: '开合跳节奏', content: '连续做 10 个开合跳，找回身体的节奏感。', group_action_text: '发个“跳动起来”，带动群氛围。', color_theme: 'orange' },
  { id: 9, type: '行动卡', title: '眼球操', content: '上下左右转动眼球 10 次，缓解视觉疲劳。', group_action_text: '发个“眼神犀利”，保护好大家的眼睛。', color_theme: 'orange' },
  { id: 10, type: '行动卡', title: '站立办公', content: '接下来的 10 分钟，尝试站着阅读或工作。', group_action_text: '发个“站立派”，看看有多少同类。', color_theme: 'orange' },
  { id: 11, type: '行动卡', title: '水分补充', content: '现在去喝一杯温水，大脑 80% 都是水。', group_action_text: '发个“干杯大脑”，提醒大家补水。', color_theme: 'orange' },
  { id: 12, type: '行动卡', title: '微笑练习', content: '对着镜子或屏幕微笑 10 秒，欺骗大脑产生快乐。', group_action_text: '发个“嘴角上扬”，传递一份好心情。', color_theme: 'orange' },
  { id: 13, type: '行动卡', title: '手指拉伸', content: '反向拉伸每一根手指，释放打字带来的紧绷。', group_action_text: '发个“手部放松”，键盘侠也要休息。', color_theme: 'orange' },
  { id: 14, type: '行动卡', title: '原地踏步', content: '有力地原地踏步 30 次，感受脚掌落地的力量。', group_action_text: '发个“脚踏实地”，开启专注时刻。', color_theme: 'orange' },
  { id: 15, type: '行动卡', title: '腰部扭转', content: '左右扭转腰部各 5 次，激活核心肌群。', group_action_text: '发个“扭一扭”，告别僵硬。', color_theme: 'orange' },
  { id: 16, type: '行动卡', title: '耸肩放松', content: '用力耸肩再瞬间放下，重复 5 次，卸下重担。', group_action_text: '发个“肩膀轻了”，释放压力。', color_theme: 'orange' },
  { id: 17, type: '行动卡', title: '拍手律动', content: '有节奏地拍手 20 次，通过触觉刺激大脑。', group_action_text: '发个“啪啪啪”，给共读群鼓个掌。', color_theme: 'orange' },
  { id: 18, type: '行动卡', title: '远眺 30 秒', content: '望向窗外最远的地方，让睫状肌得到休息。', group_action_text: '发个“远方有光”，让眼睛透透气。', color_theme: 'orange' },

  // 共鸣卡 (10)
  { id: 19, type: '共鸣卡', title: '压力阀门', content: '运动不是为了练出肌肉，而是为了给大脑减压。', group_action_text: '分享一句你最喜欢的《运动改造大脑》金句。', color_theme: 'blue' },
  { id: 20, type: '共鸣卡', title: 'BDNF 奇迹', content: '运动能产生脑源神经营养因子，它是大脑的“化肥”。', group_action_text: '发个“给大脑施肥”，今天你运动了吗？', color_theme: 'blue' },
  { id: 21, type: '共鸣卡', title: '专注力开关', content: '运动后的 2 小时是学习的黄金时间，效率翻倍。', group_action_text: '分享你运动后效率最高的一次经历。', color_theme: 'blue' },
  { id: 22, type: '共鸣卡', title: '情绪稳定器', content: '跑掉坏心情：有氧运动是天然的抗抑郁药。', group_action_text: '发个“运动治愈”，给不开心的人一个拥抱。', color_theme: 'blue' },
  { id: 23, type: '共鸣卡', title: '神经元连接', content: '每一次跳动，都在大脑中建立新的神经通路。', group_action_text: '发个“连接未来”，感受大脑的进化。', color_theme: 'blue' },
  { id: 24, type: '共鸣卡', title: '抗衰老秘籍', content: '运动是唯一能逆转大脑生理年龄的方法。', group_action_text: '发个“大脑逆生长”，我们要一直年轻下去。', color_theme: 'blue' },
  { id: 25, type: '共鸣卡', title: '创造力爆发', content: '散步时的思维活跃度比坐着时高出 60%。', group_action_text: '分享一个你在走路时想到的好点子。', color_theme: 'blue' },
  { id: 26, type: '共鸣卡', title: '自控力基石', content: '运动能增强前额叶皮层，让你更有意志力。', group_action_text: '发个“意志力+1”，今天也要自律。', color_theme: 'blue' },
  { id: 27, type: '共鸣卡', title: '睡眠加速器', content: '白天的适度运动，是夜晚深度睡眠的入场券。', group_action_text: '祝群友今晚都有个好梦，发个“晚安预告”。', color_theme: 'blue' },
  { id: 28, type: '共鸣卡', title: '学习的准备', content: '运动让大脑处于最佳状态，随时准备吸收新知。', group_action_text: '发个“准备好学习了”，开启共读时光。', color_theme: 'blue' },

  // 社交卡 (8)
  { id: 29, type: '社交卡', title: '寻找运动搭子', content: '在群里喊一声，看看谁和你离得最近，约个云运动。', group_action_text: '发个“坐标+运动项目”，寻找同频人。', color_theme: 'green' },
  { id: 30, type: '社交卡', title: '装备秀场', content: '拍一张你现在的运动鞋或运动装备发到群里。', group_action_text: '发图并配文“工欲善其事，必先利其器”。', color_theme: 'green' },
  { id: 31, type: '社交卡', title: '立个 Flag', content: '在群里公开你本周的运动目标，让大家监督。', group_action_text: '发个“本周目标：XXX”，不完成发红包（开玩笑）。', color_theme: 'green' },
  { id: 32, type: '社交卡', title: '运动歌单分享', content: '分享一首你运动时最爱听的歌，给群友种草。', group_action_text: '发个歌名或截图，分享你的运动 BGM。', color_theme: 'green' },
  { id: 33, type: '社交卡', title: '点名互动', content: '艾特群里的一位好友，问问他今天动了没。', group_action_text: '@某某某，今天的大脑改造计划执行了吗？', color_theme: 'green' },
  { id: 34, type: '社交卡', title: '运动冷知识', content: '分享一个你刚学到的关于运动与大脑的小知识。', group_action_text: '发个“你知道吗？”，开启科普时刻。', color_theme: 'green' },
  { id: 35, type: '社交卡', title: '真心话大冒险', content: '诚实交代：你上一次大汗淋漓是什么时候？', group_action_text: '在群里诚实回答，不许撒谎哦。', color_theme: 'green' },
  { id: 36, type: '社交卡', title: '群组接龙', content: '发起一个“运动打卡接龙”，看看今天谁是第一名。', group_action_text: '发起接龙，让群里热闹起来！', color_theme: 'green' },
];

// --- Components ---

const BackgroundPattern = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none opacity-10">
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </pattern>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
      <circle cx="20%" cy="30%" r="300" fill="url(#glow)" className="text-orange-400" />
      <circle cx="80%" cy="70%" r="400" fill="url(#glow)" className="text-blue-400" />
    </svg>
  </div>
);

const CardIcon = ({ type }: { type: CardType }) => {
  switch (type) {
    case '行动卡': return <Zap className="w-6 h-6" />;
    case '共鸣卡': return <Brain className="w-6 h-6" />;
    case '社交卡': return <Users className="w-6 h-6" />;
  }
};

const getThemeClasses = (theme: ColorTheme) => {
  switch (theme) {
    case 'orange': return 'bg-orange-50 border-orange-200 text-orange-600 shadow-orange-100';
    case 'blue': return 'bg-blue-50 border-blue-200 text-blue-600 shadow-blue-100';
    case 'green': return 'bg-emerald-50 border-emerald-200 text-emerald-600 shadow-emerald-100';
    case 'purple': return 'bg-purple-50 border-purple-200 text-purple-600 shadow-purple-100';
  }
};

const getThemeAccent = (theme: ColorTheme) => {
  switch (theme) {
    case 'orange': return 'bg-orange-500';
    case 'blue': return 'bg-blue-500';
    case 'green': return 'bg-emerald-500';
    case 'purple': return 'bg-purple-500';
  }
};

export default function App() {
  const [view, setView] = useState<'home' | 'drawing' | 'result'>('home');
  const [currentCard, setCurrentCard] = useState<Card | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [showQR, setShowQR] = useState(false);
  const [linkCopyStatus, setLinkCopyStatus] = useState(false);

  // Use dynamic origin for QR and sharing to ensure it works in any environment
  const appUrl = window.location.origin + window.location.pathname;

  const handleStartDraw = () => {
    setView('drawing');
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * CARD_POOL.length);
      setCurrentCard(CARD_POOL[randomIndex]);
      setView('result');
    }, 1200);
  };

  const copyToClipboard = async (text: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        textArea.style.top = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        return successful;
      }
    } catch (err) {
      console.error('Copy failed:', err);
      return false;
    }
  };

  const handleCopyCard = async () => {
    if (!currentCard) return;
    const textToCopy = `【《运动改造大脑》抽卡】\n我抽到了：${currentCard.title}\n${currentCard.content}\n${currentCard.group_action_text}`;
    const success = await copyToClipboard(textToCopy);
    if (success) {
      setCopyStatus('success');
    } else {
      setCopyStatus('error');
    }
    setTimeout(() => setCopyStatus('idle'), 3000);
  };

  const handleCopyLink = async () => {
    const success = await copyToClipboard(appUrl);
    if (success) {
      setLinkCopyStatus(true);
      setTimeout(() => setLinkCopyStatus(false), 2000);
    } else {
      alert('复制失败，请手动复制浏览器地址栏链接');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-orange-100 flex flex-col items-center justify-center p-4 md:p-6 relative overflow-hidden">
      <BackgroundPattern />

      <AnimatePresence mode="wait">
        {view === 'home' && (
          <motion.div 
            key="home"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-md text-center space-y-8 py-10"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-[2rem] shadow-2xl shadow-blue-100 mb-4">
                <Brain className="w-12 h-12 text-blue-500" />
              </div>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight text-slate-800 leading-tight">
                《运动改造大脑》<br />
                <span className="text-blue-600">共读互动抽卡</span>
              </h1>
              <p className="text-slate-500 text-lg md:text-xl px-4">
                抽一张卡，让身体动一下<br />
                让大脑热一下，让群里火一下
              </p>
            </div>

            <div className="flex flex-col gap-4 px-2">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-orange-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <button 
                  onClick={handleStartDraw}
                  className="relative w-full py-6 bg-slate-900 text-white rounded-2xl font-bold text-2xl shadow-2xl active:scale-[0.98] transition-transform flex items-center justify-center gap-3 touch-manipulation"
                >
                  开始抽卡 <ArrowRight className="w-7 h-7" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={handleCopyLink}
                  className="py-4 bg-white text-slate-600 rounded-2xl font-bold text-base border-2 border-slate-100 shadow-sm active:scale-95 transition-all flex items-center justify-center gap-2 touch-manipulation"
                >
                  {linkCopyStatus ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" /> 已复制
                    </>
                  ) : (
                    <>
                      <Copy className="w-5 h-5" /> 复制链接
                    </>
                  )}
                </button>
                <button 
                  onClick={() => setShowQR(!showQR)}
                  className="py-4 bg-white text-slate-600 rounded-2xl font-bold text-base border-2 border-slate-100 shadow-sm active:scale-95 transition-all flex items-center justify-center gap-2 touch-manipulation"
                >
                  <RefreshCw className={`w-5 h-5 ${showQR ? 'rotate-180' : ''} transition-transform`} /> {showQR ? '隐藏二维码' : '手机扫码'}
                </button>
              </div>

              {showQR && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className="bg-white p-6 rounded-3xl border-2 border-slate-50 shadow-xl flex flex-col items-center gap-3"
                >
                  <div className="bg-slate-50 p-2 rounded-xl">
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(appUrl)}`} 
                      alt="QR Code"
                      className="w-40 h-40"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <p className="text-xs text-slate-400 font-bold tracking-widest uppercase">扫码分享，同步开启大脑改造</p>
                </motion.div>
              )}
            </div>

            <p className="text-slate-400 text-sm font-medium italic">
              “今天抽到什么，就把它带回群里。”
            </p>
          </motion.div>
        )}

        {view === 'drawing' && (
          <motion.div 
            key="drawing"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex flex-col items-center space-y-10"
          >
            <div className="relative w-56 h-80">
              <motion.div 
                animate={{ 
                  rotateY: [0, 180, 360, 540, 720],
                  scale: [1, 1.1, 1],
                  y: [0, -30, 0]
                }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                className="w-full h-full bg-gradient-to-br from-blue-500 to-indigo-600 rounded-[2.5rem] shadow-2xl flex items-center justify-center border-8 border-white/20"
              >
                <Sparkles className="w-20 h-20 text-white/50 animate-pulse" />
              </motion.div>
              <motion.div 
                animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="absolute inset-0 border-4 border-blue-400 rounded-[2.5rem]"
              />
            </div>
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-black text-slate-800 tracking-tight">正在激活神经元...</h2>
              <div className="flex justify-center gap-2">
                {[0, 1, 2].map(i => (
                  <motion.div 
                    key={i}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 0.6, delay: i * 0.2, repeat: Infinity }}
                    className="w-3 h-3 bg-blue-500 rounded-full"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {view === 'result' && currentCard && (
          <motion.div 
            key="result"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md space-y-8"
          >
            <div className={`relative bg-white rounded-[2.5rem] p-10 shadow-2xl border-4 ${getThemeClasses(currentCard.color_theme)} overflow-hidden`}>
              <div className="absolute top-0 right-0 p-6 opacity-10">
                <CardIcon type={currentCard.type} />
              </div>
              <div className={`absolute -bottom-16 -left-16 w-48 h-48 rounded-full opacity-10 ${getThemeAccent(currentCard.color_theme)}`} />

              <div className="space-y-8 relative z-10">
                <div className="flex items-center gap-3">
                  <span className={`px-4 py-1.5 rounded-full text-sm font-black uppercase tracking-widest ${getThemeAccent(currentCard.color_theme)} text-white shadow-lg`}>
                    {currentCard.type}
                  </span>
                  <div className="h-0.5 flex-1 bg-slate-100" />
                </div>

                <div className="space-y-4">
                  <h3 className="text-3xl font-black text-slate-800 leading-tight tracking-tight">
                    {currentCard.title}
                  </h3>
                  <p className="text-slate-600 text-xl leading-relaxed font-bold">
                    {currentCard.content}
                  </p>
                </div>

                <div className="bg-white/60 backdrop-blur-md rounded-3xl p-6 border-2 border-white shadow-inner">
                  <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                    <Users className="w-4 h-4" /> 回群互动提示
                  </p>
                  <p className="text-slate-800 text-lg italic font-medium leading-relaxed">
                    “{currentCard.group_action_text}”
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <button 
                onClick={handleCopyCard}
                className="w-full py-6 bg-slate-900 text-white rounded-[2rem] font-black text-xl shadow-2xl active:scale-[0.98] transition-all flex items-center justify-center gap-3 relative overflow-hidden touch-manipulation"
              >
                {copyStatus === 'success' ? (
                  <>
                    <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                    已复制，快去粘贴吧！
                  </>
                ) : copyStatus === 'error' ? (
                  <>
                    <AlertCircle className="w-6 h-6 text-rose-400" />
                    复制失败，请长按手动复制
                  </>
                ) : (
                  <>
                    <Copy className="w-6 h-6" />
                    复制打卡文案
                  </>
                )}
                
                {copyStatus === 'success' && (
                  <motion.div 
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 bg-white/10"
                  />
                )}
              </button>

              <button 
                onClick={handleStartDraw}
                className="w-full py-5 bg-white text-slate-600 rounded-[2rem] font-black text-lg border-2 border-slate-100 shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-3 touch-manipulation"
              >
                <RefreshCw className="w-5 h-5" />
                重新抽一张
              </button>
            </div>

            <div className="text-center">
              <button 
                onClick={() => setView('home')}
                className="text-slate-400 font-bold text-sm underline underline-offset-8 decoration-slate-200 hover:text-slate-600 transition-colors"
              >
                返回首页
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="fixed bottom-6 text-slate-300 text-[10px] font-black tracking-[0.3em] uppercase pointer-events-none">
        Spark Brain Club • 运动改造大脑
      </footer>
    </div>
  );
}
