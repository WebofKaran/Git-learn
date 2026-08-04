// Simple button logic: creates a button, shows click count, toggles active state
document.addEventListener('DOMContentLoaded', function () {
  const btn = document.createElement('button');
  btn.id = 'simple-button';
  btn.type = 'button';
  let count = 0;
  const updateText = () => {
    btn.textContent = `Clicked ${count} time${count === 1 ? '' : 's'}`;
    btn.classList.toggle('active', count % 2 === 1);
  };

  btn.addEventListener('click', function () {
    count += 1;
    updateText();
  });

  // initial text
  updateText();
  document.body.appendChild(btn);
});

// Optional simple styles when loaded in a browser
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `#simple-button{padding:8px 12px;font-size:14px;}#simple-button.active{background:#007bff;color:#fff}`;
  document.head && document.head.appendChild(style);
}
