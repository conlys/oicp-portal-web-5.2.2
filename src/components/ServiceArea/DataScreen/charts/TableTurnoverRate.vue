<template>
  <TitleRightArrow title="充电桩利用率TOP5" />
  <div class="service-table-container">
    <div class="table-title">
      <div class="title-c">车位周转率TOP5</div>
      <div class="title-txt">展开全部排名</div>
    </div>
    <!-- 使用 div 模拟表格 -->
    <div class="table-wrapper">
      <div class="table-body">
        <div v-for="(item, index) in tableData" :key="index" class="table-row" :class="{ highlight: item.highlight }">
          <div class="table-cell" :style="{ color: item.color }"><span class="_txt">NO.</span>{{ item.ranking }}</div>
          <div class="table-cell">{{ item.service }}</div>
          <div class="table-cell">{{ item.frequency }}{{ item.unit }}</div>
          <div v-show="index % 2 === 0" class="table-border">
            <div class="table-border-start">
              <img src="@/assets/images/serviceArea/table-border-header-01.png" alt="" />
            </div>
            <div class="table-border-end"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue';
  import TitleRightArrow from '../components/TitleRightArrow.vue';

  interface TableItem {
    ranking: string;
    service: string;
    frequency: string;
    unit: string;
    highlight: boolean;
    color?: string;
  }
  // 表格数据
  const tableData: TableItem[] = ref([
    {
      ranking: '1',
      service: '田家府',
      frequency: '10',
      unit: '次/日',
      highlight: true,
      color: '#DE6B2B',
    },
    {
      ranking: '2',
      service: '太师屯',
      frequency: '8.1',
      unit: '次/日',
      highlight: false,
      color: '#2C70C5',
    },
    {
      ranking: '3',
      service: '土沟',
      frequency: '6.6',
      unit: '次/日',
      highlight: true,
      color: '#A0E3E4',
    },
    {
      ranking: '4',
      service: '韩村河',
      frequency: '5.3',
      unit: '次/日',
      highlight: false,
      color: '#FFFFFF',
    },
    {
      ranking: '5',
      service: '金城武',
      frequency: '4.9',
      unit: '次/日',
      highlight: false,
      color: '#FFFFFF',
    },
    {
      ranking: '6',
      service: '金城武',
      frequency: '4.9',
      unit: '次/日',
      highlight: false,
      color: '#FFFFFF',
    },
  ]);
</script>

<style scoped>
  .service-table-container {
    width: 100%;
    background-color: #001f4d;
    color: white;
    .table-title {
      display: flex;
      align-items: end;
      justify-content: space-between;
      background-color: #0d1334;
      padding: 10px 0 5px 10px;
      .title-c {
        color: #07d1fa;
        font-size: 16px;
        font-weight: 700;
      }
      .title-txt {
        color: #aaaeba;
        font-size: 10px;
        cursor: pointer;
      }
    }
  }

  .table-wrapper {
    overflow-x: auto;
    max-width: 100%;
    height: 200px;
    /* 隐藏滚动条 */
    -ms-overflow-style: none;
    scrollbar-width: none;
  }

  .table-wrapper::-webkit-scrollbar {
    display: none;
  }

  /* 可选：添加滚动指示效果 */
  .table-wrapper:hover {
    /* 可以添加阴影或其他视觉提示 */
  }

  .table-row {
    position: relative;
    display: flex;
    font-size: 12px;
    padding-bottom: 3px;

    &.highlight {
      background-color: #0a1b36;
      opacity: 0.8;
      /* border: 1px solid #0393e1;
     box-shadow: inset 0 0 50px rgba(3, 147, 225, 0.6);
     !* 可以添加背景色或其他样式 *!
     background: rgba(13, 20, 53, 0.8);
     opacity: 0.7;*/
    }

    &:hover {
      opacity: 1;
    }

    .table-border {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 3px;
      background-color: #143f84;
      display: flex;
      justify-content: space-between;
      align-items: end;

      img {
        height: 4px;
      }

      .table-border-end {
        width: 20px;
        height: 70%;
        background: #de6d2d;
      }
    }
  }

  .table-cell {
    padding: 12px 15px;
    text-align: left;
    flex: 1;
    min-width: 120px;
    font-size: 15px;
    font-weight: 700;

    ._txt {
      color: #de6d2d;
    }
  }
</style>
