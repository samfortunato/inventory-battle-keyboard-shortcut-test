import { Id } from './id.js';
import { Component } from './component.js';

import { Collection } from '../structures/collection.js';

export class Entity {
	id = new Id();

	/** @type {Collection<string, Component>} */
	components = new Collection('tag');
}
