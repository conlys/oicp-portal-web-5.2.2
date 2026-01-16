/**
 * MineMap 地图封装
 * 服务区 Dashboard 专用版本
 * 参考 sf-onemap 项目实现
 */

import { useMapEdit } from '@/store/modules/mapEdit';
import roadLineData from '@/assets/mockData/leftPanel/roadLine.js';
import serviceAreaData from '@/assets/mockData/serviceArea/serviceAreaPoints.js';
import serviceAreaIcon from '@/assets/images/serviceArea/data-screen-location.png';

// 声明全局变量类型
declare global {
  interface Window {
    
    map: any;
    minemapCDN: string;
    tileset: any;
    tileset2: any;
  }
  const minemap: {
    domainUrl: string;
    dataDomainUrl: string;
    serverDomainUrl: string;
    spriteUrl: string;
    serviceUrl: string;
    key: string;
    solution: number;
    Map: new (options: any) => any;
    Math: {
      Vector3: new (x: number, y: number, z: number) => any;
    };
    SchedulingPolicyType: {
      EFFICIENCY_FIRST: any;
    };
    LightingModelType: {
      PBR: any;
    };
  };
  const MINEDATA_CONF: {
    MAP_DOMAIN_URL: string;
    MAP_DATA_DOMAIN_URL: string;
    MAP_SERVER_DOMAIN_URL: string;
    MAP_SPRITE_URL: string;
    MAP_SERVICE_URL: string;
    MAP_APP_KEY: string;
    MINEMAP_CDN: string;
    MAP_STYLE: Array<{
      MAP_STYLE: string;
      MAP_SOLUTION: number;
      STYLE_INDEX: number;
      STYLE_NAME: string;
    }>;
    MAP_CENTER: [number, number];
    MAP_ZOOM: number;
    MAP_PITCH: number;
    MAP_BEARING: number;
    MAP_MIN_ZOOM: number;
    MAP_MAX_ZOOM: number;
    tileUrls: {
      satellite_tiles: string[];
      five_dem_tiles: string[];
      five_dem_yp_tiles: string[];
      twelve_dem_tiles: string[];
    };
    tilesetUrls: Array<{ url: string; name: string; show: boolean; mark: string }>;
    tilesetUrls2: Array<{ url: string; name: string; show: boolean; mark: string }>;
  };
}

// 模块级变量
let eventHub: any = null;
let frameId: number | null = null;
let isSatelliteVisible = false;
let isRoadHighlightInitialized = false;

// 卫星图切换阈值
const SATELLITE_ZOOM_THRESHOLD = 9;

const generateUniqueId = (): string => `primitive-${Math.random().toString(36).slice(2, 11)}`;

// 3D tiles 样式配置 - 与 sf-onemap 一致
const tilesetStyle = {
  color: {
    conditions: [['true', 'color("white")']],
  },
};

const colorStyle = {
  color: {
    conditions: [['true', 'color("white")']],
  },
};

/**
 * 获取或创建地图实例
 */
export const getMap = (containerId: string, eventHubParam: any): any => {
  eventHub = eventHubParam;
  if (!window.map) {
    window.map = createMap(containerId, eventHubParam);
  }
  return window.map;
};

/**
 * 创建地图 - 完全参考 sf-onemap 的实现
 */
