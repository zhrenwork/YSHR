const projects=[
{type:'security',kind:'安防监控',title:'威海市经济技术开发区天网工程一期、二期',desc:'城市安防监控工程一期及二期项目。',client:'威海市经济技术开发区',provided:true},
{type:'security',kind:'安防监控',title:'威海市水务局四大水库监控',desc:'面向威海市水务局四大水库的监控工程。',client:'威海市水务局',provided:true},
{type:'water',kind:'净水工程',title:'威海经济技术开发区实验小学净水工程',desc:'实验小学校园净水工程，服务校园直饮水需求。',client:'威海经济技术开发区实验小学',provided:true,context:'威海市政府2025年9月1日报道提到该校直饮水系统进教室；报道未确认供应商。',link:'https://www.weihai.gov.cn/art/2025/9/1/art_60619_5761112.html'},
{type:'water',kind:'净水工程',title:'蒿泊中学净水工程',desc:'蒿泊中学校园净水工程，服务师生饮水需求。',client:'蒿泊中学',provided:true,context:'威海新闻2025年1月23日报道提到该校设有学生直饮水机；报道未确认供应商。',link:'https://www.whnews.cn/news/node/2025-01/23/content_7350017.htm'},
{type:'water',kind:'净水工程',title:'皇冠中学净水工程',desc:'皇冠中学校园净水工程。',client:'皇冠中学',provided:true},
{type:'science',kind:'青少年科普',title:'威海市青少年机器人竞赛活动',desc:'团队自2018年起，组织多次威海市青少年机器人竞赛活动。',client:'威海市青少年机器人竞赛活动',date:'2018年至今',provided:true},
{type:'science',kind:'青少年科普',title:'威海市各区县科技节支持活动',desc:'支持各区县开展科技节活动，服务青少年科技实践。',client:'威海市各区县科技节',provided:true},
{type:'government',kind:'政务信息化',title:'威海经济技术开发区政务办公服务',desc:'面向经开区各委办局、镇街和社区的日常办公服务。',client:'威海经济技术开发区委办局、镇街和社区',provided:true},
{type:'av',kind:'音视频工程',title:'威海市水务集团视频会议系统',desc:'为威海市水务集团建设视频会议系统。',client:'威海市水务集团',provided:true},
{type:'av',kind:'音视频工程',title:'皇冠街道办事处视频会议系统',desc:'建设镇街与社区之间的视频会议系统，支持远程会议与交流。',client:'威海市皇冠街道办事处',provided:true},

{type:'lab',date:'2026.09',kind:'实验室设备',title:'威海经济技术开发区实验室设备采购',desc:'教学、实验用桌采购项目。公开合同金额734,889元；项目编号 SDGP371094000202601000190。',buyer:'威海经济技术开发区社会事业局',link:'https://ggzyjy.weihai.cn/jyxx/003002/003002003/20260921/whzc46fc8cfe739e63c52864cd149c6ee897.html'},
{type:'lab',date:'2024.08',kind:'实验室设备',title:'理化实验室及心理教室器材采购',desc:'经开区学校理化实验室与心理教室器材采购，公开合同转载记录金额424,530元。项目编号 SDGP371094000202402000048。',buyer:'威海经济技术开发区社会事业局',source:'采购公告转载',link:'https://www.czhaobiao.com/nav_7950_0_1.html'},
{type:'lab',date:'2022.09',kind:'实验室设备',title:'明湖路学校实验室设备及器材',desc:'学校实验室设备及器材采购。公开合同金额757,149元，约定验收合格后3年质保。',buyer:'威海市环翠区教育和体育局',link:'https://zfcgcms.ggzyjy.weihai.cn/u/cms/www/202209/%E5%90%88%E5%90%8C%E5%85%AC%E5%91%8A%28128%29.pdf'},
{type:'room',date:'2022.08',kind:'功能室建设',title:'新建学校功能室建设设备',desc:'公开合同金额3,112,727元。合同清单涉及五洲中学、西苑学校生物解剖实验室，以及生物观察、合唱音乐、综合美术、心理健康等功能空间配置，约定3年质保。',buyer:'威海市教育局经济技术开发区分局',link:'https://zfcgcms.ggzyjy.weihai.cn/u/cms/www/202208/%E5%90%88%E5%90%8C%E5%85%AC%E5%91%8A%28191%29.pdf'},
{type:'it',date:'2022.07',kind:'信息化设备',title:'高技术产业开发区信息化设备采购',desc:'学校信息化设备采购，公开合同金额1,112,040元。',buyer:'威海市教育局高技术产业开发区分局',link:'https://zfcgcms.ggzyjy.weihai.cn/u/cms/www/202207/%E5%90%88%E5%90%8C%E5%85%AC%E5%91%8A%28174%29.pdf'},
{type:'room',date:'2021.12',kind:'功能室建设',title:'功能室器材建设',desc:'功能室器材采购项目，公开合同金额681,455元，并包含售后约定。',buyer:'威海市教育局经济技术开发区分局',link:'https://zfcgcms.ggzyjy.weihai.cn/u/cms/www/202112/%E5%90%88%E5%90%8C%E5%85%AC%E5%91%8A%28214%29.pdf'},
{type:'lab',date:'2021.08',kind:'实验室设备',title:'威海经区实验室更新改造',desc:'公开合同金额1,339,680元，涵盖实验室设备更新、交付与验收，约定3年质保。项目编号 SDGP371098202102000040。',buyer:'威海市教育局经济技术开发区分局',link:'https://zfcgcms.ggzyjy.weihai.cn/u/cms/www/202108/%E5%90%88%E5%90%8C%E5%85%AC%E5%91%8A%2865%29.pdf'},
{type:'room',date:'2020.07',kind:'功能室建设',title:'悦海小学功能室建设',desc:'公开企业项目数据库列有该校2020年7月28日功能室建设项目。',buyer:'威海经济技术开发区教育体育处',source:'企业项目数据库',link:'https://www.cbi360.net/hhb/sg_1920799/zb_10178824.html'},
{type:'room',date:'2020.07',kind:'功能室建设',title:'海南路小学功能室建设',desc:'公开企业项目数据库列有该校2020年7月24日功能室建设项目。',buyer:'威海经济技术开发区教育体育处',source:'企业项目数据库',link:'https://www.cbi360.net/hhb/sg_1920799/zb_10177854.html'}
];
const services={
lab:{title:'实验室建设',desc:'面向教育机构的实验室空间与设备建设需求，业务内容包括实验台、教学实验用桌和实验仪器等配置。',extra:'相关公开项目：2026年威海经区实验室设备采购；2022年明湖路学校实验室设备及器材。',filter:'lab'},
room:{title:'教学功能室',desc:'围绕学校不同学科及实践教学的需求，提供功能室建设相关设备和器材。',extra:'相关公开项目：新建学校功能室建设设备、功能室器材建设。',filter:'room'},
it:{title:'教育信息化',desc:'面向学校计算机及信息化设备采购需要，结合相关技术服务支持教学应用。',extra:'相关公开项目：2022年威海高技术产业开发区信息化设备采购。',filter:'it'},
engineering:{title:'信息技术工程',desc:'公开工商信息所列经营范围包括计算机网络工程及智能监控工程施工、人工智能和信息技术咨询、网络工程技术咨询、软件开发。',extra:'具体实施方案与设备清单请与企业沟通确认。',link:'https://www.cbi360.net/hhb/sg_1920799/'},
security:{title:'安防监控',desc:'面向城市公共安全和水务场景的监控工程建设。',extra:'企业提供的代表性案例：威海经济技术开发区天网工程一期、二期；威海市水务局四大水库监控。',filter:'security'},
water:{title:'净水工程',desc:'面向校园饮水需求开展净水相关工程建设。',extra:'企业提供的代表性案例：经区实验小学、蒿泊中学、皇冠中学净水工程。',filter:'water'},
av:{title:'音视频工程',desc:'面向政务机构及公共服务单位的视频会议系统建设，支持跨部门及基层单位间的远程沟通。',extra:'企业提供的代表性案例：威海市水务集团视频会议系统；皇冠街道办事处镇街与社区之间的视频会议系统。',filter:'av'},
science:{title:'青少年科普',desc:'团队自2018年起组织多次威海市青少年机器人竞赛，支持威海市各区县科技节活动。',extra:'相关活动为企业口述资料，活动照片及具体届次可后续补充。',filter:'science'},
government:{title:'政务信息化',desc:'面向威海经济技术开发区各委办局、镇街及社区提供日常办公服务。',extra:'视频会议系统相关项目可同时在音视频工程业务中查看。',filter:'government'}
};
