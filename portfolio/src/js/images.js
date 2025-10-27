const rawImages = import.meta.glob('../assets/img/*', { eager: true, import: 'default' });

const images = Object.fromEntries(
  Object.entries(rawImages).map(([path, src]) => {
    const name = path.split('/').pop().split('.')[0];
    return [name, src];
  })
);

export function getImage(name) {
  return new URL(`../assets/img/${name}.webp?&format=webp&quality=80`, import.meta.url).href;
}

export { images };