export const createMap = (
  containerId: string,
  eventHubParam: any,
  mapLoadCallback?: () => void
): any => {
  eventHub = eventHubParam;
  const mapStore = useMapEdit();

  // 全局参数设置 - 与 sf-onemap 完全一致
  minemap.domainUrl = MINEDATA_CONF.MAP_DOMAIN_URL;
  minemap.dataDomainUrl = MINEDATA_CONF.MAP_DATA_DOMAIN_URL;
  minemap.serverDomainUrl = MINEDATA_CONF.MAP_SERVER_DOMAIN_URL;
  minemap.spriteUrl = MINEDATA_CONF.MAP_SPRITE_URL;
  minemap.serviceUrl = MINEDATA_CONF.MAP_SERVICE_URL;
  minemap.key = MINEDATA_CONF.MAP_APP_KEY;
  // 默认使用标准地图（11003）
  minemap.solution = MINEDATA_CONF.MAP_STYLE[0].MAP_SOLUTION;
  window.minemapCDN = MINEDATA_CONF.MINEMAP_CDN;

  // 创建地图实例 - 与 sf-onemap 参数完全一致
  const map = new minemap.Map({
    container: containerId,
    style: MINEDATA_CONF.MAP_STYLE[0].MAP_STYLE,
    center: MINEDATA_CONF.MAP_CENTER,
    zoom: MINEDATA_CONF.MAP_ZOOM,
    pitch: MINEDATA_CONF.MAP_PITCH,
    bearing: MINEDATA_CONF.MAP_BEARING,
    maxZoom: MINEDATA_CONF.MAP_MAX_ZOOM,
    minZoom: MINEDATA_CONF.MAP_MIN_ZOOM,
    maxPitch: 90,
    minPitch: 0,
    logoControl: false,
    projection: 'MERCATOR',
    logarithmicDepthBuffer: true,
    logDepth: true,
  });

  map.repaint = true;
  // 开启地下模式前显式打开 logDepth，避免进入地下闪烁告警
  map.logDepth = true;
  map.logarithmicDepthBuffer = true;
  map.enableUnderGround = true;
  window.map = map;

  // 添加高程图层 - sf-onemap 在地图创建后立即调用
  addfiveDemLayer(map);

  // 地图加载完成事件
  map.on('load', function () {
    // 触发事件
    eventHub?.$emit?.('mapLoad');
    mapStore.setIsMapLoaded(true);

    // 添加 3D 模型 - 与 sf-onemap 一致
    addSceneComponentNonelighting(map);
    addSceneComponentWithlighting(map);

    // 添加卫星图源和图层
    addSatelliteSource(map);
    addSatelliteLayer(map);

    // 添加路网线
    addRoadNet(map);
    // 添加服务区标注
    addServiceAreaMarkers(map);
    // 监听缩放切换卫星
    setupZoomListener(map);

    // 执行回调
    mapLoadCallback?.();
  });

  return map;
};

/**
 * 添加高程图层（5米高程）- 与 sf-onemap 的 addfiveDemLayer 一致
 */
export const addfiveDemLayer = (
  map: any,
  url: string[] = MINEDATA_CONF.tileUrls?.five_dem_tiles
): void => {
  try {
    if (!url?.length) {
      console.warn('高程图层配置不存在，跳过加载');
      return;
    }
    map.setTerrain({
      type: 'terrain',
      tiles: url,
      tileSize: 512,
      minzoom: 16,
      maxzoom: 17,
    });
  } catch (error) {
    console.warn('添加高程图层失败:', error);
  }
};

/**
 * 添加不需要光照的 3D 模型 - 与 sf-onemap 的 addSceneComponentNonelighting 一致
 */
const addSceneComponentNonelighting = (map: any): void => {
  try {
    if (!MINEDATA_CONF.tilesetUrls?.length) {
      console.warn('tilesetUrls 配置不存在，跳过加载');
      return;
    }

    window.tileset = map.addSceneComponent({
      id: '20125930',
      type: '3d-tiles',
      show: true,
      urls: MINEDATA_CONF.tilesetUrls,
      translation: new minemap.Math.Vector3(0, 0, 0.1),
      skipLevelOfDetail: true,
      maximumScreenSpaceError: 32,
      maximumMemoryUsage: 8,
      allowPick: true,
      minzoom: 14,
      maxzoom: 22,
      schedulingPolicy: minemap.SchedulingPolicyType.EFFICIENCY_FIRST,
      sourceLoaded: () => {},
    });

    window.tileset.tileFeatureStyleUpdateFunction = (
      feature: any,
      zoom: number
    ) => {
      return {
        color: {
          conditions: [['true', 'color("white")']],
        },
      };
    };

  } catch (error) {
    console.warn('添加不带光照的 3D 模型失败:', error);
  }
};

