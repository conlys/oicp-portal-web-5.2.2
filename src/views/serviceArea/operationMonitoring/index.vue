<template>
  <div class="operation-monitoring">
    <div class="operation-monitoring__tabs">
      <Tabs @change="handleServiceAreaChange" />
    </div>
    <!-- 中间内容区域 -->
    <a-row :gutter="16" class="operation-monitoring__main">
      <a-col :xs="24" :sm="24" :md="16" :lg="17" :xl="17">
        <AreaDistribution
          :image-url="areaImageUrl"
          :markers="areaMarkers"
          :zsDeviceId="zsDeviceId"
         />
      </a-col>
      <a-col :xs="24" :sm="24" :md="8" :lg="7" :xl="7" style="background: #fff;">
        <a-tabs v-model:activeKey="activeTab" @change="handleTabChange" class="area-list__tabs">
          <a-tab-pane key="domestic" tab="场外">
            <div class="area-list__content grid-list fixed-scroll">
              <div
                v-for="area in buttonConfigs"
                :key="area.key"
                class="area-item-card"
                @click="handleJump(area)"
              >
                <div class="area-item-card__name" :title="area.title">
                  {{ area.title }}
                </div>
                <div class="area-item-card__footer">
                  <div class="area-item-card__status-wrap">
                    <div class="area-item-card__status"></div>
                  </div>
                </div>
              </div>
            </div>
          </a-tab-pane>
          <a-tab-pane key="overseas" tab="场内">
            <div class="area-list__content grid-list fixed-scroll">
              <div
                v-for="area in buttonIntra"
                :key="area.key"
                class="area-item-card"
                @click="handleJump(area)"
              >
                <div class="area-item-card__name" :title="area.title">
                  {{ area.title }}
                </div>
                <div class="area-item-card__footer">
                  <div class="area-item-card__status-wrap">
                    <div class="area-item-card__status"></div>
                  </div>
                </div>
              </div>
            </div>
          </a-tab-pane>
        </a-tabs>
      </a-col>
    </a-row>
    <FacilityOverview :facilities="facilities" />
  </div>
</template>

