import type { Component } from 'vue';
import { defineAsyncComponent } from 'vue';

export type ComponentName =
  | 'Header' //头部
  | 'SetScreenDataWin'
  | 'TitleLAndR'
  | 'NumberServersTotal' //
  | 'NumberTodayTrafficTem'
  | 'PeiCarTypeAnalyze'
  | 'TitleRightArrow'
  | 'LineChargingPileUsageDiagram'
  | 'LineLabelConversionRate'
  | 'BarConversionRateTopFive'
  | 'NumberAverageTurnoverRate'
  | 'TableTurnoverRate'
  | 'PeiUtilizationRateOfChargingStations'
  | 'ListStallStatus'
  | 'ListQueueingVideo'
  | 'TableParkingViolation'
  | 'ProgressOilSurplus'
  | 'ListWarningInfo'
  | 'NumberOverviewPetrolStation'
  | 'NumberOverviewEleStation'
  | 'ListEleStationUseState'
  | 'NumberSOH'
  | 'LineChargingVolume'
  | 'Pie3dOccupancyRate'
  | 'PieBusinessClassify'
  | 'NumberPassengerData'
  | 'RadarPassengerFlowDistribution'
  | 'TableComplaintRecord'
  | 'ProgressSatisfactionMange'
  | 'LineSatisfaction'
  | 'PieComplaintRecord'
  | 'NumberStatisticsTraffic'
  | 'Pie3dVehicleClassification'
  | 'BarCarSourceTop5'
  | 'LineStopData'
  | 'BarDangerCars'
  | 'BarStopTime'
  | 'SankeyPassengerFlowRoute'
  | 'LineQueueingMessage';
const componentMap = {
  Header: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/components/Header.vue')),
  TitleLAndR: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/components/TitleLAndR.vue')),
  SetScreenDataWin: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/components/SetScreenDataWin.vue')),
  TitleRightArrow: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/components/TitleRightArrow.vue')),
  NumberServersTotal: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/NumberServersTotal.vue')),
  NumberTodayTrafficTem: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/NumberTodayTrafficTem.vue')),
  PeiCarTypeAnalyze: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/PeiCarTypeAnalyze.vue')),
  LineChargingPileUsageDiagram: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/LineChargingPileUsageDiagram.vue')),
  LineLabelConversionRate: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/LineLabelConversionRate.vue')),
  BarConversionRateTopFive: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/BarConversionRateTopFive.vue')),
  NumberAverageTurnoverRate: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/NumberAverageTurnoverRate.vue')),
  TableTurnoverRate: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/TableTurnoverRate.vue')),
  PeiUtilizationRateOfChargingStations: defineAsyncComponent(
    () => import('@/components/ServiceArea/DataScreen/charts/PeiUtilizationRateOfChargingStations.vue'),
  ),
  ListStallStatus: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/ListStallStatus.vue')),
  ListQueueingVideo: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/Common/ListQueueingVideo.vue')),
  TableParkingViolation: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/TableParkingViolation.vue')),
  ProgressOilSurplus: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/ProgressOilSurplus.vue')),
  ListWarningInfo: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/ListWarningInfo.vue')),
  NumberOverviewPetrolStation: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/NumberOverviewPetrolStation.vue')),
  NumberOverviewEleStation: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/NumberOverviewEleStation.vue')),
  ListEleStationUseState: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/ListEleStationUseState.vue')),
  NumberSOH: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/NumberSOH.vue')),
  LineChargingVolume: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/LineChargingVolume.vue')),
  Pie3dOccupancyRate: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/Pie3dOccupancyRate.vue')),
  PieBusinessClassify: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/PieBusinessClassify.vue')),
  NumberPassengerData: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/NumberPassengerData.vue')),
  RadarPassengerFlowDistribution: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/RadarPassengerFlowDistribution.vue')),
  TableComplaintRecord: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/TableComplaintRecord.vue')),
  ProgressSatisfactionMange: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/ProgressSatisfactionMange.vue')),
  LineSatisfaction: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/LineSatisfaction.vue')),
  PieComplaintRecord: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/PieComplaintRecord.vue')),
  NumberStatisticsTraffic: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/NumberStatisticsTraffic.vue')),
  Pie3dVehicleClassification: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/Pie3dVehicleClassification.vue')),
  BarCarSourceTop5: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/BarCarSourceTop5.vue')),
  LineStopData: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/LineStopData.vue')),
  BarStopTime: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/BarStopTime.vue')),
  BarDangerCars: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/BarDangerCars.vue')),
  SankeyPassengerFlowRoute: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/SankeyPassengerFlowRoute.vue')),
  LineQueueingMessage: defineAsyncComponent(() => import('@/components/ServiceArea/DataScreen/charts/LineQueueingMessage.vue')),
};

export type ComponentMap = Record<ComponentName, Component>;

export default function useComponentMap() {
  return {
    componentMap: componentMap as ComponentMap,

    getComponent: (name: ComponentName): Component => {
      return componentMap[name];
    },

    hasComponent: (name: ComponentName): boolean => {
      return name in componentMap;
    },
  };
}

export { componentMap };
