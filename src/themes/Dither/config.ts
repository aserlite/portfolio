export const ditherConfig = {
  // Palette A "Encre" (sombre, print moderne bleuté) — du bas (t=0) au haut (t=1)
  palette: ['#0b0e14', '#1e2d50', '#3f5e9e', '#82aaff', '#eaf2ff'],
  animation: {
    speed: 0.25, // champ fbm lent et apaisant
    rippleSpeed: 4.0,
  },
  dprMax: 1.5,
};

// Palette B "Riso" (claire, risographie) — prête pour un futur échange :
// remplacer `palette` ci-dessus par `risoPalette` (une ligne).
export const risoPalette = ['#f6f1e7', '#f2b263', '#e07a5f', '#7d5ba6', '#2f3e46'];
