/*
 * Visitor stats for this site: PostHog web analytics (EU cloud, the same project as the game's
 * play stats). Privacy (described in privacy.html, "This website"):
 *  - persistence 'memory': no cookies, nothing saved in the browser. Each page load is its own
 *    anonymous visitor; visits can't be linked together. (Not cookieless_mode: that strips the IP
 *    before PostHog's GeoIP lookup, so it would show no countries.)
 *  - The project discards IP addresses after the GeoIP lookup (country / city).
 *  - No identify, no person profiles, no session recording, no surveys, no feature flags.
 * Every event is tagged platform 'site' + build 'release': the project's test-account filters drop
 * platform 'web' (the game in a browser) and keep only build 'release', and the tag tells the
 * site's events from the game's.
 * Only counts on the real site, not a local copy. If the site moves to a custom domain, add it here.
 */
(function () {
  if (!/(^|\.)gamigamiorigami\.github\.io$/.test(location.hostname)) return;
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog && window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}p||((p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",p.onerror=function(){p=null},(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r));var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
  // Public, write-only project key (the game ships the same one).
  posthog.init('phc_CFnrBavP5KqzGyUeYmTYJJ84fCWzVWo9LYSmBj7ku3nw', {
    api_host: 'https://eu.i.posthog.com',
    defaults: '2026-08-30',
    persistence: 'memory',
    person_profiles: 'identified_only', // never identified, so no profiles
    disable_session_recording: true,
    disable_surveys: true,
    advanced_disable_flags: true,
    before_send: function (event) {
      if (event && event.properties) {
        event.properties.platform = 'site';
        event.properties.build = 'release';
      }
      return event;
    },
  });
})();
