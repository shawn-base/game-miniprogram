import React, { useEffect } from 'react'
import { useDidShow, useDidHide } from '@tarojs/taro'

// import '@nutui/nutui-react-taro/dist/style.css'
import '@nutui/nutui-react-taro/dist/styles/themes/default.css'
// 全局样式
import './app.css'


function App(props) {
  // 可以使用所有的 React Hooks
  useEffect(() => {})

  // 对应 onShow
  useDidShow(() => {})

  // 对应 onHide
  useDidHide(() => {})

  return props.children
}

export default App
