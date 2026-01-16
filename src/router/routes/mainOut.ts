/**
 The routing of this file will not show the layout.
 It is an independent new page.
 the contents of the file still need to log in to access
 */
import type { AppRouteModule } from "@/router/types";

// test
// http:ip:port/main-out
export const mainOutRoutes: AppRouteModule[] = [
  {
    path: "/sso",
    component: () => import("@/views/basic/login/sso-redirect.vue"),
    name: "sso",
    meta: {
      title: "sso",
      hideMenu: true,
      ignoreAuth: true
    }
  },
  {
    path: "/flowChat",
    name: "flowChat",
    component: () => import("@/views/workFlow/flowChart/index.vue"),
    meta: {
      title: "",
      hideMenu: true,
      ignoreAuth: true
    }
  },
  {
    path: "/flowFile",
    name: "flowFile",
    component: () => import("@/views/workFlow/flowFile/index.vue"),
    meta: {
      title: "",
      hideMenu: true,
      ignoreAuth: true
    }
  },
  { // 数据大屏
    path: "/dataScreen",
    name: "dataScreen",
    component: () => import("@/views/serviceArea/dashboard/index.vue"),
    meta: {
      title: "",
      hideMenu: true,
      ignoreAuth: true
    }
  },
  {  // 数据大屏图表展示
    path: "/chartShow",
    name: "chartShow",
    component: () => import("@/views/serviceArea/dashboard/ChartShow.vue"),
    meta: {
      title: "",
      hideMenu: true,
      ignoreAuth: true
    }
  },
  {  //视频播放
    path: "/videoPlay",
    name: "videoPlay",
    component: () => import("@/views/serviceArea/video/index.vue"),
    meta: {
      title: "",
      hideMenu: true,
      ignoreAuth: true
    }
  }
];

export const mainOutRouteNames = mainOutRoutes.map(item => item.name);
