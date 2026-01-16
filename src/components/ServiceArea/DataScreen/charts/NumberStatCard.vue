<!--
 * @Author: gaoke
 * @Date: 2026-01-09 14:38:09
 * @LastEditors: gaoke
 * @LastEditTime: 2026-01-09 14:50:38
 * @Description: 服务区总数
 * @title: 标题 
 * @changeRate:增长率
-->
<template>
    <div class="stat-card">
        <!-- 左侧内容 -->
        <div class="content">
            <div class="title">{{ title }}</div>
            <div class="value">{{ value }}</div>
            <div class="change" :class="{ up: changeRate >= 0, down: changeRate < 0 }">
                <span v-if="changeRate >= 0">↑</span>
                <span v-else>↓</span>
                {{ Math.abs(changeRate) }}%
            </div>
            <div class="description">{{ description }}</div>
        </div>

        <!-- 右上角图标 -->
        <div class="icon-wrapper" v-if="icon">
            <div class="icon" v-html="icon"></div>
        </div>
    </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
    name: 'StatCard',
    props: {
        title: {
            type: String,
            required: true,
        },
        value: {
            type: Number,
            required: true,
        },
        changeRate: {
            type: Number,
            default: 0,
        },
        description: {
            type: String,
            default: '',
        },
        icon: {
            type: String,
            default: '',
        },
    },
});
</script>

<style scoped>
.stat-card {
    width: 100%;
    padding: 20px;
    background-color: #f9f9f9;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    position: relative;
}

.content {
    flex: 1;
}

.title {
    font-size: 14px;
    color: #666;
    margin-bottom: 8px;
}

.value {
    font-size: 32px;
    font-weight: bold;
    color: #333;
    margin-bottom: 4px;
}

.change {
    font-size: 14px;
    margin-bottom: 8px;
    font-weight: 700;
}

.change.up {
    color: #4caf50;
    font-weight: 700;
}

.change.down {
    color: #f44336;
    font-weight: 700;
}

.description {
    font-size: 12px;
    color: #999;
}

.icon-wrapper {
    position: absolute;
    top: 16px;
    right: 16px;
    width: 48px;
    height: 48px;
    background-color: #e3f2fd;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.icon {
    font-size: 20px;
    color: #2196f3;
}
</style>