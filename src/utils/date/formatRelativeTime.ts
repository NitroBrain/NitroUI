const formatter = new Intl.RelativeTimeFormat("en", {
  numeric: "always",
});

const formatRelativeTime = (date: Date) => {
  const diff = (date.getTime() - Date.now()) / 1000;

  const units = [
    ["year", 31536000],
    ["month", 2592000],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
    ["second", 1],
  ] as const;

  const [unit, seconds] = units.find(([, seconds]) => Math.abs(diff) >= seconds) ?? units.at(-1)!;

  return formatter.format(Math.round(diff / seconds), unit);
};

export default formatRelativeTime;
