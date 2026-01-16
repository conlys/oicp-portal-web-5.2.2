<template>
  <div class="message-container white-bg radius-8 p-10px">
    <HeaderTabs :value="[1, 2, 3]" />
    <li class="flex justify-end mt-10px mb-10px">
      <a-button type="link" size="small" class="flex">
        查看更多
        <RightCircleOutlined color="#1890ff" />
      </a-button>
    </li>
    <div class="flex-col message-list">
      <div v-for="(item, index) in messageList" :key="item.id" class="flex p-10px radius-8 mb-5px message-list-item" :class="{ 'danger-border': item.status }">
        <span v-if="item.status" class="speed">加急</span>
        <span class="star mr-10px" @click="messageList[index].isCollect = messageList[index].isCollect ? 0 : 1">
          <svg t="1767691966918" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4917" width="14" height="14">
            <path
              d="M565.273 34.627L677.369 272.17c8.706 18.32 25.411 31.051 44.823 33.996l250.776 38.081c48.698 7.411 68.225 70.046 32.934 105.98L824.407 635.164c-13.998 14.23-20.352 34.815-17.059 54.935l42.82 261.127c8.346 50.696-42.643 89.452-86.226 65.519L539.634 893.474c-17.286-9.526-37.992-9.526-55.278 0l-224.314 123.27c-43.583 23.934-94.572-14.822-86.22-65.518L216.638 690.1c3.32-20.12-3.089-40.705-17.087-54.935L18.11 450.227c-35.285-35.934-15.818-98.574 32.934-105.98l250.75-38.081c19.35-2.94 36.082-15.675 44.756-33.996L458.673 34.627c21.825-46.168 84.836-46.168 106.6 0z"
              p-id="4918"
              :fill="item.isCollect ? '#fa6300' : '#e6e6e6'"></path>
          </svg>
        </span>
        <div class="content flex-col">
          <p class="title">{{ item.title }}</p>
          <ul class="flex mt-10px mb-10px">
            <p>{{ item.company }}</p>
            <svg
              t="1767692475665"
              class="ml-10px mr-5px"
              viewBox="0 0 1024 1024"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              p-id="5974"
              width="14"
              height="14">
              <path
                d="M641.92 648.96a31.904 31.904 0 0 1-45.248 0l-107.296-107.232a31.872 31.872 0 0 1-9.376-22.624V320a32 32 0 0 1 64 0v185.856l97.92 97.888a31.968 31.968 0 0 1 0 45.248M512 128C300.256 128 128 300.256 128 512s172.256 384 384 384 384-172.256 384-384S723.744 128 512 128"
                fill="#969697"
                p-id="5975"></path>
            </svg>
            <p>{{ item.date }}</p>
          </ul>
          <p class="desc ellipsis">{{ item.desc }}</p>
        </div>
        <div class="flex-col flex-1 justify-between right">
          <span class="radius-4">去处置</span>
          <ul class="flex">
            <svg t="1767693150044" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6970" width="14" height="14">
              <path
                d="M800 556.8L524.8 832c-38.4 38.4-83.2 64-140.8 64s-102.4-25.6-140.8-64c-76.8-76.8-76.8-204.8 0-281.6l384-384c25.6-25.6 57.6-38.4 89.6-38.4 32 0 64 12.8 89.6 38.4 44.8 44.8 44.8 128 0 172.8l-384 384c-6.4 6.4-19.2 12.8-32 12.8s-25.6-6.4-32-12.8c-19.2-19.2-19.2-44.8 0-64l384-384c12.8-12.8 12.8-32 0-44.8-6.4-6.4-12.8-12.8-25.6-12.8-6.4 0-19.2 6.4-25.6 12.8l-384 384c-19.2 19.2-32 51.2-32 76.8 0 32 12.8 57.6 32 76.8 19.2 19.2 51.2 32 76.8 32 32 0 57.6-12.8 76.8-32l384-384c38.4-38.4 57.6-83.2 57.6-134.4s-19.2-96-57.6-134.4c-32-32-76.8-51.2-128-51.2s-96 19.2-134.4 57.6l-384 384c-51.2 51.2-76.8 115.2-76.8 185.6 0 70.4 25.6 140.8 76.8 185.6C249.6 934.4 313.6 960 384 960s140.8-25.6 185.6-76.8L844.8 608c12.8-12.8 12.8-32 0-44.8-12.8-19.2-32-12.8-44.8-6.4z"
                fill="#8a8a8a"
                p-id="6971"></path>
            </svg>
            <p>{{ item.fiuleList.length }}个附件</p>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
  import HeaderTabs from './HeaderTabs.vue';
  import { RightCircleOutlined } from '@ant-design/icons-vue';
  import { ref } from 'vue';
  defineProps({
    listHeight: {
      type: String,
      default: '137px',
    },
    itemWidth: {
      type: String,
      default: '16%',
    },
  });
  /* 待办事项 相关 */
  const messageList = ref([
    {
      id: '1',
      isCollect: 0,
      title: '北京市朝阳区充电桩A01报修',
      company: '北京城市能源股份有限公司',
      date: '2024-06-20 14:03',
      desc: '充电桩运行显示异常，无法正常充电，等待维修工程师到场处理。',
      status: 0,
      fiuleList: [{ name: '报修照片.jpg' }],
    },
    {
      id: '2',
      isCollect: 1,
      title: '顺义区城北充电站年检预警',
      company: '北京市顺义区能源管理中心',
      date: '2024-06-16 15:23',
      desc: '本充电站下月即将迎来年度检查，请相关责任人进行设备排查和整改。',
      status: 1,
      fiuleList: [{ name: '年检通知.pdf' }, { name: '自查记录.docx' }],
    },
    {
      id: '3',
      isCollect: 0,
      title: '朝阳路B区2号桩预约故障',
      company: '阜安实业有限公司',
      date: '2024-06-15 09:50',
      desc: '用户反映B区2号桩无法预约，可疑为通讯中断问题，请技术支持关注。',
      status: 0,
      fiuleList: [],
    },
    {
      id: '4',
      isCollect: 0,
      title: '新源西里区域用电波动预警',
      company: '首发能源运维团队',
      date: '2024-06-14 08:30',
      desc: '后台监控检测到新源西里部分站点短时电压异常，建议排查接入电缆情况。',
      status: 0,
      fiuleList: [],
    },
  ]);

  /* 效率仪表盘 */
  const workpieceRatioOptions = ref([
    { title: '任务完成率', value: 86, desc: '86%任务如期完成', color: '#00b62a' },
    { title: '一次性通过率', value: 73, desc: '73%任务一次审核通过', color: '#ff7c01' },
    { title: '超时率', value: 14, desc: '14%存在超时情况', color: '#f55959' },
  ]);
