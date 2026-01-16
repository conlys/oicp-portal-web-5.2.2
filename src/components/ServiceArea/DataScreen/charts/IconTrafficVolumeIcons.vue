<template>
  <div class="traffic-volume-icons-container" v-if="props.type != 0">
    <div class="icon-content left"  v-if="props.type == 1" >
      <div class="arrow-right left">
        <ArrowLeftOutlined  class="icon" />
      </div>
    </div>
    <div class="icon-content right" v-if="props.type == 2">
      <div class="arrow-right right">
        <ArrowRightOutlined  class="icon" />
      </div>
    </div>
    <div class="icon-content leftAndRight" v-if="props.type == 3">
      <div class="arrow-right leftAndRight">
        <SwapOutlined  class="icon" />
      </div>
    </div>
    <div class="icon-content car" v-if="props.type == 4" >
      <div class="arrow-right car">
        <CarOutlined  class="icon" />
      </div>
    </div>
  </div>

</template>
<script setup lang="ts">
import { ref } from 'vue'
import { ArrowRightOutlined,ArrowLeftOutlined,CarOutlined,SwapOutlined} from '@ant-design/icons-vue'
interface Props {
  type: number | string;
}
const props = withDefaults(defineProps<Props>(), {
  type: 1
})

</script>
<style scoped lang="less">
.icon-content{
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  &.left{
    background-color: #1C2A5E;
  }
  &.right{
    background-color: #453633;
  }
  &.leftAndRight{
    background-color: #1F4136;
  }
  &.car{
    background-color: #453633;
  }
  .arrow-right{
    display: flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    &.left{
      background-color: #3255FF;
      .icon {
        font-size: 15px;
        color: #1A295C;
        font-weight: bold;
      }
    }
    &.right{
      background-color: #FF8A04;
      .icon {
        font-size: 15px;
        color: #453432;
        font-weight: bold;
      }
    }
    &.leftAndRight{
      background-color: #1F4136;
      .icon {
        font-size: 30px;
        color: #34C724;
        font-weight: bold;
      }
    }
    &.car{
      background-color: #453633;
      .icon {
        font-size: 30px;
        color: #FFC60C;
        font-weight: bold;
      }
    }

  }
}

</style>
