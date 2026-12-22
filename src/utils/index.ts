import { useState, useEffect, useRef } from "react";

export const isFalsy = (value: unknown) => (value === 0 ? false : !value);

export const isVoid = (value: unknown) =>
  value === undefined || value === null || value === "";

// 在一个函数里，改变传入的对象本身是不好的

//用这个类型限制为键值对，排除函数，正则等非常规对象类型的值
export const cleanObject = (object: { [key: string]: unknown }) => {
  // Object.assign({}, object)
  const result = { ...object };
  Object.keys(result).forEach((key) => {
    const value = result[key];
    if (isVoid(value)) {
      delete result[key];
    }
  });
  return result;
};

export const useMount = (callback: () => void) => {
  useEffect(() => {
    callback();
    // TODO 依赖里加上callback会造成无限循环，这个和useCallback以及useMemo有关系
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};

//防抖
export const useDebounce = <V>(value: V, delay?: number) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // 每次在value变化以后，设置一个定时器
    const timeout = setTimeout(() => setDebouncedValue(value), delay);
    // 每次在上一次useEffect处理完以后再运行
    return () => clearTimeout(timeout);
  }, [value, delay]);

  return debouncedValue;
};

// export const useArray = <T>(persons: T[]) => {
//   const [value, setValue] = useState(persons);

//   return {
//     value,
//     setValue,
//     clear: () => {
//       setValue([]);
//     },

//     removeIndex: (index: number) => {
//       const copy = [...value];
//       copy.splice(index, 1);
//       setValue(copy);
//     },

//     add: (person: T) => {
//       setValue([...value, person]);
//     },
//   };
// };

export const useDocumentTitle = (
  title: string,
  keepOnUnmount: boolean = true,
) => {
  const oldTitle = useRef(document.title).current;
  // 页面加载时：o旧title
  // 页面加载后：新title

  useEffect(() => {
    document.title = title;
  }, [title]);

  // 销毁的时候执行
  useEffect(() => {
    return () => {
      if (!keepOnUnmount) {
        // 如果不指定依赖，读到的就是旧title
        document.title = oldTitle;
      }
    };
  }, [keepOnUnmount, oldTitle]);
};

export const resetRoute = () => (window.location.href = window.location.origin);

/* 
  返回组件的挂载状态，若还没挂载或者已经卸载，返回 false；反之，返回 true
*/
export const useMountedRef = () => {
  const mountedRef = useRef(false);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  });

  return mountedRef;
};
