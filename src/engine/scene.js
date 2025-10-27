import { Collection } from '../structures/collection.js';

import '../types/renderer.js';

export class Scene {
	state = {
		entities: new Collection('id'),
	};

	init() { }

	/** @param {number} dt */
	update(dt) { }

	/** @param {Renderer} ctx */
	draw(ctx) { }
}
