const svg = (body,color="#fff") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g stroke="#24152e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="${color}">${body}</g></svg>`;
export function makeSprite(kind,color="#ffcf8a"){
 const shapes={
 runner:`<circle cx="53" cy="18" r="13"/><path d="M43 34 Q62 29 70 45 L61 64 39 60 34 44Z" fill="#ff477e"/><path d="M43 39 L23 51 17 44 M65 40 L82 48 88 40"/><path d="M44 61 L29 82 13 84 M58 62 L73 78 89 76" fill="none" stroke-width="9"/><path d="M43 10 Q50 -2 64 8" fill="none"/>`,
 chaser:`<circle cx="52" cy="18" r="14"/><path d="M36 35 Q52 27 69 37 L76 82 28 82Z" fill="#a77bce"/><path d="M39 42 L18 57 13 51 M66 42 L86 54 91 47" fill="none" stroke-width="8"/><path d="M43 19h4 M59 19h4" stroke-width="3"/>`,
 block:`<rect x="13" y="23" width="74" height="67" rx="8"/><path d="M25 37h50M25 51h50" fill="none"/>`,
 air:`<path d="M10 48 Q28 17 50 43 Q72 12 90 48 L78 72 22 72Z"/><circle cx="50" cy="53" r="8" fill="#ff477e"/>`,
 item:`<path d="M50 8 C18 28 12 42 50 91 C88 42 82 28 50 8Z" fill="#ffcf62"/><path d="M50 28v38" fill="none"/>`,
 gate:`<path d="M12 92V12h76v80M25 92V25h50v67" fill="none" stroke-width="8"/><path d="M25 39h50" fill="none"/>`
 };
 const image=new Image(); image.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg(shapes[kind]||shapes.block,color)); return image;
}