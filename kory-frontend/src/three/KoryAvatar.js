import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';

export default class KoryAvatar {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    this.renderer.setSize(canvas.clientWidth || 640, canvas.clientHeight || 480);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    this.camera.position.set(0, 1.6, 2.5);
    this.loader = new GLTFLoader();
    this.morphTargets = {};
  }

  async load(url) {
    const gltf = await this.loader.loadAsync(url);
    this.model = gltf.scene;
    this.scene.add(this.model);
    this.model.traverse((o) => {
      if (o.morphTargetDictionary) {
        this.morphTargets = o.morphTargetDictionary;
        this.morphTargetInfluences = o.morphTargetInfluences;
      }
    });
    this.animate();
  }

  setViseme(visemeMap) {
    if (!this.morphTargetInfluences) return;
    for (const [v, weight] of Object.entries(visemeMap)) {
      const idx = this.morphTargets[v];
      if (idx !== undefined) this.morphTargetInfluences[idx] = weight;
    }
  }

  setExpression(expr) {
    if (!this.model) return;
    if (expr === 'happy') this.model.rotation.y = Math.sin(Date.now() / 500) * 0.02;
    if (expr === 'angry') this.model.rotation.y = Math.sin(Date.now() / 200) * 0.05;
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    this.renderer.render(this.scene, this.camera);
  }
}