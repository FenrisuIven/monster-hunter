const keys = new Set<string>();
window.addEventListener("keydown", (e) => {
  keys.add(e.code);
  if (e.code.startsWith("Arrow")) e.preventDefault();
});
window.addEventListener("keyup", (e) => keys.delete(e.code));
window.addEventListener("blur", () => keys.clear());

function readDirection(): [number, number] | null {
  if (keys.has("ArrowUp") || keys.has("KeyW")) return [0, -1];
  if (keys.has("ArrowDown") || keys.has("KeyS")) return [0, 1];
  if (keys.has("ArrowLeft") || keys.has("KeyA")) return [-1, 0];
  if (keys.has("ArrowRight") || keys.has("KeyD")) return [1, 0];
  return null;
}

export { readDirection };
