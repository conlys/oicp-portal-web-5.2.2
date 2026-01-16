<template>
  <div class="w-full h-full flex flex-col gap-y-1" ref="myLayout">
    <div class="flex justify-end px-2 lock-view" :class="{ 'no-opacity': isEdit }">
      <button class="border-none" @click="isEdit = !isEdit">
        <Transition mode="out-in" name="fade">
          <img v-if="isEdit" :src="unlockSvg" class="w-10 h-10" />
          <img v-else :src="lockSvg" class="w-10 h-10" />
        </Transition>
      </button>
    </div>

    <WidgetList :draggable="isEdit" :layout="layout" :layoutHeight="layoutHeight" :isEdit="isEdit" @updateIsShow="handleUpdateIsShow" />
  </div>
</template>

<script lang="ts" setup>
  import { nextTick, onMounted, ref, watch } from 'vue';
  import { WidgetList } from '../components/WidgetList';
  import type { WidgetProps } from '../components/WidgetList';
  import lockSvg from '@/assets/images/serviceArea/dragIndex/unlock.png';
  import unlockSvg from '@/assets/images/serviceArea/dragIndex/lock.png';
  import icon1 from '@/assets/images/serviceArea/dragIndex/project.png';
  import icon2 from '@/assets/images/serviceArea/dragIndex/year.png';
  import icon3 from '@/assets/images/serviceArea/dragIndex/people.png';
  import icon4 from '@/assets/images/serviceArea/dragIndex/task.png';
  import { onBeforeRouteLeave } from 'vue-router';
  import { message, Modal } from 'ant-design-vue';
  //   import { getHomepageLayout, saveHomepageLayout, getLayoutIsShow, getHomepageTopData } from '@/api/biz/home';
  import { createLoading } from '@/components/Loading';
  import { useBaseStore } from '@/store/modules/base';
  import { toThousands } from '@/utils';
  import { useMenuSetting } from '@/hooks/setting/useMenuSetting';
  useMenuSetting().setMenuSetting({
    collapsed: true,
  });
  const { open, close } = createLoading();
  const myLayout = ref();
  const layoutHeight = ref(0);
  const baseStore = useBaseStore();
  // const chartTypeMap = {
  //   1: '规划计划-重点任务完成度',
  //   2: '年度项目数对比',
  //   3: '年度项目预算金额',
  //   4: '年度绩效得分排名',
  //   5: '正版化得分排名',
  //   6: '数字化管控水平得分排名',
  //   7: '各年度绩效得分对比',
  //   8: '正版化各单位各年度得分对比',
  //   9: '数字化管控水平各单位各年度得分对比',
  //   10: '数字化转型完成度',
  //   11: '各周期指标完成情况对比',
  //   12: '单位制度数',
  //   13: '制度类型',
  //   14: '制度类别',
  //   15: '人员数量与单位分布',
  //   16: '人员学历分布',
  //   17: '人员年龄分布',
  //   18: '人员资质分布',
  //   19: '年度任务执行情况',
  //   20: '督办任务执行情况',
  //   21: '信息化预算分布',
  //   22: '年度培训情况',
  //   23: '信息化资产情况',
  //   24: 'IT资产台账',
  //   25: '信息化预算集团汇总各项目对比',
  //   26: '二、三、四章节得分情况',
  //   27: '数据共享交换平台',
  //   28: '各类型工单处理时长比',
  // };
  const initialLayout: WidgetProps[] = [
    {
      x: 0,
      y: 0,
      w: 3,
      h: 6,
      i: 0,
      name: 'NumberCardDrag',
      title: '',
      key: 'taskToDo',
      path: '',
      props: {
        icon: icon1,
        title: '待处置任务数',
        value: '15',
        trend: -12,
        trendText: '较上周',
        bgColor: '#e9fff3',
      },
    },
    {
      x: 3,
      y: 0,
      w: 3,
      h: 6,
      i: 1,
      name: 'NumberCardDrag',
      title: '',
      key: 'taskToDo',
      path: '',
      props: {
        icon: icon1,
        title: '待处置任务数',
        value: '25',
        trend: -12,
        trendText: '较上周',
        bgColor: '#e9fff3',
      },
    },
    {
      x: 6,
      y: 0,
      w: 3,
      h: 6,
      i: 2,
      name: 'NumberCardDrag',
      title: '',
      key: 'staffPanel',
      path: '/biz/informationManagement/memberManage',
      props: {
        icon: icon1,
        title: '已完成任务数',
        value: '13',
        trend: -12,
        trendText: '较上周',
        bgColor: '#e9fff3',
      },
    },
    {
      x: 9,
      y: 0,
      w: 3,
      h: 6,
      i: 3,
      name: 'NumberCardDrag',
      title: '',
      key: 'superviseTaskPanel',
      path: '/biz/integratedManagement/superviseTasks/taskDistribution',
      props: {
        icon: icon1,
        title: '本周任务完成率',
        value: '75',
        trend: -12,
        trendText: '较上周',
        bgColor: '#e9fff3',
      },
    },
    {
      x: 0,
      y: 6,
      w: 8,
      h: 12,
      i: 4,
      type: 0,
      isShow: 1,
      name: 'TaskMessage',
      key: 'TaskMessage',
      props: { eType: 'HorizontalBar', fun: 'requestAnnualAssessmentScoreRanking' },
    },
    {
      x: 8,
      y: 6,
      w: 4,
      h: 6,
      i: 5,
      type: 5,
      isShow: 1,
      name: 'TaskOverview',
      title: '任务总览',
      key: 'TaskOverview',
      props: { eType: 'HorizontalBar', fun: 'requestAnnualAssessmentScoreRanking' },
    },
    {
      x: 8,
      y: 12,
      w: 4,
      h: 6,
      i: 6,
      type: 5,
      isShow: 1,
      name: 'TaskEfficiency',
      title: '任务处置效率看板',
      key: 'TaskEfficiency',
      props: { eType: 'HorizontalBar', fun: 'requestAnnualAssessmentScoreRanking' },
    },
    {
      x: 0,
      y: 18,
      w: 4,
      h: 6,
      i: 7,
      type: 5,
      isShow: 1,
      name: 'EfficiencyIndicator',
      title: '效率仪表盘',
      key: 'EfficiencyIndicator',
      props: { eType: 'HorizontalBar', fun: 'requestAnnualAssessmentScoreRanking' },
    },
    {
      x: 4,
      y: 18,
      w: 4,
      h: 6,
      i: 8,
      type: 5,
      isShow: 1,
      name: 'OvertimeChart',
      title: '任务超时趋势',
      key: 'OvertimeChart',
      props: { eType: 'HorizontalBar', fun: 'requestAnnualAssessmentScoreRanking' },
    },
    {
      x: 8,
      y: 18,
      w: 4,
      h: 6,
      i: 9,
      type: 5,
      isShow: 1,
      name: 'FinishChart',
      title: '任务完成趋势',
      key: 'FinishChart',
      props: { eType: 'HorizontalBar', fun: 'requestAnnualAssessmentScoreRanking' },
    },
    {
      x: 0,
      y: 24,
      w: 4,
      h: 7,
      i: 10,
      type: 5,
      isShow: 1,
      name: 'VisitRadar',
      title: '转化率',
      key: 'VisitRadar',
      props: { height: '270px', width: 'calc(100% - 10px)' },
    },
    {
      x: 4,
      y: 24,
      w: 4,
      h: 7,
      i: 11,
      type: 5,
      isShow: 1,
      name: 'VisitSource',
      title: '访问来源',
      key: 'VisitSource',
      props: { height: '270px', width: 'calc(100% - 10px)' },
    },
    {
      x: 8,
      y: 24,
      w: 4,
      h: 7,
      i: 12,
      type: 5,
      isShow: 1,
      name: 'SalesProductPie',
      title: '成交占比',
      key: 'SalesProductPie',
      props: { height: '270px', width: 'calc(100% - 10px)' },
    },
  ];
  const layout = ref<WidgetProps[]>([]);

  const isEdit = ref(false);

  function handleSaveLayout() {
    return new Promise(async (resolve, reject) => {
      open();
      try {
        const layoutJson = JSON.stringify(layout.value);
        // await saveHomepageLayout({ layoutParamJson: layoutJson });
        message.success('保存成功');
        resolve(true);
      } catch (error) {
        reject(error);
      } finally {
        close();
      }
    });
  }

  watch(
    () => isEdit.value,
    val => {
      if (!val) {
        handleSaveLayout();
      }
    },
  );

  const rowNumber = ref(4);
  const rowBaiscHeight = 6;
  onMounted(() => {
    // baseStore.setSiderParentPath('');
    const clientHeight = myLayout.value.clientHeight;
    if (clientHeight <= 600) {
      rowNumber.value = 2;
    } else if (clientHeight <= 900) {
      rowNumber.value = 3;
    } else {
      rowNumber.value = 4;
    }

    // (840 - (3-1)*10 - 3*50)/(3*6)
    // 10: 默认margin
    // 6: layout配置的 h
    // 50: 每行会多加50px
    nextTick(() => {
      layoutHeight.value = (clientHeight - (rowNumber.value - 1) * 10 - rowNumber.value * 50) / (rowBaiscHeight * rowNumber.value);
    });
    let tempLayout = [...initialLayout];
    const layoutJson = null;
    if (layoutJson) {
      const parseLayout = JSON.parse(layoutJson);
      tempLayout.forEach(item => {
        const sameItem = parseLayout.find(i => i.i === item.i && i.type === item.type);
        if (sameItem) {
          item.x = sameItem.x;
          item.y = sameItem.y;
        }
      });
    }
    layout.value = tempLayout.filter(item => item.isShow !== 0);
    // Promise.all([getHomepageLayout(), getLayoutIsShow()])
    //   .then(([layoutInfoRes, layoutShowRes]) => {
    //     let tempLayout = [...initialLayout];
    //     const layoutJson = layoutInfoRes.data ? layoutInfoRes.data?.layoutParamJson : null;
    //     if (layoutJson) {
    //       const parseLayout = JSON.parse(layoutJson);
    //       tempLayout.forEach(item => {
    //         const sameItem = parseLayout.find(i => i.i === item.i && i.type === item.type);
    //         if (sameItem) {
    //           item.x = sameItem.x;
    //           item.y = sameItem.y;
    //         }
    //       });
    //     }
    //     if (Array.isArray(layoutShowRes.data) && layoutShowRes.data.length) {
    //       layoutShowRes.data.forEach(item => {
    //         const { type, isShow } = item;
    //         const sameLayoutItem = tempLayout.find(layoutItem => layoutItem.type === type);
    //         if (sameLayoutItem) {
    //           sameLayoutItem.isShow = isShow;
    //         }
    //       });
    //     }
    //     layout.value = tempLayout.filter(item => item.isShow !== 0);
    //   })
    //   .catch(() => {
    //     layout.value = initialLayout;
    //   })
    //   .finally(() => {
    //     // 顶部四个面板
    //     getHomepageTopData().then(res => {
    //       const {
    //         projectCount,
    //         projectYearCount,
    //         projectYear,
    //         budgetAmount,
    //         budgetYearAmount,
    //         budgetYear,
    //         ehrUserCount,
    //         ryxlYjs,
    //         ryxlBk,
    //         ryxlDz,
    //         taskIssueCount,
    //         taskYearIssueCount,
    //         taskYear,
    //         projectTotalEstimatedAmount,
    //         projectYearTotalEstimatedAmount,
    //         projectEstimatedAmountYear,
    //       } = res.data;
    //       layout.value.forEach(item => {
    //         if (item.name === 'CommonPanel') {
    //           if (item.key === 'projectPanel') {
    //             item.props!.title = `${projectYear}年度数`;
    //             item.props!.count = projectYearCount;
    //             item.props!.children[0].value = projectCount || 0;
    //             item.props!.year = projectYear;
    //           } else if (item.key === 'yearBudgetPanel') {
    //             item.props!.title = `${budgetYear}年度`;
    //             item.props!.count = toThousands(budgetYearAmount || 0);
    //             item.props!.children[0].value = toThousands(budgetAmount || 0);
    //             item.props!.year = budgetYear;
    //           } else if (item.key === 'staffPanel') {
    //             item.props!.count = ehrUserCount;
    //             item.props!.children[0].value = ryxlYjs || 0;
    //             item.props!.children[1].value = ryxlBk || 0;
    //             item.props!.children[2].value = ryxlDz || 0;
    //             item.props!.children[3].value = ehrUserCount - ryxlYjs - ryxlBk - ryxlDz || 0;
    //           } else if (item.key === 'superviseTaskPanel') {
    //             item.props!.title = `${taskYear}年度`;
    //             item.props!.year = taskYear;
    //             item.props!.count = taskYearIssueCount;
    //             item.props!.children[0].value = taskIssueCount || 0;
    //           } else if (item.key === 'projectBudgetPanel') {
    //             item.props!.title = `${projectEstimatedAmountYear}年度`;
    //             item.props!.count = toThousands(parseInt((projectYearTotalEstimatedAmount / 10000).toFixed(0) || 0));
    //             item.props!.children[0].value = toThousands(parseInt((projectTotalEstimatedAmount / 10000).toFixed(0) || 0));
    //             item.props!.year = projectEstimatedAmountYear;
    //           }
    //         }
    //       });
    //     });
    //   });
  });

  onBeforeRouteLeave((_to, _from, next) => {
    if (isEdit.value) {
      Modal.confirm({
        type: 'warning',
        maskClosable: false,
        centered: true,
        title: '提示',
        content: '当前布局已修改，是否保存？',
        okText: '保存',
        onOk: async () => {
          try {
            await handleSaveLayout();
            next();
          } catch (error) {
            console.log(error);
            next(false);
          }
        },
        cancelText: '不保存',
        onCancel: () => {
          next();
        },
      });
    } else {
      next();
    }
  });

  function handleUpdateIsShow(i: number, isShow: number) {
    if (isShow === 0) {
      layout.value = layout.value.filter(item => item.i !== i);
    }
  }
</script>

<style scoped>
  .lock-view {
    position: fixed;
    z-index: 99;
    right: 25px;
    margin-top: 30px;
    opacity: 0.4;
  }

  .no-opacity {
    opacity: 1;
  }

  .lock-view:hover {
    opacity: 1;
  }

  .w-full {
    position: relative;
    top: -10px;
  }

  :deep(.jnpf-layout-content) {
    padding-left: 0 !important;
  }
</style>
