import Blog from "../components/Blog.jsx";
import PageHero from "../components/PageHero.jsx";

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Blog"
        text="Community stories, site news, and guides from the SporeBrowser team and players."
      />
      <Blog />
    </>
  );
}