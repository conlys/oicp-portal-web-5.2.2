<!--
 * @Author: gaoke
 * @Date: 2026-01-09 14:38:09
 * @LastEditors: gaoke
 * @LastEditTime: 2026-01-09 14:50:38
 * @Description: 服务器开启数量
-->
<template>
    <div class="open-rate-card">
        <div class="title">{{ title }}</div>
        <div class="value" :style="{ color: color }">{{ rate }}{{ unit }}</div>
        <div class="change" :class="{ up: changeRate >= 0, down: changeRate < 0 }">
            <span v-if="changeRate >= 0">↑</span>
            <span v-else>↓</span>
            较上周 {{ changeRate > 0 ? '+' : '' }}{{ changeRate }}{{ unit }}
        </div>
    </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
    name: 'OpenRateCard',
    props: {
        title: {
            type: String,
            required: true,
        },
        rate: {
            type: Number,
            required: true,
        },
        changeRate: {
            type: Number,
            default: 0,
        },
        unit: {
            type: String,
            default: '%',
        },
        color: {
            type: String,
            default: '#1890ff', // 默认蓝色
        },
    },
});
</script>

<style scoped>
.open-rate-card {
    width: 100%;
    padding: 24px;
    background-color: #fff;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    text-align: center;
    font-size: 14px;
}

.title {
    color: #666;
    margin-bottom: 12px;
    font-size: 16px;
}

.value {
    font-size: 32px;
    font-weight: bold;
    margin: 8px 0;
}

.change {
    font-size: 14px;
    margin-top: 4px;
    font-weight: 500;
}

.change.up {
    color: #4caf50;
    font-weight: 500;
}

.change.down {
    color: #f44336;
    font-weight: 500;
}
</style>