<template>
  <TitleHexagon title="排队视频检测" />
  <div class="queueing-video">
    <ul class="queueing-video-header">
      <img src="/src/assets/images/serviceArea/stall/queueing-title.png" alt="" class="bg" />
      <li class="flex">
        <p class="mr-20px">
          排队车辆 <span class="p-bold">{{ queueingInfo.cars }}辆</span>
        </p>
        <p>
          平均排队时长 <span class="p-bold">{{ queueingInfo.cars }}min</span>
        </p>
      </li>
    </ul>
    <div class="queueing-video-content mt-10px">
      <ul class="flex">
        <li v-for="item in videoList" :key="item.id"> 
          <video src="" :poster="item.pic"></video>
        </li>
      </ul>
    </div>
  </div>
</template>
<script lang="ts" setup>
  import { ref } from 'vue';
  import TitleHexagon from '../components/TitleHexagon.vue';
  import video1 from '@/assets/images/serviceArea/stall/video1.png'
  import video2 from '@/assets/images/serviceArea/stall/video2.png'
  import video3 from '@/assets/images/serviceArea/stall/video3.png'
  const queueingInfo = ref({
    cars: 56,
    averageTime: 20,
  });
  const videoList = ref([
    { url: 'sssss', id: '1', pic: video1 },
    { url: 'sssss', id: '2', pic: video2 },
    { url: 'sssss', id: '3', pic: video3 },
  ]);
</script>
<style scoped lang="less">
  @import '@/design/serviceArea/public.less';
  .queueing-video {
    &-header {
      width: 100%;
      height: 54px;
      overflow: hidden;
      position: relative;
      .bg {
        position: absolute;
        height: 100%;
        width: 405px;
        max-width: 405px;
      }
      li {
        margin-left: 70px;
        line-height: 54px;
        p {
          font-size: clamp(14px, 1.05vw, 18px);
          color: #fff;
          font-weight: 200;
        }
        span {
          font-size: clamp(17px, 1.3vw, 22px);
          color: rgb(63 203 249);
        }
      }
    }
    &-content {
      overflow-x: auto;
      width: 100%;
      ul {
        width: fit-content;
      }
      li {
        width: 260px;
        height: 160px;
        margin: 0 5px;
        background-color: antiquewhite;
      }
    }
  }
</style>
