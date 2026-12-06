async function loadKernel() {
  if (typeof WebAssembly === 'undefined') return;
  try {
    const response = await fetch(new URL('./quantum.wasm', import.meta.url));
    if (response.ok) return await response.arrayBuffer();
  } catch (error) {
    // The literate solver also runs when the binary cannot be fetched.
    if (!(error instanceof TypeError)) throw error;
  }
}

export default await loadKernel();
