export const getServerUrl = () => {
  const vercelUrl = process.env.VERCEL_URL;
  if (vercelUrl) return `https://${vercelUrl}`;
  return "http://localhost:3000";
};

export const getClientUrl = () => getServerUrl();
