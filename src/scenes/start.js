import { Scene } from '../engine/scene.js';

import { Slime } from '../entities/slime.js';

export class StartScene extends Scene {
	init() {
		this.state.entities.set(
			new Slime(0, 0),
		);
	}
}