<script setup lang="ts">
  import { ref, computed, watch } from 'vue';
  import { useRouter } from 'vue-router';
  import dayjs from 'dayjs';
  import AreaDistribution from './components/AreaDistribution.vue';
  import Tabs from './components/tabs.vue';
  import TrafficMonitoring from './components/TrafficMonitoring.vue';
  import VehicleFlowList from './components/VehicleFlowList.vue';
  import EventMonitoring from './components/EventMonitoring.vue';
  import AbnormalEventList from './components/AbnormalEventList.vue';
  import DeviceThumbnailList from './components/DeviceThumbnailList.vue';
  import FacilityOverview
    from "@/views/serviceArea/operationMonitoring/components/FacilityOverview.vue"; // 新增导入
  import { message } from 'ant-design-vue';

  const router = useRouter();
  const zsDeviceId = ref('jcsanqi@1@00052200000551');

  // 七个按钮配置
  const buttonConfigs = [
    { key: 'overview', title: '匝道口监测', path: '/serviceArea/operationMonitoring/gateEntranceMonitoring' },
    { key: 'monitoring', title: '停车场监测', path: '/serviceArea/operationMonitoring/parkingAreaMonitoring' },
    { key: 'device', title: '加油站监测', path: '/serviceArea/operationMonitoring/gasStationMonitoring' },
    { key: 'alerts', title: '危化品监测', path: '/serviceArea/operationMonitoring/dangerousGoodsMonitoring' },
    { key: 'energy', title: '绿化带监测', path: '/serviceArea/operationMonitoring/greenBeltMonitoring' },
    { key: 'statistics', title: '无障碍通道监测', path: '/serviceArea/operationMonitoring/accessibilityPassageMonitoring' },
    { key: 'statistics', title: '公共区域监测', path: '/serviceArea/operationMonitoring/publicAreaMonitoring' },
  ];

  const buttonIntra = [
    { key: 'overview', title: '母婴室监测', path: '' },
  ];

  // 七个按钮通用跳转处理
  function handleJump(btn: { key: string; title: string; path: string }) {
    if (btn.path) {
      router.push(btn.path);
      return;
    }
    //message.info(`功能开发中，敬请期待！`);
    zsDeviceId.value = 'jcsanqi@1@00052300000553';
  }

  const activeTab = ref('domestic');

  // 当前日期
  const currentDate = computed(() => dayjs().format('YYYY年MM月DD日 星期ddd'));

  // 视频监控相关
  const videoModalVisible = ref(false);

  // 区域分布标记点（这里仅保留接口，后续可根据需要做三维点位）
  const areaImageUrl = ref('');
  const areaMarkers = ref([]);

  /**
   * 构建服务区树工具：从一维设备数组 => 和百葛示例相同的三维结构
   */
  function buildServiceAreaTreeFromFlat(devices: any[], roadName: string) {
    if (!devices || !devices.length) return {};

    const roadId = devices[0].roadId;
    const directions: Record<
      string,
      {
        directionId: number | null;
        sections: Record<
          string,
          {
            stakeMeter: number;
            stakeNum: string;
            devices: any[];
          }
        >;
      }
    > = {};

    devices.forEach(d => {
      const directionId = d.directionId ?? null;
      const directionName = directionId === 1 ? '进京' : directionId === 2 ? '出京' : '其他';

      if (!directions[directionName]) {
        directions[directionName] = {
          directionId,
          sections: {},
        };
      }

      const secKey = d.stakeNum || String(d.stakeMeter || '');
      const secMap = directions[directionName].sections;

      if (!secMap[secKey]) {
        secMap[secKey] = {
          stakeMeter: d.stakeMeter,
          stakeNum: d.stakeNum,
          devices: [],
        };
      }

      secMap[secKey].devices.push({
        ...d,
        // 使用场景分类推一个 type，方便右侧 AreaList 聚合展示
        type: d.sceneClassification ? `${d.sceneClassification}监控` : '视频监控',
      });
    });

    return {
      [roadName]: {
        roadId,
        directions,
      },
    };
  }

  /**
   * 百葛服务区数据（保持原来的结构不变）
   */
  const baigeServiceAreaTree = {
    G6京藏高速: {
      roadId: 3,
      directions: {
        出京: {
          directionId: 2,
          sections: {
            'K25+700': {
              stakeMeter: 25700,
              stakeNum: 'K25+700',
              devices: [
                {
                  deviceId: '653225911360979781',
                  deviceCode: '0000GSYY05020001010227000G6BJ00250',
                  deviceName: 'G6京藏-出京百葛服务区南2',
                  hkDeviceId: null,
                  zsDeviceId: 'bdl@1@00065500000424',
                  channelCode: 'CCTV34',
                  deviceStatus: 1,
                  sceneClassification: '道路',
                  type: '全景监测',
                },
                {
                  deviceId: '653225911407117125',
                  deviceCode: '0000GSYY05020001010228000G6BJ00250',
                  deviceName: 'G6京藏-出京百葛服务区南固定',
                  hkDeviceId: '11010600001310078211',
                  zsDeviceId: 'bdl@1@G6京藏高速出京K25+700固定',
                  channelCode: 'CCTV33',
                  deviceStatus: 1,
                  sceneClassification: '道路',
                  type: '全景监测',
                },
              ],
            },
            'K25+900': {
              stakeMeter: 25900,
              stakeNum: 'K25+900',
              devices: [
                {
                  deviceId: '653225911415505733',
                  deviceCode: '0000GSYY05020001010229000G6BJ00250',
                  deviceName: 'G6京藏-出京百葛桥北',
                  hkDeviceId: null,
                  zsDeviceId: 'bdl@1@G6京藏高速出京K25+900',
                  channelCode: 'CCTV35',
                  deviceStatus: 1,
                  sceneClassification: '道路',
                  type: '全景监测',
                },
              ],
            },
            'K26+129': {
              stakeMeter: 26129,
              stakeNum: 'K26+129',
              devices: [
                {
                  deviceId: '653225911461643077',
                  deviceCode: '0000GSYY05020001010231000G6BJ00260',
                  deviceName: 'G6京藏-出京百葛服务区南固定',
                  hkDeviceId: '11010600001310078275',
                  zsDeviceId: 'bdl@1@G6京藏高速出京K26+129',
                  channelCode: 'CCTV36',
                  deviceStatus: 1,
                  sceneClassification: '道路',
                  type: '全景监测',
                },
                {
                  deviceId: '653225911440671557',
                  deviceCode: '0000GSYY05020001010230000G6BJ00260',
                  deviceName: 'G6京藏-出京百葛服务区南',
                  hkDeviceId: '11010600001310000323',
                  zsDeviceId: 'bdl@1@00065600000425',
                  channelCode: 'CCTV37',
                  deviceStatus: 1,
                  sceneClassification: '道路',
                  type: '全景监测',
                },
              ],
            },
            'K27+000': {
              stakeMeter: 27000,
              stakeNum: 'K27+000',
              devices: [
                {
                  deviceId: '100000000000000093',
                  deviceCode: null,
                  deviceName: '百葛服务区出京广场充电桩',
                  hkDeviceId: null,
                  zsDeviceId: 'bdl@1@00095000000720',
                  channelCode: null,
                  deviceStatus: 1,
                  sceneClassification: null,
                  type: '闸道口监测',
                },
              ],
            },
          },
        },
        进京: {
          directionId: 1,
          sections: {
            'K26+425': {
              stakeMeter: 26425,
              stakeNum: 'K26+425',
              devices: [
                {
                  deviceId: '653225911470031685',
                  deviceCode: '0000GSYY05020001010233000G6BJ00261',
                  deviceName: 'G6京藏-进京百葛服务区南固定',
                  hkDeviceId: '11010600001310078659',
                  zsDeviceId: 'bdl@1@G6京藏高速进京K26+425',
                  channelCode: 'CCTV38',
                  deviceStatus: 1,
                  sceneClassification: '道路',
                  type: '全景监测',
                },
                {
                  deviceId: '653225911465837381',
                  deviceCode: '0000GSYY05020001010232000G6BJ00261',
                  deviceName: 'G6京藏-进京百葛服务区南',
                  hkDeviceId: '11011401071328170026',
                  zsDeviceId: 'bdl@1@00066200000431',
                  channelCode: 'CCTV39',
                  deviceStatus: 1,
                  sceneClassification: '道路',
                  type: '全景监测',
                },
              ],
            },
            'K27+000': {
              stakeMeter: 27000,
              stakeNum: 'K27+000',
              devices: [
                {
                  deviceId: '100000000000000085',
                  deviceCode: null,
                  deviceName: '百葛服务区进京东广场全景-180',
                  hkDeviceId: null,
                  zsDeviceId: 'bdl@1@00094300000712',
                  channelCode: null,
                  deviceStatus: 1,
                  sceneClassification: null,
                  type: '停车区监测',
                },
                {
                  deviceId: '100000000000000092',
                  deviceCode: null,
                  deviceName: '百葛服务区进京国网充电桩',
                  hkDeviceId: null,
                  zsDeviceId: 'bdl@1@00094900000719',
                  channelCode: null,
                  deviceStatus: 1,
                  sceneClassification: null,
                  type: '闸道口监测',
                },
                {
                  deviceId: '100000000000000086',
                  deviceCode: null,
                  deviceName: '百葛服务区进京东广场停车区',
                  hkDeviceId: null,
                  zsDeviceId: 'bdl@1@00094301000713',
                  channelCode: null,
                  deviceStatus: 1,
                  sceneClassification: null,
                  type: '绿化带监测',
                },
                {
                  deviceId: '653225911470031686',
                  deviceCode: '0000GSYY05020001010234000G6BJ00271',
                  deviceName: 'G6京藏-进京百葛服务区',
                  hkDeviceId: '11011401071328170027',
                  zsDeviceId: 'bdl@1@00094200000709',
                  channelCode: null,
                  deviceStatus: 1,
                  sceneClassification: '道路',
                  type: '全景监测',
                },
                {
                  deviceId: '100000000000000087',
                  deviceCode: null,
                  deviceName: '百葛服务区进京出口',
                  hkDeviceId: null,
                  zsDeviceId: 'bdl@1@00094400000714',
                  channelCode: null,
                  deviceStatus: 1,
                  sceneClassification: null,
                  type: '加油站监测',
                },
                {
                  deviceId: '100000000000000090',
                  deviceCode: null,
                  deviceName: '百葛服务区进京桥区南侧充电桩',
                  hkDeviceId: null,
                  zsDeviceId: 'bdl@1@00094700000717',
                  channelCode: null,
                  deviceStatus: 1,
                  sceneClassification: null,
                  type: '闸道口监测',
                },
                {
                  deviceId: '100000000000000094',
                  deviceCode: null,
                  deviceName: '百葛服务区进京服务区东侧',
                  hkDeviceId: null,
                  zsDeviceId: 'bdl@1@00095100000721',
                  channelCode: null,
                  deviceStatus: 1,
                  sceneClassification: null,
                  type: '公共区域监测',
                },
                {
                  deviceId: '100000000000000114',
                  deviceCode: null,
                  deviceName: 'G6京藏-进京百葛服务区',
                  hkDeviceId: null,
                  zsDeviceId: 'bdl@1@G6京藏高速进京K27+000',
                  channelCode: 'CCTV040',
                  deviceStatus: 1,
                  sceneClassification: null,
                  type: '公共区域监测',
                },
                {
                  deviceId: '100000000000000089',
                  deviceCode: null,
                  deviceName: '百葛服务区进京东北角充电桩',
                  hkDeviceId: null,
                  zsDeviceId: 'bdl@1@00094600000716',
                  channelCode: null,
                  deviceStatus: 1,
                  sceneClassification: null,
                  type: '闸道口监测',
                },
                {
                  deviceId: '100000000000000083',
                  deviceCode: null,
                  deviceName: '百葛服务区进京南广场停车区东',
                  hkDeviceId: null,
                  zsDeviceId: 'bdl@1@00094201000710',
                  channelCode: null,
                  deviceStatus: 1,
                  sceneClassification: null,
                  type: '绿化带监测',
                },
                {
                  deviceId: '100000000000000084',
                  deviceCode: null,
                  deviceName: '百葛服务区进京南广场停车区西',
                  hkDeviceId: null,
                  zsDeviceId: 'bdl@1@00094202000711',
                  channelCode: null,
                  deviceStatus: 1,
                  sceneClassification: null,
                  type: '绿化带监测',
                },
              ],
            },
          },
        },
      },
    },
  };

  /**
   * 太师屯服务区设备一维数据（你提供的整段数据）
   */
    // 设施概览数据
  const facilities = ref([
      [
        {
          id: '1',
          name: '交通标志完整性',
          value: '100',
          unit: '%',
          percent: 100,
          icon: 'car',
          iconColor: '#52c41a',
        },
        {
          id: '2',
          name: '电子围栏指引牌',
          value: '100',
          unit: '%',
          percent: 100,
          icon: 'thunder',
          iconColor: '#52c41a',
        },
        {
          id: '3',
          name: '停车道完备性',
          value: '45',
          unit: 'km/h',
          percent: 95,
          icon: 'car',
          iconColor: '#52c41a',
        },
        {
          id: '4',
          name: '车道紧急停车',
          value: '0.68',
          unit: 'veh/km',
          percent: 87,
          icon: 'car',
          iconColor: '#faad14',
        },
        {
          id: '5',
          name: '平均车速及合法性',
          value: '0.85',
          unit: '',
          percent: 85,
          icon: 'thunder',
          iconColor: '#faad14',
        },
        {
          id: '6',
          name: '服务品质',
          value: '95',
          unit: '%',
          percent: 95,
          icon: 'shop',
          iconColor: '#52c41a',
        },
      ],
      [
        {
          id: '1',
          name: '车流密度对比',
          value: '80',
          unit: 'veh/km',
          percent: 20,
          icon: 'car',
          iconColor: '#52c41a',
        },
        {
          id: '1',
          name: '平均车速',
          value: '30',
          unit: 'km/h',
          percent: 60,
          icon: 'car',
          iconColor: '#52c41a',
        },
      ],
      [
        {
          id: '1',
          name: '异常行为发生率',
          value: '0.3',
          unit: '%',
          percent: 50,
          icon: 'car',
          iconColor: '#52c41a',
        },
        {
          id: '1',
          name: '违停车辆数',
          value: '1',
          unit: '辆',
          percent: 34,
          icon: 'car',
          iconColor: '#52c41a',
        },
        {
          id: '1',
          name: '最后更新时间',
          value: '2',
          unit: '分钟',
          percent: 2,
          icon: 'car',
          iconColor: '#52c41a',
        },
      ]
    ]);

