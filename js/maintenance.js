/**
 * Companion site maintenance gate. Set to false and restore index.html from git
 * when the full site is ready again.
 */
var SITE_MAINTENANCE = true;

(function () {
  if (!SITE_MAINTENANCE) return;

  var path = location.pathname;
  var segments = path.split("/").filter(Boolean);
  var last = segments[segments.length - 1];

  var isHome =
    segments.length === 0 ||
    last === "index.html" ||
    (last === "" && path.endsWith("/"));

  if (isHome) return;

  var base = path.slice(0, path.length - (last ? last.length : 0));
  if (!base.endsWith("/")) base += "/";
  location.replace(base || "/");
})();