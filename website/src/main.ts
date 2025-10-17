const btn = document.getElementById('testButton') as HTMLButtonElement | null;
btn?.addEventListener('click', () => {
  // basic interactivity so Cypress finds the element alive
  btn.textContent = 'Clicked!';
});
