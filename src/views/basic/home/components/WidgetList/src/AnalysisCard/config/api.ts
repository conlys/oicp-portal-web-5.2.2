import { useBaseStore } from '@/store/modules/base';
import { EChartsOption } from 'echarts';
import { pieSeriesItem } from './pieOption';
import { merge } from 'lodash-es';

const baseStore = useBaseStore();
interface DicChildItem {
  fullName: String;
  systemTypeCode: Number;
}
/**
 * 制度类型
 */
export const getInstituteTypeData = (options: EChartsOption): Promise<EChartsOption> => {
  return new Promise(async resolve => {
    const res = { data: [] };
    resolve(options);
  });
};

/**
 * 人员单位与数量
 */
function getStaffNumbersAndOrganizationData() {
  return new Promise(async resolve => {
    const res = { data: { list: [] } };
    // const res = await getStaffNumbersAndOrganization({ channel: 1, data: { pageSize: 9999 } });
    if (res.data.list && res.data.list.length) {
      resolve(res.data.list);
    } else {
      resolve([]);
    }
  });
}

export default {
  getInstituteTypeData,
  getStaffNumbersAndOrganizationData,
};
