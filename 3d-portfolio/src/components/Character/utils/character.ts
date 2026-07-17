import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const findByNames = (object: THREE.Object3D, names: string[]) =>
  names.map((name) => object.getObjectByName(name)).find(Boolean) ?? null;

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>(async (resolve, reject) => {
      try {
        const encryptedBlob = await decryptFile(
          "/models/character.enc?v=2",
          "MyCharacter12"
        );
        const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

        let character: THREE.Object3D;
        loader.load(
          blobUrl,
          async (gltf) => {
            character = gltf.scene;
            await renderer.compileAsync(character, camera, scene);
            character.traverse((child: any) => {
              if (child.isMesh) {
                const mesh = child as THREE.Mesh;

                // Character style tuning for a softer/feminine look
                if (mesh.material) {
                  const meshName = mesh.name.toLowerCase();
                  const newMat = (
                    mesh.material as THREE.Material
                  ).clone() as THREE.MeshStandardMaterial;

                  if (meshName.includes("shirt")) {
                    newMat.color = new THREE.Color("#A855F7");
                    mesh.material = newMat;
                  } else if (meshName.includes("pant")) {
                    newMat.color = new THREE.Color("#2B2D42");
                    mesh.material = newMat;
                  } else if (
                    meshName.includes("hair") ||
                    meshName.includes("eyebrow")
                  ) {
                    newMat.color = new THREE.Color("#5A3A2E");
                    mesh.material = newMat;
                  } else if (meshName.includes("shoe")) {
                    newMat.color = new THREE.Color("#F4F1EC");
                    mesh.material = newMat;
                  }
                }

                if (child.name.toLowerCase().startsWith("cap")) {
                  child.visible = false;
                }

                child.castShadow = true;
                child.receiveShadow = true;
                mesh.frustumCulled = true;
              }
            });
            resolve(gltf);
            setCharTimeline(character, camera);
            setAllTimeline();
            const rightFoot = findByNames(character, ["footR", "foot.R"]);
            const leftFoot = findByNames(character, ["footL", "foot.L"]);

            if (rightFoot) {
              rightFoot.position.y = 3.36;
            }
            if (leftFoot) {
              leftFoot.position.y = 3.36;
            }

            // Monitor scale is handled by GsapScroll.ts animations

            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      } catch (err) {
        reject(err);
        console.error(err);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;
