import { Component } from '../engine/component.js';

/**
 * @typedef {Object} StatsOptions
 * @property {number} attack
 * @property {number} defense
 * @property {number} speed
 * @property {number} magic
 * */

export class Stats extends Component {
	/** @param {StatsOptions} values  */
	constructor(values) {
		super();

		this.values = values;
	}
}
