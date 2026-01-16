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
          @marker-click="handleMarkerClick"
          :zsDeviceId="zsDeviceId"
          :currentDeviceName="currentDeviceName" />
      </a-col>
      <a-col :xs="24" :sm="24" :md="8" :lg="7" :xl="7">
        <AreaList :domestic-areas="domesticAreas" :overseas-areas="overseasAreas" @area-click="handleAreaClick" @tab-change="handleTabChange" />
      </a-col>
    </a-row>

    <!-- 底部：三级设备缩略图列表 -->
    <div class="operation-monitoring__facility">
      <!-- 这里调用刚刚封装的组件 -->
      <DeviceThumbnailList :devices="bottomDevices" @device-click="handleDeviceClick" />

      <!-- 底部：数据 -->
      <a-row :gutter="16" class="operation-monitoring__dashboard">
        <a-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8">
          <TrafficMonitoring></TrafficMonitoring>
          <EventMonitoring style="margin-top: 16px"></EventMonitoring>
        </a-col>
        <a-col :xs="24" :sm="24" :md="16" :lg="16" :xl="16">
          <VehicleFlowList></VehicleFlowList>
          <AbnormalEventList style="margin-top: 16px"></AbnormalEventList>
        </a-col>
      </a-row>
    </div>

    <!-- 视频监控弹窗（可选） -->
    <a-modal v-model:open="videoModalVisible" title="视频监控" width="80%" :footer="null" destroyOnClose> </a-modal>
  </div>
</template>

