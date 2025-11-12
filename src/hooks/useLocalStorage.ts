/*import { useEffect, useState } from "react"

export function useLocalStorage<T>(key: string, initialValue: T ) {
  const [value, setValue] = useState<T>(() => {
    const jsonValue = localStorage.getItem(key)
    if (jsonValue != null) return JSON.parse(jsonValue)

   
   return initialValue;
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
    console.log("current value",value);
  }, [key, value])

  return [value, setValue] as [typeof value, typeof setValue]
}*/

export const useLocalStorage = (key: string) => {
  const setItem = (value: unknown) => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.log(error);
    }
  };

  const getItem = () => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : undefined;
    } catch (error) {
      console.log(error);
    }
  };

  const removeItem = () => {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      console.log(error);
    }
  };

  return { setItem, getItem, removeItem };
};