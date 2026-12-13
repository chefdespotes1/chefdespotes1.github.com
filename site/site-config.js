(() => {
  const suffix = ".github.io";
  const hostname = window.location.hostname;
  const isGitHubPages = hostname.endsWith(suffix);

  if (!isGitHubPages) {
    window.PMF_SITE_CONFIG = {
      repositoryRoot: "../",
      repositorySource: "",
      markdownSource: ""
    };
    return;
  }

  const owner = hostname.slice(0, -suffix.length);
  const segments = window.location.pathname.split("/").filter(Boolean);
  const isSiteDirectory = segments.at(-1) === "site"
    || (segments.at(-1) === "index.html" && segments.at(-2) === "site");
  const repositorySegments = isSiteDirectory
    ? segments.slice(0, segments.at(-1) === "index.html" ? -2 : -1)
    : segments;
  const repository = repositorySegments[0] && repositorySegments[0] !== "index.html"
    ? repositorySegments[0]
    : `${owner}.github.io`;

  window.PMF_SITE_CONFIG = {
    repositoryRoot: isSiteDirectory ? "../" : "./",
    repositorySource: `https://github.com/${owner}/${repository}/blob/HEAD/`,
    markdownSource: `https://raw.githubusercontent.com/${owner}/${repository}/HEAD/`
  };
})();