</script>
<style lang="less" scoped>
  @import '@/design/serviceArea/public.less';
  // 待办事项
  .message-container {
    // height: 680px;
    height: 100%;
    .message-list {
      height: calc(100% - 82px);
      overflow-y: auto;
      &-item {
        border: 1px solid #cadefd;
        align-items: flex-start;
        .star {
          cursor: pointer;
          padding: 3px 0;
        }
        .content {
          width: calc(100% - 110px);
          .title {
            font-weight: bold;
            color: #038fff;
          }
          ul {
            color: #999;
            font-size: 12px;
          }
          .desc {
            -webkit-line-clamp: 2;
          }
        }
        .right {
          align-items: flex-end;
          height: 100%;
          padding-top: 15px;
          span {
            display: block;
            background-color: #09cede;
            padding: 4px 6px;
            line-height: 1;
            color: #fff;
            font-size: 12px;
            cursor: pointer;
          }
          ul {
            p {
              font-size: 12px;
              margin-left: 5px;
            }
          }
        }
      }
      .danger-border {
        border-color: #fe6b4e;
        position: relative;
        .speed {
          position: absolute;
          top: 0;
          right: 0;
          background-color: #fe6b4e;
          color: #fff;
          font-size: 12px;
          padding: 2px 6px;
          border-radius: 0 0 0 8px;
        }
      }
    }
  }
</style>
