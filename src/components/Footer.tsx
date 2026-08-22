import { siteConfig } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer border-t border-border" role="contentinfo">
      <p>
        <span className="prompt">➜</span> ~ echo &quot;thanks for stopping
        by&quot; — &copy; {year} {siteConfig.name}
      </p>
    </footer>
  );
}