/**
 * 添加需要 PBR 光照的 3D 模型 - 与 sf-onemap 的 addSceneComponentWithlighting 一致
 */
const addSceneComponentWithlighting = (map: any): void => {
  try {
    if (!MINEDATA_CONF.tilesetUrls2?.length) {
      console.warn('tilesetUrls2 配置不存在，跳过加载');
      return;
    }

    window.tileset2 = map.addSceneComponent({
      id: '20125931',
      type: '3d-tiles',
      show: true,
      urls: MINEDATA_CONF.tilesetUrls2,
      translation: new minemap.Math.Vector3(0, 0, 0.1),
      skipLevelOfDetail: true,
      maximumScreenSpaceError: 32,
      maximumMemoryUsage: 8,
      lightingModel: minemap.LightingModelType.PBR,
      allowPick: true,
      minzoom: 14,
      maxzoom: 22,
      schedulingPolicy: minemap.SchedulingPolicyType.EFFICIENCY_FIRST,
      sourceLoaded: () => {},
    });

    window.tileset2.tileFeatureStyleUpdateFunction = (
      feature: any,
      zoom: number
    ) => {
      return {
        color: {
          conditions: [['true', 'color("white")']],
        },
      };
    };

  } catch (error) {
    console.warn('添加带光照的 3D 模型失败:', error);
  }
};

/**
 * 添加卫星图源
 */
const addSatelliteSource = (map: any): void => {
  try {
    if (!MINEDATA_CONF.tileUrls?.satellite_tiles?.length) {
      console.warn('卫星图瓦片配置不存在，跳过加载');
      return;
    }

    if (!map.getSource('satellite')) {
      map.addSource('satellite', {
        type: 'raster',
        tiles: MINEDATA_CONF.tileUrls.satellite_tiles,
        tileSize: 512,
        maxzoom: 20,
      });
    }
  } catch (error) {
    console.warn('添加卫星图源失败:', error);
  }
};

/**
 * 添加卫星图层
 */
const addSatelliteLayer = (map: any): void => {
  try {
    if (!map.getSource('satellite')) {
      console.warn('卫星图源不存在，跳过添加图层');
      return;
    }

    if (!map.getLayer('satellite-layer')) {
      // 获取地图的第一个图层，将卫星图层插入到最底层
      const layers = map.getStyle()?.layers;
      const firstLayerId = layers?.[0]?.id;

      map.addLayer(
        {
          id: 'satellite-layer',
          type: 'raster',
          source: 'satellite',
          minzoom: 3,
          maxzoom: 22,
          paint: {
            'raster-opacity': 1,
          },
        },
        firstLayerId // 插入到第一个图层之前（最底层）
      );
      // 默认隐藏：服务区大屏默认使用矢量底图 + 路网
      map.setLayoutProperty('satellite-layer', 'visibility', 'none');
      isSatelliteVisible = false;
    }
  } catch (error) {
    console.warn('添加卫星图层失败:', error);
  }
};

/**
 * 监听缩放变化，自动切换卫星图
 */
const setupZoomListener = (map: any): void => {
  map.on('zoom', () => {
    try {
      const currentZoom = map.getZoom();
      if (!map.getLayer('satellite-layer')) return;
      if (currentZoom >= SATELLITE_ZOOM_THRESHOLD && !isSatelliteVisible) {
        showSatelliteLayer(true);
      } else if (currentZoom < SATELLITE_ZOOM_THRESHOLD && isSatelliteVisible) {
        showSatelliteLayer(false);
      }
    } catch (error) {
      console.warn('缩放事件处理失败:', error);
    }
  });
};

