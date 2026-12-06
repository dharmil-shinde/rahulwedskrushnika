/**
 * Inline script rendered by layout.tsx straight after <SacredTouchIntro />. It starts the intro as
 * soon as the HTML is parsed and the meadow and both hands are decoded (at most 2.5s), without
 * waiting for React to hydrate the whole page. It sets <html data-intro-play>, which the CSS
 * timeline in globals.css keys off. SacredTouchIntro does the same after hydration as a backup.
 * Kept in a plain module so the server layout can import the string.
 */
export const INTRO_PLAY_ATTR = "data-intro-play";

export const introStartScript = `(function(){var d=document.documentElement;var r=document.querySelector("[data-sacred-intro]");if(!r)return;var go=function(){d.setAttribute("${INTRO_PLAY_ATTR}","")};setTimeout(go,2500);try{Promise.all([].map.call(r.querySelectorAll("img[data-essential]"),function(i){return i.decode().catch(function(){})})).then(go)}catch(e){go()}})()`;
