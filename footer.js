document.addEventListener('DOMContentLoaded', function () {
  const footer = document.getElementById('site-footer');

  if (!footer) return;

  footer.innerHTML = `
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <h4>Mondol Group of Industries</h4>
          <p style="max-width:340px; line-height:1.8; color:rgba(241,237,228,0.82);">
            Le Méridien Hotel, Level-5th, Plot-79/A, Commercial Area, Nikunja-02, Khilkhet, Dhaka-1229, Bangladesh
          </p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="services.html">Services</a></li>
          </ul>
        </div>
        <div>
          <h4>Capabilities</h4>
          <ul>
            <li>Spinning</li>
            <li>Knitting</li>
            <li>Dyeing & Finishing</li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href="contact.html">Get in touch</a></li>
            <li><a href="products.html">Product portfolio</a></li>
            <li><a href="csr.html">CSR & compliance</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Mondol Group of Industries</span>
        <span>Vertically integrated knit manufacturing, built for export excellence.</span>
        <span id="visitor-counter" style="margin-left:12px;color:rgba(241,237,228,0.95);">Visitors: <strong id="visitor-count">—</strong></span>
      </div>
    </div>
  `;
  
  // Visitor counter: try countapi.xyz then fall back to localStorage
  (function updateVisitorCount() {
    const countEl = footer.querySelector('#visitor-count');
    if (!countEl) return;

    const namespace = 'mondol-group-of-industries';
    const key = 'visitors';
    const url = `https://api.countapi.xyz/hit/${encodeURIComponent(namespace)}/${encodeURIComponent(key)}`;

    // show loading indicator
    countEl.textContent = '...';

    fetch(url, { method: 'GET' })
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data.value === 'number') {
          countEl.textContent = data.value;
        } else {
          throw new Error('unexpected response');
        }
      })
      .catch(() => {
        // fallback: per-browser counter stored in localStorage
        try {
          const storageKey = 'local_visitor_count';
          let v = parseInt(localStorage.getItem(storageKey) || '0', 10) || 0;
          v += 1;
          localStorage.setItem(storageKey, String(v));
          countEl.textContent = v;
        } catch (e) {
          countEl.textContent = 'N/A';
        }
      });
  })();
});
