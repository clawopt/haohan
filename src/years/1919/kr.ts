import type { HistoryEvent } from '../../data'
import { createRecorder, monthOnlyNote, secondaryNote } from '../factory'

const record = createRecorder(1919, 'korea')

export const krSources1919 = {
  krSamil: { name: '韩国国家记录院 · 三一运动', url: 'https://www.archives.go.kr/' },
  krProvisional: { name: '韩国学中央研究院 · 大韩民国临时政府', url: 'https://www.aks.ac.kr/' },
  krEconomy: { name: '韩国学中央研究院 · 日据殖民地经济政策', url: 'https://www.aks.ac.kr/' },
}

export const krEvents1919: HistoryEvent[] = [
  record('samil-movement', 3, '社会', '三一运动爆发，和平示威席卷全岛', '以独立宣言和万岁示威反抗殖民统治。',
    '3月1日，趁废帝李熙国葬期间民众聚集汉城，天道教、基督教、佛教三十三人民族代表在泰和餐馆签署《独立宣言书》并宣布朝鲜独立，塔洞公园数万学生市民高呼“大韩独立万岁”，示威随即蔓延至全国二百余府郡，参加者以百万计，妇女、学生、农民和教徒和平请愿。日本总督府以军队和警察血腥镇压，据估计死亡数千人、受伤数万人，三一运动虽被扑灭，却迫使殖民统治从武断政治转向“文化政治”，也成为朝鲜民族独立的精神原点。',
    'krSamil', secondaryNote, { day: 1, location: '朝鲜 · 汉城塔洞公园', featured: true }),
  record('provisional-government-shanghai', 4, '政治', '大韩民国临时政府在上海成立', '海外独立运动建立统一的共和政权雏形。',
    '4月11日，流亡中国上海的韩人独立运动各派在法租界召开会议，成立大韩民国临时政府，颁布《临时宪章》、选举李承晚为执政官总裁，以共和制取代君主制国号，成为三一运动后海外独立力量的统合中枢。临时政府在此后二十余年间辗转中国多个城市，领导独立宣言、外交请愿和武装斗争，1945年光复后其法统被韩国宪法序言承认为建国渊源。',
    'krProvisional', secondaryNote, { day: 11, location: '中国 · 上海法租界' }),
  record('cultural-policy-economic-shift', 8, '经济', '“文化政治”下殖民经济策略调整', '镇压之后以怀柔包装掠夺，产业管制继续深化。',
    '三一运动迫使日本撤换总督长谷川好道、改派文官总督斋藤实，标榜“文化政治”，放松部分言论结社限制、允许朝鲜人办报和入学，同时在经济上继续推行米谷增产、公司许可和金融组合控制，把产业投资集中于日本人主导的纺织、面粉和矿业。怀柔策略意在分化民族运动上层，而土地兼并、米粮外运和差别待遇并未改变，殖民经济的依附结构在“文明统治”的包装下进一步固化。',
    'krEconomy', monthOnlyNote, { location: '朝鲜 · 汉城' }),
]
