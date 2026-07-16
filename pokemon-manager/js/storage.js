const KEY='pokemon-manager-settings'; const FILE='pokemon-manager-last-file';
export const DEFAULT_SETTINGS={keepShiny:true,keepShadow:true,keepLegendary:true,keepMythical:true,keepXXL:true,keepXXS:false,minIv:90,minRaidScore:70,minPvpRank:200,duplicateKeepDefault:1,speciesKeeps:{Eevee:2,Pikachu:6}};
export function loadSettings(){return {...DEFAULT_SETTINGS,...JSON.parse(localStorage.getItem(KEY)||'{}')};}
export function saveSettings(s){localStorage.setItem(KEY,JSON.stringify(s));}
export function getLastFileName(){return localStorage.getItem(FILE)||'';} export function rememberFileName(n){localStorage.setItem(FILE,n||'');}
