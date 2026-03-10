export function Navbar() {
  return `
    <nav>
      <div class="container" style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
        <a href="#" class="logo">BrandCraft</a>
        <div class="nav-links">
          <a href="#generator" class="active">Generator</a>
          <a href="#logo">Logo</a>
          <a href="#content">Content</a>
          <a href="#sentiment">Sentiment</a>
          <a href="#assistant">Assistant</a>
        </div>
      </div>
    </nav>
  `;
}
