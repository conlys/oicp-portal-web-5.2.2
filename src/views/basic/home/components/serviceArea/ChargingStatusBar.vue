<template>
  <div class="task-item">
    <div class="header">
      <div class="priority">
        <a-icon type="star" theme="filled" style="color: #FFA500; margin-right: 4px;" />
        <span class="title">{{ title }}</span>
      </div>
      <div class="actions">
        <a-button type="primary" size="small" @click="handleResolve">去处置</a-button>
      </div>
    </div>
    <div class="content">
      <div class="company-info">
        <a-icon type="user" style="margin-right: 8px;" />
        {{ company }}
      </div>
      <div class="time-info">
        <a-icon type="clock-circle" style="margin-right: 8px;" />
        {{ time }}
      </div>
      <div class="description">
        {{ description }}
      </div>
    </div>
    <div class="footer">
      <div class="attachments">
        <a-icon type="paper-clip" style="margin-right: 4px;" />
        {{ attachmentCount }}个附件
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface TaskItemProps {
  title: string;
  company: string;
  time: string;
  description: string;
  attachmentCount: number;
}

const props = defineProps<TaskItemProps>();

const handleResolve = () => {
  // 处置任务逻辑
  console.log('处理任务:', props.title);
};
</script>

<style scoped lang="scss">
.task-item {
  background-color: #f4faff;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
    border:1px solid red;
  }


  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;

    .priority {
      display: flex;
      align-items: center;
      font-weight: 600;
      color: #333;

      .title {
        color: #333;
      }
    }

    .actions {
      .ant-btn {
        padding: 4px 12px;
        font-size: 12px;
      }
    }
  }

  .content {
    margin-bottom: 12px;

    .company-info,
    .time-info {
      font-size: 12px;
      color: #999;
      margin-bottom: 4px;
    }

    .description {
      font-size: 14px;
      color: #333;
      line-height: 1.5;
    }
  }

  .footer {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    font-size: 12px;
    color: #999;

    .attachments {
      display: flex;
      align-items: center;
    }
  }
}
</style>
