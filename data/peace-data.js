/* =====================================================================
   PEACE Study — site data
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to:
     • add / update a participating country or coordinator  → sites
     • move a country between cultural blocks               → groups
     • publish enrollment numbers                           → groups[].n
     • add a study log entry                                → timeline
   Every entry has English (_en) and Traditional Chinese (_zh) fields.
   ===================================================================== */

window.PEACE_DATA = {

  /* Date shown as "Last updated" on the Data Hub and footer (YYYY-MM-DD) */
  updated: '2026-12-15',

  /* ---------------------------------------------------------------
     Country names (ISO 3166-1 alpha-2 codes, used for flags too)
     --------------------------------------------------------------- */
  countries: {
    tw: { en: 'Taiwan',         zh: '台灣' },
    kr: { en: 'South Korea',    zh: '南韓' },
    jp: { en: 'Japan',          zh: '日本' },
    sa: { en: 'Saudi Arabia',   zh: '沙烏地阿拉伯' },
    jo: { en: 'Jordan',         zh: '約旦' },
    gb: { en: 'United Kingdom', zh: '英國' },
    us: { en: 'United States',  zh: '美國' },
    au: { en: 'Australia',      zh: '澳洲' },
    ca: { en: 'Canada',         zh: '加拿大' },
    my: { en: 'Malaysia',       zh: '馬來西亞' },
    ch: { en: 'Switzerland',    zh: '瑞士' },
    de: { en: 'Germany',        zh: '德國' },
    hu: { en: 'Hungary',        zh: '匈牙利' },
    sg: { en: 'Singapore',      zh: '新加坡' },
    th: { en: 'Thailand',       zh: '泰國' }
  },

  /* ---------------------------------------------------------------
     Cultural blocks
       countries : countries planned for this block
       target    : minimum valid responses
       n         : valid responses so far — leave null to keep counts
                   hidden (bar shows "counts released after Phase 2").
                   Only block-level totals are ever shown publicly.
     --------------------------------------------------------------- */
  groups: [
    { id: 'A', name_en: 'Confucian',       name_zh: '儒家文化圈', countries: ['tw', 'kr', 'jp'],       target: 300, n: null },
    { id: 'B', name_en: 'Middle Eastern',  name_zh: '中東文化圈', countries: ['sa', 'jo'],             target: 300, n: null },
    { id: 'C', name_en: 'Western Control', name_zh: '西方對照組', countries: ['gb', 'us', 'au', 'ca'], target: 300, n: null },
    { id: 'D', name_en: 'Continental European', name_zh: '歐陸文化圈', countries: ['ch', 'de', 'hu'],   target: 300, n: null },
    { id: 'E', name_en: 'Southeast Asian',  name_zh: '東南亞文化圈', countries: ['my', 'sg', 'th'],     target: 300, n: null }
  ],

  /* ---------------------------------------------------------------
     Participating sites (one entry per lead person)
       role   : 'pi' (Co-Principal Investigator) | 'nc' (National Coordinator)
       Countries in a group with no entry here are listed on the
       Consortium page as open for a national coordinator.
       A country that is not listed in any group above appears under
       "Additional partner sites" on the Data Hub.
     --------------------------------------------------------------- */
  sites: [
    {
      country: 'tw', role: 'pi',
      name: 'Yu-Tung Chang, PhD',
      position_en: '', position_zh: '',
      dept_en: 'College of Health Technology', dept_zh: '健康科技學院',
      inst_en: 'National Taipei University of Nursing and Health Sciences', inst_zh: '國立臺北護理健康大學'
    },
    {
      country: 'tw', role: 'nc',
      name: 'Dr. Chen-Ling Tang',
      position_en: 'Attending Surgeon, Trauma and Surgical Critical Care', position_zh: '外傷及重症外科主治醫師',
      dept_en: 'Kaohsiung Medical University Hospital', dept_zh: '高雄醫學大學附設中和紀念醫院',
      inst_en: 'Kaohsiung Medical University', inst_zh: '高雄醫學大學'
    },
    {
      country: 'sa', role: 'pi',
      name: 'Prof. Brett Williams, PhD, FACP',
      position_en: '', position_zh: '',
      dept_en: 'Department of Emergency Medical Care', dept_zh: '緊急醫療救護學系',
      inst_en: 'Imam Abdulrahman Bin Faisal University', inst_zh: '伊瑪目阿卜杜勒拉曼·本·費薩爾大學'
    },
    {
      country: 'au', role: 'nc',
      name: 'Kylie Kendrick',
      position_en: 'Registered Paramedic | Senior Lecturer in Paramedicine', position_zh: '註冊急救員 | 急救醫學資深講師',
      dept_en: 'School of Nursing, Midwifery and Paramedicine', dept_zh: '護理、助產與急救醫學學院',
      inst_en: 'Australian Catholic University', inst_zh: '澳洲天主教大學'
    },
    {
      country: 'jo', role: 'nc',
      name: 'Dr. Alaa Oteir, PhD',
      position_en: 'Associate Professor & Head of Allied Medical Sciences', position_zh: '副教授暨醫療輔助科學學系主任',
      dept_en: 'Faculty of Applied Medical Sciences', dept_zh: '應用醫療科學學院',
      inst_en: 'Jordan University of Science and Technology', inst_zh: '約旦科技大學'
    },
    {
      country: 'my', role: 'nc',
      name: 'Dr. Sarah Shaikh Abdul Karim, M.Med',
      position_en: 'Specialist, Emergency Medicine', position_zh: '急診醫學專科醫師',
      dept_en: 'Faculty of Medicine', dept_zh: '醫學院',
      inst_en: 'Management and Science University (MSU)', inst_zh: '管理與科學大學（MSU）'
    },
    {
      country: 'ch', role: 'nc',
      name: 'Sascha Janssen, MLS, MSc',
      position_en: 'Head of Emergency Medical Services', position_zh: '救護部門總負責人',
      dept_en: 'Rettungsdienst (Ambulance Service)', dept_zh: '救護部門（Rettungsdienst）',
      inst_en: 'Spital Thurgau AG', inst_zh: '圖爾高州立醫院集團（Spital Thurgau AG）'
    },
    {
      country: 'ch', role: 'nc',
      name: 'Dr. Philipp Dahlmann',
      position_en: '', position_zh: '',
      dept_en: '', dept_zh: '',
      inst_en: 'Deggendorf Institute of Technology (TH Deggendorf)', inst_zh: '德根多夫應用科技大學（TH Deggendorf）'
    },
    {
      country: 'sa', role: 'nc',
      name: 'Dr. Talal Alshammari',
      position_en: '', position_zh: '',
      dept_en: '', dept_zh: '',
      inst_en: 'Imam Abdulrahman Bin Faisal University', inst_zh: '伊瑪目阿卜杜勒拉曼·本·費薩爾大學'
    },
    {
      country: 'au', role: 'nc',
      name: 'Assoc. Prof. Linda Ross',
      position_en: 'Associate Professor', position_zh: '副教授',
      dept_en: '', dept_zh: '',
      inst_en: 'Australian Catholic University', inst_zh: '澳洲天主教大學'
    },
    {
      country: 'us', role: 'nc',
      name: 'Prof. Justin Hunter',
      position_en: 'Professor', position_zh: '教授',
      dept_en: '', dept_zh: '',
      inst_en: 'Oklahoma State University', inst_zh: '奧克拉荷馬州立大學'
    },
    {
      country: 'jp', role: 'nc',
      name: 'Prof. Hideharu Tanaka',
      position_en: 'Professor', position_zh: '教授',
      dept_en: '', dept_zh: '',
      inst_en: 'Kokushikan University', inst_zh: '國士館大學'
    },
    {
      country: 'kr', role: 'nc',
      name: 'Prof. Sungwoo Moon',
      position_en: 'Professor', position_zh: '教授',
      dept_en: 'Department of Emergency Medicine', dept_zh: '急診醫學科',
      inst_en: 'Korea University Ansan Hospital', inst_zh: '高麗大學安山醫院'
    },
    {
      country: 'sg', role: 'nc',
      name: 'Dr. Gayathri Devi Nadarajan',
      position_en: 'Senior Consultant, Emergency Medicine', position_zh: '急診醫學資深主治醫師',
      dept_en: 'Singapore General Hospital', dept_zh: '新加坡中央醫院',
      inst_en: 'Duke-NUS Medical School', inst_zh: '杜克－新加坡國立大學醫學院'
    },
    {
      country: 'th', role: 'nc',
      name: 'Dr. Chunlanee Sangketchon',
      position_en: '', position_zh: '',
      dept_en: '', dept_zh: '',
      inst_en: 'Navamindradhiraj University', inst_zh: '納瓦明達提拉大學（Navamindradhiraj University）'
    },
    {
      country: 'de', role: 'nc',
      name: 'Prof. Patrick Ristau',
      position_en: 'Professor', position_zh: '教授',
      dept_en: '', dept_zh: '',
      inst_en: 'Deggendorf Institute of Technology (TH Deggendorf)', inst_zh: '德根多夫應用科技大學（TH Deggendorf）'
    },
    {
      country: 'hu', role: 'nc',
      name: 'Dr. Attila Pandur',
      position_en: '', position_zh: '',
      dept_en: '', dept_zh: '',
      inst_en: 'University of Pécs', inst_zh: '佩奇大學'
    }
  ],

  /* ---------------------------------------------------------------
     Study log — newest first is NOT required, the page sorts by date.
       date : 'YYYY', 'YYYY-MM' or 'YYYY-MM-DD'
       type : 'ethics' | 'site' | 'consortium' | 'language' | 'recruitment' |
              'presentation' | 'publication'
       link : optional URL
     --------------------------------------------------------------- */
  timeline: [
    {
      date: '2026', type: 'ethics',
      text_en: 'Study protocol approved by the Institutional Review Board (ECKIRB1150308).',
      text_zh: '研究計畫通過人體研究倫理審查委員會核准（ECKIRB1150308）。'
    },
    {
      date: '2026', type: 'language',
      text_en: 'Survey available in five languages: English, Chinese, Japanese, Korean and Arabic.',
      text_zh: '問卷提供英文、中文、日文、韓文、阿拉伯文五種語言版本。'
    },
    {
      date: '2026-10-30', type: 'site',
      text_en: 'Switzerland joins the consortium — Sascha Janssen (Spital Thurgau AG) appointed National Coordinator.',
      text_zh: '瑞士加入研究聯盟，由 Sascha Janssen（Spital Thurgau AG）擔任國家協調人。'
    },
    {
      date: '2026-12-11', type: 'site',
      text_en: 'Consortium expands to 13 countries — new national coordinators join from Saudi Arabia, Switzerland, Australia, the United States, Japan, South Korea, Singapore, Thailand, Germany and Hungary.',
      text_zh: '研究聯盟擴展至 13 國：沙烏地阿拉伯、瑞士、澳洲、美國、日本、南韓、新加坡、泰國、德國、匈牙利新增國家協調人。'
    },
    {
      date: '2026-12-12', type: 'site',
      text_en: 'Dr Chen-Ling Tang (Kaohsiung Medical University) joins as National Coordinator for Taiwan.',
      text_zh: '高雄醫學大學唐貞綾醫師加入，擔任台灣國家協調人。'
    },
    {
      date: '2026-12-14', type: 'consortium',
      text_en: 'National coordinators invited to the consortium kick-off meeting; availability poll opened.',
      text_zh: '邀請各國協調人參加研究聯盟啟動會議，並開放時間調查。'
    },
    {
      date: '2026-12-15', type: 'consortium',
      text_en: 'Sites organised into five cultural blocks, adding D (Continental European) and E (Southeast Asian); global recruitment target set at 1,500+.',
      text_zh: '參與國家重新歸為五大文化區塊，新增 D（歐陸文化圈）與 E（東南亞文化圈）；全球收案目標調整為 1,500 份以上。'
    },
    {
      date: '2026-12-15', type: 'language',
      text_en: 'Online survey updated for all 13 countries; German, Hungarian and Thai draft translations prepared for review by national coordinators.',
      text_zh: '線上問卷更新為 13 國版本；德文、匈牙利文、泰文翻譯初稿完成，待各國協調人審閱。'
    }
  ]
};
