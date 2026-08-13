import { useState, useEffect } from "react";

export default function useSessionStorage(key, initialValue) {
  // 初始值从 localStorage 读取，读取失败则使用默认值
  const [value, setValue] = useState(() => {
    try {
      const stored = sessionStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch (error) {
      console.error(`读取 localStorage 失败: ${key}`, error);
      return initialValue;
    }
  });

  // value 变化时同步到 localStorage
  useEffect(() => {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`写入 localStorage 失败: ${key}`, error);
    }
  }, [key, value]);

  return [value, setValue];
}
