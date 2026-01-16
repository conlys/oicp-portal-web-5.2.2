<template>
  <BasicPopup v-bind="$attrs" @register="registerPopup" :title="getTitle" :showOkBtn="true" :showCancelBtn="true" @ok="handleSubmit">
    <template #insertToolbar>
      <a-button @click="handlePreviewModal">预览</a-button>
      <a-button class="ml-10px" type="success" preIcon="icon-ym icon-ym-save" @click="saveDraft">保存草稿</a-button>
    </template>
    <div style="display: flex">
      <!-- 主编辑面板 -->
      <a-form layout="vertical" style="padding: 0 30px; width: 100%">
        <a-form-item label="信息标题" required>
          <a-input v-model:value="title" maxlength="200" placeholder="请输入信息标题" allowClear />
        </a-form-item>
        <a-form-item label="信息类型" required>
          <a-input v-model:value="title" maxlength="200" placeholder="请输入信息类型" allowClear />
        </a-form-item>
        <a-form-item label="设备类型" required>
          <a-input v-model:value="title" maxlength="200" placeholder="请输入设备类型" allowClear />
        </a-form-item>
        <a-form-item label="发布渠道" required>
          <a-input v-model:value="title" maxlength="200" placeholder="请输入发布渠道" allowClear />
        </a-form-item>
        <a-form-item label="信息内容" required>
          <!-- 
            这里的v-model可以使用v-model:value，是因为jnpf-editor组件实现了prop为value时的v-model用法，与ant-design-vue的a-input、a-select类似。
            除了:value，这个项目里有些组件还支持像v-model:checked（常见于checkbox）、v-model:visible（用于modal等显示隐藏）、v-model:fileList（如文件上传组件）、v-model:date（有的日期组件）等别名写法。
            具体可取决于组件封装时 props 定义的名称。
          -->
          <jnpf-editor v-model:value="content" :height="520" style="background: #fff" @change="onContentChange" />
        </a-form-item>
      </a-form>
      <div class="sa-editor-media-manager">
        <div class="sa-media-title">
          <span>多媒体资源库</span>
          <a-button type="primary" size="small" @click="onUploadMedia">
            <template #icon>
              <i class="icon-ym icon-ym-btn-add"></i>
            </template>
            上传
          </a-button>
        </div>
        <div class="sa-media-list">
          <template v-for="item in mediaList" :key="item.id">
            <div class="sa-media-item">
              <div class="sa-media-preview">
                <img v-if="item.type === 'image'" :src="item.url" :alt="item.name" style="max-width: 100%; max-height: 100px" />
                <video v-else-if="item.type === 'video'" :src="item.url" :poster="item.poster" style="max-width: 100%; max-height: 100px" controls />
                <i v-else-if="item.type === 'audio'" class="icon-ym icon-ym-music" style="font-size: 32px; color: #909399"></i>
                <span class="sa-media-type">
                  {{ item.type === 'image' ? '图片' : item.type === 'video' ? '视频' : '音频' }}
                </span>
              </div>
              <div class="sa-media-info">
                <div class="sa-media-name">{{ item.name }}</div>
                <div class="sa-media-size">
                  {{ item.size }}
                </div>
                <div class="sa-media-actions">
                  <a-button danger type="link" size="small" @click="deleteMedia(item)"> 删除 </a-button>
                </div>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>
  </BasicPopup>

  <!-- useModal 弹窗 预览：PC/手机屏模拟 -->
  <BasicModal @register="registerPreviewModal" :footer="null" defaultFullscreen>
    <div style="display: flex; justify-content: space-around; flex-wrap: nowrap">
      <!-- PC屏预览模拟 -->
      <div class="preview-device preview-device-pc">
        <div class="preview-device-title">PC预览</div>
        <div class="preview-device-screen pc-screen">
          <div class="preview-content">
            <h2>{{ title || '未填写标题' }}</h2>
            <img :src="mediaList[0].url" alt="" style="width: 100%; height: 120px" class="mb-10px"/>
            <video width="100%" height="240" controls>
              <source :src="mediaList[1].url" type="video/mp4" />
            </video>
            <div v-html="content || '<p>未填写内容</p>'"></div>
          </div>
        </div>
      </div>
      <!-- 手机屏预览模拟 -->
      <div class="preview-device preview-device-mobile">
        <div class="preview-device-title">手机预览</div>
        <div class="preview-device-screen mobile-screen">
          <div class="preview-content">
            <h3 class="mobile-title">{{ title || '未填写标题' }}</h3>
            <img :src="mediaList[0].url" alt="" style="width: 100%; height: 120px" />
            <video width="100%" height="240" controls>
              <source :src="mediaList[1].url" type="video/mp4" />
            </video>
            <div v-html="content || '<p>未填写内容</p>'"></div>
          </div>
        </div>
      </div>
    </div>
  </BasicModal>
</template>

