export default defineEventHandler(() => {
  const items = [
    { id: 1, title: "Server-rendered item", description: "This data was fetched on the server" },
    { id: 2, title: "Fresh from the API", description: `Generated at ${new Date().toLocaleTimeString()}` },
    { id: 3, title: "Process info", description: `PID: ${process.pid}` },
  ];
  return { items, generatedAt: new Date().toISOString() };
});
