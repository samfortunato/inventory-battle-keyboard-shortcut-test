import { Entity } from '../engine/entity.js';

import { Transform } from '../components/transform.js';
import { Controllable } from '../components/controllable.js';
import { Stats } from '../components/stats.js';

export class Player extends Entity {
	constructor() {
		super();

		this.components.set(
			new Transform(0, 0),
			new Controllable(),
			new Stats({
				attack: 0,
				defense: 0,
				speed: 0,
				magic: 0,
			}),
		);
	}
}