<script lang="ts" setup>
  import { ref, computed } from 'vue';
  import { useMessage } from '@/hooks/web/useMessage';
  import { BasicPopup, usePopupInner } from '@/components/Popup';
  import 'cropperjs/dist/cropper.css';
  import { BasicModal, useModal } from '@/components/Modal';

  const emit = defineEmits(['register', 'reload']);
  const { createMessage } = useMessage();

  // 通过 usePopupInner，接收 index 传递过来的数据
  const [registerPopup, { closePopup }] = usePopupInner(init);

  const getTitle = computed(() => '内容编辑');

  // useModal 预览弹窗
  const [registerPreviewModal, { openModal: openPreviewModal }] = useModal();

  // 标题与内容
  const title = ref('');
  const content = ref(``);

  // 用于监听 index.vue 传递过来的数据，并赋值到表单
  function init(data: any) {
    console.log(data);
    title.value = data.title;
    content.value = data.content;
    console.log(content.value, 'content.value');
  }

  // 多媒体资源相关
  interface MediaItem {
    id: number;
    type: 'image' | 'video' | 'audio';
    url: string;
    name: string;
    size: string; // 如 '2.5MB | 1920×1080'
    oldSize?: string;
    poster?: string;
  }
  const mediaList = ref<MediaItem[]>([
    {
      id: 1,
      type: 'image',
      url: 'https://picsum.photos/300/200?random=1',
      name: '优惠海报.jpg',
      size: '2.5MB | 1920×1080',
    },
    {
      id: 2,
      type: 'video',
      url: 'https://www.w3school.com.cn/i/movie.mp4',
      poster: 'https://picsum.photos/300/200?random=2',
      name: '活动宣传.mp4',
      size: '15.8MB | 1080P | 00:30',
    },
    {
      id: 3,
      type: 'audio',
      url: '',
      name: '活动语音播报.mp3',
      size: '1.2MB | 00:45',
    },
  ]);

  // 富文本变更回调
  function onContentChange(val: string) {
    content.value = val;
  }

  function saveDraft() {
    if (!(title.value && title.value.trim())) {
      createMessage.warning('标题不能为空');
      return;
    }
    // 实际应调用接口保存
    createMessage.success('草稿保存成功');
  }

  function publishContent() {
    if (!(title.value && title.value.trim())) {
      createMessage.warning('标题不能为空');
      return;
    }
    if (!(content.value && content.value.trim())) {
      createMessage.warning('内容不能为空');
      return;
    }
    createMessage.success('内容发布成功');
    closePopup();
  }

  async function handleSubmit() {
    publishContent();
  }

  // 打开useModal预览弹窗
  function handlePreviewModal() {
    openPreviewModal(true, {});
  }

  function onUploadMedia() {
    createMessage.info('上传功能请接入正式API实现');
  }

  function deleteMedia(item: MediaItem) {
    mediaList.value = mediaList.value.filter(m => m.id !== item.id);
    createMessage.success('媒体文件已删除');
  }
</script>

<style scoped lang="less">
  .preview-device {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 24px;
    min-width: 320px;
  }
  .preview-device-title {
    font-weight: 600;
    margin-bottom: 10px;
  }
  .preview-device-screen {
    background: #fff;
    box-shadow: 0 4px 24px #00000010;
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    overflow: hidden;
  }
  .pc-screen {
    width: 480px;
    height: 650px;
    border: 4px solid #ddd;
    background: #fcfcfc;
    display: flex;
    flex-direction: column;
    overflow: auto;
  }
  .mobile-screen {
    width: 370px;
    height: 740px;
    border: 10px solid #393939;
    border-radius: 38px;
    background: #fafbfc;
    position: relative;
    box-shadow: 0 2px 15px #0001;
    display: flex;
    flex-direction: column;
    overflow: auto;
  }
  .mobile-screen::before {
    content: '';
    display: block;
    position: absolute;
    top: 14px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 6px;
    background: #4442;
    border-radius: 6px;
    z-index: 2;
  }
  .preview-content {
    flex: 1;
    padding: 24px 24px 32px 24px;
    overflow-y: auto;
    background: #fff;
  }
  .mobile-title {
    font-size: 19px;
    margin: 8px 0 18px 0;
    text-align: center;
  }

  .sa-editor-media-manager {
    width: 500px;
    min-width: 220px;
    max-width: 320px;
    margin-left: 36px;
    border-radius: 10px;
    display: flex;
    flex-direction: column;
    padding: 18px 30px 16px 16px;
    min-height: 620px;
    height: 98%;
  }
  .sa-media-title {
    font-size: 15px;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
  }
  .sa-media-list {
    flex: 1;
    overflow-y: auto;
    /* 对内容项间距可细调 */
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .sa-media-item {
    display: flex;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 1px 4px #778ca348;
    padding: 8px 12px;
    align-items: flex-start;
    gap: 12px;
    transition: box-shadow 0.2s;
    position: relative;
  }
  .sa-media-item:hover {
    box-shadow: 0 2px 10px #8186af38;
  }
  .sa-media-preview {
    flex: 0 0 72px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-width: 152px;
    min-height: 122px;
    background: #f2f3f7;
    border-radius: 5px;
    position: relative;
    overflow: hidden;
  }
  .sa-media-type {
    position: absolute;
    bottom: 3px;
    right: 8px;
    background: #eee;
    font-size: 11px;
    color: #666;
    padding: 1px 7px;
    border-radius: 8px;
    opacity: 0.95;
    pointer-events: none;
  }
  .sa-media-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: space-between;
    gap: 5px;
  }
  .sa-media-name {
    font-weight: 500;
    font-size: 14px;
    color: #333;
    margin-bottom: 2px;
    word-break: break-all;
  }
  .sa-media-size {
    font-size: 12px;
    color: #7e7e86;
  }
  .sa-media-actions {
    margin-top: 4px;
    display: flex;
    gap: 7px;
    align-items: center;
  }
</style>