/**
 * 获取需要在卫星图模式下隐藏的底图图层 ID 列表
 * 包括 background、fill、line 图层（陆地、水域、路网等）
 * 注意：保留自定义图层（如 lineLayerRoadNet、serviceAreaLayer）
 */
const getBaseLayerIds = (map: any): string[] => {
  try {
    const style = map.getStyle();
    if (!style?.layers) return [];

    // 需要保留的自定义图层 ID
    const customLayerIds = ['satellite-layer', 'lineLayerRoadNet', 'serviceAreaLayer'];

    // 需要隐藏的矢量底图图层类型
    const hideTypes = ['background', 'fill', 'line'];

    const layerIds: string[] = [];

    for (const layer of style.layers) {
      // 跳过自定义图层
      if (customLayerIds.includes(layer.id)) continue;

      // 隐藏指定类型的矢量底图图层
      if (hideTypes.includes(layer.type)) {
        layerIds.push(layer.id);
      }
    }

    console.log('需要隐藏的底图图层:', layerIds);
    return layerIds;
  } catch (error) {
    console.warn('获取底图图层失败:', error);
    return [];
  }
};

/**
 * 显示卫星图层（同时隐藏矢量底图背景和填充层，避免遮挡）
 */
export const showSatelliteLayer = (val: boolean = true): void => {
  try {
    const map = window.map;
    if (!map) return;

    // 获取并切换底图图层可见性（background + fill）
    const baseLayerIds = getBaseLayerIds(map);
    baseLayerIds.forEach((id: string) => {
      if (map.getLayer(id)) {
        map.setLayoutProperty(id, 'visibility', val ? 'none' : 'visible');
      }
    });

    // 切换卫星图层可见性
    if (map.getLayer('satellite-layer') && map.getSource('satellite')) {
      map.setLayoutProperty('satellite-layer', 'visibility', val ? 'visible' : 'none');
      isSatelliteVisible = val;
      eventHub?.$emit?.('satelliteVisibleChange', val);
    }
  } catch (error) {
    console.warn('显示卫星图层失败:', error);
  }
};

/**
 * 隐藏卫星图层
 */
export const hideSatelliteLayer = (): void => {
  showSatelliteLayer(false);
};

/**
 * 添加路网图层 - 与 sf-onemap 的 addRoadNet 一致
 */
const addRoadNet = (map: any): void => {
  try {
    if (map.getSource('fillSourceRoadNet')) {
      return;
    }
    map.addSource('fillSourceRoadNet', {
      type: 'geojson',
      data: roadLineData,
      // adaptTerrain: true // 贴地高亮（示例里默认注释）
    });
    map.addLayer({
      id: 'lineLayerRoadNet',
      type: 'line',
      source: 'fillSourceRoadNet',
      layout: {
        'line-join': 'round',
        'line-cap': 'round',
        // 是否开启线边框，开启 visiable（与示例一致）
        'border-visibility': 'none',
        'line-miter-limit': 1,
        'line-round-limit': 1.05,
        visibility: 'visible',
      },
      paint: {
        'line-width': 4, // 设置线宽
        'line-translate': [0, 0],
        'line-translate-anchor': 'map',
        // 深色风格下的亮绿色主线
        'line-color': '#61d26a',
        'line-border-width': 3, // 设置线边框宽度
        'line-opacity': 1, // 设置线透明度
        'line-border-color': '#2f7c3d', // 设置线边框颜色
      },
      minzoom: 3,
      // 避免在高缩放级别渲染整段路网导致卡顿，保持与示例一致只显示到 14 级
      maxzoom: 14,
    });
  } catch (error) {
    console.warn('添加路网图层失败:', error);
  }
};

/**
 * 地球旋转动画
 */
export const earthRotate = (map: any): void => {
  const rotateCamera = (timestamp: number) => {
    map.rotateTo((timestamp / 100) % 360, { duration: 0 });
    frameId = requestAnimationFrame(rotateCamera);
  };
  frameId = requestAnimationFrame(rotateCamera);
};

