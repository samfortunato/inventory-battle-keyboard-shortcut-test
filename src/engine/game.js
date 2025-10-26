import { Time } from './time.js';
import { Input } from './input.js';
import { Canvas } from './canvas.js';
import { Scene } from './scene.js';

import { StartScene } from '../scenes/start.js';

export class Game {
	static state = {
		/** @type {Scene} scene */
		scene: new StartScene,
	};

	static init() {
		Input.init();
		Canvas.init();
	}

	static update() {
		Time.update();
		Input.update();

		this.state.scene.update(Time.deltaTime);
	}

	static draw() {
		Canvas.draw();

		this.state.scene.draw(Canvas.ctx);
	}

	static loop() {
		this.update();
		this.draw();

		requestAnimationFrame(this.loop.bind(this));
	}

	/** @param {Scene} scene */
	static transition(scene) {
		this.state.scene = scene;
	}
}
