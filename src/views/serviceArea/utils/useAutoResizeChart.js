// hooks/useDebouncedResize.js
import { ref, onMounted, onUnmounted } from 'vue'

export function useDebouncedResize(targetRef, options = {}) {
  const { debounceTime = 300, onResizeStart = null, onResizeEnd = null, immediate = true } = options

  const width = ref(0)
  const height = ref(0)
  const isResizing = ref(false)

  let resizeTimer = null
  let resizeObserver = null

  // 防抖更新函数
  const debouncedUpdate = entries => {
    clearTimeout(resizeTimer)

    if (!isResizing.value) {
      isResizing.value = true
      if (onResizeStart && typeof onResizeStart === 'function') {
        onResizeStart()
      }
    }

    resizeTimer = setTimeout(() => {
      const entry = entries[0]
      if (entry) {
        const { width: newWidth, height: newHeight } = entry.contentRect
        width.value = Math.round(newWidth)
        height.value = Math.round(newHeight)

        isResizing.value = false

        if (onResizeEnd && typeof onResizeEnd === 'function') {
          onResizeEnd(width.value, height.value)
        }
      }
    }, debounceTime)
  }

  // 初始化监听
  const initObserver = () => {
    if (!targetRef.value || resizeObserver) return

    resizeObserver = new ResizeObserver(debouncedUpdate)
    resizeObserver.observe(targetRef.value)

    // 初始获取尺寸
    if (immediate && targetRef.value) {
      const rect = targetRef.value.getBoundingClientRect()
      width.value = Math.round(rect.width)
      height.value = Math.round(rect.height)
    }
  }

  // 销毁监听
  const destroyObserver = () => {
    if (resizeObserver) {
      resizeObserver.disconnect()
      resizeObserver = null
    }

    if (resizeTimer) {
      clearTimeout(resizeTimer)
      resizeTimer = null
    }
  }

  onMounted(() => {
    initObserver()
  })

  onUnmounted(() => {
    destroyObserver()
  })

  // 返回响应式数据和方法
  return {
    width,
    height,
    isResizing,
    initObserver,
    destroyObserver,
  }
}