/**
 * 停止地球旋转
 */
export const stopEarthRotate = (): void => {
  if (frameId !== null) {
    cancelAnimationFrame(frameId);
    frameId = null;
  }
};

/**
 * 显示/隐藏图层
 */
export const showOrHidelayer = (layerId: string, visible: boolean): void => {
  const map = window.map;
  if (map && map.getLayer(layerId)) {
    map.setLayoutProperty(layerId, 'visibility', visible ? 'visible' : 'none');
  }
};

/**
 * 添加高速线高亮（Glow 线） - 源自示例，默认隐藏，由 show/hide 控制
 */
export const handleRoadData = (singleRoadIdValue?: string): void => {
  try {
    const map = window.map;
    if (!map) return;
    const mapStore = useMapEdit();

    // 避免重复生成
    if (!singleRoadIdValue && isRoadHighlightInitialized) return;

    const addRoadNetworkHighlighting = (lineArr: number[], roadName: string) => {
      const polylineRoad = new (minemap as any).Geometries.PolylineGeometry({
        positions: (minemap as any).Math.Vector3.fromDegreesArrayHeights(lineArr),
        width: 10,
        arcType: (minemap as any).ARCTYPE.GEODESIC,
      });

      const materialRoad = (minemap as any).PolylineMaterial.fromType('Glow', {
        color: '#3fbf52',
        glowPower: 0.25,
        taperPower: 1.0,
        opacity: 1.0,
      });

      const uniqueId = generateUniqueId();
      const primitive = new (minemap as any).Primitive({
        id: uniqueId,
        geometry: polylineRoad,
        material: materialRoad,
        name: roadName,
        show: false,
      });

      mapStore.primitivesMapForRoadLighting.set(uniqueId, primitive);
      map.addPrimitive(primitive);
    };

    roadLineData.features.forEach((item: any) => {
      if (singleRoadIdValue && singleRoadIdValue !== item?.properties?.id) {
        return;
      }

      const geometry = item?.geometry;
      const coords = geometry?.coordinates;

      if (!coords) return;

      // 兼容 LineString / MultiLineString
      const lines = Array.isArray(coords[0]?.[0]) ? coords : [coords];

      lines.forEach((line: number[][]) => {
        const flatLine: number[] = [];
        line.forEach((pt: number[]) => {
          const [lng, lat] = pt;
          flatLine.push(lng, lat, 0);
        });
        if (flatLine.length >= 4) {
          addRoadNetworkHighlighting(flatLine, item?.properties?.name);
        }
      });
    });

    if (!singleRoadIdValue) {
      isRoadHighlightInitialized = true;
    }
  } catch (error) {
    console.warn('添加高速线高亮失败:', error);
  }
};

/**
 * 显示所有高速高亮（仅切换 show 属性，不重新创建）
 */
export const showRoadNetworkHighlighting = (): void => {
  try {
    const mapStore = useMapEdit();
    mapStore.primitivesMapForRoadLighting.forEach((primitive: any) => {
      primitive.show = true;
    });
  } catch (error) {
    console.warn('显示高速高亮失败:', error);
  }
};

/**
 * 隐藏路网高亮
 */
export const hideRoadNetworkHighlighting = (): void => {
  try {
    const mapStore = useMapEdit();
    mapStore.primitivesMapForRoadLighting.forEach((primitive: any) => {
      primitive.show = false;
    });
  } catch (error) {
    console.warn('隐藏高速高亮失败:', error);
  }
};

/**
 * 添加服务区标记点图层
 */
