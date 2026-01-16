export interface ICamera {
  deviceCode: string;
  deviceId: string;
  deviceName: string;
  deviceStatus: number;
  directionId: number;
  hkDeviceId: string;
  roadId: number;
  sceneClassification: string;
  stakeMeter: number;
  stakeNum: string;
}

export interface IHkDeviceList {
  roadId: string;
  roadShortName: string;
  cameraCount: number;
  onlineCameraCount: number;
  cameraEntityList: ICamera[];
}

export enum DeviceNum {
  NUM = 9,
}
