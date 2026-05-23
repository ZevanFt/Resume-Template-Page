---
title: Vue 3 响应式原理初探
date: 2025-05-20
category: 技术
tags: [Vue, TypeScript, 前端]
summary: 深入理解 Vue 3 的响应式系统是如何工作的。
---

# Vue 3 响应式原理初探

Vue 3 使用 Proxy 来实现响应式数据，相比 Vue 2 的 Object.defineProperty 有了很大改进。

## Proxy vs Object.defineProperty

`Object.defineProperty` 只能劫持对象已有属性的读写，而 Proxy 可以：

- 拦截对象的新增属性
- 拦截数组的修改操作
- 提供更丰富的拦截方法

## 核心 API

```typescript
import { reactive, ref } from 'vue'

const state = reactive({
  count: 0,
  name: 'Zevan'
})

const message = ref('Hello World')
```

## 总结

理解响应式原理对于写好 Vue 代码非常重要。
