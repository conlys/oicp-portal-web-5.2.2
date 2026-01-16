<template>
  <h2 class="title">图表库组件展示，避免重复</h2>
  <div style="padding-bottom: 200px">
    <a-row>
      <a-col :span="6"><BarCarAreaStatusHistogram></BarCarAreaStatusHistogram></a-col>
      <a-col :span="6">
        <BarTrafficFlowOfHazardousChemicals></BarTrafficFlowOfHazardousChemicals>
      </a-col>
      <a-col :span="6">
        <NumberTrafficVolume></NumberTrafficVolume>
        <NumberTrafficVolume title="今日车流" :cardType="1" :iconType="1"></NumberTrafficVolume>
        <NumberTrafficVolume title="今日车流" :cardType="1" :iconType="2"></NumberTrafficVolume>
        <NumberTrafficVolume title="今日车流" :cardType="1" :iconType="3"></NumberTrafficVolume>
        <NumberTrafficVolume title="今日车流" :cardType="1" :iconType="4"></NumberTrafficVolume>
      </a-col>
      <a-col :span="6"><LineChargingPileUsageDiagram></LineChargingPileUsageDiagram></a-col>
    </a-row>
    <a-row>
      <a-col :span="6"><TableServerData></TableServerData></a-col>
      <a-col :span="6"><TextMsgBlock></TextMsgBlock></a-col>
      <a-col :span="6"><NumberServersTotal></NumberServersTotal></a-col>
      <a-col :span="6"> <NumberTodayTraffic title="今日车流"></NumberTodayTraffic> <NumberTodayTraffic title="年度流量"></NumberTodayTraffic></a-col>
    </a-row>
    <a-row>
      <a-col :span="6"><PeiCarTypeAnalyze></PeiCarTypeAnalyze></a-col>
      <a-col :span="6"><LineLabelConversionRate></LineLabelConversionRate></a-col>
      <a-col :span="6"><BarConversionRateTopFive></BarConversionRateTopFive></a-col>
      <a-col :span="6"><NumberAverageTurnoverRate></NumberAverageTurnoverRate></a-col>
    </a-row>
    <a-row>
      <a-col :span="6">
        <TableTurnoverRate></TableTurnoverRate>
      </a-col>
      <a-col :span="6">
        <PeiUtilizationRateOfChargingStations></PeiUtilizationRateOfChargingStations>
      </a-col>
      <a-col :span="6"></a-col>
      <a-col :span="6"></a-col>
    </a-row>

    <a-row :gutter="16" style="background-color: rgb(13, 19, 52); padding: 15px; height: fit-content">
      <a-col :span="7">
        <p style="color: #fff">加油站-加油车位使用状态</p>
        <ListStallStatus />
      </a-col>
      <a-col :span="7">
        <p style="color: #fff">加油站-排队视频</p>
        <ListQueueingVideo />
      </a-col>
      <a-col :span="8">
        <p style="color: #fff">加油站-违停信息监测</p>
        <TableParkingViolation />
      </a-col>
      <a-col :span="7">
        <p style="color: #fff">加油站-油品状态</p>
        <ProgressOilSurplus />
      </a-col>
      <a-col :span="7">
        <p style="color: #fff">加油站-告警信息</p>
        <ListWarningInfo :data="[1, 2, 3, 4, 5, 6, 7]" :visibleLines="5" autoStart />
      </a-col>
      <a-col :span="7">
        <p style="color: #fff">加油站-数据总览</p>
        <NumberOverviewPetrolStation />
      </a-col>
      <a-col :span="7">
        <p style="color: #fff">充电桩-数据总览</p>
        <NumberOverviewEleStation />
      </a-col>
      <a-col :span="7">
        <p style="color: #fff">充电桩-使用状态</p>
        <ListEleStationUseState />
      </a-col>
      <a-col :span="7">
        <p style="color: #fff">充电桩-电池健康度</p>
        <NumberSOH />
      </a-col>
      <a-col :span="7">
        <p style="color: #fff">充电桩-充电量趋势分析</p>
        <LineChargingVolume />
      </a-col>
      <a-col :span="7">
        <p style="color: #fff">充电桩-充电桩品牌占用率分析</p>
        <Pie3dOccupancyRate />
      </a-col>
      <a-col :span="7">
        <TitleHexagon />
      </a-col>
      <a-col :span="7">
        <PieBusinessClassify />
      </a-col>
      <a-col :span="7">
        <NumberPassengerData />
      </a-col>
      <a-col :span="7">
        <RadarPassengerFlowDistribution />
      </a-col>
      <a-col :span="7">
        <TableComplaintRecord />
      </a-col>
      <a-col :span="7">
        <ProgressSatisfactionMange />
      </a-col>
      <a-col :span="7">
        <LineSatisfaction />
      </a-col>
      <a-col :span="7">
        <PieComplaintRecord />
      </a-col>
      <a-col :span="7">
        <NumberStatisticsTraffic />
      </a-col>
      <a-col :span="7">
        <LineTrafficFlowTrend />
      </a-col>
      <a-col :span="7">
        <BarDangerCars />
      </a-col>
      <a-col :span="7">
        <p style="color: #fff">危化品车流量分析</p>
        <Pie3dVehicleClassification />
      </a-col>
      <a-col :span="7">
        <p style="color: #fff">车流量来源TOP5</p>
        <BarCarSourceTop5 />
      </a-col>
      <a-col :span="7">
        <p style="color: #fff">停留时长分析</p>
        <LineStopData />
      </a-col>
      <a-col :span="7">
        <p style="color: #fff">车型停留时长对比</p>
        <BarStopTime />
      </a-col>
      <a-col :span="7">
        <p style="color: #fff">导航</p>
        <EnergyTabs />
      </a-col>
      <a-col :span="7">
        <p style="color: #fff">选择</p>
        <SelectArea />
      </a-col>

      <a-col :span="7">
        <p style="color: #fff;margin-bottom:10px;">事件/任务看板</p>
        <TaskStatCard title="任务已完成总数" :completed="925" :total="1250" color="#00ff00" />
      </a-col>
      <a-col :span="9">
        <p style="color: #fff;margin-bottom:10px;">任务延期率</p>
        <NumberDelayRateCard :delay-rate="5.2" :total-tasks="1250" :first-delay-count="48" :second-delay-count="17"
          color="#ff9900" />
      </a-col>

      <a-col :span="6">
        <p style="color: #fff;">服务区总数</p>
        <div style="padding: 20px 0px;">
          <NumberStatCard title="服务区总数" :value="128" :change-rate="2.4" description="较上月新增3个服务区"
            icon="<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='3' y='3' width='18' height='18' rx='2' ry='2'></rect><line x1='3' y1='9' x2='21' y2='9'></line><line x1='9' y1='21' x2='9' y2='9'></line><line x1='15' y1='21' x2='15' y2='9'></line></svg>" />
        </div>
      </a-col>

      <a-col :span="6">
        <p style="color: #fff;">服务区开启数量（环比上周）</p>
        <div style="padding: 20px 0px;">
          <NumberOpenRateCard title="开启率" :rate="92" :change-rate="-1.1" unit="%" color="#1890ff" />
        </div>
      </a-col>

      <a-col :span="6">
        <p style="color: #fff;">服务区开启数量（环比上周）</p>
        <div style="padding: 20px 0px;">
          <NumberRealTimeTrafficCard title="实时车流量" :value="3842" :change-rate="12.7" color="#1890ff"
            change-color="#4caf50" />
        </div>
      </a-col>

      <a-col :span="6">
        <p style="color: #fff;">人流量峰值时段平均停留时间</p>
        <div style="padding: 20px 0px;">
          <NumberDualStatCard left-title="今日峰值时段" left-value="14:00–16:00" left-sub-value="3,200人/小时" left-color="#ff9800"
            right-title="平均停留时间" right-value="42分钟" right-sub-value="较上周 +5分钟" right-color="#1890ff" />
        </div>
      </a-col>

      <a-col :span="6">
        <p style="color: #fff">服务区开启数量（环比上周）</p>
        <div style="padding: 20px 0px">
          <PieStatusRingChart
            :data="[
              { name: '开启', value: 92, color: '#4CAF50' },
              { name: '关闭', value: 5, color: '#9E9E9E' },
              { name: '未启用', value: 3, color: '#FFC107' },
            ]"
            inner-radius="60%"
            outer-radius="80%" />
        </div>
      </a-col>

      <a-col :span="8">
        <p style="color: #fff">各区域车流量总数</p>
        <div style="padding: 20px 0px">
          <TableVehicleFlowCard
            :total-vehicles="12.45"
            :inbound-count="6.31"
            :outbound-count="6.14"
            :vehicle-types="[
              { name: '小客车', inbound: 3.2, outbound: 9.2 },
              { name: '大货车', inbound: 3.2, outbound: 9.2 },
              { name: '危化品车', inbound: 3.2, outbound: 9.2 },
              { name: '客车', inbound: 3.2, outbound: 9.2 },
            ]" />
        </div>
      </a-col>

      <a-col :span="8">
        <p style="color: #fff">充电桩使用效率</p>
        <div style="padding: 20px 0px">
          <LineChargerEfficiencyChart
            title="充电桩使用效率"
            :data="[
              { x: 100, y: 30 },
              { x: 200, y: 40 },
              { x: 250, y: 50 },
              { x: 300, y: 60 },
              { x: 350, y: 70 },
              { x: 400, y: 80 },
              { x: 450, y: 85 },
              { x: 500, y: 90 },
              { x: 550, y: 85 },
              { x: 600, y: 80 },
              { x: 650, y: 70 },
              { x: 700, y: 65 },
            ]" />
        </div>
      </a-col>
      <a-col :span="8">
        <p style="color: #fff">服务区重复进入率预警</p>
        <div style="padding: 20px 0px">
          <LineRepeatEntryWarningChart
            :data="[
              { date: '1/1', value: 65 },
              { date: '1/2', value: 70 },
              { date: '1/3', value: 68 },
              { date: '1/4', value: 75 },
              { date: '1/5', value: 82 },
              { date: '1/6', value: 78 },
              { date: '1/7', value: 85 },
              { date: '1/8', value: 79 },
              { date: '1/9', value: 88 },
              { date: '1/10', value: 92 },
            ]" />
        </div>
      </a-col>

      <a-col :span="8">
        <p style="color: #fff">进区转化率趋势</p>
        <div style="padding: 20px 0px">
          <LineConversionRateTrendChart :data="[
            { time: '8:00', value: 65 },
            { time: '10:00', value: 75 },
            { time: '12:00', value: 80 },
            { time: '14:00', value: 80 },
            { time: '16:00', value: 75 },
            { time: '18:00', value: 70 },
          ]" />
        </div>
      </a-col>

      <a-col :span="8">
        <p style="color: #fff">进区转化链路</p>
        <div style="padding: 20px 0px">
          <BarFunnelChart :data="[
            { name: '路过车辆', value: 1000, percent: 100 },
            { name: '进区车辆', value: 680, percent: 68 },
            { name: '消费车辆', value: 450, percent: 66 },
            { name: '高价车辆', value: 200, percent: 44 },
          ]" />
        </div>
      </a-col>

      <a-col :span="8">
        <p style="color: #fff">分车型停车位饱和度</p>
        <div style="padding: 20px 0px">
           <NumberParkingSaturationChart />
        </div>
      </a-col>

      <a-col :span="8">
        <p style="color: #fff">连锁品牌商户占比</p>
        <div style="padding: 20px 0px">
          <PieDualRingChart />
        </div>
      </a-col>

      <a-col :span="8">
        <p style="color: #fff">停留时长柱状图</p>
        <div style="padding: 20px 0px">
          <BarStayDurationChart />
        </div>
      </a-col>

      <a-col :span="8">
        <p style="color: #fff">加油站实时排队热力图</p>
        <div style="padding: 20px 0px">
          <NumberHeatMapQueueChart />
        </div>
      </a-col>
    </a-row>
  </div>
