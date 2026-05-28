export function cn(...classes: string[]) {
    return classes.filter(Boolean).join(" ");
  }
  
  export function formatPercentage(value: number) {
    return `${Math.min(100, Math.max(0, value))}%`;
  }
  
  export function randomScore(min = 80, max = 98) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  
  export function delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }