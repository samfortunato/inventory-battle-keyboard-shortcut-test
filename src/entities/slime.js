import { Entity } from '../engine/entity.js';

import { Transform } from '../components/transform.js';
import { Stats } from '../components/stats.js';

export class Slime extends Entity {
	/**
	 * @param {number} x
	 * @param {number} y
	 * */
	constructor(x, y) {
		super();

		this.components.set(
			new Transform(x, y),
			new Stats({
				attack: 1,
				defense: 0,
				speed: 1,
				magic: 0,
			}),
		);
	}
}
