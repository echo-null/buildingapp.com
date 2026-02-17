export default defineEventHandler(() => {
  return {
    time: new Date().toISOString(),
    random: Math.random().toFixed(6),
    pid: process.pid,
  };
});
