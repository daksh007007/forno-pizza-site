import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const canvas = document.querySelector("#pizza-canvas");
const stage = canvas?.parentElement;
const fallback = document.querySelector(".pizza-fallback");

if (canvas && stage) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 6.3, 8.4);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  scene.add(new THREE.AmbientLight(0xffe7c1, 2.1));
  const keyLight = new THREE.DirectionalLight(0xfff0d1, 4.2);
  keyLight.position.set(-4, 8, 5);
  scene.add(keyLight);
  const fillLight = new THREE.PointLight(0xe56743, 19, 14);
  fillLight.position.set(4, 2, -3);
  scene.add(fillLight);

  const pizza = new THREE.Group();
  scene.add(pizza);

  const dough = new THREE.Mesh(
    new THREE.CylinderGeometry(2.48, 2.48, 0.34, 96),
    new THREE.MeshStandardMaterial({ color: 0xd5964e, roughness: 0.73 })
  );
  dough.position.y = -0.02;
  pizza.add(dough);

  const crust = new THREE.Mesh(
    new THREE.TorusGeometry(2.31, 0.2, 18, 96),
    new THREE.MeshStandardMaterial({ color: 0xf0c27c, roughness: 0.73 })
  );
  crust.rotation.x = Math.PI / 2;
  crust.position.y = 0.19;
  pizza.add(crust);

  const sauce = new THREE.Mesh(
    new THREE.CylinderGeometry(2.19, 2.19, 0.045, 80),
    new THREE.MeshStandardMaterial({ color: 0xb93e27, roughness: 0.8 })
  );
  sauce.position.y = 0.145;
  pizza.add(sauce);

  const cheese = new THREE.Mesh(
    new THREE.CylinderGeometry(2.02, 2.02, 0.065, 80),
    new THREE.MeshStandardMaterial({ color: 0xf5dfaa, roughness: 0.48 })
  );
  cheese.position.y = 0.185;
  pizza.add(cheese);

  const toppings = new THREE.Group();
  pizza.add(toppings);

  function seededRandom(seed) {
    let value = seed;
    return () => {
      value = (value * 16807) % 2147483647;
      return (value - 1) / 2147483646;
    };
  }
  const random = seededRandom(23);
  const pepperoniMaterial = new THREE.MeshStandardMaterial({ color: 0xc8452e, roughness: 0.48 });
  const tomatoMaterial = new THREE.MeshStandardMaterial({ color: 0xf07848, roughness: 0.53 });
  const basilMaterial = new THREE.MeshStandardMaterial({ color: 0x347344, roughness: 0.7 });
  const oliveMaterial = new THREE.MeshStandardMaterial({ color: 0x29362c, roughness: 0.58 });
  const cheeseMaterial = new THREE.MeshStandardMaterial({ color: 0xffe9b9, roughness: 0.4 });

  function addTopping(geometry, material, x, z, y, scaleX = 1, scaleZ = 1, rotation = 0) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.scale.set(scaleX, 1, scaleZ);
    mesh.rotation.y = rotation;
    toppings.add(mesh);
  }

  for (let index = 0; index < 20; index += 1) {
    const angle = random() * Math.PI * 2;
    const distance = Math.sqrt(random()) * 1.78;
    const x = Math.cos(angle) * distance;
    const z = Math.sin(angle) * distance;
    const y = 0.245 + random() * 0.025;
    const choice = index % 5;
    if (choice < 2) {
      addTopping(new THREE.CylinderGeometry(0.16, 0.16, 0.028, 24), pepperoniMaterial, x, z, y);
    } else if (choice === 2) {
      addTopping(new THREE.SphereGeometry(0.14, 18, 12), tomatoMaterial, x, z, y, 1, 0.55);
    } else if (choice === 3) {
      addTopping(new THREE.SphereGeometry(0.15, 18, 12), cheeseMaterial, x, z, y, 1.2, 0.65);
    } else {
      addTopping(new THREE.TorusGeometry(0.09, 0.035, 8, 18), oliveMaterial, x, z, y + 0.018, 1, 0.8);
    }
  }

  for (let index = 0; index < 7; index += 1) {
    const angle = (index / 7) * Math.PI * 2 + 0.2;
    const distance = 0.55 + (index % 2) * 0.68;
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.2, 18, 12), basilMaterial);
    leaf.position.set(Math.cos(angle) * distance, 0.29, Math.sin(angle) * distance);
    leaf.scale.set(0.48, 0.12, 1.25);
    leaf.rotation.y = -angle;
    leaf.rotation.z = 0.14;
    toppings.add(leaf);
  }

  pizza.rotation.y = -0.38;
  pizza.rotation.x = -0.05;

  function resize() {
    const bounds = stage.getBoundingClientRect();
    const size = Math.max(1, Math.round(Math.min(bounds.width, bounds.height)));
    renderer.setSize(size, size, false);
    camera.aspect = 1;
    camera.updateProjectionMatrix();
  }
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  if (fallback) fallback.style.opacity = "0";

  let targetX = 0;
  let targetY = -0.38;
  stage.addEventListener("pointermove", (event) => {
    const bounds = stage.getBoundingClientRect();
    targetY = -0.38 + ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.22;
    targetX = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.12;
  });
  stage.addEventListener("pointerleave", () => {
    targetX = -0.05;
    targetY = -0.38;
  });

  const clock = new THREE.Clock();
  function animate() {
    const elapsed = clock.getElapsedTime();
    pizza.rotation.y += (targetY - pizza.rotation.y) * 0.035;
    pizza.rotation.x += (targetX + Math.sin(elapsed * 0.65) * 0.025 - pizza.rotation.x) * 0.035;
    pizza.position.y = Math.sin(elapsed * 1.2) * 0.055;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
}