</template>

<script lang="ts" setup>
  import BarCarAreaStatusHistogram from '@/components/ServiceArea/DataScreen/charts/BarCarAreaStatusHistogram.vue';
  import BarTrafficFlowOfHazardousChemicals from '@/components/ServiceArea/DataScreen/charts/BarTrafficFlowOfHazardousChemicals.vue';
  import NumberTrafficVolume from '@/components/ServiceArea/DataScreen/charts/NumberTrafficVolume.vue';
  import LineChargingPileUsageDiagram from '@/components/ServiceArea/DataScreen/charts/LineChargingPileUsageDiagram.vue';
  import TableServerData from '@/components/ServiceArea/DataScreen/charts/TableServerData.vue';
  import TextMsgBlock from '@/components/ServiceArea/DataScreen/charts/TextMsgBlock.vue';
  import NumberServersTotal from '@/components/ServiceArea/DataScreen/charts/NumberServersTotal.vue';
  import NumberTodayTraffic from '@/components/ServiceArea/DataScreen/charts/NumberTodayTraffic.vue';
  import PeiCarTypeAnalyze from '@/components/ServiceArea/DataScreen/charts/PeiCarTypeAnalyze.vue';
  import LineLabelConversionRate from '@/components/ServiceArea/DataScreen/charts/LineLabelConversionRate.vue';
  import BarConversionRateTopFive from '@/components/ServiceArea/DataScreen/charts/BarConversionRateTopFive.vue';
  import NumberAverageTurnoverRate from '@/components/ServiceArea/DataScreen/charts/NumberAverageTurnoverRate.vue';
  import TableTurnoverRate from '@/components/ServiceArea/DataScreen/charts/TableTurnoverRate.vue';
  import PeiUtilizationRateOfChargingStations from '@/components/ServiceArea/DataScreen/charts/PeiUtilizationRateOfChargingStations.vue';
  import ListStallStatus from '@/components/ServiceArea/DataScreen/charts/ListStallStatus.vue';
  import ListQueueingVideo from '@/components/ServiceArea/DataScreen/Common/ListQueueingVideo.vue';
  import TableParkingViolation from '@/components/ServiceArea/DataScreen/charts/TableParkingViolation.vue';
  import ProgressOilSurplus from '@/components/ServiceArea/DataScreen/charts/ProgressOilSurplus.vue';
  import ListWarningInfo from '@/components/ServiceArea/DataScreen/charts/ListWarningInfo.vue';
  import NumberOverviewPetrolStation from '@/components/ServiceArea/DataScreen/charts/NumberOverviewPetrolStation.vue';
  import NumberOverviewEleStation from '@/components/ServiceArea/DataScreen/charts/NumberOverviewEleStation.vue';
  import ListEleStationUseState from '@/components/ServiceArea/DataScreen/charts/ListEleStationUseState.vue';
  import NumberSOH from '@/components/ServiceArea/DataScreen/charts/NumberSOH.vue';
  import LineChargingVolume from '@/components/ServiceArea/DataScreen/charts/LineChargingVolume.vue';
  import Pie3dOccupancyRate from '@/components/ServiceArea/DataScreen/charts/Pie3dOccupancyRate.vue';
  import TitleHexagon from '@/components/ServiceArea/DataScreen/components/TitleHexagon.vue';
  import PieBusinessClassify from '@/components/ServiceArea/DataScreen/charts/PieBusinessClassify.vue';
  import NumberPassengerData from '@/components/ServiceArea/DataScreen/charts/NumberPassengerData.vue';
  import RadarPassengerFlowDistribution from '@/components/ServiceArea/DataScreen/charts/RadarPassengerFlowDistribution.vue';
  import TableComplaintRecord from '@/components/ServiceArea/DataScreen/charts/TableComplaintRecord.vue';
  import ProgressSatisfactionMange from '@/components/ServiceArea/DataScreen/charts/ProgressSatisfactionMange.vue';
  import LineSatisfaction from '@/components/ServiceArea/DataScreen/charts/LineSatisfaction.vue';
  import PieComplaintRecord from '@/components/ServiceArea/DataScreen/charts/PieComplaintRecord.vue';
  import NumberStatisticsTraffic from '@/components/ServiceArea/DataScreen/charts/NumberStatisticsTraffic.vue';
  import LineTrafficFlowTrend from '@/components/ServiceArea/DataScreen/charts/LineTrafficFlowTrend.vue';
  import BarDangerCars from '@/components/ServiceArea/DataScreen/charts/BarDangerCars.vue';
  import Pie3dVehicleClassification from '@/components/ServiceArea/DataScreen/charts/Pie3dVehicleClassification.vue';
  import BarCarSourceTop5 from '@/components/ServiceArea/DataScreen/charts/BarCarSourceTop5.vue';
  import LineStopData from '@/components/ServiceArea/DataScreen/charts/LineStopData.vue';
  import BarStopTime from '@/components/ServiceArea/DataScreen/charts/BarStopTime.vue';
  import EnergyTabs from '@/components/ServiceArea/DataScreen/Common/EnergyTabs.vue';
  import SelectArea from '@/components/ServiceArea/DataScreen/charts/SelectArea.vue';
  import TaskStatCard from '@/components/ServiceArea/DataScreen/charts/NumberTaskStatCard.vue';
  import NumberDelayRateCard from '@/components/ServiceArea/DataScreen/charts/NumberDelayRateCard.vue';
  import NumberStatCard from '@/components/ServiceArea/DataScreen/charts/NumberStatCard.vue';
  import NumberOpenRateCard from '@/components/ServiceArea/DataScreen/charts/NumberOpenRateCard.vue';
  import NumberRealTimeTrafficCard from '@/components/ServiceArea/DataScreen/charts/NumberRealTimeTrafficCard.vue';
  import NumberDualStatCard from '@/components/ServiceArea/DataScreen/charts/NumberDualStatCard.vue';
  import PieStatusRingChart from '@/components/ServiceArea/DataScreen/charts/PieStatusRingChart.vue';
  import TableVehicleFlowCard from '@/components/ServiceArea/DataScreen/charts/TableVehicleFlowCard.vue';
  import LineChargerEfficiencyChart from '@/components/ServiceArea/DataScreen/charts/LineChargerEfficiencyChart.vue';
  import LineRepeatEntryWarningChart from '@/components/ServiceArea/DataScreen/charts/LineRepeatEntryWarningChart.vue';
  import LineConversionRateTrendChart from '@/components/ServiceArea/DataScreen/charts/LineConversionRateTrendChart.vue';
  import BarFunnelChart from '@/components/ServiceArea/DataScreen/charts/BarFunnelChart.vue';
  import NumberParkingSaturationChart from '@/components/ServiceArea/DataScreen/charts/NumberParkingSaturationChart.vue';
  import PieDualRingChart from '@/components/ServiceArea/DataScreen/charts/PieDualRingChart.vue';
  import BarStayDurationChart from '@/components/ServiceArea/DataScreen/charts/BarStayDurationChart.vue';
  import NumberHeatMapQueueChart from '@/components/ServiceArea/DataScreen/charts/NumberHeatMapQueueChart.vue';
</script>
<style scoped lang="less">
  .title {
    font-size: 20px;
    padding: 20px;
    color: red;
  }
</style>
