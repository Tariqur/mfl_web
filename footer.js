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
      </div>
    </div>
  `;
});
