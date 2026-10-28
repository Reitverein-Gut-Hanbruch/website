const day = new Intl.DateTimeFormat("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });

export const formatDate = (d: Date) => day.format(d);

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