</script>

<style lang="less" scoped>
  
  .operation-monitoring {
    padding: 20px;
    background: #f0f2f5;
    min-height: 100vh;
    &__tabs {
      margin-bottom: 20px;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      background: #fff;
      padding: 10px;
      overflow-x: auto;
      white-space: nowrap;
    }

    &__buttons {
      margin-bottom: 16px;
      display: flex;
      flex-wrap: wrap;
    }

    &__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
      padding: 16px 20px;
      background: #ffffff;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }

    &__title {
      margin: 0;
      font-size: 20px;
      font-weight: 600;
      color: #333;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    &__date {
      font-size: 14px;
      color: #666;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    &__stats {
      margin-bottom: 16px;
    }

    &__main {
      display: flex;
      justify-content: space-between;
      height: 600px;
      margin-bottom: 16px;

      .ant-col {
        margin-bottom: 16px;

        @media (min-width: 768px) {
          margin-bottom: 0;
        }
      }
    }

    &__facility {
      margin-bottom: 16px;
    }

    &__dashboard {
      margin-top: 10px;
      .ant-col {
        height: 400px;
        margin-bottom: 16px;

        @media (min-width: 768px) {
          margin-bottom: 0;
        }
      }
    }
  }

  .area-list__content {
    display: flex;
    flex-direction: column;
    gap: 12px;
    max-height: 540px;
    overflow-y: auto;
    scrollbar-width: thin;
  }

  .grid-list {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .area-item-card {
    background: #fff;
    border-radius: 8px;
    border: 1px solid #e0e0e0;
    padding: 16px 20px;
    cursor: pointer;
    transition: all 0.18s;
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 56px;
    &:hover {
      border-color: #409eff;
      box-shadow: 0 4px 16px rgba(64,158,255,0.15);
      background: #f8fbff;
    }
    &__name {
      font-size: 16px;
      font-weight: 500;
      color: #222;
      flex: 1 1 0%;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    &__footer {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    &__status-wrap {
      display: flex;
      align-items: center;
    }
    &__status {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #c6c6c6;
    }
  }
</style>