const addServiceAreaMarkers = (map: any): void => {
  try {
    const geo = (serviceAreaData as any)?.geoStr || serviceAreaData;
    if (!geo?.features?.length) {
      console.warn('服务区数据为空，跳过加载');
      return;
    }

    if (map.getSource('serviceAreaSource')) {
      return;
    }

    map.loadImage(serviceAreaIcon, (error: any, image: any) => {
      if (error) {
        console.warn('加载服务区图标失败:', error);
        return;
      }

      if (!map.hasImage('service-area-icon')) {
        map.addImage('service-area-icon', image);
      }

      map.addSource('serviceAreaSource', {
        type: 'geojson',
        data: geo,
      });

      map.addLayer({
        id: 'serviceAreaLayer',
        type: 'symbol',
        source: 'serviceAreaSource',
        layout: {
          'icon-image': 'service-area-icon',
          'icon-size': 0.2,
          'icon-allow-overlap': true,
          'icon-anchor': 'bottom',
          'text-field': ['get', 'assetname'],
          'text-font': ['Microsoft YaHei Regular'],
          'text-size': 12,
          'text-offset': [0, 0.8],
          'text-anchor': 'top',
          'text-allow-overlap': false,
        },
        paint: {
          'text-color': '#cde7ff',
          'text-halo-color': '#0a1b34',
          'text-halo-width': 1,
        },
        minzoom: 7,
        maxzoom: 22,
      });

      // 点击服务区标记点飞跃到该位置
      map.on('click', 'serviceAreaLayer', (e: any) => {
        const feature = e?.features?.[0];
        if (!feature) return;

        const coordinates = feature?.geometry?.coordinates;
        const properties = feature?.properties;
        if (!coordinates) return;

        const [lng, lat] = coordinates;
        const name = properties?.assetname || '';

        // 调用飞跃功能
        flyToServiceArea(lng, lat, name);
      });

      // 鼠标悬停样式
      map.on('mouseenter', 'serviceAreaLayer', () => {
        if (map.getCanvas) {
          map.getCanvas().style.cursor = 'pointer';
        }
      });

      map.on('mouseleave', 'serviceAreaLayer', () => {
        if (map.getCanvas) {
          map.getCanvas().style.cursor = '';
        }
      });
    });
  } catch (error) {
    console.warn('添加服务区标记点失败:', error);
  }
};

/**
 * 返回全局视角
 */
export const flyToOverview = (): void => {
  const map = window.map;
  if (map) {
    map.flyTo({
      center: MINEDATA_CONF.MAP_CENTER,
      zoom: MINEDATA_CONF.MAP_ZOOM,
      pitch: MINEDATA_CONF.MAP_PITCH,
      bearing: MINEDATA_CONF.MAP_BEARING,
      duration: 2000,
      essential: true,
    });
  }
};

/**
 * 飞入指定服务区 3D 视角
 */
export const flyToServiceArea = (lng: number, lat: number, name?: string): void => {
  const map = window.map;
  if (map) {
    stopEarthRotate();
    map.flyTo({
      center: [lng, lat],
      zoom: 17,
      pitch: 60,
      bearing: Math.random() * 60 - 30,
      duration: 2000,
      essential: true,
    });

    if (name) {
      setTimeout(() => {
        eventHub?.$emit?.('serviceAreaEnter', { name, coordinates: [lng, lat] });
      }, 2000);
    }
  }
};

/**
 * 复位地图
 */
export const resetMap = (): void => {
  const map = window.map;
  if (map) {
    stopEarthRotate();

    map.flyTo({
      center: MINEDATA_CONF.MAP_CENTER,
      zoom: MINEDATA_CONF.MAP_ZOOM,
      pitch: MINEDATA_CONF.MAP_PITCH,
      bearing: MINEDATA_CONF.MAP_BEARING,
      duration: 2000,
      essential: true,
    });
    hideSatelliteLayer();

    eventHub?.$emit?.('mapReset');
  }
};

export default {
  createMap,
  getMap,
  earthRotate,
  stopEarthRotate,
  showOrHidelayer,
  hideRoadNetworkHighlighting,
  flyToOverview,
  flyToServiceArea,
  resetMap,
  showSatelliteLayer,
  hideSatelliteLayer,
  handleRoadData,
  showRoadNetworkHighlighting,
};
