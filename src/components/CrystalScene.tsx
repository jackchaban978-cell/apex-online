import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const vertexShader = `
varying vec3 vNormal;

void main() {
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const crystalFragmentShader = `
uniform float uTime;
uniform vec3 uLightDirection;
uniform vec3 uColor;
uniform float uRefraction;
uniform float uChromaticAberration;
uniform float uFresnelPower;
uniform float uTransparency;
uniform float uSpecularStrength;

varying vec3 vNormal;

float fresnel(vec3 viewDirection, vec3 normal, float power) {
  return pow(1.0 - abs(dot(viewDirection, normal)), power);
}

void main() {
  vec3 viewDirection = normalize(vec3(0.0, 0.0, 1.0));
  float fresnelFactor = fresnel(viewDirection, vNormal, uFresnelPower);
  float lightIntensity = max(dot(vNormal, normalize(uLightDirection)), 0.0);
  float specular = pow(lightIntensity, 32.0) * uSpecularStrength;
  vec3 refractDirection = refract(viewDirection, vNormal, 1.0 / uRefraction);
  float chromaticOffset = uChromaticAberration * sin(uTime + refractDirection.x * 10.0);
  vec3 baseColor = uColor.rgb * (0.8 + 0.2 * sin(uTime * 0.5));
  vec3 finalColor = baseColor + vec3(chromaticOffset * 0.5, chromaticOffset * 0.3, -chromaticOffset * 0.2) + specular;
  float alpha = mix(uTransparency, 1.0, fresnelFactor * 0.5);
  gl_FragColor = vec4(finalColor, alpha);
}
`;

const planeVertexShader = `
varying vec2 vUv;
varying vec3 vWorldPosition;

void main() {
  vUv = uv;
  vec4 worldPosition = modelMatrix * vec4(position, 1.0);
  vWorldPosition = worldPosition.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
`;

const planeFragmentShader = `
uniform float uTime;
uniform vec3 uLightPosition;
uniform float uIntensity;
uniform float uRefraction;
uniform float uCausticScale;
uniform float uCausticSpeed;

varying vec2 vUv;

#define PI 3.141592653589793

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
}

float noise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = random(i);
  float b = random(i + vec2(1.0, 0.0));
  float c = random(i + vec2(0.0, 1.0));
  float d = random(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

float fbm(vec2 st) {
  float value = 0.0;
  float amplitude = 0.5;
  float frequency = 1.0;
  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(st * frequency);
    frequency *= 2.0;
    amplitude *= 0.5;
  }
  return value;
}

float causticPattern(vec2 uv, float time, float scale, float speed) {
  vec2 p = uv * scale;
  float t = time * speed;
  float c1 = fbm(p + t);
  float c2 = fbm(p * 1.5 - t * 0.8);
  float c3 = fbm(p * 0.75 + t * 1.2);
  float caustics = c1 * c2 + c3 * 0.5;
  caustics = pow(caustics, 2.0);
  return caustics;
}

vec3 calculateRefraction(vec3 lightPos, vec3 surfacePos, float ior) {
  vec3 incident = normalize(lightPos - surfacePos);
  vec3 normal = vec3(0.0, 1.0, 0.0);
  float cosTheta = dot(incident, normal);
  float sinTheta = sqrt(1.0 - cosTheta * cosTheta);
  float sinTheta2 = sinTheta / ior;
  float cosTheta2 = sqrt(1.0 - sinTheta2 * sinTheta2);
  vec3 refracted = vec3(sinTheta2, cosTheta2, 0.0);
  return normalize(refracted);
}

void main() {
  vec2 uv = vUv;
  vec3 refractedDir = calculateRefraction(uLightPosition, vWorldPosition, uRefraction);
  vec2 distortedUV = uv + refractedDir.xz * 0.1;
  float caustics1 = causticPattern(distortedUV, uTime, uCausticScale, uCausticSpeed);
  float caustics2 = causticPattern(distortedUV * 1.5 + vec2(0.5), uTime * 0.8, uCausticScale * 1.2, uCausticSpeed * 0.9);
  float finalCaustics = caustics1 * 0.6 + caustics2 * 0.4;
  float distanceFromCenter = length(uv - vec2(0.5));
  float falloff = 1.0 - smoothstep(0.0, 0.7, distanceFromCenter);
  float intensity = finalCaustics * uIntensity * falloff;
  vec3 baseColor = vec3(0.94, 0.95, 0.96);
  vec3 lightColor = vec3(0.77, 0.64, 0.40);
  vec3 finalColor = baseColor + lightColor * intensity;
  float alpha = intensity * 2.0;
  gl_FragColor = vec4(finalColor, alpha);
}
`;

export default function CrystalScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xF0F2F5);

    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 3, 8);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.maxPolarAngle = Math.PI / 2;
    controls.minPolarAngle = Math.PI / 4;

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xC4A265, 1.2, 100);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0xffffff, 0.8, 100);
    pointLight2.position.set(-5, 3, -5);
    scene.add(pointLight2);

    const geometry = new THREE.IcosahedronGeometry(1.5, 0);
    const positionAttribute = geometry.attributes.position;
    const vertex = new THREE.Vector3();
    const center = new THREE.Vector3();
    geometry.computeBoundingBox();
    geometry.boundingBox!.getCenter(center);

    for (let i = 0; i < positionAttribute.count; i++) {
      vertex.fromBufferAttribute(positionAttribute, i);
      vertex.sub(center);
      const noise = Math.sin(vertex.x * 2.0) * Math.cos(vertex.y * 2.0) * Math.sin(vertex.z * 2.0);
      const displacement = 1.0 + noise * 0.1;
      vertex.multiplyScalar(displacement);
      vertex.add(center);
      positionAttribute.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }
    geometry.computeVertexNormals();

    const crystalMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uLightDirection: { value: new THREE.Vector3(1.0, 1.0, 1.0).normalize() },
        uColor: { value: new THREE.Color(0xC4A265) },
        uRefraction: { value: 1.5 },
        uChromaticAberration: { value: 0.05 },
        uFresnelPower: { value: 2.0 },
        uTransparency: { value: 0.6 },
        uSpecularStrength: { value: 0.8 },
      },
      vertexShader,
      fragmentShader: crystalFragmentShader,
      transparent: true,
      side: THREE.DoubleSide,
    });

    const crystalMesh = new THREE.Mesh(geometry, crystalMaterial);
    scene.add(crystalMesh);

    const planeGeometry = new THREE.PlaneGeometry(20, 20, 256, 256);
    const planeMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uLightPosition: { value: new THREE.Vector3(0.0, 5.0, 0.0) },
        uIntensity: { value: 0.8 },
        uRefraction: { value: 1.5 },
        uCausticScale: { value: 3.0 },
        uCausticSpeed: { value: 0.5 },
      },
      vertexShader: planeVertexShader,
      fragmentShader: planeFragmentShader,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const plane = new THREE.Mesh(planeGeometry, planeMaterial);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = -1.5;
    scene.add(plane);

    const clock = new THREE.Clock();

    function animate() {
      animationRef.current = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      crystalMaterial.uniforms.uTime.value = elapsedTime;
      planeMaterial.uniforms.uTime.value = elapsedTime;

      crystalMesh.rotation.y = elapsedTime * 0.15;
      crystalMesh.rotation.x = Math.sin(elapsedTime * 0.1) * 0.1;

      controls.update();
      renderer.render(scene, camera);
    }

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationRef.current);
      controls.dispose();
      geometry.dispose();
      crystalMaterial.dispose();
      planeGeometry.dispose();
      planeMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'auto',
      }}
    />
  );
}
