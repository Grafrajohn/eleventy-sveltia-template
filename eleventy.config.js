export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("admin");
  eleventyConfig.addPassthroughCopy({
		// Put robots.txt and sitemap in root
		// "./src/fonts": "/fonts",
		"./src/robots.txt": "/robots.txt",
		"./src/sitemap.xml": "/sitemap.xml"
  });
  
  eleventyConfig.addGlobalData("year", () => new Date().getFullYear());
  eleventyConfig.addFilter("readableDate", (date) =>
    new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(date)
  );

  eleventyConfig.addFilter("htmlDate", (date) => date.toISOString().slice(0, 10));

    eleventyConfig.addCollection("postTags", (collectionApi) => {
    const tagCounts = new Map();

    for (const post of collectionApi.getFilteredByGlob("src/posts/*.md")) {
      if (!post.data.published || !Array.isArray(post.data.tags)) {
        continue;
      }

      for (const tag of post.data.tags) {
        if (tag === "post" || tag === "posts") {
          continue;
        }

        tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
      }
    }

    return [...tagCounts.entries()]
      .sort(([firstTag], [secondTag]) => firstTag.localeCompare(secondTag))
      .map(([tagName, tagCount]) => ({ tagName, tagCount }));
  });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      output: "_site"
    }
  };
}
