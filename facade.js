const roof = [[13, 156], [648, 156], [648, 185], [634, 198], [205, 198], [205, 258], [142, 258], [13, 185], [13, 156]];
const structure = [
  [[13, 185], [648, 185]],
  [[0, 258], [140, 258], [140, 376], [35, 376]],
  [[147, 376], [147, 272], [191, 272], [191, 376]],
  [[205, 378], [205, 198], [472, 198], [472, 378]],
  [[215, 376], [215, 200], [470, 200], [470, 376], [215, 376]],
  [[474, 198], [634, 198], [634, 377], [474, 377], [474, 198]],
  [[29, 379], [635, 379]],
];

const interior = [
  [[218, 201], [243, 224], [243, 356], [218, 376]],
  [[243, 224], [260, 252], [260, 351], [243, 356]],
  [[261, 275], [414, 275], [447, 246]],
  [[243, 289], [425, 289], [425, 303], [244, 303]],
  [[255, 309], [255, 353], [412, 353], [412, 309]],
  [[310, 352], [364, 307], [392, 307]],
  [[317, 347], [333, 347], [333, 338], [345, 338], [345, 327], [357, 327], [357, 318], [368, 318], [368, 309]],
  [[414, 275], [414, 363], [470, 375]],
  [[261, 349], [296, 349], [297, 365], [260, 365], [261, 349]],
  [[314, 355], [365, 355], [369, 365], [310, 365], [314, 355]],
  [[427, 350], [446, 351], [445, 365], [425, 365], [427, 350]],
  [[150, 298], [186, 284], [186, 345], [150, 362]],
  [[151, 315], [185, 301]],
  [[151, 334], [185, 318]],
  [[151, 350], [185, 336]],
];

function strokePaths(context, paths, color, width) {
  context.beginPath();
  for (const [first, ...rest] of paths) {
    context.moveTo(...first);
    for (const point of rest) context.lineTo(...point);
  }
  context.strokeStyle = color;
  context.lineWidth = width;
  context.stroke();
}

export function drawFacade(canvas) {
  const context = canvas.getContext("2d");
  if (!context) return false;

  context.setTransform(canvas.width / 660, 0, 0, canvas.height / 495, 0, 0);
  context.fillStyle = "#0a1d37";
  context.fillRect(0, 0, 660, 495);

  const grid = [];
  const majors = [];
  for (let x = 0; x <= 660; x += 16.5) {
    const lines = x % 66 === 0 ? majors : grid;
    lines.push([[x, 0], [x, 495]]);
  }
  for (let y = 0; y <= 495; y += 16.5) {
    const lines = y % 66 === 0 ? majors : grid;
    lines.push([[0, y], [660, y]]);
  }
  strokePaths(context, grid, "#173250", .45);
  strokePaths(context, majors, "#294866", .65);

  const ground = [
    [[0, 381], [660, 381]],
    [[0, 426], [660, 426]],
    [[0, 469], [660, 469]],
    [[187, 379], [0, 478]],
    [[342, 378], [392, 495]],
    [[456, 378], [569, 495]],
    [[528, 378], [660, 458]],
  ];
  strokePaths(context, ground, "#657e9e", .58);
  strokePaths(context, [roof], "#dceafb", 1.35);
  strokePaths(context, structure, "#bed7f0", 1.12);
  strokePaths(context, interior, "#82a5c7", .72);

  const glazing = [230, 278, 342, 406].map((x) => [[x, 201], [x, 376]]);
  const louvers = [];
  for (let x = 480; x < 635; x += 5) louvers.push([[x, 199], [x, 377]]);
  strokePaths(context, glazing, "#c5dcf4", .93);
  strokePaths(context, louvers, "#92afd0", .68);

  const hatches = [];
  for (let x = 25; x < 640; x += 12) hatches.push([[x, 159], [x - 8, 181]]);
  for (let x = 18; x < 138; x += 12) hatches.push([[x, 261], [x - 8, 270]]);
  strokePaths(context, hatches, "#617f9e", .47);

  context.setLineDash([4, 4]);
  strokePaths(context, [
    [[13, 117], [13, 201]],
    [[647, 117], [647, 212]],
    [[205, 136], [205, 395]],
    [[471, 136], [471, 395]],
    [[0, 378], [660, 378]],
  ], "#7895b8", .6);
  context.setLineDash([]);

  const dimensionMarks = [
    [[13, 128], [647, 128]],
    [[9, 132], [17, 124]],
    [[643, 132], [651, 124]],
    [[205, 147], [471, 147]],
    [[201, 151], [209, 143]],
    [[467, 151], [475, 143]],
    [[68, 260], [68, 377]],
    [[64, 264], [72, 256]],
    [[64, 381], [72, 373]],
  ];
  strokePaths(context, dimensionMarks, "#ff9ac8", .8);
  return true;
}
