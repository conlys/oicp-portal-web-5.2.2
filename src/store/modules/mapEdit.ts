import { defineStore } from 'pinia';

export const useMapEdit = defineStore('mapEdit', {
  state: () => ({
    map: null as any,
    selectedTab: null as string | null,
    mapOptions: {
      zoom: 1,
      pitch: 0,
      bearing: 6,
      mouseLocation: '',
    },
    currentMapLayer: ['image', 'five-Gc'],
    isMapLoaded: false,
    primitivesMapForRoadLighting: new Map(),
    modelFeatureColor: 'rgba(255,255,0,1)',
    initBoundBox: [118.80854119662372, 41.14379415629587, 113.98368332527077, 39.349465455997986],
    visualAngle: 'outCarVisualAngle',
    carSelectFlag: null as string | null,
    showAngleOfViewForModel: null as any,
    targetRotateF: false,
    xyList: [] as any[],
    changeColorValue: false,
  }),
  getters: {},
  actions: {
    setIsMapLoaded(isMapLoaded: boolean) {
      this.isMapLoaded = isMapLoaded;
    },
  },
});
