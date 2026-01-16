<template>
  <TitleRightArrow title="资源利用效率" :btnStatus="true"></TitleRightArrow>
  <div class="service-area-info-card">
    <div class="card-content">
      <div v-for="(item,index) in turnoverRateArr" class="card-item">
        <p class="_title">{{ item.title }}</p>
        <div class="icon-c-wrap">
          <div class="icon-c">
            <img :src="item.imgUrl" alt="" />
          </div>
          <div class="txt_c">
            <span class="_num" :style="{color:item.color}">{{ item.num }}</span>
            <span class="_txt">{{ item.util }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import parkingIcon from "@/assets/images/serviceArea/parking-icon-01.png";
import chargingPileIcon from "@/assets/images/serviceArea/charging-pile-01.png";
import TitleRightArrow from "../components/TitleRightArrow.vue";

interface TurnoverRate {
  title: string;
  imgUrl: string;
  num: string | number;
  util: string;
  color: string;
}

const turnoverRateArr: TurnoverRate[] = ref([
  {
    title: "车位平均周转率",
    imgUrl: parkingIcon,
    num: "4.2",
    util: "次/日",
    color: "#AFF3F9"
  },
  {
    title: "充电桩平均使用率",
    imgUrl: chargingPileIcon,
    num: "63",
    util: "%",
    color: "#FA752C"
  }
]);
</script>

<style scoped lang="scss">
.service-area-info-card {
  background: linear-gradient(to right, #0a305c, #0d2248, #0d1435);
  padding: 10px 16px;
  color: white;
  font-family: 'Microsoft YaHei', sans-serif;
  /* 向内发光效果 */
  box-shadow: inset 5px 0 10px -5px #0393e1;

  .card-content {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .card-item {
      display: flex;
      flex-direction: column;
      align-items: center;

      ._title {
        padding-left: 40px;
        font-size: 12px;
        color: #AAB4C2;
      }

      .icon-c-wrap {
        display: flex;
        align-items: center;
        gap: 10px;

        .icon-c {
          width: 50px;
          height: 50px;
          display: flex;
          justify-content: center;
          align-items: center;

          img {
            width: 40px;
            height: 40px;
          }
        }

        ._num {
          font-size: 40px;
          font-weight: bold;
          margin-right: 5px;
        }

        .txt_c {
          font-size: 10px;
          color: #AAB4C2;
        }
      }

    }


  }
}
</style>
