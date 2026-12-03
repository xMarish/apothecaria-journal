const toolsMenu = document.querySelector('.tools-menu');
toolsMenu.addEventListener('click', event => {
  if (event.target.closest('a')) toolsMenu.open = false;
});
toolsMenu.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !toolsMenu.open) return;
  toolsMenu.open = false;
  toolsMenu.querySelector('summary').focus();
});
document.addEventListener('click', event => {
  if (!toolsMenu.contains(event.target)) toolsMenu.open = false;
});
