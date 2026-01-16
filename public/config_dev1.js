var MINEDATA_CONF = {
  //孙涛服务
  // PRIORITYURL: 'http://172.21.22.25:7001/',
  PRIORITYURL: 'http://172.35.17.190:7001/',
  //模型上传位置
  MODEURL: "http://172.21.22.23:18101/service/data/material",
  //其他用到的图片及模型一般和3dtil放一起
  OUTER_SERVER: "http://172.21.22.28:8088",
  //全景图位置
  QJT_SERVER: "http://172.21.27.16:8088",
  //获取情报板接口
  QBB_URL: "http://172.21.22.20:65535",
  MECHINE_URL: "http://172.31.7.74:9090",
  //获取情报板图片接口
  QBB_IMG_URL: "http://172.21.22.204/",
  MAP_DOMAIN_URL: 'http://172.21.22.23:18101',
  MAP_DATA_DOMAIN_URL: 'http://172.21.22.23:18101',
  MAP_SERVICE_URL: 'http://172.21.22.23:12000/service',
  MAP_SERVER_DOMAIN_URL: 'http://172.21.22.23:12000',
  MINEMAP_CDN: 'http://172.21.22.23:18101/minemapapi/minemap-CDN',
  MAP_SPRITE_URL: 'http://172.21.22.23:18101/minemapapi/v4.0.0/sprite/sprite',
  MAP_APP_KEY: '7058d3abf64e46ebadb8c7874d3c1b29',
  MAP_STYLE: [
    {
      MAP_STYLE: "http://172.21.22.23:12000/map/solu/style/11003",
      MAP_SOLUTION: 11003,
      STYLE_INDEX: 0,
      STYLE_NAME: "标准地图",
    },
    {
      // 卫星风格（用于切换）
      MAP_STYLE: "http://172.21.22.23:12000/map/solu/style/1341703426552164352",
      MAP_SOLUTION: 1341703426552164352,
      STYLE_INDEX: 0,
      STYLE_NAME: "卫星风格",
    },
    {
      MAP_STYLE: "http://172.21.22.23:12000/map/solu/style/1330925229086666752",
      MAP_SOLUTION: 1330925229086666752,
      STYLE_INDEX: 0,
      STYLE_NAME: "蓝色标准地图",
    },
  ],
  MAP_CENTER: [116.36411569846541, 40.271679607972736],
  MAP_ZOOM: 7.66,
  MAP_PITCH: 0,
  MAP_BEARING: 0,
  MAP_MIN_ZOOM: 3,
  MAP_MAX_ZOOM: 17,
};
MINEDATA_CONF.cleanStyle = {
  "glyphs": "minemap://fonts/{fontstack}/{range}",
  "sprite": "minemap://sprite/sprite",
  "sources": {},
  "layers": [],
  "version": 8
}
MINEDATA_CONF.tileUrls = {
  //卫星图
  satellite_tiles: [
    "http://172.21.22.28:18101/satellite/{z}/{r}/{c}/{z}_{x}_{y}.png",
    "http://172.21.22.28:18102/satellite/{z}/{r}/{c}/{z}_{x}_{y}.png",
    "http://172.21.22.28:18104/satellite/{z}/{r}/{c}/{z}_{x}_{y}.png",
    "http://172.21.22.28:18105/satellite/{z}/{r}/{c}/{z}_{x}_{y}.png",
  ],
  //5米高程八达岭隧道顶部压平
  five_dem_yp_tiles: [
    'http://172.21.22.28:18106/dem/125m_yp/{z}/{x}/{y}.terrain',
    'http://172.21.22.28:18107/dem/125m_yp/{z}/{x}/{y}.terrain',
    'http://172.21.22.28:18108/dem/125m_yp/{z}/{x}/{y}.terrain',
    'http://172.21.22.28:18109/dem/125m_yp/{z}/{x}/{y}.terrain',
  ],
  //5米高程
  five_dem_tiles: [
    'http://172.21.22.28:18106/dem/125m/{z}/{x}/{y}.terrain',
    'http://172.21.22.28:18107/dem/125m/{z}/{x}/{y}.terrain',
    'http://172.21.22.28:18108/dem/125m/{z}/{x}/{y}.terrain',
    'http://172.21.22.28:18109/dem/125m/{z}/{x}/{y}.terrain',
  ],
  twelve_dem_tiles: ['http://172.21.22.28:18104/dem/125m/dem/{z}/{r}/{c}/{z}_{x}_{y}.terrain'],
}
MINEDATA_CONF.tilesetUrls = [
  // { url: "http://172.21.22.28:8088/ROAD_OUT/ARROW/tileset.json", name: "ARROW", show: true, mark: "导向箭头" },
  // { url: "http://172.21.22.28:8088/ROAD_OUT/BAIDUMODEL/tileset.json", name: "BAIDUMODEL", show: true, mark: "精磨" },
  {
    url: "http://172.21.22.28:8088/BAIDUMODEL3d/tileset.json",
    name: "BAIDUMODEL",
    show: true,
    mark: "精磨"
  },
  // { url: "http://172.21.22.28:8088/ROAD_OUT/BLOCK/tileset.json", name: "BLOCK", show: true, mark: "街区绿地" },
  // { url: "http://172.21.22.28:8088/ROAD_OUT/GREENURBAN/tileset.json", name: "GREENURBAN", show: true, mark: "绿化带" },
  // { url: "http://172.21.22.28:8088/ROAD_OUT/GUARDRAIL/tileset.json", name: "GUARDRAIL", show: true, mark: "护栏、边沟" },
  // { url: "http://172.21.22.28:8088/ROAD_OUT/ISOLATION/tileset.json", name: "ISOLATION", show: true, mark: "隔离带" },
  // { url: "http://172.21.22.28:8088/ROAD_OUT/POI/tileset.json", name: "POI", show: true, mark: "精磨通模收费站" },
  // { url: "http://172.21.22.28:8088/ROAD_OUT/REVETMENT/tileset.json", name: "REVETMENT", show: true, mark: "边坡" },
  // { url: "http://172.21.22.28:8088/ROAD_OUT/ROAD/tileset.json", name: "ROAD", show: true, mark: "道路面" },
  // { url: "http://172.21.22.28:8088/ROAD_OUT/RoadSafetyDevice/tileset.json", name: "RoadSafetyDevice", show: true, mark: "道路安全设施" },
  // { url: "http://172.21.22.28:8088/ROAD_OUT/WATER/tileset.json", name: "WATER", show: true, mark: "水面" },
  // { url: "http://172.21.22.28:8088/ROAD_OUT/ZEBRA/tileset.json", name: "ZEBRA", show: true, mark: "面状标线" },
  // { url: "http://172.21.22.28:8088/ROAD_OUT/TUNNEL/tileset.json", name: "TUNNEL", show: true, mark: "隧道" },
  // { url: "http://172.21.22.28:8088/ROAD_OUT/DRAIN/tileset.json", name: "DRAIN", show: true, mark: "边坡" }
]
//下面是加光照的部分（上面的不需要加光照）
//模型2
MINEDATA_CONF.tilesetUrls2 = [
  {
    url: "http://172.21.22.28:8088/ROAD_OUT/BRIDGE/tileset.json",
    name: "BRIDGE",
    show: true,
    mark: "桥梁"
  },
  {
    url: "http://172.21.22.28:8088/ROAD_OUT/BUILDING/tileset.json",
    name: "BUILDING",
    show: true,
    mark: "建筑物"
  },
  {
    url: "http://172.21.22.28:8088/ROAD_OUT/ElectronicEye/tileset.json",
    name: "ElectronicEye",
    show: true,
    mark: "电子眼"
  },
  {
    url: "http://172.21.22.28:8088/ROAD_OUT/FootBridge/tileset.json",
    name: "FootBridge",
    show: true,
    mark: "过街天桥"
  },
  {
    url: "http://172.21.22.28:8088/ROAD_OUT/GantryFrame/tileset.json",
    name: "GantryFrame",
    show: true,
    mark: "龙门架"
  },
  {
    url: "http://172.21.22.28:8088/ROAD_OUT/IntelligentIoTDevice/tileset.json",
    name: "IntelligentIoTDevice",
    show: true,
    mark: "智能物联网设备"
  },
  {
    url: "http://172.21.22.28:8088/ROAD_OUT/OtherSign/tileset.json",
    name: "OtherSign",
    show: true,
    mark: "标志标牌"
  },
  {
    url: "http://172.21.22.28:8088/ROAD_OUT/Panel/tileset.json",
    name: "Panel",
    show: true,
    mark: "标志面板"
  },
  {
    url: "http://172.21.22.28:8088/ROAD_OUT/Pole/tileset.json",
    name: "Pole",
    show: true,
    mark: "杆"
  },
  {
    url: "http://172.21.22.28:8088/ROAD_OUT/ROADMARK/tileset.json",
    name: "ROADMARK",
    show: true,
    mark: "道路标线"
  },
  {
    url: "http://172.21.22.28:8088/ROAD_OUT/ROADMARKLINE/tileset.json",
    name: "ROADMARKLINE",
    show: true,
    mark: "车道线"
  },
  {
    url: "http://172.21.22.28:8088/ROAD_OUT/SignalLight/tileset.json",
    name: "SignalLight",
    show: true,
    mark: "信号灯"
  },
]
MINEDATA_CONF.ROAM = { //巡游
  view: {
    2544160: {
      // 进京方向
      offset: 18,
      pitch: 78
    },
    6414717: {
      // 出京方向
      offset: 16,
      pitch: 78
    },
    tunnel_1: {
      offset: 4,
      pitch: 78,
    },
    tunnel_2: {
      offset: 4,
      pitch: 78
    },
    111: { // 收费站
      offset: 18,
      pitch: 0,
      inCarPitch: 85.33379764926089,
      inCarOffset: 5
    },
    222: { // 服务区
      offset: 18,
      pitch: 68.489,
      inCarPitch: 85,
      inCarOffset: 5
    },
    333: { //互通
      offset: 18,
      pitch: 68.489,
      inCarPitch: 80,
      inCarOffset: 5
    },
    555: { // 桥梁
      offset: 18,
      pitch: 68.489,
      inCarPitch: 85,
      inCarOffset: 5
    },
    666: { // 隧道
      offset: 18,
      pitch: 68.489,
      inCarPitch: 85,
      inCarOffset: 5
    },
    777: { // 匝道
      offset: 18,
      pitch: 68.489,
      inCarPitch: 85,
      inCarOffset: 5
    },
    car: { // 京承收费站
      offset: 18,
      pitch: 68.489,
      inCarPitch: 90
    }
  }
}