<script setup lang="ts">
  import { ref, computed, watch } from 'vue';
  import dayjs from 'dayjs';
  import AreaDistribution from '../components/AreaDistribution.vue';
  import AreaList from '../components/AreaList.vue';
  import Tabs from '../components/tabs.vue';
  import TrafficMonitoring from '../components/TrafficMonitoring.vue';
  import VehicleFlowList from '../components/VehicleFlowList.vue';
  import EventMonitoring from '../components/EventMonitoring.vue';
  import AbnormalEventList from '../components/AbnormalEventList.vue';
  import DeviceThumbnailList from '../components/DeviceThumbnailList.vue'; // 新增导入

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
                  deviceId: '100000000000004453',
                  deviceCode: null,
                  deviceName: '西集北区外场出口',
                  hkDeviceId: null,
                  zsDeviceId: 'shouhuan@1@00037100000371',
                  channelCode: 'CCTV02',
                  deviceStatus: 1,
                  roadId: 22,
                  directionId: 1,
                  stakeMeter: null,
                  stakeNum: '',
                  sceneClassification: null,
                },
                {
                  deviceId: '100000000000004459',
                  deviceCode: null,
                  deviceName: '西集南区外场出口',
                  hkDeviceId: null,
                  zsDeviceId: 'shouhuan@1@00037700000377',
                  channelCode: 'CCTV03',
                  deviceStatus: 1,
                  roadId: 22,
                  directionId: 1,
                  stakeMeter: null,
                  stakeNum: '',
                  sceneClassification: null,
                },
                {
                  deviceId: '100000000000004461',
                  deviceCode: null,
                  deviceName: '西集南区加油站',
                  hkDeviceId: null,
                  zsDeviceId: 'shouhuan@1@00037900000379',
                  channelCode: null,
                  deviceStatus: 1,
                  roadId: 22,
                  directionId: 1,
                  stakeMeter: null,
                  stakeNum: '',
                  sceneClassification: null,
                },
                {
                  deviceId: '100000000000004462',
                  deviceCode: null,
                  deviceName: '西集南区餐厅',
                  hkDeviceId: null,
                  zsDeviceId: 'shouhuan@1@00038000000380',
                  channelCode: null,
                  deviceStatus: 1,
                  roadId: 22,
                  directionId: 1,
                  stakeMeter: null,
                  stakeNum: '',
                  sceneClassification: null,
                },
                {
                  deviceId: '100000000000004454',
                  deviceCode: null,
                  deviceName: '西集北区外场',
                  hkDeviceId: null,
                  zsDeviceId: 'shouhuan@1@00037200000372',
                  channelCode: 'CCTV001',
                  deviceStatus: 1,
                  roadId: 22,
                  directionId: 1,
                  stakeMeter: null,
                  stakeNum: '',
                  sceneClassification: null,
                },
                {
                  deviceId: '100000000000004455',
                  deviceCode: null,
                  deviceName: '西集北区外场加油站',
                  hkDeviceId: null,
                  zsDeviceId: 'shouhuan@1@00037300000373',
                  channelCode: null,
                  deviceStatus: 1,
                  roadId: 22,
                  directionId: 1,
                  stakeMeter: null,
                  stakeNum: '',
                  sceneClassification: null,
                },
                {
                  deviceId: '100000000000004457',
                  deviceCode: null,
                  deviceName: '西集北区卫生间',
                  hkDeviceId: null,
                  zsDeviceId: 'shouhuan@1@00037500000375',
                  channelCode: null,
                  deviceStatus: 1,
                  roadId: 22,
                  directionId: 1,
                  stakeMeter: null,
                  stakeNum: '',
                  sceneClassification: null,
                },
                {
                  deviceId: '100000000000004458',
                  deviceCode: null,
                  deviceName: '西集南区外场入口',
                  hkDeviceId: null,
                  zsDeviceId: 'shouhuan@1@00037600000376',
                  channelCode: null,
                  deviceStatus: 1,
                  roadId: 22,
                  directionId: 1,
                  stakeMeter: null,
                  stakeNum: '',
                  sceneClassification: null,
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
  const taishitunDevicesFlat = [
    {
      deviceId: '100000000000002934',
      deviceCode: null,
      deviceName: '京承三期-出京太师屯服务区西',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00004600000046',
      channelCode: 'CCTV46',
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 112480,
      stakeNum: 'K112+480',
      sceneClassification: null,
    },
    {
      deviceId: '100000000000003201',
      deviceCode: null,
      deviceName: '太师屯服务区出京国网充电桩',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00053100000562',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 112500,
      stakeNum: 'K112+500',
      sceneClassification: null,
    },
    {
      deviceId: '100000000000003202',
      deviceCode: null,
      deviceName: '太师屯服务区出京首发能源充电桩',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00053200000563',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 112500,
      stakeNum: 'K112+500',
      sceneClassification: null,
    },
    {
      deviceId: '100000000000003189',
      deviceCode: null,
      deviceName: '太师屯服务区进京出口',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00052100000550',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 112500,
      stakeNum: 'K112+500',
      sceneClassification: null,
    },
    {
      deviceId: '100000000000003191',
      deviceCode: null,
      deviceName: '太师屯服务区进京全景-180',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00052201000552',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 112500,
      stakeNum: 'K112+500',
      sceneClassification: null,
    },
    {
      deviceId: '100000000000003203',
      deviceCode: null,
      deviceName: '太师屯服务区房车营地',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00053300000564',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 112500,
      stakeNum: 'K112+500',
      sceneClassification: null,
    },
    {
      deviceId: '100000000000003193',
      deviceCode: null,
      deviceName: '太师屯服务区进京加油站出口',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00052400000554',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 112500,
      stakeNum: 'K112+500',
      sceneClassification: null,
    },
    {
      deviceId: '100000000000003194',
      deviceCode: null,
      deviceName: '太师屯服务区进京理想充电桩',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00052500000555',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 112500,
      stakeNum: 'K112+500',
      sceneClassification: null,
    },
    {
      deviceId: '100000000000003195',
      deviceCode: null,
      deviceName: '太师屯服务区进京入口',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00052600000556',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 112500,
      stakeNum: 'K112+500',
      sceneClassification: null,
    },
    {
      deviceId: '100000000000003200',
      deviceCode: null,
      deviceName: '太师屯服务区出京出口',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00053000000561',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 112500,
      stakeNum: 'K112+500',
      sceneClassification: null,
    },
    {
      deviceId: '100000000000003190',
      deviceCode: null,
      deviceName: '太师屯服务区进京全景-球机',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00052200000551',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 112500,
      stakeNum: 'K112+500',
      sceneClassification: null,
    },
    {
      deviceId: '100000000000003199',
      deviceCode: null,
      deviceName: '太师屯服务区出京入口',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00052900000560',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 112500,
      stakeNum: 'K112+500',
      sceneClassification: null,
    },
    {
      deviceId: '100000000000003198',
      deviceCode: null,
      deviceName: '太师屯服务区出京全景-180',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00052801000559',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 112500,
      stakeNum: 'K112+500',
      sceneClassification: null,
    },
    {
      deviceId: '100000000000003197',
      deviceCode: null,
      deviceName: '太师屯服务区出京全景-球机',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00052800000558',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 112500,
      stakeNum: 'K112+500',
      sceneClassification: null,
    },
    {
      deviceId: '100000000000003196',
      deviceCode: null,
      deviceName: '太师屯服务区进京国网充电桩',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00052700000557',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 112500,
      stakeNum: 'K112+500',
      sceneClassification: null,
    },
    {
      deviceId: '100000000000003192',
      deviceCode: null,
      deviceName: '太师屯服务区进京加油站入口',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00052300000553',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 112500,
      stakeNum: 'K112+500',
      sceneClassification: null,
    },
    {
      deviceId: '679308369349057096',
      deviceCode: '0000GSYY05020001016184G4513BJ01130',
      deviceName: '太师屯进京出03道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00036200000362',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679308365259610694',
      deviceCode: '0000GSYY05020001014991G4513BJ01130',
      deviceName: '太师屯进京出01道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00036600000366',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '亭内',
    },
    {
      deviceId: '679308365259610696',
      deviceCode: '0000GSYY05020001014992G4513BJ01130',
      deviceName: '太师屯出京出03道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00036800000368',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '亭内',
    },
    {
      deviceId: '679308365263804997',
      deviceCode: '0000GSYY05020001014993G4513BJ01130',
      deviceName: '太师屯出京出02道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00036700000367',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '亭内',
    },
    {
      deviceId: '679308365267999302',
      deviceCode: '0000GSYY05020001014997G4513BJ01130',
      deviceName: '太师屯进京入02道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00035500000355',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '亭内',
    },
    {
      deviceId: '679308365267999304',
      deviceCode: '0000GSYY05020001014998G4513BJ01130',
      deviceName: '太师屯进京入01道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00035400000354',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '亭内',
    },
    {
      deviceId: '679308365272193606',
      deviceCode: '0000GSYY05020001014999G4513BJ01130',
      deviceName: '太师屯出京入02道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00035300000353',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '亭内',
    },
    {
      deviceId: '679308365272193608',
      deviceCode: '0000GSYY05020001015000G4513BJ01130',
      deviceName: '太师屯出京入01道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00035200000352',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '亭内',
    },
    {
      deviceId: '679308365272193610',
      deviceCode: '0000GSYY05020001015001G4513BJ01130',
      deviceName: '太师屯进京出03道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00036800000368',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '亭内',
    },
    {
      deviceId: '679308365276387910',
      deviceCode: '0000GSYY05020001015002G4513BJ01130',
      deviceName: '太师屯进京出02道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00036700000367',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '亭内',
    },
    {
      deviceId: '679308365280582216',
      deviceCode: '0000GSYY05020001015006G4513BJ01130',
      deviceName: '太师屯进京入03道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00035600000356',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '亭内',
    },
    {
      deviceId: '679308365402217030',
      deviceCode: '0000GSYY05020001015070G4513BJ01130',
      deviceName: '太师屯出京出01道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00035700000357',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679308365439965767',
      deviceCode: '0000GSYY05020001015095G4513BJ01130',
      deviceName: '太师屯进京入03道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00035100000351',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679308365444160070',
      deviceCode: '0000GSYY05020001015097G4513BJ01130',
      deviceName: '太师屯进京入02道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00035000000350',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679308365444160072',
      deviceCode: '0000GSYY05020001015098G4513BJ01130',
      deviceName: '太师屯进京入01道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00034900000349',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679308365444160074',
      deviceCode: '0000GSYY05020001015099G4513BJ01130',
      deviceName: '太师屯出京入02道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00034800000348',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679308365452548682',
      deviceCode: '0000GSYY05020001015105G4513BJ01130',
      deviceName: '太师屯出京入01道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00034700000347',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679308365456742986',
      deviceCode: '0000GSYY05020001015108G4513BJ01130',
      deviceName: '太师屯进京出03道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00036200000362',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679308365460937290',
      deviceCode: '0000GSYY05020001015111G4513BJ01130',
      deviceName: '太师屯进京出02道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00036100000361',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679308365465131594',
      deviceCode: '0000GSYY05020001015114G4513BJ01130',
      deviceName: '太师屯进京出01道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00036000000360',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679308365469325898',
      deviceCode: '0000GSYY05020001015117G4513BJ01130',
      deviceName: '太师屯出京出03道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00035900000359',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679308365473520202',
      deviceCode: '0000GSYY05020001015120G4513BJ01130',
      deviceName: '太师屯出京出02道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00035800000358',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679308367650363974',
      deviceCode: '0000GSYY05020001015792G4513BJ01130',
      deviceName: '太师屯进京出01道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00036000000360',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679308367709084230',
      deviceCode: '0000GSYY05020001015794G4513BJ01130',
      deviceName: '太师屯出京出03道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00035900000359',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679308367784581702',
      deviceCode: '0000GSYY05020001015796G4513BJ01130',
      deviceName: '太师屯出京出02道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00035800000358',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679308367881050694',
      deviceCode: '0000GSYY05020001015798G4513BJ01130',
      deviceName: '太师屯出京出01道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00035700000357',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679308369353251398',
      deviceCode: '0000GSYY05020001016185G4513BJ01130',
      deviceName: '太师屯进京出02道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00036100000361',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 2,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679329848405007237',
      deviceCode: '0000GSYY05020001016936G4513BJ01131',
      deviceName: '太师屯出京出01道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00035700000357',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679329848719580038',
      deviceCode: '0000GSYY05020001016937G4513BJ01131',
      deviceName: '太师屯出京出02道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00035800000358',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679329848769911686',
      deviceCode: '0000GSYY05020001016938G4513BJ01131',
      deviceName: '太师屯出京出03道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00035900000359',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679329848820243334',
      deviceCode: '0000GSYY05020001016939G4513BJ01131',
      deviceName: '太师屯进京出01道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00036000000360',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679329848870574982',
      deviceCode: '0000GSYY05020001016940G4513BJ01131',
      deviceName: '太师屯进京出02道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00036100000361',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679329848904129414',
      deviceCode: '0000GSYY05020001016941G4513BJ01131',
      deviceName: '太师屯进京出03道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00036200000362',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679329848954461062',
      deviceCode: '0000GSYY05020001016942G4513BJ01131',
      deviceName: '太师屯出京入01道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00034700000347',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679329849004792710',
      deviceCode: '0000GSYY05020001016943G4513BJ01131',
      deviceName: '太师屯出京入2道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00034800000348',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679329849038347142',
      deviceCode: '0000GSYY05020001016944G4513BJ01131',
      deviceName: '太师屯进京入01道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00034900000349',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679329849071901574',
      deviceCode: '0000GSYY05020001016945G4513BJ01131',
      deviceName: '太师屯进京入02道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00035000000350',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '679329849151593350',
      deviceCode: '0000GSYY05020001016947G4513BJ01131',
      deviceName: '太师屯进京入03道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00035100000351',
      channelCode: null,
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: '车道',
    },
    {
      deviceId: '100000000000003086',
      deviceCode: null,
      deviceName: '太师屯入口广场反向',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00036900000369',
      channelCode: 'DOM028',
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: null,
    },
    {
      deviceId: '100000000000003087',
      deviceCode: null,
      deviceName: '太师屯入口广场正向',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00037000000370',
      channelCode: 'DOM027',
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: null,
    },
    {
      deviceId: '100000000000003088',
      deviceCode: null,
      deviceName: '太师屯出口广场正向',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00037100000371',
      channelCode: 'DOM029',
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: null,
    },
    {
      deviceId: '100000000000003089',
      deviceCode: null,
      deviceName: '太师屯出口广场反向',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00037200000372',
      channelCode: 'DOM030',
      deviceStatus: 1,
      roadId: 4,
      directionId: 1,
      stakeMeter: 113200,
      stakeNum: 'K113+200',
      sceneClassification: null,
    },
    {
      deviceId: '690282517588092486',
      deviceCode: '0000GSYY0502000101991400G45BJ01133',
      deviceName: '太师屯上行匝道',
      hkDeviceId: null,
      zsDeviceId: 'jcsanqi@1@00004700000047',
      channelCode: 'CCTV47',
      deviceStatus: 1,
      roadId: 4,
      directionId: null,
      stakeMeter: 113320,
      stakeNum: 'K113+320',
      sceneClassification: '桥梁',
    },
  ];

  const taishitunServiceAreaTree = buildServiceAreaTreeFromFlat(taishitunDevicesFlat, '京承三期高速');

  /**
   * 不同服务区映射：与 tabs.vue 中的 value 对应
   */
  const currentServiceAreaKey = ref<'baige' | 'taishitun' | string>('baige');

  const serviceAreaTree = computed(() => {
    if (currentServiceAreaKey.value === 'taishitun') {
      return taishitunServiceAreaTree;
    }
    // 默认百葛
    return baigeServiceAreaTree;
  });

  type FlattenDevice = {
    deviceId: string;
    deviceName: string;
    zsDeviceId: string | null;
    type: string | null;
    stakeNum: string;
    stakeMeter: number;
    directionName: string;
    directionId: number;
    roadName: string;
    roadId: number;
  };

  // 将三维数据拍平成设备列表
  const allDevices = computed<FlattenDevice[]>(() => {
    const result: FlattenDevice[] = [];
    Object.entries(serviceAreaTree.value || {}).forEach(([roadName, road]: any) => {
      const roadId = road.roadId;
      Object.entries(road.directions || {}).forEach(([directionName, direction]: any) => {
        const directionId = direction.directionId;
        Object.values(direction.sections || {}).forEach((section: any) => {
          (section.devices || []).forEach((d: any) => {
            result.push({
              deviceId: d.deviceId,
              deviceName: d.deviceName,
              zsDeviceId: d.zsDeviceId,
              type: d.type,
              stakeNum: section.stakeNum,
              stakeMeter: section.stakeMeter,
              directionName,
              directionId,
              roadName,
              roadId,
            });
          });
        });
      });
    });
    return result;
  });

  // 按类型聚合，生成右侧卡片使用的数据（每个类型下面挂一组三级设备）
  const typeGroups = computed(() => {
    const map: Record<
      string,
      {
        id: string;
        name: string;
        icon: string;
        color: string;
        status: string;
        statusColor: string;
        devices: FlattenDevice[];
      }
    > = {};

    allDevices.value.forEach(d => {
      const typeKey = d.type || '其他监控';
      if (!map[typeKey]) {
        map[typeKey] = {
          id: typeKey,
          name: typeKey,
          icon: getTypeIcon(typeKey),
          color: '#1890ff',
          status: '正常',
          statusColor: 'green',
          devices: [],
        };
      }
      map[typeKey].devices.push(d);
    });

    return Object.values(map);
  });

  // 右侧 AreaList 使用的数据（场外区域 tab）
  const domesticAreas = computed(() =>
    typeGroups.value.map(g => ({
      id: g.id,
      name: g.name,
      info: `共 ${g.devices.length} 路摄像机`,
      icon: g.icon,
      color: g.color,
      status: g.status,
      statusColor: g.statusColor,
      // 额外挂载本类型下的全部设备，点击时用于驱动底部三级列表
      devices: g.devices,
    })),
  );

  // 右侧第二个 tab 暂时不区分，demo 中与第一个相同
  const overseasAreas = [];

  // 底部展示的三级设备列表，随当前服务区变化
  const bottomDevices = ref<FlattenDevice[]>([]);

  watch(
    allDevices,
    list => {
      bottomDevices.value = list;
    },
    { immediate: true },
  );

  // 事件处理
  const handleMarkerClick = (marker: any) => {
    console.log('Marker clicked:', marker);
    // 可以打开视频监控
    // videoModalVisible.value = true;
  };

  // 当前视频 id，传入 AreaDistribution 播放
  const zsDeviceId = ref<string>('');
  const currentDeviceName = ref<string>('');
  const handleAreaClick = (area: any) => {
    // 右侧类型卡片点击：更新底部三级设备列表，并默认选中第一路
    if (area.devices && area.devices.length) {
      bottomDevices.value = area.devices;
      const first = area.devices[0];
      if (first.zsDeviceId) {
        zsDeviceId.value = first.zsDeviceId;
        currentDeviceName.value = first.deviceName;
      }
    }
  };

  const handleTabChange = (key: string) => {
    console.log('AreaList tab changed:', key);
  };

  // 顶部服务区 tabs 切换
  const handleServiceAreaChange = (key: string) => {
    currentServiceAreaKey.value = key;
  };

  // 底部缩略图点击，切换当前播放设备
  const handleDeviceClick = (device: FlattenDevice) => {
    if (device.zsDeviceId) {
      zsDeviceId.value = device.zsDeviceId;
      currentDeviceName.value = device.deviceName;
    }
  };

  // 根据类型映射到一个简单的 icon 名（传给 AreaList 里做占位）
  function getTypeIcon(type: string) {
    if (type.includes('停车')) return 'car';
    if (type.includes('充电') || type.includes('换电')) return 'thunder';
    if (type.includes('加油')) return 'shop';
    if (type.includes('广场') || type.includes('服务区')) return 'home';
    if (type.includes('出口') || type.includes('道路')) return 'car';
    return 'home';
  }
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
      padding: 10px;
      overflow-x: auto;
      /* 超出区域出现横向滚动条 */
      white-space: nowrap;
      /* 子元素不换行 */
      /* 你可以根据需要加上自定义滚动条样式 */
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

  .device-thumbnail-list {
    margin-top: 16px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-gap: 12px;

    @media (max-width: 1200px) {
      grid-template-columns: repeat(3, 1fr);
    }

    @media (max-width: 768px) {
      grid-template-columns: repeat(2, 1fr);
    }
  }
</style>
