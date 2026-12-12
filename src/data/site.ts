// Single source of truth for release info. Bump these when you ship a new installer.
export const SITE = {
  name: "Shuuchuu",
  version: "0.9.0-beta.2",
  versionShort: "v0.9.0 beta 2",
  sizeMB: 74,
  os: "Windows 10/11 (64-bit)",
  osName: "Windows",
  downloadUrl: "/Shuuchuu-Setup.exe",
  price: "Free",
  email: "thamaraiselvanvcb@gmail.com",
  url: "https://shuuchuu.com",
  webUrl: "https://shuuchuu.online",
  webHost: "shuuchuu.online",
};

export const META_LINE = `${SITE.versionShort} · ${SITE.sizeMB} MB · ${SITE.os} · ${SITE.price}`;
