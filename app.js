import * as THREE from "https://unpkg.com/three@0.170.0/build/three.module.js";

import { ARButton }
from "https://unpkg.com/three@0.170.0/examples/jsm/webxr/ARButton.js";

let camera;
let scene;
let renderer;

init();

function init() {

    scene = new THREE.Scene();

    camera =
        new THREE.PerspectiveCamera(
            70,
            window.innerWidth/window.innerHeight,
            0.01,
            20
        );

    renderer = new THREE.WebGLRenderer({
        antialias:true,
        alpha:true
    });

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

    renderer.xr.enabled = true;

    document.body.appendChild(
        renderer.domElement
    );

    document.body.appendChild(
        ARButton.createButton(
            renderer,
            {
                requiredFeatures:[]
            }
        )
    );

    createWindow();

    renderer.setAnimationLoop(render);
}

function createWindow() {

    const loader =
        new THREE.TextureLoader();

    loader.load(
        "assets/image.png",

        texture => {

            const geometry =
                new THREE.PlaneGeometry(
                    1.2,
                    0.7
                );

            const material =
                new THREE.MeshBasicMaterial({
                    map:texture,
                    transparent:true
                });

            const plane =
                new THREE.Mesh(
                    geometry,
                    material
                );

            plane.position.set(
                0,
                0,
                -2
            );

            scene.add(plane);
        }
    );
}

function render() {

    renderer.render(
        scene,
        camera
    );
}