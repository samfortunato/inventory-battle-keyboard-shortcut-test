import { System } from '../engine/system.js';
import { Entity } from '../engine/entity.js';

import { Collection } from '../structures/collection.js';

export class InputSystem extends System {
	/**
	 * @param {number} dt
	 * @param {Collection<symbol, Entity>} entities
	 * */
	static update(dt, entities) {
		for (const entity of entities) {
			if (entity.components.has('controllable')) {
				// update entity stuff based on button presses?
			}
		}
	}
}
